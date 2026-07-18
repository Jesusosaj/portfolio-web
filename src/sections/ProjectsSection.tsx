"use client";

import { useState } from "react";
import Link from "next/link";
import { useLang } from "@/context/LangContext";
import { projects, projectFilters } from "@/data/projects";

function IconImage() {
  return (
    <svg className="w-8 h-8 text-gray-600 dark:text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 18h16.5M3.75 4.5h16.5A1.5 1.5 0 0121.75 6v12a1.5 1.5 0 01-1.5 1.5H3.75A1.5 1.5 0 012.25 18V6a1.5 1.5 0 011.5-1.5z" />
    </svg>
  );
}

export default function ProjectsSection() {
  const { lang } = useLang();
  const filters = projectFilters[lang];
  const [activeIndex, setActiveIndex] = useState(0);

  const filtered = activeIndex === 0
    ? projects
    : projects.filter((p) => p.tags.includes(filters[activeIndex]));

  return (
    <section id="projects" className="py-20">

      {/* Filtros */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex gap-2 flex-wrap">
          {filters.map((f, i) => (
            <button
              key={f}
              onClick={() => setActiveIndex(i)}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer border ${
                activeIndex === i
                  ? "bg-[#111] dark:bg-white text-white dark:text-[#111] border-transparent"
                  : "border-[var(--border)] bg-gradient-to-b from-[var(--inner-from)] to-[var(--inner-to)] text-gray-500 dark:text-gray-400 hover:border-[var(--border-hover)]"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((project, i) => (
          <Link
            key={i}
            href={`/projects/${project.slug}`}
            className="flex flex-col rounded-xl border border-[var(--border)] bg-gradient-to-b from-[var(--card-from)] to-[var(--card-to)] overflow-hidden hover:border-[var(--border-hover)] transition-all duration-200"
          >
            {/* Imagen */}
            <div className="h-40 bg-[var(--inner-to)] flex items-center justify-center overflow-hidden">
              {project.image
                ? <img src={project.image} alt={project.title[lang]} className="w-full h-full object-cover" />
                : <IconImage />
              }
            </div>

            {/* Contenido */}
            <div className="flex flex-col gap-3 p-4 flex-1">
              <div>
                <h3 className="text-sm font-bold text-[#111] dark:text-white">{project.title[lang]}</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 leading-relaxed">{project.description[lang]}</p>
              </div>

              {/* Stack chips */}
              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((s) => (
                  <span
                    key={s}
                    className="text-xs px-2 py-0.5 rounded-md border border-[var(--border)] bg-gradient-to-b from-[var(--inner-from)] to-[var(--inner-to)] text-[#111] dark:text-white"
                  >
                    {s}
                  </span>
                ))}
              </div>

            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
