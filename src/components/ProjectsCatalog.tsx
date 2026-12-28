"use client";

import { useState } from "react";
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
} from "@/data/projects";
import { ProjectCard } from "./ProjectCard";

export function ProjectsCatalog() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");

  const filtered =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <div>
      {/* Category Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap gap-2"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(category)}
                className={`rounded-md px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  active
                    ? "bg-[#0B1F3A] text-white shadow-sm"
                    : "border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <span className="font-mono text-xs text-slate-500">
          Showing {filtered.length} of {PROJECTS.length} entries
        </span>
      </div>

      {/* Responsive Project Grid */}
      <div className="mt-8 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}
