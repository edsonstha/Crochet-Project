import { Navbar } from "../component/Navbar";
import { Footer } from "./Footer";

const socials = [
  {
    name: "Instagram",
    handle: "@shresthacrochet",
    href: "#",
    emoji:
      "https://img.icons8.com/?size=100&id=Xy10Jcu1L2Su&format=png&color=000000",
  },
  {
    name: "Facebook",
    handle: "shresthacrochet",
    href: "#",
    emoji:
      "https://img.icons8.com/?size=100&id=uLWV5A9vXIPu&format=png&color=000000",
  },
  {
    name: "TikTok",
    handle: "@shresthacrochet",
    href: "https://www.tiktok.com/@shresthacrochet?is_from_webapp=1&sender_device=pc",
    emoji:
      "https://img.icons8.com/?size=100&id=fdfLpA6fsXN2&format=png&color=000000",
  },
  {
    name: "WhatsApp",
    handle: "+977 9843114156",
    href: "https://wa.me/9779843114156",
    emoji:
      "https://img.icons8.com/?size=100&id=AltfLkFSP7XN&format=png&color=000000",
  },
  {
    name: "Email",
    handle: "shresthacrochet@gmail.com",
    href: "mailto:shresthacrochet@gmail.com",
    emoji:
      "https://img.icons8.com/?size=100&id=qyRpAggnV0zH&format=png&color=000000",
  },
];

export function Social() {
  return (
    <div className="relative min-h-screen bg-body">
      <Navbar />

      <section className="pt-15 pb-28 px-6 md:px-10 lg:px-20 bg-linear-to-b from-body via-surface-alt to-body">
        
        {/* HEADER */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="font-quicksand text-xs font-bold tracking-[0.35em] uppercase text-[#A64B42] mb-4">
            ✦ Stay Connected ✦
          </p>

          <h1 className="font-lora text-4xl md:text-5xl font-bold text-text">
            Let's Connect
          </h1>

          <div className="w-16 h-0.5 bg-[#A64B42] mx-auto mt-5 mb-5 rounded-full" />

          <p className="font-quicksand text-sm md:text-base text-text-muted leading-relaxed">
            Follow our handmade journey, discover new creations,
            and stay connected with Shrestha Crochet. 🧶
          </p>
        </div>

        {/* SOCIAL CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {socials.map((s) => (
            <a
              key={s.name}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="
                group
                relative
                overflow-hidden
                rounded-2xl
                p-7
                bg-card
                border border-[#D4C7A9]/40
                shadow-sm
                hover:shadow-xl
                hover:-translate-y-2
                transition-all
                duration-300
                flex
                flex-col
                items-center
                text-center
              "
            >
              {/* Decorative background */}
              <div
                className="
                  absolute
                  -top-12
                  -right-12
                  w-28
                  h-28
                  rounded-full
                  bg-[#A64B42]/5
                  group-hover:scale-[2]
                  transition-transform
                  duration-500
                "
              />

              {/* ICON */}
              <div
                className="
                  relative
                  w-20
                  h-20
                  rounded-full
                  bg-[#A64B42]/10
                  flex
                  items-center
                  justify-center
                  mb-5
                  group-hover:bg-[#A64B42]/15
                  group-hover:scale-110
                  transition-all
                  duration-300
                "
              >
                <img
                  src={s.emoji}
                  alt={s.name}
                  className="w-11 h-11 object-contain"
                />
              </div>

              {/* NAME */}
              <h3
                className="
                  relative
                  font-lora
                  font-bold
                  text-xl
                  text-text
                  group-hover:text-[#A64B42]
                  transition-colors
                  duration-300
                "
              >
                {s.name}
              </h3>

              {/* HANDLE */}
              <p className="relative font-quicksand text-sm text-text-muted mt-2">
                {s.handle}
              </p>

              {/* VISIT */}
              <span
                className="
                  relative
                  mt-5
                  font-quicksand
                  text-xs
                  font-bold
                  tracking-wider
                  text-[#A64B42]
                  opacity-70
                  group-hover:opacity-100
                  transition-opacity
                "
              >
                Visit us →
              </span>
            </a>
          ))}
        </div>

        {/* BOTTOM MESSAGE */}
        <div className="text-center mt-16">
          <p className="font-lora italic text-lg text-text-muted">
            Handmade with love, shared with you. ♡
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}