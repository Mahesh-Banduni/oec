import Link from "next/link";

export default function Footer() {
  const quickLinks = [
    ["Home", "/"],
    ["About Us", "/about"],
    ["Products", "/products"],
    ["Trade & Operations", "/trade-operations"],
    ["Partners", "/partners"],
    ["FAQs", "/faqs"],
    ["Contact Us", "/contact"],
  ];
  const productLinks = [
    ["Refined Gold Bars", "/products/refined-gold-bars"],
    ["Raw Gold Bars", "/products/raw-gold-bars"],
    ["Gold Powder & Dust", "/products/gold-dust-powder"],
    ["Coltan", "/products/coltan"],
    ["Black Stone & Other Minerals", "/products/black-stone"],
  ];
  const linkGroup = (title: string, links: string[][]) => (
    <div className="flex flex-col">
      <h3 className="mb-scale-sm-3 hidden font-label! font-semibold text-[12px]! leading-[16px]! tracking-[0.5px]! text-accent! uppercase md:block">
        {title}
      </h3>
      <details className="group border-b border-on-primary/15 md:hidden">
        <summary className="flex cursor-pointer list-none items-center justify-between py-scale-sm-3 font-label font-semibold text-[12px] leading-[16px] tracking-[0.5px] text-accent uppercase [&::-webkit-details-marker]:hidden">
          {title}
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-4 w-4 transition-transform duration-200 group-open:rotate-180">
            <path strokeLinecap="round" strokeLinejoin="round" d="m6 9 6 6 6-6" />
          </svg>
        </summary>
        <div className="flex flex-col gap-scale-sm-3 pb-scale-sm-4">
          {links.map(([label, href]) => (
            <Link key={href} href={href} className="font-body text-[14px] leading-[20px] text-on-primary/80 transition-colors duration-150 hover:text-accent">
              {label}
            </Link>
          ))}
        </div>
      </details>
      <div className="hidden flex-col gap-scale-sm-3 md:flex">
        {links.map(([label, href]) => (
          <Link key={href} href={href} className="font-body text-[14px] leading-[20px] text-on-primary/80 transition-colors duration-150 hover:text-accent">
            {label}
          </Link>
        ))}
      </div>
    </div>
  );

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

        <div className="flex flex-col gap-scale-sm-3 md:hidden">
          {linkGroup("Quick Links", quickLinks)}
          {linkGroup("Products", productLinks)}
        </div>

        {/* Quick Links */}
        <div className="hidden flex-col gap-scale-sm-3 md:flex">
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
        <div className="hidden flex-col gap-scale-sm-3 md:flex">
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
