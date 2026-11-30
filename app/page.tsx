import type { Metadata } from "next";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Link from "next/link";

export const metadata: Metadata = {
  title: "O.E.C. – Congo Mineral Exportation and Trading | Home",
  description:
    "Connecting African Mineral Resources to Global Markets. O.E.C. specializes in sourcing, verifying, and exporting gold and strategic minerals from the DRC.",
};

const PRODUCTS = [
  {
    kicker: "995 · 999 · 999.9 Purity",
    title: "Refined Gold Bars",
    body: "Available in 1 kg, 12.5 kg, and 100 kg bar weights, subject to formal assay verification.",
    href: "/products/refined-gold-bars",
    img: "/images/oec-drc-refined-gold-bullion-bar-1.png",
    alt: "O.E.C. refined DRC gold bullion bars",
  },
  {
    kicker: "DRC Sourced",
    title: "Raw Gold Bars",
    body: "Unrefined gold bars sourced from our DRC mining hubs and tested prior to export.",
    href: "/products/raw-gold-bars",
    img: "/images/oec-drc-raw-gold-bullion-bar-1.jpg",
    alt: "O.E.C. raw gold bars sourced in the DRC",
  },
  {
    kicker: "Alluvial & Assay Tested",
    title: "Gold Powder & Dust",
    body: "Granular gold dust and powder prepared for international refineries and wholesale buyers.",
    href: "/products/gold-dust-powder",
    img: "/images/oec-drc-gold-dust-powder-1.png",
    alt: "O.E.C. Congolese gold dust and gold powder",
  },
  {
    kicker: "Strategic Mineral",
    title: "Coltan",
    body: "Industrial coltan ore sourced across Eastern DRC for verified global industrial supply chains.",
    href: "/products/coltan",
    img: "/images/oec-congo-coltan-mineral-ore-1.png",
    alt: "O.E.C. coltan mineral ore from the DRC",
  },
  {
    kicker: "Mineral Resources",
    title: "Black Stone & Other Minerals",
    body: "Black stone and complementary Congolese mineral resources coordinated for qualified export.",
    href: "/products/black-stone",
    img: "/images/oec-congo-black-stone-mineral-specimen-1.jpg",
    alt: "O.E.C. Congolese black stone mineral specimen",
  },
];

