import { Navbar } from "../component/Navbar";
import { Footer } from "./Footer";

const values = [
  {
    emoji: "🧶",
    title: "Handmade with Care",
    text: "Every piece is crocheted by hand — no machines, no shortcuts. Just yarn, a hook, and a lot of patience.",
  },
  {
    emoji: "🌿",
    title: "Baby-Safe Materials",
    text: "We use premium cotton and hypoallergenic stuffing so our toys are gentle on the most delicate skin.",
  },
  {
    emoji: "♻️",
    title: "Eco-Friendly",
    text: "Natural wood, cotton yarn, and minimal packaging — made to last, kind to the planet.",
  },
  {
    emoji: "❤️",
    title: "Made to Order",
    text: "Most items are crafted after you order, so each piece feels personal and arrives fresh from the hook.",
  },
];

export function About() {
  return (
    <div className="relative">
      <Navbar />

      {/* Hero */}
      <section className="px-5 pt-10 pb-12 text-center sm:px-6 sm:pt-13 sm:pb-16">
        <p className="font-quicksand text-[#A64B42] tracking-[0.2em] sm:tracking-[0.35em] text-xs uppercase mb-3">
          ✦ Our Story ✦
        </p>
        <h1 className="font-lora text-3xl md:text-5xl font-black text-text leading-tight">
          About Shrestha Crochet
        </h1>
        <p className="font-quicksand text-text-muted mt-4 max-w-2xl mx-auto">
          A small handmade studio by Shrestha — where every stitch carries a
          little warmth.
        </p>
      </section>

      {/* Story */}
      <section className="px-5 pb-16 sm:px-6 sm:pb-20">
        <div className="max-w-3xl mx-auto bg-card rounded-2xl p-5 sm:p-8 md:p-12 shadow-md">
          <p className="font-quicksand text-text-muted leading-relaxed mb-4">
            Shrestha Crochet started with a simple hook, a ball of soft cotton
            yarn, and a love for making things with my own hands. What began as
            a quiet hobby slowly turned into a little studio full of bunnies,
            dolls, bags, and baby rattles.
          </p>
          <p className="font-quicksand text-text-muted leading-relaxed mb-4">
            Every item you see here is made one stitch at a time — no factories,
            no mass production. I choose soft, baby-safe materials so that
            whatever you order feels gentle, safe, and truly handmade.
          </p>
          <p className="font-quicksand text-text-muted leading-relaxed">
            Whether it's a gift for a newborn, a keepsake for a loved one, or a
            little something for yourself, thank you for supporting handmade. It
            means the world. 🧶❤️
          </p>

          <p className="font-lora italic text-text mt-8 text-right">
            — Shrestha
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="bg-linear-to-b from-body to-surface-alt px-4 py-12 sm:px-6 sm:py-16 md:py-20">
        <h2 className="text-center font-lora text-2xl sm:text-3xl font-black text-text mb-8 sm:mb-12">
          What Makes Us Different
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 max-w-6xl mx-auto">
          {values.map((v) => (
            <div
              key={v.title}
              className="bg-card rounded-2xl p-5 sm:p-6 border border-[#D4C7A9]/60 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 text-center"
            >
              <span className="text-3xl sm:text-4xl">{v.emoji}</span>
              <h3 className="font-lora font-bold text-base sm:text-lg text-text mt-3">
                {v.title}
              </h3>
              <p className="font-quicksand text-xs sm:text-sm text-text-muted mt-2 leading-relaxed">
                {v.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 pb-16 pt-4 text-center sm:px-6 sm:pb-24">
        <h2 className="font-lora text-2xl sm:text-3xl font-black text-text">
          Have something in mind?
        </h2>
        <p className="font-quicksand text-xs sm:text-sm md:text-base text-text-muted mt-2 sm:mt-3 max-w-md mx-auto">
          We love custom orders — a specific color, size, or a one-of-a-kind
          piece just for you.
        </p>

        <a
          href={`https://wa.me/9779709155188?text=${encodeURIComponent(
            "Hi Shrestha Crochet! 👋\n\nI visited your website and I'm interested in placing a custom crochet order.\n\nCould you please share more details about the available options?\n\nThank you! 🧶❤️",
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 mt-6 sm:mt-8 rounded-xl bg-[#A64B42] px-6 py-3 sm:px-8 sm:py-3.5 text-sm sm:text-base font-bold text-white shadow-md transition-all duration-300 hover:scale-[1.02] hover:bg-[#8B3D35] hover:shadow-lg active:scale-[0.98]"
        >
          Chat on WhatsApp →
        </a>
      </section>

      <Footer />
    </div>
  );
}
