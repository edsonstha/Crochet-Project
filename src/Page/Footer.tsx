import { Link } from "react-router-dom";
import { scrollToTop } from "../component/utils/scrollTop";
import { AdminDetail } from "../component/utils/AdminDetail";
const year = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="bg-linear-to-t from-surface-alt to-[#e2d7c4] px-5 pt-5 pb-5 sm:px-7 md:px-12 lg:px-18">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-7 sm:grid-cols-2 md:grid-cols-3 md:gap-8">
        {/* BRAND */}
        <div>
          <div className="flex items-center group">
            <Link to="/#home" className="inline-flex items-center group">
              <img
                src="/logo.png"
                alt="Shrestha Crochet logo"
                className="w-[50px] h-[40px] object-contain transition-transform duration-300 group-hover:scale-101"
              />

              <div className="ml-2 leading-none">
                <p className="font-lora text-lg font-medium italic text-text group-hover:text-accent transition-colors duration-300">
                  𝒮𝒽𝓇𝑒𝓈𝓉𝒽𝒶
                </p>

                <p className="font-quicksand text-[8px] font-bold tracking-[0.3em] text-accent mt-0">
                  CROCHET
                </p>
              </div>
            </Link>
          </div>

          <p className="font-quicksand text-sm text-text-muted mt-3 max-w-xs leading-relaxed">
            Handmade crochet toys, bags, dolls and clothing — crafted with love,
            one stitch at a time.
          </p>
        </div>

        {/* EXPLORE */}
        <div>
          <h4 className="font-lora font-bold text-lg text-text mb-3">
            Explore
          </h4>

          <ul className="space-y-2 font-quicksand text-text-muted text-sm">
            <li>
              <Link
                to="/#home"
                className="inline-block hover:text-accent hover:translate-x-0.5 transition-all duration-200"
                onClick={() => scrollToTop(900)}
              >
                Home
              </Link>
            </li>

            <li>
              <Link
                to="/products"
                className="inline-block hover:text-accent hover:translate-x-0.5 transition-all duration-200"
                onClick={() => scrollToTop(900)}
              >
                Products
              </Link>
            </li>

            <li>
              <Link
                to="/About"
                className="inline-block hover:text-accent hover:translate-x-0.5 transition-all duration-200"
                onClick={() => scrollToTop(900)}
              >
                About
              </Link>
            </li>

            <li>
              <Link
                to="/Social"
                className="inline-block hover:text-accent hover:translate-x-0.5 transition-all duration-200"
                onClick={() => scrollToTop(900)}
              >
                Social
              </Link>
            </li>
          </ul>
        </div>

        {/* CONTACT */}
        <div>
          <h4 className="font-lora font-bold text-lg text-text mb-3">
            Get in Touch
          </h4>

          <ul className="space-y-2 font-quicksand text-sm text-text-muted">
            <li>
              <a
                href="mailto:shresthacrochet@gmail.com"
                className="hover:text-accent transition-colors duration-200"
              >
                ✉ shresthacrochet@gmail.com
              </a>
            </li>

            <li>
              <a
                href={`https://wa.me/${AdminDetail.phone}?text=${encodeURIComponent(AdminDetail.whatsApp_Default_Message)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent transition-colors duration-200"
              >
                ☎ +977 9709155188
              </a>
            </li>

            <li className="flex flex-wrap gap-x-4 gap-y-2 pt-2">
              <a
                href="#"
                className="hover:text-accent hover:-translate-y-0.5 transition-all duration-200"
              >
                Instagram
              </a>

              <a
                href="#"
                className="hover:text-accent hover:-translate-y-0.5 transition-all duration-200"
              >
                Facebook
              </a>

              <a
                href="https://www.tiktok.com/@shresthacrochet?is_from_webapp=1&sender_device=pc"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent hover:-translate-y-0.5 transition-all duration-200"
              >
                TikTok
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* COPYRIGHT */}
      <div className="mx-auto mt-7 flex max-w-7xl flex-col items-center justify-between gap-2 border-t border-border pt-4 text-center md:flex-row">
        <p className="font-quicksand text-xs sm:text-sm text-text-soft">
          © {year} Shrestha Crochet. All rights reserved.
        </p>

        <p className="font-quicksand text-xs sm:text-sm text-text-soft">
          Made with 🧶 &amp; ❤
        </p>
      </div>
    </footer>
  );
}
