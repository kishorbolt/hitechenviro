"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import {
  Phone,
  Mail,
  ChevronDown,
  Menu,
  X,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import { COMPANY, NAV_LINKS } from "@/data/company";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenus = () => {
    setMobileOpen(false);
    setServicesOpen(false);
  };

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top Corporate Utility Strip */}
      <div className="hidden border-b border-white/10 bg-[#071426] text-xs text-slate-200 md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 font-medium text-emerald-400">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              {COMPANY.certification}
            </span>
            <span className="text-slate-500">|</span>
            <span className="text-slate-300">
              Vellore District, Tamil Nadu &bull; Pan-India Engineering Execution
            </span>
          </div>
          <div className="flex items-center gap-5">
            <a
              href={COMPANY.phoneHref}
              className="inline-flex items-center gap-1.5 text-slate-200 transition-colors hover:text-emerald-400"
            >
              <Phone className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
              <span>{COMPANY.phone}</span>
            </a>
            <a
              href={`mailto:${COMPANY.emailPrimary}`}
              className="inline-flex items-center gap-1.5 text-slate-200 transition-colors hover:text-emerald-400"
            >
              <Mail className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
              <span>{COMPANY.emailPrimary}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation Bar */}
      <div
        className={`border-b transition-shadow duration-200 ${
          scrolled
            ? "border-slate-200 bg-white/95 shadow-md backdrop-blur-md"
            : "border-slate-200/80 bg-white"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6 lg:px-8">
          {/* Original Company Logo — Unmodified Proportions */}
          <Link
            href="/"
            className="flex shrink-0 items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 rounded"
            aria-label="Hitech Enviro Solutions — Home"
          >
            <Image
              src={COMPANY.assets.logo}
              alt="Hitech Enviro Solutions — Hitech Engineering and Enviro Solutions Private Limited (ISO 9001:2015 Certified)"
              width={180}
              height={107}
              priority
              className="h-12 w-auto object-contain sm:h-14"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden items-center gap-1 lg:flex"
            aria-label="Primary Navigation"
          >
            {NAV_LINKS.map((item) => {
              const active = isActive(item.href);
              if ("children" in item && item.children) {
                return (
                  <div
                    key={item.href}
                    className="relative"
                    onMouseEnter={() => setServicesOpen(true)}
                    onMouseLeave={() => setServicesOpen(false)}
                  >
                    <button
                      type="button"
                      aria-expanded={servicesOpen}
                      aria-haspopup="true"
                      onClick={() => setServicesOpen((prev) => !prev)}
                      className={`inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm font-semibold transition-colors ${
                        active
                          ? "text-[#0B1F3A] bg-slate-100"
                          : "text-slate-700 hover:bg-slate-50 hover:text-[#0B1F3A]"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${
                          servicesOpen ? "rotate-180 text-emerald-600" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {/* Enterprise Mega-Dropdown */}
                    {servicesOpen && (
                      <div className="absolute left-0 top-full pt-2 w-[520px]">
                        <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-xl">
                          <div className="mb-3 flex items-center justify-between border-b border-slate-100 pb-2">
                            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                              Core Engineering Divisions
                            </span>
                            <Link
                              href="/services"
                              onClick={closeMenus}
                              className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:text-emerald-800"
                            >
                              View All Services
                              <ArrowRight className="h-3 w-3" />
                            </Link>
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            {item.children.map((child) => (
                              <Link
                                key={child.href}
                                href={child.href}
                                onClick={closeMenus}
                                className="group rounded-md border border-transparent p-2.5 transition-colors hover:border-slate-200 hover:bg-slate-50"
                              >
                                <span className="block text-[10px] font-semibold uppercase tracking-wider text-emerald-700">
                                  {child.division}
                                </span>
                                <span className="mt-0.5 block text-sm font-semibold text-[#0B1F3A] group-hover:text-emerald-700">
                                  {child.label}
                                </span>
                              </Link>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMenus}
                  className={`relative rounded-md px-3 py-2 text-sm font-semibold transition-colors ${
                    active
                      ? "text-[#0B1F3A]"
                      : "text-slate-700 hover:bg-slate-50 hover:text-[#0B1F3A]"
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute inset-x-3 -bottom-0.5 h-0.5 bg-emerald-600" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right CTA & Mobile Menu Toggle */}
          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="hidden items-center gap-2 rounded-md bg-[#0B1F3A] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-700 sm:inline-flex"
            >
              <span>Get a Quote</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              className="inline-flex items-center justify-center rounded-md border border-slate-200 p-2 text-[#0B1F3A] hover:bg-slate-50 lg:hidden"
            >
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileOpen && (
          <div className="border-t border-slate-200 bg-white lg:hidden">
            <nav
              className="mx-auto max-w-7xl space-y-1 px-4 py-4 sm:px-6"
              aria-label="Mobile Navigation"
            >
              {NAV_LINKS.map((item) => {
                const active = isActive(item.href);
                return (
                  <div key={item.href}>
                    <Link
                      href={item.href}
                      onClick={closeMenus}
                      className={`flex items-center justify-between rounded-md px-3 py-2.5 text-base font-semibold ${
                        active
                          ? "bg-slate-100 text-[#0B1F3A] border-l-4 border-emerald-600"
                          : "text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      <span>{item.label}</span>
                    </Link>
                    {"children" in item && item.children && (
                      <div className="ml-4 mt-1 space-y-1 border-l border-slate-200 pl-3">
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            onClick={closeMenus}
                            className="block rounded px-2 py-1.5 text-sm text-slate-600 hover:bg-slate-50 hover:text-[#0B1F3A]"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              <div className="mt-4 space-y-3 border-t border-slate-200 pt-4">
                <Link
                  href="/contact"
                  onClick={closeMenus}
                  className="flex w-full items-center justify-center gap-2 rounded-md bg-[#0B1F3A] px-4 py-3 text-sm font-semibold text-white hover:bg-emerald-700"
                >
                  <span>Request Project Quote</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <div className="flex flex-col gap-2 text-xs text-slate-600">
                  <a
                    href={COMPANY.phoneHref}
                    className="inline-flex items-center gap-2 font-medium text-[#0B1F3A]"
                  >
                    <Phone className="h-3.5 w-3.5 text-emerald-600" />
                    {COMPANY.phone}
                  </a>
                  <a
                    href={`mailto:${COMPANY.emailPrimary}`}
                    className="inline-flex items-center gap-2 font-medium text-[#0B1F3A]"
                  >
                    <Mail className="h-3.5 w-3.5 text-emerald-600" />
                    {COMPANY.emailPrimary}
                  </a>
                </div>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
