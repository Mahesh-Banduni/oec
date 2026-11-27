import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us | O.E.C. – Congo Mineral Exportation and Trading",
  description:
    "Founded in 2007 by Christian Kamili Byashara, O.E.C. connects Congolese mineral suppliers with international buyers across the DRC and from our Kampala, Uganda office.",
};

const TIMELINE = [
  {
    year: "2007",
    title: "Founded in Bukavu",
    body: "O.E.C. was established in Bukavu, DRC by Mr. Christian Kamili Byashara.",
  },
  {
    year: "Initial Operations",
    title: "Luhihi & Kalonge",
    body: "Operations commenced in the Luhihi mining area and the village of Rambo in Kalonge.",
  },
  {
    year: "2010",
    title: "Expansion to Kamituga",
    body: "Expanded operations to Kamituga and built commercial ties with UNELOR and industry players.",
  },
  {
    year: "Regional Network",
    title: "DRC & International Reach",
    body: "Active presence in Lubumbashi and Kolwezi alongside our Kampala international office.",
  },
];

const MVV = [
  {
    num: "01 · Purpose",
    title: "Our Mission",
    body: "To connect Congolese mineral suppliers with international buyers through transparent business relationships, reliable product verification, efficient communication, and coordinated export services.",
  },
  {
    num: "02 · Direction",
    title: "Our Vision",
    body: "To serve as a trusted international commodities partner recognized for direct sourcing integrity, client-witnessed assay verification, and dependable cross-border logistics.",
  },
  {
    num: "03 · Standards",
    title: "Our Values",
    body: "Transparency in every transaction, adherence to applicable legal and export documentation requirements, and long-term mutual respect with buyers and suppliers.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        {/* ── Page Hero ── */}
        <section className="relative bg-primary text-on-primary py-scale-lg-20 lg:py-scale-lg-28 border-b border-primary-container! overflow-hidden">
          <img
            src="/images/oec-drc-mineral-trading-congo-mining-landscape.jpg"
            alt="O.E.C. mineral trading operations in the eastern DRC mining landscape"
            className="absolute inset-0 w-full h-full object-cover opacity-30"
          />
          <div className="relative max-w-7xl mx-auto px-scale-sm-6 lg:px-scale-md-8 flex flex-col gap-scale-sm-4 max-w-3xl">
            <span className="kicker-gold tracking-widest">Corporate Profile</span>
            <h1 className="font-headline font-bold! text-[28px] leading-[36px] lg:text-[44px] lg:leading-[52px] text-on-primary!">
              About O.E.C.
            </h1>
            <p className="para-text-1 text-on-primary/85!">
              Discover our company, our journey, and our commitment to mineral trading.
            </p>
          </div>
        </section>

        {/* ── Company Overview ── */}
        <section className="bg-surface py-scale-lg-20">
          <div className="max-w-7xl mx-auto px-scale-sm-6 lg:px-scale-md-8 grid grid-cols-1 lg:grid-cols-12 gap-scale-md-12 items-center">
            <div className="lg:col-span-6 flex flex-col gap-scale-sm-5">
              <h2>Congolese Mineral Trading &amp; Export Enterprise</h2>
              <p className="para-text-2">
                O.E.C. (Congo Mineral Exportation and Trading) is a Congolese mineral trading and export enterprise specializing in gold and strategic minerals sourced from mining areas across the Democratic Republic of the Congo (DRC), including coltan, black stone, and other mineral resources.
              </p>
              <p className="para-text-2">
                Founded in 2007 in Bukavu, the company has steadily expanded its procurement footprint across Eastern and Southern DRC while establishing an international office in Kampala, Uganda to serve global buyers with direct consultation and product verification.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-scale-sm-4 pt-scale-sm-3 border-t border-outline-variant!">
                {[
                  { label: "Founded", value: "2007" },
                  { label: "Buyers", value: "15+ / yr" },
                  { label: "DRC Hubs", value: "5 Cities" },
                  { label: "Intl. Office", value: "Kampala" },
                ].map((stat) => (
                  <div key={stat.label}>
                    <span className="kicker">{stat.label}</span>
                    <p className="font-headline font-semibold text-[22px] leading-[30px] text-deep-navy mt-0.5 tabular-nums">
                      {stat.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="rounded-md overflow-hidden border border-outline-variant!">
                <img
                  src="/images/oec-congo-mineral-processing-facility.png"
                  alt="O.E.C. Congolese mineral processing and export facility"
                  className="w-full aspect-[4/3] object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ── Timeline ── */}
        <section className="bg-surface-container-low py-scale-lg-20 border-y border-outline-variant!">
          <div className="max-w-7xl mx-auto px-scale-sm-6 lg:px-scale-md-8 flex flex-col gap-scale-md-12">
            <div className="flex flex-col gap-scale-sm-2">
              <span className="kicker">Milestones</span>
              <h2>Our Journey</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-scale-sm-6">
              {TIMELINE.map((item) => (
                <div key={item.title} className="bg-surface border border-outline-variant! rounded-md p-scale-sm-6 flex flex-col gap-scale-sm-3">
                  <span className="font-headline font-semibold text-[28px] leading-[36px] text-accent-text tabular-nums">
                    {item.year}
                  </span>
                  <h3 className="font-title! font-semibold text-[16px]! leading-[24px]! text-deep-navy!">{item.title}</h3>
                  <p className="para-text-3">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Founder ── */}
        <section className="bg-surface py-scale-lg-20">
          <div className="max-w-7xl mx-auto px-scale-sm-6 lg:px-scale-md-8 grid grid-cols-1 lg:grid-cols-12 gap-scale-md-12 items-center">
            <div className="lg:col-span-4">
              <div className="rounded-md overflow-hidden border border-outline-variant! bg-surface-container-low">
                <img
                  src="/images/christian-kamili-byashara-oec-founder.png"
                  alt="Christian Kamili Byashara, founder of O.E.C. Congo Mineral Exportation and Trading"
                  className="w-full aspect-[3/4] object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-8 flex flex-col gap-scale-sm-5">
              <span className="kicker">Founder &amp; Leadership</span>
              <h2>Christian Kamili Byashara</h2>
              <p className="font-title font-semibold text-[16px] leading-[24px] text-on-surface-variant">
                Founder, O.E.C. – Congo Mineral Exportation and Trading
              </p>
              <p className="para-text-2">
                Mr. Christian Kamili Byashara founded O.E.C. in Bukavu with the objective of building a structured, transparent bridge between Congolese mineral producers and international wholesale buyers. In addition to leading O.E.C., he is involved in international investment and business initiatives including Dynance Global and Millennium Cooperation.
              </p>
              <blockquote className="border-l-2 border-accent! pl-scale-sm-5 py-scale-sm-1 font-headline font-semibold text-[22px] leading-[30px] text-deep-navy italic">
                &ldquo;Our commitment is to coordinate reliable product verification, transparent communication, and compliant export delivery for every international partner.&rdquo;
              </blockquote>
            </div>
          </div>
        </section>

        {/* ── Mission / Vision / Values ── */}
        <section className="bg-surface-container-low py-scale-lg-20 border-t border-outline-variant!">
          <div className="max-w-7xl mx-auto px-scale-sm-6 lg:px-scale-md-8 grid grid-cols-1 md:grid-cols-3 gap-scale-sm-6">
            {MVV.map((item) => (
              <article key={item.title} className="card-elevated p-scale-md-8 flex flex-col gap-scale-sm-3">
                <span className="kicker">{item.num}</span>
                <h3 className="text-deep-navy!">{item.title}</h3>
                <p className="para-text-2">{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="bg-primary text-on-primary py-scale-lg-20">
          <div className="max-w-4xl mx-auto px-scale-sm-6 lg:px-scale-md-8 text-center flex flex-col items-center gap-scale-sm-6">
            <h2 className="text-on-primary!">Build a Business Relationship With O.E.C.</h2>
            <p className="para-text-2 text-on-primary/80! max-w-2xl">
              Prospective buyers and partners are invited to visit our international office in Kampala, Uganda to discuss commercial terms and verify available products.
            </p>
            <Link href="/contact" className="btn-primary">Contact Our Team</Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
