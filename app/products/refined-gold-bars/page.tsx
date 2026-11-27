"use client";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import Link from "next/link";
import { useState } from "react";

const specs = [
  { label: "Product Type", value: "Refined Gold Bullion Bars" },
  { label: "Purity Grades", value: "995, 999, and 999.9 (subject to verification)" },
  { label: "Available Weights", value: "1 kg, 12.5 kg, and 100 kg" },
  { label: "Typical Supply Volume", value: "Arranged for quantities exceeding 200 kg" },
  { label: "Export & Delivery", value: "Coordinated to buyer's designated destination" },
];

const relatedProducts = [
  {
    href: "/products/raw-gold-bars",
    img: "/images/oec-drc-raw-gold-bullion-bar-1.jpg",
    title: "Raw Gold Bars",
    sub: "Unrefined DRC gold bullion",
  },
  {
    href: "/products/gold-dust-powder",
    img: "/images/oec-drc-gold-dust-powder-1.jpg",
    title: "Gold Dust & Powder",
    sub: "Alluvial gold for refineries",
  },
  {
    href: "/products/coltan",
    img: "/images/oec-congo-coltan-mineral-ore-1.jpg",
    title: "Coltan Ore",
    sub: "Strategic industrial mineral",
  },
];

const heroImg = "/images/oec-drc-refined-gold-bullion-bar-1.jpg";
const galleryImgs = [
  heroImg,
  "/images/oec-drc-refined-gold-bullion-bar-2.png",
  "/images/oec-drc-refined-gold-bullion-bar-3.png",
];

