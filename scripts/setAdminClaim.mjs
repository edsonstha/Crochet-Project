import { existsSync, readFileSync } from "node:fs";
import { initializeApp, cert } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { resolve } from "node:path";

const args = process.argv.slice(2);

function readFlag(name) {
  const index = args.indexOf(`--${name}`);
  return index === -1 ? null : (args[index + 1] ?? "");
}

const email = readFlag("email");
const revoke = args.includes("--revoke");
const list = args.includes("--list");

if (!email && !list) {
  console.error(
    "Usage: node scripts/setAdminClaim.mjs --email <email> [--revoke] | --list",
  );
  process.exit(1);
}

const credentialsPath =
  process.env.GOOGLE_APPLICATION_CREDENTIALS ||
  resolve(process.cwd(), "serviceAccountKey.json");

if (
  !process.env.GOOGLE_APPLICATION_CREDENTIALS &&
  !existsSync(credentialsPath)
) {
  console.error(
    `No service account key found at ${credentialsPath}. Download one from the Firebase console (Project settings -> Service accounts -> Generate new private key), or set GOOGLE_APPLICATION_CREDENTIALS.`,
  );
  process.exit(1);
}


const serviceAccount = JSON.parse(
  readFileSync(credentialsPath, "utf8"),
);

initializeApp({
  credential: cert(serviceAccount),
});

const auth = getAuth();
async function listAdmins() {
  let pageToken;
  const admins = [];

  do {
    const page = await auth.listUsers(1000, pageToken);
    pageToken = page.pageToken;

    for (const user of page.users) {
      if (user.customClaims?.admin === true) {
        admins.push(user.email ?? user.uid);
      }
    }
  } while (pageToken);

  if (admins.length === 0) {
    console.log("No administrators yet.");
    return;
  }

  console.log("Administrators:");
  admins.forEach((value) => console.log(` - ${value}`));
}

async function setClaim() {
  const user = await auth.getUserByEmail(email);
  const nextClaims = revoke
    ? {}
    : { ...(user.customClaims ?? {}), admin: true };

  await auth.setCustomUserClaims(user.uid, nextClaims);

  console.log(
    revoke
      ? `Revoked admin claim for ${email}.`
      : `Admin claim granted to ${email}. The user must sign in again (or reload the app) for the new token to take effect.`,
  );
}

try {
  if (list) {
    await listAdmins();
  } else {
    await setClaim();
  }
} catch (error) {
  const code = error?.code ?? "";

  if (code === "auth/user-not-found") {
    console.error(
      `No Firebase Auth user with the email ${email}. Create the user in the Firebase console (Authentication -> Users -> Add user) first.`,
    );
  } else {
    console.error("Failed to update custom claims:", error?.message ?? error);
  }

  process.exit(1);
}
