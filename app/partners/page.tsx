"use client";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import {
  FileCheckIcon,
  GlobeIcon,
  HandshakeIcon,
  MapPinIcon,
  MessageCircleIcon,
  ShieldIcon,
  TargetIcon,
  TrendingUpIcon,
} from "@/app/components/icons";
import { useState } from "react";

const partnershipOpportunities = [
  {
    title: "Wholesale Buyers",
    Icon: TargetIcon,
    description:
      "Direct gold and mineral supply coordination for international institutional buyers and refineries, typically structured for orders exceeding 200 kg.",
  },
  {
    title: "Mineral Suppliers",
    Icon: MapPinIcon,
    description:
      "Cooperative procurement across DRC mining areas including Bukavu, Kamituga, Luhihi, Lubumbashi, and Kolwezi.",
  },
  {
    title: "International Trading Partners",
    Icon: GlobeIcon,
    description:
      "Cross-border commercial representation and trade facilitation across Uganda, Burundi, Nigeria, Canada, Algeria, and global hubs.",
  },
  {
    title: "Strategic Business Collaborators",
    Icon: ShieldIcon,
    description:
      "Joint commercial initiatives and investment partnerships aligned with our leadership's international business network.",
  },
];

const processSteps = [
  {
    step: "Step 1",
    Icon: FileCheckIcon,
    title: "Submit an Enquiry",
    description: "Share your company profile and partnership focus.",
  },
  {
    step: "Step 2",
    Icon: MessageCircleIcon,
    title: "Initial Communication",
    description: "Direct consultation with our Kampala trade desk.",
  },
  {
    step: "Step 3",
    Icon: ShieldIcon,
    title: "Business Verification",
    description: "Mutual corporate due diligence and compliance review.",
  },
  {
    step: "Step 4",
    Icon: TrendingUpIcon,
    title: "Commercial Discussions",
    description: "Alignment on volumes, testing, and delivery terms.",
  },
  {
    step: "Step 5",
    Icon: HandshakeIcon,
    title: "Agreement & Execution",
    description: "Formal agreement and coordinated export logistics.",
  },
];

