import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Products | O.E.C. – Congo Mineral Exportation and Trading",
  description:
    "Explore O.E.C.'s range of gold and mineral products: Refined Gold Bars, Raw Gold Bars, Gold Dust & Powder, Coltan, and Black Stone from the DRC.",
};

const PRODUCTS = [
  {
    kicker: "Purities: 995 · 999 · 999.9",
    title: "Refined Gold Bars",
    body: "Refined gold bullion bars available in 1 kg, 12.5 kg, and 100 kg sizes for international wholesale buyers.",
    href: "/products/refined-gold-bars",
    img: "/images/oec-drc-refined-gold-bullion-bar-1.png",
    alt: "Refined Gold Bars",
  },
  {
    kicker: "Unrefined Bullion",
    title: "Raw Gold",
    body: "Raw gold bars sourced from DRC mining regions including Luhihi and Kamituga, verified using gold-testing equipment.",
    href: "/products/raw-gold-bars",
    img: "/images/oec-drc-raw-gold-bullion-bar-1.jpg",
    alt: "Raw Gold Bars",
  },
  {
    kicker: "Alluvial Gold",
    title: "Gold Dust / Powder",
    body: "Natural gold dust and powder prepared for assay testing and wholesale export coordination above 200 kg.",
    href: "/products/gold-dust-powder",
    img: "/images/oec-drc-gold-dust-powder-1.png",
    alt: "Gold Dust and Powder",
  },
  {
    kicker: "Industrial Mineral",
    title: "Coltan",
    body: "Congolese coltan mineral ore procured from verified regional hubs with full export documentation.",
    href: "/products/coltan",
    img: "/images/oec-congo-coltan-mineral-ore-1.png",
    alt: "Coltan Ore",
  },
  {
    kicker: "Mineral Resource",
    title: "Black Stone",
    body: "Black stone mineral specimens sourced across our DRC operational network for industrial buyers.",
    href: "/products/black-stone",
    img: "/images/oec-congo-black-stone-mineral-specimen-1.jpg",
    alt: "Black Stone Mineral",
  },
  {
    kicker: "Custom Sourcing",
    title: "Other Minerals",
    body: "Additional Congolese mineral resources available upon commercial enquiry and specification verification.",
    href: "/contact",
    img: "/images/oec-drc-mineral-processing-equipment.png",
    alt: "Other Mineral Resources",
    ctaLabel: "Enquire for Availability",
  },
];

export default function ProductsPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        {/* ── Hero ── */}
        <section className="bg-primary text-on-primary py-scale-lg-20 lg:py-scale-lg-24 border-b border-primary-container!">
          <div className="max-w-7xl mx-auto px-scale-sm-6 lg:px-scale-md-8 flex flex-col gap-scale-sm-4 max-w-3xl">
            <span className="hero-rise kicker-gold tracking-widest" style={{ "--hero-delay": "40ms" } as React.CSSProperties}>
              Mineral Catalogue
            </span>
            <h1
              className="hero-rise font-headline font-bold! text-[28px] leading-[36px] lg:text-[44px] lg:leading-[52px] text-on-primary!"
              style={{ "--hero-delay": "110ms" } as React.CSSProperties}
            >
              Our Products
            </h1>
            <p className="hero-rise para-text-1 text-on-primary/80!" style={{ "--hero-delay": "180ms" } as React.CSSProperties}>
              Explore our range of gold and mineral products. All product availability and specifications are subject to formal verification and confirmation.
            </p>
          </div>
        </section>

        {/* ── Catalogue Grid ── */}
        <section className="bg-surface-container-low py-scale-lg-20">
          <div className="max-w-7xl mx-auto px-scale-sm-6 lg:px-scale-md-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-scale-md-8 items-stretch">
            {PRODUCTS.map((p) => (
              <article key={p.href + p.title} className="card-action group">
                <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-surface-container">
                  <img src={p.img} alt={p.alt} className="block w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]" />
                  <span className="absolute left-scale-sm-4 top-scale-sm-4 rounded-full bg-surface/95 px-scale-sm-3 py-scale-sm-1 font-label text-[11px] leading-[16px] font-semibold uppercase tracking-[0.5px] text-primary shadow-sm">
                    Verified Supply
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-scale-sm-5 lg:p-scale-sm-6">
                  <span className="kicker tabular-nums mb-scale-sm-2">{p.kicker}</span>
                  <h4 className="text-deep-navy!">{p.title}</h4>
                  <p className="para-text-3 mt-scale-sm-2 flex-1">{p.body}</p>
                  <footer className="mt-scale-sm-4 border-t border-outline-variant pt-scale-sm-3">
                    <Link href={p.href} className="group/link inline-flex min-h-10 items-center justify-start gap-scale-sm-2 font-label font-semibold text-[11px] sm:text-[11.5px] md:text-[12px] leading-[16px] uppercase tracking-[0.75px] md:tracking-[1px] text-primary transition-colors duration-150 hover:text-accent-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
                      {p.ctaLabel ?? "View Details"}
                      <svg className="w-4 h-4 transition-transform duration-200 group-hover/link:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                      </svg>
                    </Link>
                  </footer>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ── Enquiry CTA ── */}
        <section className="bg-surface py-scale-lg-20 border-t border-outline-variant!">
          <div className="max-w-4xl mx-auto px-scale-sm-6 lg:px-scale-md-8 text-center flex flex-col items-center gap-scale-sm-5">
            <h2>Looking for a Specific Mineral Product?</h2>
            <p className="para-text-2 max-w-xl">
              Submit your required specifications, purity, and volume to receive a direct response from our trade coordination team.
            </p>
            <Link href="/contact" className="btn-secondary">Send Your Enquiry</Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