export default function RefinedGoldBarsPage() {
  const [submitted, setSubmitted] = useState(false);
  const [selectedImage, setSelectedImage] = useState(heroImg);
  return (
    <div className="bg-surface text-on-surface font-body antialiased min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        {/* Breadcrumb */}
        <div className="bg-surface-container-low border-b border-outline-variant!">
          <div className="section-container py-scale-sm-4 flex items-center gap-scale-sm-2 para-text-4 text-on-surface-variant!">
            <Link href="/products" className="hover:text-primary transition-colors">Products</Link>
            <span className="text-outline">›</span>
            <span className="text-primary font-medium">Refined Gold Bars</span>
          </div>
        </div>

        {/* Product Hero & Specs */}
        <section className="bg-surface py-scale-lg-16 lg:py-scale-lg-20">
          <div className="section-container grid grid-cols-1 lg:grid-cols-12 gap-scale-md-12 items-start">
            {/* Images */}
            <div className="lg:col-span-6 flex flex-col gap-scale-sm-4">
              <div className="rounded-md overflow-hidden border border-outline-variant! bg-surface-container">
                <img src={selectedImage} alt="O.E.C. refined DRC gold bullion bars for wholesale export" className="w-full aspect-[4/3] object-cover" />
              </div>
              <div className="grid grid-cols-3 gap-scale-sm-4">
                {galleryImgs.map((img, i) => (
                  <button
                    type="button"
                    key={i}
                    onClick={() => setSelectedImage(img)}
                    aria-label={`View gallery image ${i + 1}`}
                    aria-pressed={selectedImage === img}
                    className={`rounded overflow-hidden border cursor-pointer transition-colors ${selectedImage === img ? "border-2 border-accent!" : "border-outline-variant!"}`}
                  >
                    <img src={img} alt={`O.E.C. refined DRC gold bullion bar gallery view ${i + 1}`} className="w-full aspect-[4/3] object-cover" />
                  </button>
                ))}
              </div>
            </div>
            {/* Info */}
            <div className="lg:col-span-6 flex flex-col gap-scale-sm-6">
              <div className="flex flex-col gap-scale-sm-2">
                <span className="kicker">Precious Metals · Wholesale Supply</span>
                <h1 className="h1 text-primary">Refined Gold Bars</h1>
              </div>
              <p className="para-text-1 text-on-surface-variant">
                Refined gold bars prepared for international wholesale buyers and institutional refineries,
                available in purities of 995, 999, and 999.9 subject to formal assay verification and commercial confirmation.
              </p>
              {/* Specs Table */}
              <div className="w-full border border-outline-variant! rounded-md overflow-hidden bg-surface">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-surface-container-low border-b border-outline-variant!">
                    <tr>
                      <th className="px-scale-sm-5 py-scale-sm-3 font-label text-[12px] leading-[16px] tracking-widest uppercase text-primary">Specification</th>
                      <th className="px-scale-sm-5 py-scale-sm-3 font-label text-[12px] leading-[16px] tracking-widest uppercase text-primary">Verified Details</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline-variant">
                    {specs.map((row) => (
                      <tr key={row.label}>
                        <td className="px-scale-sm-5 py-scale-sm-3 font-label font-semibold text-[14px] leading-[20px] text-on-surface">{row.label}</td>
                        <td className="px-scale-sm-5 py-scale-sm-3 para-text-3 text-on-surface-variant">{row.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="flex flex-wrap gap-scale-sm-4 pt-scale-sm-2">
                <a href="#quotation-form" className="btn-secondary">Request Quotation</a>
                <a href="https://wa.me/243989945295" target="_blank" rel="noopener noreferrer" className="btn-outline">WhatsApp Trade Desk</a>
              </div>
            </div>
          </div>
        </section>

        {/* Quality Verification */}
        <section className="bg-surface-container-low py-scale-lg-16 border-y border-outline-variant!">
          <div className="section-container grid grid-cols-1 lg:grid-cols-12 gap-scale-md-10 items-center">
            <div className="lg:col-span-7 flex flex-col gap-scale-sm-4">
              <span className="kicker">Assay & Inspection</span>
              <h2 className="h2 text-primary">Quality Verification & Client Inspection</h2>
              <p className="para-text-2 text-on-surface-variant">
                O.E.C. utilizes dedicated gold-testing equipment to verify the purity and weight of every
                consignment. Testing can be conducted directly in the presence of buyers or their appointed
                representatives when visiting our facilities or international office in Kampala, Uganda.
              </p>
            </div>
            <div className="lg:col-span-5">
              <img
                src="/images/oec-gold-purity-testing-laboratory-equipment.jpg"
                alt="O.E.C. gold purity testing laboratory equipment"
                className="w-full aspect-video object-cover rounded-md border border-outline-variant!"
              />
            </div>
          </div>
        </section>

        {/* Quotation Form */}
        <section id="quotation-form" className="bg-surface py-scale-lg-20">
          <div className="max-w-4xl mx-auto px-scale-sm-6 lg:px-scale-md-8">
            <div className="bg-surface-container-low border border-outline-variant! rounded-md p-scale-md-8 lg:p-scale-md-12 flex flex-col gap-scale-md-8">
              <div className="flex flex-col gap-scale-sm-2">
                <span className="kicker">Direct Commercial Desk</span>
                <h2 className="h2 text-primary">Product Quotation & Enquiry Form</h2>
                <p className="para-text-2 text-on-surface-variant">
                  Submit your company details and required specifications. Product availability and pricing are confirmed upon verification.
                </p>
              </div>
              {submitted ? (
                <div className="p-scale-sm-6 bg-surface border border-outline-variant! rounded-md text-center">
                  <p className="para-text-2 text-primary! font-semibold!">Thank you. Your quotation enquiry has been prepared for the O.E.C. trade desk.</p>
                </div>
              ) : (
                <form
                  className="grid grid-cols-1 md:grid-cols-2 gap-scale-sm-6"
                  onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
                >
                  {[
                    { label: "Full Name *", type: "text", required: true, placeholder: "Your full name", span: false },
                    { label: "Company Name *", type: "text", required: true, placeholder: "Registered company name", span: false },
                    { label: "Country *", type: "text", required: true, placeholder: "Destination country", span: false },
                    { label: "Business Email *", type: "email", required: true, placeholder: "procurement@company.com", span: false },
                    { label: "Phone / WhatsApp *", type: "tel", required: true, placeholder: "+1 234 567 8900", span: false },
                  ].map((field) => (
                    <label key={field.label} className={`flex flex-col gap-scale-sm-1 ${field.span ? "md:col-span-2" : ""}`}>
                      <span className="font-label font-semibold text-[14px] leading-[20px] text-primary">{field.label}</span>
                      <input
                        type={field.type}
                        required={field.required}
                        placeholder={field.placeholder}
                        className="w-full rounded border border-outline-variant! bg-surface px-scale-sm-4 py-scale-sm-2 para-text-3 text-on-surface focus:border-primary! focus:ring-1 focus:ring-primary outline-none"
                      />
                    </label>
                  ))}
                  <label className="flex flex-col gap-scale-sm-1">
                    <span className="font-label font-semibold text-[14px] leading-[20px] text-primary">Product of Interest</span>
                    <select className="w-full rounded border border-outline-variant! bg-surface px-scale-sm-4 py-scale-sm-2 para-text-3 text-on-surface focus:border-primary! focus:ring-1 focus:ring-primary outline-none">
                      <option>Refined Gold Bars (995 / 999 / 999.9)</option>
                      <option>Raw Gold Bars</option>
                      <option>Gold Dust & Powder</option>
                      <option>Coltan</option>
                      <option>Black Stone & Other Minerals</option>
                    </select>
                  </label>
                  <label className="md:col-span-2 flex flex-col gap-scale-sm-1">
                    <span className="font-label font-semibold text-[14px] leading-[20px] text-primary">Required Quantity & Bar Size</span>
                    <input
                      type="text"
                      placeholder="e.g., 200 kg+ (1 kg or 12.5 kg bars)"
                      className="w-full rounded border border-outline-variant! bg-surface px-scale-sm-4 py-scale-sm-2 para-text-3 text-on-surface focus:border-primary! focus:ring-1 focus:ring-primary outline-none"
                    />
                  </label>
                  <label className="md:col-span-2 flex flex-col gap-scale-sm-1">
                    <span className="font-label font-semibold text-[14px] leading-[20px] text-primary">Additional Message</span>
                    <textarea
                      rows={4}
                      placeholder="Specify delivery destination, inspection preferences, or Kampala office visit request..."
                      className="w-full rounded border border-outline-variant! bg-surface px-scale-sm-4 py-scale-sm-2 para-text-3 text-on-surface focus:border-primary! focus:ring-1 focus:ring-primary outline-none resize-none"
                    />
                  </label>
                  <div className="md:col-span-2 pt-scale-sm-2">
                    <button type="submit" className="btn-secondary">Submit Quotation Enquiry</button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </section>

        {/* Related Products */}
        <section className="bg-surface-container-low py-scale-lg-16 border-t border-outline-variant!">
          <div className="section-container flex flex-col gap-scale-md-8">
            <h2 className="h3 text-primary">Related Mineral Products</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-scale-sm-6">
              {relatedProducts.map((p) => (
                <Link key={p.href} href={p.href} className="bg-surface border border-outline-variant! rounded-md p-scale-sm-5 flex items-center gap-scale-sm-4 hover:border-accent! transition-colors">
                  <img src={p.img} alt={`O.E.C. ${p.title} mineral product`} className="w-scale-lg-20 h-scale-lg-20 rounded object-cover shrink-0" />
                  <div>
                    <h3 className="font-headline font-semibold text-[20px]! leading-[28px]! text-primary">{p.title}</h3>
                    <p className="para-text-4 text-on-surface-variant">{p.sub}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
