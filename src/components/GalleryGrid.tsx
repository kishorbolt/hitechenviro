"use client";

import Image from "next/image";
import { useState } from "react";
import { X, ZoomIn } from "lucide-react";
import type { SchematicKind } from "@/data/services";
import { EngineeringSchematic } from "./EngineeringSchematic";

type GalleryCategory =
  | "All"
  | "Facility & Brand"
  | "Structural & PEB"
  | "Environmental Systems";

interface GalleryItem {
  id: string;
  title: string;
  alt?: string;
  category: Exclude<GalleryCategory, "All">;
  caption: string;
  image?: string;
  schematic?: SchematicKind;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "facility-exterior",
    title: "Hitech Enviro Solutions Manufacturing & Fabrication Facility",
    alt: "Hitech Enviro Solutions steel fabrication and Pre-Engineered Building manufacturing facility in Pernambut, Vellore District, Tamil Nadu",
    category: "Facility & Brand",
    caption:
      "ISO 9001:2015 Certified Pre-Engineered Building fabrication hub in Pernambut Taluk, Vellore District, featuring dual wide-span overhead crane bays and structural steel staging.",
    image: "/homepage.webp",
  },
  {
    id: "corporate-emblem",
    title: "Official Corporate Identity — ISO 9001:2015 Certified",
    alt: "Hitech Enviro Solutions (Hitech Engineering and Enviro Solutions Private Limited) official ISO 9001:2015 corporate logo",
    category: "Facility & Brand",
    caption:
      "Hitech Enviro Solutions emblem symbolizing structural steel engineering integrity and sustainable water conservation.",
    image: "/hitechlogo.png",
  },
  {
    id: "peb-portal-frame",
    title: "Pre-Engineered Building (PEB) Clear-Span Portal Frame",
    category: "Structural & PEB",
    caption:
      "Primary built-up 'I' sections and secondary Z/C purlins engineered for wide-span automotive and industrial factory sheds.",
    schematic: "peb",
  },
  {
    id: "mezzanine-steel-grid",
    title: "Multi-Tier Structural Steel Mezzanine Assembly",
    category: "Structural & PEB",
    caption:
      "Heavy structural steel column-and-girder grid with cross-bracing for high-load industrial mezzanine floors.",
    schematic: "steel",
  },
  {
    id: "cladding-facade",
    title: "Galvalume Cladding, PUF Panels & Structural Glazing",
    category: "Structural & PEB",
    caption:
      "Thermal-insulated industrial building envelopes, ACP cladding, and structural glass facades.",
    schematic: "cladding",
  },
  {
    id: "etp-zld-flow",
    title: "ETP, Lamella Clarifier, UF/RO & ZLD Recovery Process",
    category: "Environmental Systems",
    caption:
      "Closed-loop wastewater treatment and Zero Liquid Discharge architecture for pharmaceutical, textile, and industrial plants.",
    schematic: "water",
  },
  {
    id: "pipeline-metering",
    title: "Industrial Fluid Pipeline & Electromagnetic Flow Metering",
    category: "Environmental Systems",
    caption:
      "Turnkey water, gas, and effluent pipeline networks integrated with online monitoring instrumentation.",
    schematic: "pipeline",
  },
  {
    id: "om-monitoring",
    title: "24/7 Plant Operation & Compliance Telemetry",
    category: "Environmental Systems",
    caption:
      "Continuous performance monitoring and preventive O&M maintenance for peak plant efficiency.",
    schematic: "om",
  },
];

const CATEGORIES: GalleryCategory[] = [
  "All",
  "Facility & Brand",
  "Structural & PEB",
  "Environmental Systems",
];

export function GalleryGrid() {
  const [filter, setFilter] = useState<GalleryCategory>("All");
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  const items =
    filter === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((i) => i.category === filter);

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`rounded-md px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                filter === cat
                  ? "bg-[#0B1F3A] text-white shadow-sm"
                  : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        <span className="font-mono text-xs text-slate-500">
          {items.length} Visual Assets
        </span>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <div
            key={item.id}
            className="group overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition-all hover:shadow-md"
          >
            <button
              type="button"
              onClick={() => setSelected(item)}
              className="relative block aspect-[16/10] w-full overflow-hidden bg-slate-100 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
            >
              {item.image ? (
                <Image
                  src={item.image}
                  alt={item.alt ?? item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className={
                    item.image.includes("logo")
                      ? "bg-white object-contain p-6 transition-transform duration-300 group-hover:scale-105"
                      : "object-cover transition-transform duration-500 group-hover:scale-105"
                  }
                />
              ) : (
                <EngineeringSchematic
                  kind={item.schematic ?? "peb"}
                  tag={item.category}
                  className="h-full w-full"
                />
              )}

              <span className="absolute top-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#0B1F3A]/85 text-white opacity-0 transition-opacity group-hover:opacity-100">
                <ZoomIn className="h-4 w-4" aria-hidden="true" />
              </span>
            </button>

            <div className="p-5">
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                {item.category}
              </span>
              <h2 className="mt-1 text-base font-bold text-[#0B1F3A]">
                {item.title}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                {item.caption}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-lg bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3.5">
              <div>
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                  {selected.category}
                </span>
                <h3 className="text-base font-bold text-[#0B1F3A]">
                  {selected.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close preview"
                className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100 hover:text-[#0B1F3A]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative aspect-[16/10] w-full bg-slate-900">
              {selected.image ? (
                <Image
                  src={selected.image}
                  alt={selected.alt ?? selected.title}
                  fill
                  className={
                    selected.image.includes("logo")
                      ? "bg-white object-contain p-10"
                      : "object-contain bg-[#071426]"
                  }
                />
              ) : (
                <EngineeringSchematic
                  kind={selected.schematic ?? "peb"}
                  tag={selected.category}
                  title={selected.title}
                  className="h-full w-full"
                />
              )}
            </div>

            <div className="border-t border-slate-200 bg-slate-50 px-5 py-4 text-sm text-slate-700">
              {selected.caption}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