export default function PartnersPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="bg-surface text-on-surface font-body antialiased min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">

        {/* Hero */}
        <section className="relative bg-primary text-on-primary py-scale-lg-20 lg:py-scale-lg-28 border-b border-primary-container! overflow-hidden">
          <img
            src="/images/oec-global-mineral-trading-partnership-executives.jpg"
            alt="O.E.C. international mineral trading and commodities executives meeting"
            className="hero-bg-drift absolute inset-0 w-full h-full object-cover opacity-30"
          />
          <div className="relative section-container flex flex-col gap-scale-sm-4 max-w-3xl">
            <span className="hero-rise kicker-gold" style={{ "--hero-delay": "40ms" } as React.CSSProperties}>
              Global Cooperation
            </span>
            <h1 className="hero-rise h1 text-on-primary!" style={{ "--hero-delay": "110ms" } as React.CSSProperties}>
              Building Strong Global Partnerships.
            </h1>
            <p className="hero-rise para-text-1 text-on-primary/85!" style={{ "--hero-delay": "180ms" } as React.CSSProperties}>
              O.E.C. establishes direct, long-term commercial relationships with international wholesale buyers,
              mineral suppliers, and strategic trading partners.
            </p>
          </div>
        </section>

        {/* Partnership Introduction — Image + Copy */}
        <section className="bg-surface-container-low py-scale-lg-20 border-b border-outline-variant!">
          <div className="section-container grid grid-cols-1 lg:grid-cols-12 gap-scale-md-12 items-center">
            <div className="reveal-left lg:col-span-6">
              <div className="group rounded-md overflow-hidden border border-outline-variant!">
                <img
                  src="/images/oec-global-mineral-trading-partnership-team.png"
                  alt="O.E.C. partnership team collaborating on global mineral trade"
                  className="w-full aspect-[4/3] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
            </div>
            <div className="reveal-right lg:col-span-6 flex flex-col gap-scale-sm-5">
              <span className="kicker">Direct Trade Relationships</span>
              <h2 className="h2 text-primary">Why Partner With O.E.C.</h2>
              <p className="para-text-2 text-on-surface-variant">
                Since 2007, O.E.C. has built enduring commercial ties across the Democratic Republic of the
                Congo—including industry relationships established in Kamituga—and serves at least 15
                international wholesale buyers annually across Uganda, Burundi, Nigeria, Canada, and Algeria.
              </p>
              <p className="para-text-2 text-on-surface-variant">
                We invite prospective partners to meet our leadership at our Kampala international office to
                review documentation, witness product testing, and structure transparent supply agreements.
              </p>
            </div>
          </div>
        </section>

        {/* Partnership Opportunities */}
        <section className="bg-surface py-scale-lg-20">
          <div className="section-container flex flex-col gap-scale-md-12">
            <div className="max-w-2xl flex flex-col gap-scale-sm-2">
              <span className="kicker">Collaboration Models</span>
              <h2 className="h2 text-primary">Partnership Opportunities</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 items-stretch gap-scale-sm-5 lg:gap-scale-sm-6">
              {partnershipOpportunities.map((item) => (
                <article
                  key={item.title}
                  className="card-action h-full min-h-[250px] border-t-2 border-t-accent! p-scale-md-8 flex flex-col items-start gap-scale-sm-4"
                >
                  <span aria-hidden="true" className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent-text">
                    <item.Icon className="w-5 h-5" />
                  </span>
                  <h3 className="font-headline font-semibold text-[22px]! leading-[30px]! text-primary">
                    {item.title}
                  </h3>
                  <p className="para-text-2 flex-1 text-on-surface-variant">{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Partnership Process */}
        <section className="bg-surface-container-low py-scale-lg-20 border-y border-outline-variant!">
          <div className="section-container flex flex-col gap-scale-md-10">
            <div className="max-w-2xl flex flex-col gap-scale-sm-2">
              <span className="kicker">From Introduction to Execution</span>
              <h2 className="h2 text-primary">Our Partnership Process</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 items-stretch gap-scale-sm-5">
              {processSteps.map((s) => (
                <article
                  key={s.step}
                  className="card-action h-full min-h-[220px] border-t-2 border-t-accent! p-scale-sm-6 flex flex-col gap-scale-sm-4"
                >
                  <div className="flex items-center justify-between gap-scale-sm-2">
                    <span className="kicker">{s.step}</span>
                    <span aria-hidden="true" className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent-text">
                      <s.Icon className="w-5 h-5" />
                    </span>
                  </div>
                  <h3 className="font-title! font-semibold text-[14px]! leading-[20px]! text-primary">
                    {s.title}
                  </h3>
                  <p className="para-text-4 flex-1 text-on-surface-variant">{s.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Partnership Enquiry Form */}
        <section id="partnership-form" className="bg-surface py-scale-lg-20">
          <div className="max-w-4xl mx-auto px-scale-sm-6 lg:px-scale-md-8">
            <div className="bg-surface-container-low border border-outline-variant! rounded-md p-scale-md-8 lg:p-scale-md-12 flex flex-col gap-scale-md-8">
              <div className="flex flex-col gap-scale-sm-2">
                <span className="kicker">Partner With Us</span>
                <h2 className="h2 text-primary">Partnership Enquiry Form</h2>
                <p className="para-text-2 text-on-surface-variant">
                  Let&apos;s explore new business opportunities together.
                </p>
              </div>

              {submitted ? (
                <div className="p-scale-sm-6 bg-surface border border-outline-variant! rounded-md text-center">
                  <p className="para-text-2 text-primary! font-semibold!">
                    Thank you. Your partnership enquiry has been recorded.
                  </p>
                </div>
              ) : (
                <form
                  className="grid grid-cols-1 md:grid-cols-2 gap-scale-sm-6"
                  onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
                >
                  {[
                    { label: "Full Name *", type: "text", required: true, placeholder: "Your full name" },
                    { label: "Company Name *", type: "text", required: true, placeholder: "Company or organization" },
                    { label: "Country *", type: "text", required: true, placeholder: "Country of operation" },
                    { label: "Business Email *", type: "email", required: true, placeholder: "partner@company.com" },
                    { label: "Contact Number *", type: "tel", required: true, placeholder: "+256 ..." },
                  ].map((f) => (
                    <label key={f.label} className="flex flex-col gap-scale-sm-1">
                      <span className="font-label font-semibold text-[14px] leading-[20px] text-primary">
                        {f.label}
                      </span>
                      <input
                        type={f.type}
                        required={f.required}
                        placeholder={f.placeholder}
                        className="w-full rounded border border-outline-variant! bg-surface px-scale-sm-4 py-scale-sm-2 para-text-3 text-on-surface focus:border-primary! focus:ring-1 focus:ring-primary outline-none"
                      />
                    </label>
                  ))}

                  <label className="flex flex-col gap-scale-sm-1">
                    <span className="font-label font-semibold text-[14px] leading-[20px] text-primary">
                      Partnership Type
                    </span>
                    <select className="w-full rounded border border-outline-variant! bg-surface px-scale-sm-4 py-scale-sm-2 para-text-3 text-on-surface focus:border-primary! focus:ring-1 focus:ring-primary outline-none">
                      <option>Wholesale Buyer</option>
                      <option>Mineral Supplier</option>
                      <option>International Trading Partner</option>
                      <option>Strategic Business Collaborator</option>
                    </select>
                  </label>

                  <label className="md:col-span-2 flex flex-col gap-scale-sm-1">
                    <span className="font-label font-semibold text-[14px] leading-[20px] text-primary">
                      Message
                    </span>
                    <textarea
                      rows={4}
                      placeholder="Outline your proposed partnership scope and objectives..."
                      className="w-full rounded border border-outline-variant! bg-surface px-scale-sm-4 py-scale-sm-2 para-text-3 text-on-surface focus:border-primary! focus:ring-1 focus:ring-primary outline-none resize-none"
                    />
                  </label>

                  <div className="md:col-span-2 pt-scale-sm-2">
                    <button type="submit" className="btn-secondary">
                      Submit Partnership Enquiry
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}
