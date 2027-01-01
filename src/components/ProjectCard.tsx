import Image from "next/image";
import Link from "next/link";
import { MapPin, ArrowRight, Ruler, Clock } from "lucide-react";
import type { ProjectItem } from "@/data/projects";
import { EngineeringSchematic } from "./EngineeringSchematic";

export function ProjectCard({ project }: { project: ProjectItem }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-lg">
      {/* Cover Visual */}
      <Link
        href={`/projects/${project.slug}`}
        className="relative block aspect-[16/10] w-full overflow-hidden bg-[#081A33]"
      >
        {project.image ? (
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <EngineeringSchematic
            kind={project.schematic}
            tag={project.category}
            className="h-full w-full transition-transform duration-500 group-hover:scale-[1.03]"
          />
        )}

        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
          <span className="rounded bg-[#0B1F3A]/90 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
            {project.category}
          </span>
        </div>
        <div className="absolute bottom-3 right-3">
          <span className="rounded bg-emerald-600/95 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-sm">
            {project.status}
          </span>
        </div>
      </Link>

      {/* Body */}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-emerald-600" aria-hidden="true" />
          <span>{project.location}</span>
        </div>

        <h3 className="mt-2 text-lg font-bold leading-snug text-[#0B1F3A] group-hover:text-emerald-700 transition-colors">
          <Link href={`/projects/${project.slug}`}>{project.title}</Link>
        </h3>

        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">
          {project.summary}
        </p>

        {/* Verified Specs Strip */}
        {(project.areaOrCapacity || project.duration) && (
          <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-slate-100 pt-3.5 text-xs font-mono text-slate-700">
            {project.areaOrCapacity && (
              <span className="inline-flex items-center gap-1.5">
                <Ruler className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                {project.areaOrCapacity}
              </span>
            )}
            {project.duration && (
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                {project.duration}
              </span>
            )}
          </div>
        )}

        <div className="mt-5 border-t border-slate-100 pt-4">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1F3A] transition-colors group-hover:text-emerald-700"
          >
            <span>View Project Specifications</span>
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
