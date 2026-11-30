"use client";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import Link from "next/link";
import { useState } from "react";

const faqCategories = [
  {
    id: "01",
    kicker: "01 · Company & Presence",
    heading: "Company Background & Operational Locations",
    items: [
      {
        question: "When and where was O.E.C. founded?",
        answer:
          "O.E.C. (Congo Mineral Exportation and Trading) was founded in 2007 in Bukavu, Democratic Republic of the Congo, by Mr. Christian Kamili Byashara. Initial operations began in the Luhihi mining area and the village of Rambo in Kalonge before expanding to Kamituga in 2010.",
      },
      {
        question: "Where are O.E.C.'s operational locations in the DRC?",
        answer:
          "Our operational locations in the Democratic Republic of the Congo include Bukavu, Kamituga, Lubumbashi, Luhihi, and Kolwezi. At our Luhihi operation, we report receiving approximately 7.5 kg of gold per day.",
      },
      {
        question: "Which international export markets does O.E.C. serve?",
        answer:
          "Our main export markets include Kampala (Uganda), Bujumbura (Burundi), and Nigeria. We serve at least 15 wholesale buyers annually, including clients from Canada, Algeria, and other international markets.",
      },
    ],
  },
  {
    id: "02",
    kicker: "02 · Commodities",
    heading: "Products, Purities & Wholesale Volumes",
    items: [
      {
        question: "What gold and mineral products does O.E.C. trade?",
        answer:
          "We deal in refined gold bars (purities of 995, 999, and 999.9), raw gold bars, gold dust and gold powder, coltan, black stone, and other mineral resources.",
      },
      {
        question: "What sizes are available for gold bars?",
        answer:
          "Our gold bars are available in 1 kg, 12.5 kg, and 100 kg sizes. All product availability and specifications are subject to formal verification and confirmation.",
      },
      {
        question: "What is the typical wholesale order quantity?",
        answer:
          "We generally arrange wholesale supplies when quantities exceed 200 kg, depending on the specific mineral product and verified availability.",
      },
    ],
  },
  {
    id: "03",
    kicker: "03 · Verification & Export",
    heading: "Quality Control, Kampala Office & Delivery",
    items: [
      {
        question: "How does O.E.C. test and verify product purity?",
        answer:
          "We use dedicated gold-testing equipment to verify the quality and purity of our products. Testing can also be conducted directly in the presence of clients when they visit our facilities.",
      },
      {
        question: "Can buyers visit O.E.C.'s international office in Kampala?",
        answer:
          "Yes. We welcome prospective buyers and international business partners to visit our international office in Kampala, Uganda to discuss business opportunities and verify available products.",
      },
      {
        question: "Does O.E.C. handle export documentation and delivery?",
        answer:
          "We maintain the necessary documentation for export transactions and related transportation arrangements, subject to applicable legal and regulatory requirements. Where mutually agreed, we coordinate delivery to the buyer's designated destination.",
      },
      {
        question: "How do I initiate a product quotation or partnership enquiry?",
        answer:
          "You may submit a quotation form on any product page, use our Contact Us form, or reach Mr. Christian Kamili Byashara directly by telephone or WhatsApp at +243 989 945 295 or +243 981 409 939.",
      },
    ],
  },
];

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="bg-surface-container-low border border-outline-variant! rounded-md overflow-hidden transition-colors duration-200 hover:border-accent/45!">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-scale-sm-4 cursor-pointer px-scale-sm-6 py-scale-sm-5 text-left"
        aria-expanded={open}
      >
        <span className="font-title font-semibold text-[16px] leading-[24px] text-primary">
          {question}
        </span>
        <span
          className="text-accent-text shrink-0 text-[20px] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ transform: open ? "rotate(180deg)" : "rotate(0deg)" }}
          aria-hidden="true"
        >
          ▾
        </span>
      </button>
      <div
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="px-scale-sm-6 pb-scale-sm-5 pt-scale-sm-3 border-t border-outline-variant!">
            <p className="para-text-2 text-on-surface-variant">{answer}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function FAQPage() {
  return (
    <div className="bg-surface text-on-surface font-body antialiased min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        {/* Hero */}
        <section className="relative bg-primary text-on-primary py-scale-lg-20 lg:py-scale-lg-24 border-b border-primary-container! overflow-hidden">
          <div
            className="hero-bg-drift absolute inset-0 opacity-20 bg-cover bg-center"
            style={{
              backgroundImage:
                "url('/images/oec-global-mineral-trading-partnership-team.png",
            }}
          />
          <div className="relative section-container flex flex-col gap-scale-sm-4 max-w-3xl">
            <span className="hero-rise kicker-gold" style={{ "--hero-delay": "40ms" } as React.CSSProperties}>
              Buyer & Partner Guide
            </span>
            <h1 className="hero-rise h1 text-on-primary!" style={{ "--hero-delay": "110ms" } as React.CSSProperties}>
              Frequently Asked Questions
            </h1>
            <p className="hero-rise para-text-1 text-on-primary/85!" style={{ "--hero-delay": "180ms" } as React.CSSProperties}>
              Detailed answers on O.E.C.&apos;s Congolese mineral sourcing,
              product specifications, testing procedures, and international
              export coordination.
            </p>
          </div>
        </section>

        {/* FAQ Sections */}
        <section className="bg-surface py-scale-lg-20">
          <div className="max-w-5xl mx-auto px-scale-sm-6 lg:px-scale-md-8 flex flex-col gap-scale-lg-16">
            {faqCategories.map((cat) => (
              <div key={cat.id} className="flex flex-col gap-scale-sm-6">
                {/* Category Header */}
                <div className="border-b border-outline-variant! pb-scale-sm-3">
                  <span className="kicker">{cat.kicker}</span>
                  <h2 className="h2 text-primary mt-scale-sm-1">{cat.heading}</h2>
                </div>
                {/* FAQ Items */}
                <div className="flex flex-col gap-scale-sm-4">
                  {cat.items.map((item) => (
                    <FAQItem
                      key={item.question}
                      question={item.question}
                      answer={item.answer}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="bg-surface-container-low py-scale-lg-16 border-t border-outline-variant!">
          <div className="max-w-4xl mx-auto px-scale-sm-6 lg:px-scale-md-8 text-center flex flex-col items-center gap-scale-sm-5">
            <h2 className="h2 text-primary">Have a Specific Commercial Question?</h2>
            <p className="para-text-2 text-on-surface-variant max-w-xl">
              Connect directly with our Kampala international office or DRC
              trade desk for verified product details and quotation support.
            </p>
            <div className="flex flex-wrap justify-center gap-scale-sm-4">
              <Link href="/contact" className="btn-secondary">
                Contact Our Team
              </Link>
              <Link href="/products" className="btn-outline">
                Explore Products
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
