import type { Metadata } from "next";
import { Phone, Mail, MapPin, ShieldCheck, ArrowUpRight } from "lucide-react";
import { COMPANY } from "@/data/company";
import { PageHero } from "@/components/PageHero";
import { ContactForm } from "@/components/ContactForm";
import { absoluteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Contact Us — Pernambut, Vellore District",
  description:
    "Contact Hitech Enviro Solutions (Hitech Engineering and Enviro Solutions Private Limited) in Pernambut Taluk, Vellore District, Tamil Nadu. Call +91 9715616589 or email info@hitechenvirosolutions.com for steel fabrication, PEB, and ETP/STP/ZLD enquiries.",
  alternates: { canonical: "/contact" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: absoluteUrl("/contact"),
    siteName: COMPANY.name,
    title: `Contact Us | ${COMPANY.name}`,
    description:
      "Reach Hitech Enviro Solutions at No. 346-2B & 2C, Rajakkal Village & Post, Pernambut Taluk, Vellore District or call +91 9715616589.",
    images: [
      {
        url: COMPANY.assets.homepageHero,
        width: COMPANY.assets.homepageHeroWidth,
        height: COMPANY.assets.homepageHeroHeight,
        alt: "Contact Hitech Enviro Solutions in Pernambut, Vellore District",
      },
    ],
  },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact & Project Enquiries"
        title="Connect With Hitech Enviro Solutions"
        description="Reach our engineering and project estimation desk for Pre-Engineered Buildings, structural steel fabrication, cladding & glazing, and water & wastewater treatment systems."
        breadcrumbLabel="Contact Us"
        breadcrumbPath="/contact"
      />

      <section className="bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left Official Contact Details */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                <div className="inline-flex items-center gap-2 rounded bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800 border border-emerald-200">
                  <ShieldCheck className="h-4 w-4 text-emerald-600" />
                  <span>{COMPANY.certification}</span>
                </div>

                <h2 className="mt-4 text-2xl font-bold text-[#0B1F3A]">
                  {COMPANY.name}
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Head Office &amp; Engineering Facility
                </p>

                <div className="mt-6 space-y-5 border-t border-slate-100 pt-6">
                  {/* Click-to-call Phone */}
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#0B1F3A] text-emerald-400">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        Phone
                      </span>
                      <a
                        href={COMPANY.phoneHref}
                        className="mt-0.5 block text-base font-bold text-[#0B1F3A] hover:text-emerald-700"
                      >
                        {COMPANY.phone}
                      </a>
                      <span className="text-xs text-slate-500">
                        Tap or click to call directly
                      </span>
                    </div>
                  </div>

                  {/* Clickable Emails */}
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#0B1F3A] text-emerald-400">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        Email Addresses
                      </span>
                      <a
                        href={`mailto:${COMPANY.emailPrimary}`}
                        className="mt-0.5 block text-sm font-semibold text-[#0B1F3A] hover:text-emerald-700 break-all"
                      >
                        {COMPANY.emailPrimary}
                      </a>
                      <a
                        href={`mailto:${COMPANY.emailSecondary}`}
                        className="mt-1 block text-sm font-medium text-slate-700 hover:text-emerald-700 break-all"
                      >
                        {COMPANY.emailSecondary}
                      </a>
                    </div>
                  </div>

                  {/* Address */}
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#0B1F3A] text-emerald-400">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        Registered Address
                      </span>
                      <address className="mt-1 not-italic text-sm leading-relaxed text-slate-700">
                        <strong className="block text-[#0B1F3A]">
                          {COMPANY.name}
                        </strong>
                        {COMPANY.address.line1}
                        <br />
                        {COMPANY.address.line2}
                        <br />
                        {COMPANY.address.line3}
                        <br />
                        {COMPANY.address.line4}
                      </address>
                      <a
                        href={COMPANY.mapsQueryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 hover:text-emerald-800"
                      >
                        <span>View Directions on Google Maps</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Google Maps Embed */}
              <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
                <div className="border-b border-slate-200 px-5 py-3 flex items-center justify-between gap-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#0B1F3A]">
                    LOCATION MAP — RAJAKAL, VELLORE DISTRICT
                  </span>
                  <a
                    href={COMPANY.mapsQueryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 text-xs font-semibold text-emerald-700 hover:underline"
                  >
                    Open in Google Maps
                  </a>
                </div>
                <div className="aspect-[16/10] w-full bg-slate-100">
                  <iframe
                    title="HITECH ENVIRO SOLUTIONS Location Map — Rajakal, Tamil Nadu 635808"
                    src={COMPANY.mapsEmbedUrl}
                    className="h-full w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </div>

            {/* Right Enterprise Contact Form */}
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
