import type { Metadata } from "next";
import Image from "next/image";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Trade & Operations | O.E.C. – Congo Mineral Exportation and Trading",
  description:
    "O.E.C.'s six-step trade process: sourcing from five DRC hubs, assay testing, buyer verification in Kampala, export documentation, and international delivery.",
};

const PROCESS = [
  {
    step: "Step 1 · Sourcing",
    title: "Mineral Procurement",
    body: "Direct procurement from Luhihi, Kamituga, Bukavu, Lubumbashi, and Kolwezi.",
  },
  {
    step: "Step 2 · Assay",
    title: "Testing & Verification",
    body: "Purity and weight testing using gold-testing equipment, with client-witnessed inspection available.",
  },
  {
    step: "Step 3 · Consultation",
    title: "Buyer Verification",
    body: "In-person discussions and product verification at our Kampala international office.",
  },
  {
    step: "Step 4 · Compliance",
    title: "Export Documentation",
    body: "Preparation of required export documentation subject to applicable legal and regulatory frameworks.",
  },
  {
    step: "Step 5 · Allocation",
    title: "Wholesale Consolidation",
    body: "Supply coordination typically structured for quantities exceeding 200 kg.",
  },
  {
    step: "Step 6 · Delivery",
    title: "Logistics Coordination",
    body: "Where mutually agreed, coordinated transportation to the buyer's designated destination.",
  },
];

