"use client";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Link from "next/link";
import { useState } from "react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <>
      <Navbar />
      <main className="flex-1">
        {/* ── Hero ── */}
        <section className="relative bg-primary text-on-primary py-scale-lg-20 lg:py-scale-lg-28 border-b border-primary-container! overflow-hidden">
          <img
            src="/images/oec-kampala-international-trade-office.jpg"
            alt="O.E.C. international mineral trading office in Kampala, Uganda"
            className="hero-bg-drift absolute inset-0 w-full h-full object-cover opacity-15"
          />
          <div className="relative max-w-7xl mx-auto px-scale-sm-6 lg:px-scale-md-8 flex flex-col gap-scale-sm-4 max-w-3xl">
            <span className="hero-rise kicker-gold tracking-widest" style={{ "--hero-delay": "40ms" } as React.CSSProperties}>
              Direct Communication
            </span>
            <h1
              className="hero-rise font-headline font-bold! text-[28px] leading-[36px] lg:text-[44px] lg:leading-[52px] text-on-primary!"
              style={{ "--hero-delay": "110ms" } as React.CSSProperties}
            >
              Let&apos;s Start a Conversation.
            </h1>
            <p className="hero-rise para-text-1 text-on-primary/85!" style={{ "--hero-delay": "180ms" } as React.CSSProperties}>
              Connect with our team for product enquiries, business partnerships, and international trade opportunities.
            </p>
          </div>
        </section>

        {/* ── Contact Info + Form ── */}
        <section id="contact-form" className="bg-surface py-scale-lg-20">
          <div className="max-w-7xl mx-auto px-scale-sm-6 lg:px-scale-md-8 grid grid-cols-1 lg:grid-cols-12 gap-scale-md-12 items-start">
            {/* Left column */}
            <div className="reveal-left lg:col-span-5 flex flex-col gap-scale-sm-6">
              <div className="group rounded-md overflow-hidden border border-outline-variant!">
                <img
                  src="/images/oec-kampala-office-business-meeting-floor.png"
                  alt="O.E.C. team meeting international mineral buyers in Kampala"
                  className="w-full aspect-[4/3] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>

              <div className="bg-surface-container-low border border-outline-variant! rounded-md p-scale-md-8 flex flex-col gap-scale-sm-6">
                {/* Leadership */}
                <div>
                  <span className="kicker">Leadership Contact</span>
                  <h2 className="text-deep-navy! mt-scale-sm-1">Christian Kamili Byashara</h2>
                  <p className="para-text-3">Founder &amp; Managing Contact</p>
                </div>

                {/* Phone */}
                <div className="flex flex-col gap-scale-sm-3 border-t border-outline-variant! pt-scale-sm-5">
                  <span className="kicker">Telephone &amp; WhatsApp</span>
                  <a href="tel:+243989945295" className="inline-flex items-center gap-scale-sm-2 para-text-2 text-deep-navy hover:text-accent-text tabular-nums transition-colors duration-150">
                    <svg className="w-5 h-5 text-accent shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                    </svg>
                    +243 989 945 295
                  </a>
                  <a href="tel:+243981409939" className="inline-flex items-center gap-scale-sm-2 para-text-2 text-deep-navy hover:text-accent-text tabular-nums transition-colors duration-150">
                    <svg className="w-5 h-5 text-accent shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                    </svg>
                    +243 981 409 939
                  </a>
                  <a href="https://wa.me/243989945295" className="btn-secondary mt-scale-sm-2">
                    <svg className="w-5 h-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" />
                    </svg>
                    Message on WhatsApp
                  </a>
                </div>

                {/* Office */}
                <div className="flex flex-col gap-scale-sm-2 border-t border-outline-variant! pt-scale-sm-5">
                  <span className="kicker">International Office</span>
                  <p className="font-body font-medium text-[16px] leading-[26px] text-deep-navy">Kampala, Uganda</p>
                  <p className="para-text-3">Open to prospective buyers and international partners by appointment for product verification and consultations.</p>
                </div>

                {/* DRC Locations */}
                <div className="flex flex-col gap-scale-sm-2 border-t border-outline-variant! pt-scale-sm-5">
                  <span className="kicker">DRC Operational Locations</span>
                  <p className="para-text-3">Bukavu · Kamituga · Lubumbashi · Luhihi · Kolwezi, Democratic Republic of the Congo</p>
                </div>
              </div>
            </div>

            {/* Right column – Form */}
            <div className="reveal-right lg:col-span-7 bg-surface-container-low border border-outline-variant! rounded-md p-scale-md-8 lg:p-scale-md-10 flex flex-col gap-scale-sm-6">
              <div className="flex flex-col gap-scale-sm-1">
                <h2 className="text-deep-navy!">Send a Direct Enquiry</h2>
                <p className="para-text-3">Complete the form below and our international trade team will respond promptly.</p>
              </div>

              {submitted ? (
                <div className="rounded-md bg-accent-container border border-accent/40! p-scale-sm-6 text-on-accent-container">
                  <p className="font-title font-semibold text-[16px] leading-[24px]">Thank you for your enquiry.</p>
                  <p className="para-text-3 mt-scale-sm-2">Our team will be in touch shortly. For urgent matters, please call or WhatsApp our trade desk directly.</p>
                </div>
              ) : (
                <form
                  className="grid grid-cols-1 md:grid-cols-2 gap-scale-sm-5"
                  onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
                >
                  {[
                    { label: "Full Name *", type: "text", placeholder: "Your full name" },
                    { label: "Company Name *", type: "text", placeholder: "Registered company" },
                    { label: "Email Address *", type: "email", placeholder: "name@company.com" },
                    { label: "Country *", type: "text", placeholder: "Country" },
                    { label: "Phone Number *", type: "tel", placeholder: "+..." },
                  ].map((field) => (
                    <label key={field.label} className="flex flex-col gap-scale-sm-1.5">
                      <span className="font-label font-semibold text-[14px] leading-[20px] tracking-[0.2px] text-deep-navy">{field.label}</span>
                      <input
                        type={field.type}
                        required
                        placeholder={field.placeholder}
                        className="w-full rounded border border-outline-variant! bg-surface px-scale-sm-4 py-scale-sm-2.5 font-body text-[16px] leading-[26px] text-on-surface focus:border-primary! focus:ring-1 focus:ring-primary outline-none transition-colors duration-150"
                      />
                    </label>
                  ))}

                  <label className="flex flex-col gap-scale-sm-1.5">
                    <span className="font-label font-semibold text-[14px] leading-[20px] tracking-[0.2px] text-deep-navy">Subject *</span>
                    <select className="w-full rounded border border-outline-variant! bg-surface px-scale-sm-4 py-scale-sm-2.5 font-body text-[16px] leading-[26px] text-on-surface focus:border-primary! focus:ring-1 focus:ring-primary outline-none transition-colors duration-150">
                      <option>Gold Bullion &amp; Mineral Enquiry</option>
                      <option>Kampala Office Visit Request</option>
                      <option>Partnership Proposal</option>
                      <option>General Corporate Enquiry</option>
                    </select>
                  </label>

                  <label className="md:col-span-2 flex flex-col gap-scale-sm-1.5">
                    <span className="font-label font-semibold text-[14px] leading-[20px] tracking-[0.2px] text-deep-navy">Message *</span>
                    <textarea
                      rows={4}
                      required
                      placeholder="How can our trade team assist you?"
                      className="w-full rounded border border-outline-variant! bg-surface px-scale-sm-4 py-scale-sm-2.5 font-body text-[16px] leading-[26px] text-on-surface focus:border-primary! focus:ring-1 focus:ring-primary outline-none transition-colors duration-150 resize-none"
                    />
                  </label>

                  <div className="md:col-span-2 pt-scale-sm-2">
                    <button type="submit" className="btn-secondary">
                      Send Message
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </section>

        {/* ── Map / Office Visual ── */}
        <section className="bg-surface-container-low py-scale-lg-16 border-t border-outline-variant!">
          <div className="max-w-7xl mx-auto px-scale-sm-6 lg:px-scale-md-8 flex flex-col gap-scale-sm-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-scale-sm-4">
              <div>
                <span className="kicker">Regional Presence</span>
                <h2 className="mt-scale-sm-1">Kampala International Office &amp; DRC Corridors</h2>
              </div>
              <p className="para-text-3">Interested in working with O.E.C.? Schedule an appointment in Kampala.</p>
            </div>
            <div className="rounded-md overflow-hidden border border-outline-variant!">
              <img
                src="/images/oec-drc-east-africa-mineral-trade-corridor.png"
                alt="O.E.C. regional mineral trade map for Kampala and the DRC"
                className="w-full h-80 object-cover"
              />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