const CAPABILITIES = [
  {
    icon: (
      <svg className="w-7 h-7 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 6.75V15m6-6v8.25m.503 3.498l4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 00-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0z" />
      </svg>
    ),
    title: "Sourcing Network",
    body: "Direct presence across Bukavu, Kamituga, Lubumbashi, Luhihi, and Kolwezi.",
  },
  {
    icon: (
      <svg className="w-7 h-7 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Product Inspection",
    body: "On-site gold-testing equipment with client-witnessed verification available.",
  },
  {
    icon: (
      <svg className="w-7 h-7 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" />
      </svg>
    ),
    title: "Buyer Communication",
    body: "Direct executive coordination from our Kampala international office.",
  },
  {
    icon: (
      <svg className="w-7 h-7 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
      </svg>
    ),
    title: "Export Coordination",
    body: "Complete export documentation and destination logistics subject to regulations.",
  },
  {
    icon: (
      <svg className="w-7 h-7 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 01-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 011.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 00-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 01-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 00-3.375-3.375h-1.5a1.125 1.125 0 01-1.125-1.125v-1.5a3.375 3.375 0 00-3.375-3.375H9.75" />
      </svg>
    ),
    title: "Global Partnerships",
    body: "Long-term relationships with wholesalers, refineries, and trading houses.",
  },
];

const FAQS = [
  {
    q: "1. When and where was O.E.C. established?",
    a: "O.E.C. (Congo Mineral Exportation and Trading) was founded in 2007 in Bukavu, Democratic Republic of the Congo, by Mr. Christian Kamili Byashara.",
  },
  {
    q: "2. Which minerals and gold products does O.E.C. supply?",
    a: "We deal in refined gold bars (995, 999, and 999.9 purities), raw gold bars, gold dust and gold powder, coltan, black stone, and other mineral resources.",
  },
  {
    q: "3. What gold bar weights are available?",
    a: "Our gold bars are available in 1 kg, 12.5 kg, and 100 kg sizes, subject to formal verification and commercial confirmation.",
  },
  {
    q: "4. Where are O.E.C.'s operational hubs in the DRC?",
    a: "Our operational locations across the Democratic Republic of the Congo include Bukavu, Kamituga, Lubumbashi, Luhihi, and Kolwezi.",
  },
  {
    q: "5. What is your minimum wholesale supply volume?",
    a: "We generally arrange wholesale supplies when quantities exceed 200 kg, depending on the specific product and verified availability.",
  },
  {
    q: "6. How does O.E.C. verify gold purity and quality?",
    a: "We use dedicated gold-testing equipment to verify product quality and purity. Testing can also be conducted in the presence of clients at our facilities.",
  },
  {
    q: "7. Can international buyers visit an O.E.C. office in person?",
    a: "Yes. Prospective buyers and international partners are welcome to visit our international office in Kampala, Uganda to discuss business and verify available products.",
  },
  {
    q: "8. Which international export markets do you serve?",
    a: "Our main export markets include Kampala (Uganda), Bujumbura (Burundi), and Nigeria, and we serve at least 15 wholesale buyers annually including clients from Canada and Algeria.",
  },
];

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        {/* ── Hero ── */}
        <section data-hero className="relative bg-primary text-on-primary overflow-hidden">
          <img
            src="/images/oec-drc-refined-gold-bullion-export-hero.jpg"
            alt="O.E.C. refined DRC gold bullion prepared for international export"
            className="hero-bg-drift absolute inset-0 w-full h-full object-cover opacity-35"
          />
          <div className="relative max-w-7xl mx-auto px-scale-sm-6 lg:px-scale-md-8 pb-scale-lg-24 lg:pb-scale-lg-40 pt-scale-lg-40 sm:pt-scale-lg-50 lg:pt-scale-lg-60 grid grid-cols-1 lg:grid-cols-12 gap-scale-md-12 items-center">
            <div className="lg:col-span-8 flex flex-col gap-scale-sm-6">
              <span
                className="hero-rise kicker-gold tracking-widest"
                style={{ "--hero-delay": "40ms" } as React.CSSProperties}
              >
                Established 2007 · Democratic Republic of the Congo &amp; Kampala
              </span>
              <h1
                className="hero-rise font-headline font-bold! text-[32px]! leading-[40px]! tracking-[-0.25px]! lg:text-[56px]! lg:leading-[64px]! lg:tracking-[-0.5px]! text-on-primary! text-balance"
                style={{ "--hero-delay": "110ms" } as React.CSSProperties}
              >
                Connecting African Mineral Resources to Global Markets.
              </h1>
              <p
                className="hero-rise para-text-1 text-on-primary/85! max-w-2xl text-pretty"
                style={{ "--hero-delay": "180ms" } as React.CSSProperties}
              >
                Your connection to gold and mineral trading opportunities through professional sourcing, verification, and international trade coordination.
              </p>
              <div
                className="hero-rise flex flex-wrap items-center gap-scale-sm-4 pt-scale-sm-2"
                style={{ "--hero-delay": "250ms" } as React.CSSProperties}
              >
                <Link href="/products" className="btn-primary">
                  Explore Our Products
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </Link>
                <Link href="/contact" className="btn-ghost-dark">
                  Contact Our Team
                </Link>
              </div>
            </div>

            {/* Stats Card */}
            <div
              className="hero-rise lg:col-span-4 bg-primary-container/90 border border-accent/30! rounded-md p-scale-sm-6 flex flex-col gap-scale-sm-5 backdrop-blur-xs"
              style={{ "--hero-delay": "220ms" } as React.CSSProperties}
            >
              <div className="border-b border-on-primary/15! pb-scale-sm-4">
                <span className="kicker-gold tracking-wider">Operational Footprint</span>
                <p className="font-headline font-semibold text-[22px] leading-[30px] text-on-primary mt-scale-sm-1">5 DRC Mining Hubs</p>
                <p className="para-text-3 text-on-primary/75! mt-scale-sm-1">Bukavu, Kamituga, Lubumbashi, Luhihi &amp; Kolwezi</p>
              </div>
              <div className="border-b border-on-primary/15! pb-scale-sm-4">
                <span className="kicker-gold tracking-wider">Wholesale Supply</span>
                <p className="font-headline font-semibold text-[22px] leading-[30px] text-on-primary mt-scale-sm-1 tabular-nums">200 kg+ Orders</p>
                <p className="para-text-3 text-on-primary/75! mt-scale-sm-1 tabular-nums">Serving 15+ wholesale buyers annually</p>
              </div>
              <div>
                <span className="kicker-gold tracking-wider">International Office</span>
                <p className="font-headline font-semibold text-[22px] leading-[30px] text-on-primary mt-scale-sm-1">Kampala, Uganda</p>
                <p className="para-text-3 text-on-primary/75! mt-scale-sm-1">In-person verification &amp; buyer consultations</p>
              </div>
            </div>
          </div>
        </section>

        {/* ── Company Intro ── */}
        <section className="bg-surface py-scale-lg-20 lg:py-scale-lg-24">
          <div className="max-w-7xl mx-auto px-scale-sm-6 lg:px-scale-md-8 grid grid-cols-1 lg:grid-cols-12 gap-scale-md-12 items-center">
            <div className="reveal-left lg:col-span-6 flex flex-col gap-scale-sm-5">
              <span className="kicker">About O.E.C.</span>
              <h2 className="text-balance">Your Partner in Mineral Trading.</h2>
              <h4 className="text-deep-navy!">
                Founded by Christian Kamili Byashara
              </h4>
              <p className="para-text-2">
                Established in 2007 in Bukavu, O.E.C. (Congo Mineral Exportation and Trading) specializes in sourcing, verifying, and exporting gold and strategic minerals from across the Democratic Republic of the Congo.
              </p>
              <p className="para-text-2">
                Beginning in the Luhihi mining area and the village of Rambo in Kalonge before expanding to Kamituga in 2010, our enterprise connects Congolese mineral suppliers with qualified international buyers across Uganda, Burundi, Nigeria, Canada, Algeria, and global markets.
              </p>
              <Link href="/about" className="group inline-flex items-center gap-scale-sm-2 font-label font-semibold text-[14px] leading-[20px] tracking-[0.2px] text-deep-navy hover:text-accent-text transition-colors duration-150">
                Discover Our Company &amp; History
                <svg className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </Link>
            </div>
            <div className="reveal-right lg:col-span-6">
              <div className="group rounded-md overflow-hidden border border-outline-variant!">
                <img
                  src="/images/oec-congo-mineral-trading-business-team-meeting.png"
                  alt="O.E.C. mineral trading team reviewing export documents"
                  className="w-full aspect-[4/3] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ── Featured Products ── */}
        <section className="bg-surface-container-low py-scale-lg-20 lg:py-scale-lg-24 border-y border-outline-variant!">
          <div className="max-w-7xl mx-auto px-scale-sm-6 lg:px-scale-md-8 flex flex-col gap-scale-md-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-scale-sm-6">
              <div className="flex flex-col gap-scale-sm-2 max-w-2xl">
                <span className="kicker">Commodities Catalogue</span>
                <h2>Featured Mineral Products</h2>
                <p className="para-text-2">
                  Verified gold and mineral resources prepared for wholesale international trade, subject to testing and confirmation.
                </p>
              </div>
              <Link href="/products" className="inline-flex items-center gap-scale-sm-2 font-label font-semibold text-[14px] leading-[20px] tracking-[0.2px] text-deep-navy hover:text-accent-text transition-colors duration-150 shrink-0">
                View Full Catalogue
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-scale-sm-6 items-stretch">
              {PRODUCTS.map((p) => (
                <article key={p.href} className="card-action group">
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
                      <Link href={p.href} className="group/link inline-flex min-h-10 items-center justify-start gap-scale-sm-2 font-label font-semibold text-[12px] leading-[16px] uppercase tracking-[1px] text-primary transition-colors duration-150 hover:text-accent-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
                        View Details
                        <svg className="w-4 h-4 transition-transform duration-200 group-hover/link:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                        </svg>
                      </Link>
                    </footer>
                  </div>
                </article>
              ))}

              {/* CTA card */}
              <div className="bg-primary text-on-primary rounded-md p-scale-md-8 flex flex-col justify-between gap-scale-sm-6">
                <div className="flex flex-col gap-scale-sm-3">
                  <span className="kicker-gold">Custom Procurement</span>
                  <h3 className="text-on-primary!">Wholesale Supply Over 200 kg</h3>
                  <p className="para-text-3 text-on-primary/80!">
                    Discuss volume requirements, testing protocols, and delivery terms directly with our Kampala and DRC trade desk.
                  </p>
                </div>
                <Link href="/contact" className="btn-primary">
                  Request an Enquiry
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ── Why OEC ── */}
        <section className="bg-surface py-scale-lg-20 lg:py-scale-lg-24">
          <div className="max-w-7xl mx-auto px-scale-sm-6 lg:px-scale-md-8 flex flex-col gap-scale-md-10">
            <div className="max-w-2xl flex flex-col gap-scale-sm-2">
              <span className="kicker">Our Capabilities</span>
              <h2>Why Partner With O.E.C.</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 items-stretch gap-scale-sm-5 lg:gap-scale-sm-6">
              {CAPABILITIES.map((c) => (
                <article key={c.title} className="card-action h-full min-h-[220px] border-t-2 border-t-accent! p-scale-sm-6 flex flex-col items-start gap-scale-sm-3">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent-text" aria-hidden="true">
                    {c.icon}
                  </div>
                  <h3 className="font-title! font-semibold text-[16px]! leading-[24px]! text-deep-navy!">{c.title}</h3>
                  <p className="para-text-3 flex-1">{c.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── Global Trade ── */}
        <section className="bg-primary text-on-primary py-scale-lg-20 lg:py-scale-lg-24">
          <div className="max-w-7xl mx-auto px-scale-sm-6 lg:px-scale-md-8 grid grid-cols-1 lg:grid-cols-12 gap-scale-md-12 items-center">
            <div className="reveal-left lg:col-span-5 flex flex-col gap-scale-sm-5">
              <span className="kicker-gold">Global Reach</span>
              <h2 className="text-on-primary!">Global Trade &amp; Operations</h2>
              <p className="para-text-2 text-on-primary/80!">
                From our DRC mining hubs—including Luhihi reporting approximately 7.5 kg of gold per day—we coordinate exports to Kampala, Bujumbura, Nigeria, Canada, Algeria, and international destinations.
              </p>
              <Link href="/trade-operations" className="btn-primary self-start mt-scale-sm-2">
                Explore Trade &amp; Operations
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </Link>
            </div>
            <div className="reveal-right lg:col-span-7">
              <div className="group rounded-md overflow-hidden border border-accent/30!">
                <img
                  src="/images/oec-drc-east-africa-mineral-trade-corridor.png"
                  alt="O.E.C. mineral trade corridor across the DRC and East Africa"
                  className="w-full aspect-video object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ── FAQ ── */}
        <section className="bg-surface py-scale-lg-20 lg:py-scale-lg-24 border-b border-outline-variant!">
          <div className="max-w-7xl mx-auto px-scale-sm-6 lg:px-scale-md-8 flex flex-col gap-scale-md-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-scale-sm-6">
              <div className="flex flex-col gap-scale-sm-2 max-w-2xl">
                <span className="kicker">Buyer Information</span>
                <h2>Frequently Asked Questions</h2>
                <p className="para-text-2">
                  Key answers regarding our Congolese sourcing operations, gold purities, verification procedures, and export coordination.
                </p>
              </div>
              <Link href="/faqs" className="btn-secondary shrink-0">
                View All FAQs
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </Link>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-scale-sm-4">
              {FAQS.map((faq, i) => (
                <details key={i} className="group card-flat p-scale-sm-5">
                  <summary className="flex items-center justify-between gap-scale-sm-4 cursor-pointer list-none font-title font-semibold text-[16px] leading-[24px] text-deep-navy">
                    <span>{faq.q}</span>
                    <svg className="w-5 h-5 text-accent-text shrink-0 group-open:rotate-180 transition-transform duration-150" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                    </svg>
                  </summary>
                  <p className="para-text-3 mt-scale-sm-3 pt-scale-sm-3 border-t border-outline-variant!">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA Banner ── */}
        <section className="bg-surface-container-low py-scale-lg-20 lg:py-scale-lg-24">
          <div className="max-w-4xl mx-auto px-scale-sm-6 lg:px-scale-md-8 text-center flex flex-col items-center gap-scale-sm-6">
            <span className="kicker">International Cooperation</span>
            <h2 className="text-balance">Let&apos;s Build a Global Trade Partnership.</h2>
            <p className="para-text-1 max-w-2xl text-pretty">
              We welcome wholesale buyers, mineral suppliers, and strategic business partners to connect with our team or visit our Kampala international office.
            </p>
            <div className="flex flex-wrap justify-center gap-scale-sm-4 pt-scale-sm-2">
              <Link href="/contact" className="btn-secondary">Contact O.E.C.</Link>
              <Link href="/partners" className="btn-outline">Partnership Opportunities</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
