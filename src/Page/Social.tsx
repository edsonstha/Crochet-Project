import { Navbar } from "../component/Navbar";
import { Footer } from "./Footer";

const socials = [
  { name: "Instagram", handle: "@shresthacrochet", href: "#", emoji: "📸" },
  { name: "Facebook", handle: "shresthacrochet", href: "#", emoji: "👍" },
  { name: "TikTok", handle: "@shresthacrochet", href: "https://www.tiktok.com/@shresthacrochet?is_from_webapp=1&sender_device=pc", emoji: "🎵" },
  { name: "WhatsApp", handle: "+977 9843114156", href: "#", emoji: "💬" },
  { name: "Email", handle: "shresthacrochet@gmail.com", href: "#", emoji: "✉️" },
  // { name: "Pinterest", handle: "@cozyknots", href: "#", emoji: "📌" },
];

export function Social() {
  return (
    <div className="relative">
      <Navbar />

      <section className="pt-40 pb-20 px-30 bg-linear-to-b from-body to-surface-alt">
        <h1 className="text-center text-5xl font-black text-text mb-3">
          Let's Connect
        </h1>
        <p className="text-center font-quicksand text-text-muted mb-12">
          Follow our handmade journey 🧶
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {socials.map((s) => (
            <a
              key={s.name}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl p-6 bg-card cursor-pointer shadow-md
                hover:shadow-xl hover:-translate-y-1 transition-all duration-300
                flex flex-col items-center text-center"
            >
              <span className="text-4xl mb-3">{s.emoji}</span>
              <h3 className="font-lora font-bold text-lg text-text">
                {s.name}
              </h3>
              <p className="font-quicksand text-sm text-text-muted mt-1">
                {s.handle}
              </p>
            </a>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}