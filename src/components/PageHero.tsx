import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { buildBreadcrumbSchema, type BreadcrumbItem } from "@/lib/seo";
import { JsonLd } from "./StructuredData";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbLabel: string;
  breadcrumbPath?: string;
  breadcrumbs?: BreadcrumbItem[];
}

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbLabel,
  breadcrumbPath,
  breadcrumbs,
}: PageHeroProps) {
  const trail: BreadcrumbItem[] = breadcrumbs ?? [
    { name: "Home", path: "/" },
    ...(breadcrumbPath
      ? [{ name: breadcrumbLabel, path: breadcrumbPath }]
      : []),
  ];

  return (
    <section className="relative overflow-hidden bg-[#0B1F3A] text-white">
      {trail.length > 1 && <JsonLd data={buildBreadcrumbSchema(trail)} />}
      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-18 lg:px-8">
        <nav
          aria-label="Breadcrumb"
          className="mb-5 flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-300"
        >
          {trail.map((item, idx) => {
            const isLast = idx === trail.length - 1;
            return (
              <span key={item.path} className="inline-flex items-center gap-1.5">
                {idx > 0 && (
                  <ChevronRight
                    className="h-3.5 w-3.5 text-slate-500"
                    aria-hidden="true"
                  />
                )}
                {isLast ? (
                  <span className="text-emerald-400">{item.name}</span>
                ) : (
                  <Link
                    href={item.path}
                    className="hover:text-emerald-400 transition-colors"
                  >
                    {item.name}
                  </Link>
                )}
              </span>
            );
          })}
        </nav>

        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 border-l-2 border-emerald-500 pl-3 text-xs font-bold uppercase tracking-[0.18em] text-emerald-400">
            {eyebrow}
          </div>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
