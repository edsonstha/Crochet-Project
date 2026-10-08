import { Link } from "react-router-dom";
const year = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="bg-linear-to-t from-surface-alt to-[#e2d7c4] pt-10 pb-5 px-6 md:px-16">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

        <div>
          <div className="flex items-center">
            <img src="/logo.png" alt="logo" width={50} height={40} />
            <p className="ml-2 font-lora font-semibold text-xl text-text">
              Cozy Knots
            </p>
          </div>
          <p className="font-quicksand text-sm text-text-muted mt-3 max-w-xs">
            Handmade crochet toys, bags, dolls and clothing — crafted with love,
            one stitch at a time.
          </p>
        </div>

        <div>
          <h4 className="font-lora font-bold text-lg text-text mb-3">
            Explore
          </h4>
          <ul className="space-y-2 font-quicksand text-text-muted">
            <li>
              <Link to="/#home" className="hover:text-accent transition-colors">
                Home
              </Link>
            </li>
            <li>
              <Link to="/products"
                className="hover:text-accent transition-colors"
              >
                Products
              </Link>
            </li>
            <li>
              <Link to="/About" className="hover:text-accent transition-colors">
                About
              </Link>
            </li>
            <li>
              <Link to="/Social" className="hover:text-accent transition-colors">
                Social
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-lora font-bold text-lg text-text mb-3">
            Get in Touch
          </h4>
          <ul className="space-y-2 font-quicksand text-text-muted">
            <li>✉ cozyknots@gmail.com</li>
            <li>☎ +977 98XXXXXXXX</li>
            <li className="flex gap-3 pt-2">
              <Link to="#" className="hover:text-accent transition-colors">
                Instagram
              </Link>
              <Link to="#" className="hover:text-accent transition-colors">
                Facebook
              </Link>
              <Link to="https://www.tiktok.com/@shresthacrochet?is_from_webapp=1&sender_device=pc" className="hover:text-accent transition-colors">
                TikTok
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-8 pt-5 border-t border-border flex flex-col md:flex-row justify-between items-center gap-2">
          <p className="font-quicksand text-sm text-text-soft">
            © {year} Cozy Knots. All rights reserved.
          </p>
        <p className="font-quicksand text-sm text-text-soft">
          Made with 🧶 &amp; ❤
        </p>
      </div>
    </footer>
  );
}