import Image from "next/image";
import Link from "next/link";
import { Phone, Mail, MapPin, ShieldCheck, ArrowUpRight } from "lucide-react";
import { COMPANY } from "@/data/company";

export function Footer() {
  return (
    <footer className="bg-[#071426] text-slate-300 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="inline-block rounded-md bg-white p-3 shadow-sm"
              aria-label="Hitech Enviro Solutions"
            >
              <Image
                src={COMPANY.assets.logo}
                alt="Hitech Enviro Solutions — Hitech Engineering and Enviro Solutions Private Limited"
                width={180}
                height={107}
                className="h-14 w-auto object-contain"
              />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
              <strong className="text-white">{COMPANY.legalName}</strong>{" "}
              delivering Pre-Engineered Buildings (PEB), heavy structural steel
              fabrication, cladding &amp; glazing, and turnkey ETP/STP/ZLD water
              treatment systems across Vellore, Ambur, Pernambut &amp; India.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-300">
              <ShieldCheck className="h-4 w-4 text-emerald-400" aria-hidden="true" />
              <span>{COMPANY.certification} Organization</span>
            </div>
          </div>

          {/* Quick Links & Regional Coverage */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-white">
              Corporate
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/" className="hover:text-emerald-400 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-emerald-400 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-emerald-400 transition-colors">
                  Projects Portfolio
                </Link>
              </li>
              <li>
                <Link href="/industries" className="hover:text-emerald-400 transition-colors">
                  Industries Served
                </Link>
              </li>
              <li>
                <Link href="/infrastructure" className="hover:text-emerald-400 transition-colors">
                  Our Infrastructure
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-emerald-400 transition-colors">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-emerald-400 transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Services & Regional Links */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-white">
              Services &amp; Regional Hubs
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link
                  href="/services/pre-engineered-buildings"
                  className="hover:text-emerald-400 transition-colors"
                >
                  Pre-Engineered Buildings (PEB)
                </Link>
              </li>
              <li>
                <Link
                  href="/services/heavy-industrial-fabrication"
                  className="hover:text-emerald-400 transition-colors"
                >
                  Heavy Industrial Fabrication
                </Link>
              </li>
              <li>
                <Link
                  href="/services/structural-steel-fabrication"
                  className="hover:text-emerald-400 transition-colors"
                >
                  Structural Steel Fabrication
                </Link>
              </li>
              <li>
                <Link
                  href="/services/roofing-and-cladding"
                  className="hover:text-emerald-400 transition-colors"
                >
                  Roofing &amp; Cladding Systems
                </Link>
              </li>
              <li>
                <Link
                  href="/services/etp-stp-plants"
                  className="hover:text-emerald-400 transition-colors"
                >
                  ETP / STP / ZLD Water Plants
                </Link>
              </li>
              <li className="pt-2 border-t border-white/10">
                <Link
                  href="/steel-fabrication-vellore"
                  className="text-emerald-300 hover:text-emerald-200 transition-colors"
                >
                  Steel Fabrication in Vellore
                </Link>
              </li>
              <li>
                <Link
                  href="/steel-fabrication-ambur"
                  className="text-emerald-300 hover:text-emerald-200 transition-colors"
                >
                  Steel Fabrication in Ambur
                </Link>
              </li>
              <li>
                <Link
                  href="/industrial-fabrication-pernambut"
                  className="text-emerald-300 hover:text-emerald-200 transition-colors"
                >
                  Industrial Fabrication in Pernambut
                </Link>
              </li>
              <li>
                <Link
                  href="/peb-industrial-shed-solutions-vellore"
                  className="text-emerald-300 hover:text-emerald-200 transition-colors"
                >
                  PEB &amp; Industrial Sheds in Vellore
                </Link>
              </li>
            </ul>
          </div>

          {/* Official Contact Details */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-white">
              Head Office &amp; Facility
            </h3>
            <div className="mt-4 space-y-3 text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                  aria-hidden="true"
                />
                <address className="not-italic leading-relaxed text-slate-300">
                  <strong className="block text-white">{COMPANY.name}</strong>
                  {COMPANY.address.line1}
                  <br />
                  {COMPANY.address.line2}
                  <br />
                  {COMPANY.address.line3}
                  <br />
                  {COMPANY.address.line4}
                </address>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone
                  className="h-4 w-4 shrink-0 text-emerald-400"
                  aria-hidden="true"
                />
                <a
                  href={COMPANY.phoneHref}
                  className="font-medium text-white hover:text-emerald-400 transition-colors"
                >
                  {COMPANY.phone}
                </a>
              </div>

              <div className="flex items-start gap-2.5">
                <Mail
                  className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                  aria-hidden="true"
                />
                <div className="flex flex-col gap-1">
                  <a
                    href={`mailto:${COMPANY.emailPrimary}`}
                    className="hover:text-emerald-400 transition-colors break-all"
                  >
                    {COMPANY.emailPrimary}
                  </a>
                  <a
                    href={`mailto:${COMPANY.emailSecondary}`}
                    className="hover:text-emerald-400 transition-colors break-all"
                  >
                    {COMPANY.emailSecondary}
                  </a>
                </div>
              </div>

              <a
                href={COMPANY.mapsQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 pt-1 text-xs font-semibold text-emerald-400 hover:text-emerald-300"
              >
                <span>Open in Google Maps</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {COMPANY.legalName}. All rights
            reserved.
          </p>
          <p>
            {COMPANY.certification} &bull; Pernambut Taluk, Vellore District,
            Tamil Nadu, India
          </p>
        </div>

        {/* Developer Credit */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 border-t border-white/10 pt-5 text-center text-xs text-slate-400">
          <div className="inline-flex items-center gap-2">
            <span>Designed and Developed by</span>
            <a
              href="https://www.piyroware.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="PIYROWARE Website"
              className="inline-flex h-[38px] w-[38px] shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/25 bg-[#F2F2F2] p-0.5 shadow-xs transition-colors hover:border-emerald-400"
            >
              <Image
                src="/piyrowarelogo.jpeg"
                alt="PIYROWARE Logo"
                width={944}
                height={824}
                className="h-full w-full rounded-full object-contain"
              />
            </a>
            <a
              href="https://www.piyroware.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold tracking-wide text-white transition-colors hover:text-emerald-400"
            >
              PIYROWARE
            </a>
          </div>

          <span className="hidden text-slate-600 sm:inline" aria-hidden="true">
            &bull;
          </span>

          <span>
            Contact Developer Team:{" "}
            <a
              href="tel:9488793023"
              className="font-medium text-slate-200 transition-colors hover:text-emerald-400"
            >
              9488793023
            </a>
          </span>

          <span className="hidden text-slate-600 sm:inline" aria-hidden="true">
            &bull;
          </span>

          <span>
            Website:{" "}
            <a
              href="https://www.piyroware.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-400 transition-colors hover:text-emerald-300 hover:underline"
            >
              https://www.piyroware.com/
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
