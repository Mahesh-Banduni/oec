import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-primary text-on-primary border-t border-primary-container!">
      <div className="max-w-7xl mx-auto px-scale-sm-6 lg:px-scale-md-8 py-scale-lg-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-scale-md-10">
        {/* Brand */}
        <div className="flex flex-col gap-scale-sm-4">
          <Link href="/" className="flex items-center gap-scale-sm-3 shrink-0">
          <div className={`w-scale-lg-24 h-scale-lg-24 flex items-center justify-center`}>
            <img
              src="/images/oec-congo-mineral-exportation-trading-logo.png"
              alt="O.E.C. Congo Mineral Exportation and Trading logo"
              className={[
                "w-full h-full object-contain transition-[filter] duration-300 ease-out",
              ].join(" ")}
            />
          </div>
        </Link>
          <p className="font-body text-[14px] leading-[20px] text-on-primary/75">
            Congo Mineral Exportation and Trading. Established in 2007 in
            Bukavu, DRC, connecting African mineral resources with international
            buyers.
          </p>
          <p className="font-label font-semibold text-[11px] leading-[16px] tracking-[0.5px] text-accent uppercase">
            Transparent Sourcing · Verified Quality
          </p>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col gap-scale-sm-3">
          <h3 className="font-label! font-semibold text-[12px]! leading-[16px]! tracking-[0.5px]! text-accent! uppercase">
            Quick Links
          </h3>
          {[
            ["Home", "/"],
            ["About Us", "/about"],
            ["Products", "/products"],
            ["Trade & Operations", "/trade-operations"],
            ["Partners", "/partners"],
            ["FAQs", "/faqs"],
            ["Contact Us", "/contact"],
          ].map(([label, href]) => (
            <Link
              key={href}
              href={href}
              className="font-body text-[14px] leading-[20px] text-on-primary/80 hover:text-accent transition-colors duration-150"
            >
              {label}
            </Link>
          ))}
        </div>

        {/* Products */}
        <div className="flex flex-col gap-scale-sm-3">
          <h3 className="font-label! font-semibold text-[12px]! leading-[16px]! tracking-[0.5px]! text-accent! uppercase">
            Products
          </h3>
          {[
            ["Refined Gold Bars", "/products/refined-gold-bars"],
            ["Raw Gold Bars", "/products/raw-gold-bars"],
            ["Gold Powder & Dust", "/products/gold-dust-powder"],
            ["Coltan", "/products/coltan"],
            ["Black Stone & Other Minerals", "/products/black-stone"],
          ].map(([label, href]) => (
            <Link
              key={href}
              href={href}
              className="font-body text-[14px] leading-[20px] text-on-primary/80 hover:text-accent transition-colors duration-150"
            >
              {label}
            </Link>
          ))}
        </div>

        {/* Contact */}
        <div className="flex flex-col gap-scale-sm-3">
          <h3 className="font-label! font-semibold text-[12px]! leading-[16px]! tracking-[0.5px]! text-accent! uppercase">
            Contact
          </h3>
          <a
            href="tel:+243989945295"
            className="font-body text-[14px] leading-[20px] text-on-primary/80 hover:text-accent tabular-nums transition-colors duration-150"
          >
            +243 989 945 295
          </a>
          <a
            href="tel:+243981409939"
            className="font-body text-[14px] leading-[20px] text-on-primary/80 hover:text-accent tabular-nums transition-colors duration-150"
          >
            +243 981 409 939
          </a>
          <a
            href="https://wa.me/243989945295"
            className="font-body text-[14px] leading-[20px] text-accent hover:underline transition-colors duration-150"
          >
            WhatsApp Trade Desk
          </a>
          <p className="font-body text-[14px] leading-[20px] text-on-primary/75">
            International Office: Kampala, Uganda
          </p>
          <p className="font-body text-[14px] leading-[20px] text-on-primary/75">
            DRC Hubs: Bukavu, Kamituga, Lubumbashi, Luhihi, Kolwezi
          </p>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-primary-container!">
        <div className="max-w-7xl mx-auto px-scale-sm-6 lg:px-scale-md-8 py-scale-sm-6 flex flex-col md:flex-row items-center justify-between gap-scale-sm-4 text-on-primary/65 font-body text-[14px] leading-[20px]">
          <p>© 2026 O.E.C. – Congo Mineral Exportation and Trading. All rights reserved.</p>
          <div className="flex items-center gap-scale-sm-6">
            <Link href="/contact" className="hover:text-accent transition-colors duration-150">
              Privacy Policy
            </Link>
            <Link href="/contact" className="hover:text-accent transition-colors duration-150">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
