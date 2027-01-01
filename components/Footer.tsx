import { Logo } from "@/components/Logo";

export function Footer() {
  return (
    <footer id="about" className="mt-auto bg-navy text-cream">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4 lg:px-6">
        <div className="lg:col-span-2">
          <Logo inverted />
          <p className="mt-4 max-w-sm text-sm leading-6 text-cream/80">
            Junior girls golf apparel with South Louisiana roots. Golf clothes
            that tell your story.
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold tracking-[0.18em] text-gold uppercase">
            Shop
          </p>
          <ul className="mt-3 space-y-2 text-sm text-cream/80">
            <li>
              <a href="#new-arrivals" className="hover:text-white">
                New Arrivals
              </a>
            </li>
            <li>
              <a href="#apparel" className="hover:text-white">
                Apparel
              </a>
            </li>
            <li>
              <a href="#accessories" className="hover:text-white">
                Accessories
              </a>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold tracking-[0.18em] text-gold uppercase">
            Help
          </p>
          <ul className="mt-3 space-y-2 text-sm text-cream/80">
            <li>Free shipping $75+</li>
            <li>30-day returns</li>
            <li>Gift cards coming soon</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-4 text-center text-xs tracking-wide text-cream/60">
        © 2026 Petite Pelican. Sample storefront.
      </div>
    </footer>
  );
}