export default function TradeOperationsPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        {/* ── Hero ── */}
        <section className="relative bg-primary text-on-primary py-scale-lg-20 lg:py-scale-lg-28 border-b border-primary-container! overflow-hidden">
          <img
            src="/images/oec-drc-gold-mineral-trade-export-operations-hero.jpg"
            alt="O.E.C. DRC gold and mineral trade export operations"
            className="hero-bg-drift absolute inset-0 w-full h-full object-cover opacity-20"
          />
          <div className="relative max-w-7xl mx-auto px-scale-sm-6 lg:px-scale-md-8 flex flex-col gap-scale-sm-4 max-w-3xl">
            <span className="hero-rise kicker-gold tracking-widest" style={{ "--hero-delay": "40ms" } as React.CSSProperties}>
              Global Logistics &amp; Sourcing
            </span>
            <h1
              className="hero-rise font-headline font-bold! text-[28px] leading-[36px] lg:text-[44px] lg:leading-[52px] text-on-primary!"
              style={{ "--hero-delay": "110ms" } as React.CSSProperties}
            >
              Connecting African Mineral Resources to Global Markets.
            </h1>
            <p className="hero-rise para-text-1 text-on-primary/85!" style={{ "--hero-delay": "180ms" } as React.CSSProperties}>
              Structured sourcing across five DRC operational hubs, quality verification with dedicated testing equipment, and coordinated international export delivery.
            </p>
          </div>
        </section>

        {/* ── Sourcing Visual ── */}
        <section className="bg-surface-container-low py-scale-lg-20 border-b border-outline-variant!">
          <div className="max-w-7xl mx-auto px-scale-sm-6 lg:px-scale-md-8 grid grid-cols-1 lg:grid-cols-12 gap-scale-md-12 items-center">
            <div className="reveal-left lg:col-span-6">
              <div className="group rounded-md overflow-hidden border border-outline-variant!">
                <img
                  src="/images/oec-drc-mineral-processing-industrial-equipment.png"
                  alt="O.E.C. industrial equipment for DRC mineral sourcing and processing"
                  className="w-full aspect-[4/3] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
            </div>
            <div className="reveal-right lg:col-span-6 flex flex-col gap-scale-sm-5">
              <span className="kicker">Sourcing &amp; Procurement</span>
              <h2>Direct DRC Procurement Network</h2>
              <p className="para-text-2">
                Our sourcing operations span Bukavu, Kamituga, Lubumbashi, Luhihi, and Kolwezi. At our Luhihi operation, we report receiving approximately 7.5 kg of gold per day, enabling reliable wholesale supply coordination for orders exceeding 200 kg.
              </p>
              <p className="para-text-2">
                Every consignment undergoes documentation checks and weight verification prior to international transit.
              </p>
            </div>
          </div>
        </section>

        {/* ── People & Sourcing ── */}
        <section className="bg-surface py-scale-lg-20 border-b border-outline-variant!">
          <div className="max-w-7xl mx-auto px-scale-sm-6 lg:px-scale-md-8 grid grid-cols-1 lg:grid-cols-12 gap-scale-md-12 items-center">
            <div className="reveal-left lg:col-span-6 flex flex-col gap-scale-sm-5">
              <span className="kicker">People &amp; Partnerships</span>
              <h2>People Behind the Mineral Supply Chain</h2>
              <p className="para-text-2">
                Mineral sourcing depends on the people who handle materials, review samples, and prepare consignments at each stage. O.E.C. coordinates with suppliers across its DRC hubs and verifies consignments before they move into international trade.
              </p>
              <p className="para-text-2">
                Clear communication and careful coordination help connect local sourcing with documentation, buyer verification, and export logistics.
              </p>
            </div>
            <div className="reveal-right lg:col-span-6">
              <figure className="group rounded-md overflow-hidden border border-outline-variant!">
                <div className="relative aspect-[4/3]">
                  <Image
                    src="/images/oec-partner-local-suppliers.png"
                    alt="Workers reviewing mineral samples at a processing facility"
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                {/* <figcaption className="bg-surface-container-low px-scale-sm-4 py-scale-sm-3 para-text-3">
                  Mineral handling and sample review at a processing facility.
                </figcaption> */}
              </figure>
            </div>
          </div>
        </section>

        {/* ── Map & Markets ── */}
        <section className="bg-surface py-scale-lg-20">
          <div className="max-w-7xl mx-auto px-scale-sm-6 lg:px-scale-md-8 grid grid-cols-1 lg:grid-cols-12 gap-scale-md-12 items-center">
            <div className="lg:col-span-6 flex flex-col gap-scale-sm-6">
              <span className="kicker">Regional Footprint</span>
              <h2>Operational Locations &amp; Export Markets</h2>
              <p className="para-text-2">
                O.E.C. operates across key mining and trading corridors in the Democratic Republic of the Congo, anchored by our international client office in Kampala, Uganda.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 items-stretch gap-scale-sm-4">
                {[
                  { label: "DRC Operational Hubs", value: "Bukavu · Kamituga · Lubumbashi · Luhihi · Kolwezi" },
                  { label: "Luhihi Daily Intake", value: "Approx. 7.5 kg gold per day" },
                  { label: "Primary Export Markets", value: "Kampala (Uganda) · Bujumbura (Burundi) · Nigeria" },
                  { label: "Global Buyer Reach", value: "Canada · Algeria · 15+ Wholesale Buyers / Year" },
                ].map((item) => (
                  <article key={item.label} className="card-action h-full min-h-[112px] border-l-2 border-l-accent! p-scale-sm-5 flex flex-col gap-scale-sm-2">
                    <span className="kicker">{item.label}</span>
                    <p className="font-body font-medium text-[14px] leading-[21px] text-deep-navy mt-auto tabular-nums">{item.value}</p>
                  </article>
                ))}
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="rounded-md overflow-hidden border border-outline-variant!">
                <img
                  src="/images/oec-drc-east-africa-mineral-trade-corridor.png"
                  alt="O.E.C. Central and East Africa mineral trade corridor"
                  className="w-full aspect-video object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ── Six-Step Process ── */}
        <section className="bg-surface-container-low py-scale-lg-20 border-y border-outline-variant!">
          <div className="max-w-7xl mx-auto px-scale-sm-6 lg:px-scale-md-8 flex flex-col gap-scale-md-12">
            <div className="max-w-2xl flex flex-col gap-scale-sm-2">
              <span className="kicker">End-to-End Execution</span>
              <h2>Our Six-Step Trade Process</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-scale-sm-6">
              {PROCESS.map((step, index) => (
                <article
                  key={step.step}
                  className="card-action h-full min-h-[172px] border-t-2 border-t-accent! p-scale-sm-6 flex flex-col gap-scale-sm-3"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="kicker">{step.step}</span>
                    <span aria-hidden="true" className="font-headline font-semibold text-[18px] leading-6 text-accent-text/70 tabular-nums">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="font-title! font-semibold text-[16px]! leading-[24px]! text-deep-navy!">{step.title}</h3>
                  <p className="para-text-3">{step.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="bg-surface py-scale-lg-20">
          <div className="max-w-7xl mx-auto px-scale-sm-6 lg:px-scale-md-8 grid grid-cols-1 lg:grid-cols-12 gap-scale-md-12 items-center">
            <div className="lg:col-span-6">
              <img
                src="/images/oec-drc-mineral-processing-equipment.png"
                alt="O.E.C. mineral processing equipment supporting compliant export"
                className="w-full aspect-video object-cover rounded-md border border-outline-variant!"
              />
            </div>
            <div className="lg:col-span-6 flex flex-col gap-scale-sm-5">
              <span className="kicker">Quality &amp; Logistics</span>
              <h2>Transparent Export Coordination</h2>
              <p className="para-text-2">
                Every transaction is supported by clear communication, verifiable testing, and coordinated logistics. Contact our team to discuss your procurement schedule or arrange a meeting in Kampala.
              </p>
              <Link href="/contact" className="btn-secondary self-start">
                Coordinate With Our Trade Desk
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
