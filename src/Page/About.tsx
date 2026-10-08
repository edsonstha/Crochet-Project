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
      <section className="pt-13 pb-16 px-6 text-center">
        <p className="font-quicksand text-[#A64B42] tracking-[0.35em] text-xs uppercase mb-3">
          ✦ Our Story ✦
        </p>
        <h1 className="font-lora text-4xl md:text-5xl font-black text-text leading-tight">
          About Shrestha Crochet
        </h1>
        <p className="font-quicksand text-text-muted mt-4 max-w-2xl mx-auto">
          A small handmade studio by Shrestha — where every stitch carries a
          little warmth.
        </p>
      </section>

      {/* Story */}
      <section className="pb-20 px-6">
        <div className="max-w-3xl mx-auto bg-card rounded-2xl p-8 md:p-12 shadow-md">
          <p className="font-quicksand text-text-muted leading-relaxed mb-4">
            Shrestha Crochet started with a simple hook, a ball of soft cotton yarn,
            and a love for making things with my own hands. What began as a
            quiet hobby slowly turned into a little studio full of bunnies,
            dolls, bags, and baby rattles.
          </p>
          <p className="font-quicksand text-text-muted leading-relaxed mb-4">
            Every item you see here is made one stitch at a time — no factories,
            no mass production. I choose soft, baby-safe materials so that
            whatever you order feels gentle, safe, and truly handmade.
          </p>
          <p className="font-quicksand text-text-muted leading-relaxed">
            Whether it's a gift for a newborn, a keepsake for a loved one, or a
            little something for yourself, thank you for supporting handmade.
            It means the world. 🧶❤️
          </p>

          <p className="font-lora italic text-text mt-8 text-right">
            — Shrestha
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="pb-20 px-6 bg-linear-to-b from-body to-surface-alt py-20">
        <h2 className="text-center font-lora text-3xl font-black text-text mb-12">
          What Makes Us Different
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {values.map((v) => (
            <div
              key={v.title}
              className="bg-card rounded-2xl p-6 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-center"
            >
              <span className="text-4xl">{v.emoji}</span>
              <h3 className="font-lora font-bold text-lg text-text mt-3">
                {v.title}
              </h3>
              <p className="font-quicksand text-sm text-text-muted mt-2 leading-relaxed">
                {v.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="pb-28 px-6 text-center">
        <h2 className="font-lora text-3xl font-black text-text">
          Have something in mind?
        </h2>
        <p className="font-quicksand text-text-muted mt-3">
          We love custom orders — a specific color, size, or a one-of-a-kind
          piece just for you.
        </p>
        <a
          href="https://wa.me/9779843114156"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block mt-8 px-8 py-3 bg-[#A64B42] text-white text-lg font-bold rounded-xl hover:bg-[#8B3D35] hover:scale-105 transition-all duration-300 shadow-xl"
        >
          Chat on WhatsApp →
        </a>
      </section>

      <Footer />
    </div>
  );
}