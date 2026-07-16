"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { useLang } from "@/context/LangContext";
import { projects } from "@/data/projects";

function IconImage() {
  return (
    <svg className="w-10 h-10 text-gray-600 dark:text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 18h16.5M3.75 4.5h16.5A1.5 1.5 0 0121.75 6v12a1.5 1.5 0 01-1.5 1.5H3.75A1.5 1.5 0 012.25 18V6a1.5 1.5 0 011.5-1.5z" />
    </svg>
  );
}

function IconGitHub() {
  return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function IconExternalLink() {
  return (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
    </svg>
  );
}

function Lightbox({ src, alt, onClose }: { src: string; alt: string; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <button
        onClick={onClose}
        className="absolute top-4 right-4 text-white/70 hover:text-white transition-colors"
        aria-label="Cerrar"
      >
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
      <img
        src={src}
        alt={alt}
        className="max-w-full max-h-[90vh] rounded-xl object-contain shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      />
    </div>
  );
}

export default function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { lang } = useLang();
  const [lightbox, setLightbox] = useState<string | null>(null);

  const index   = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];

  const labels = {
    es: { back: "Volver a proyectos", about: "Sobre el proyecto", features: "Funcionalidades clave", gallery: "Galería", details: "Detalles", role: "Rol", year: "Año", stack: "Stack", code: "Código", demo: "Ver demo", private: "Proyecto privado", company: "Empresa" },
    en: { back: "Back to projects",   about: "About the project", features: "Key features",          gallery: "Gallery",  details: "Details",  role: "Role", year: "Year", stack: "Stack", code: "Code",   demo: "Live demo",  private: "Private project",  company: "Company"  },
  };
  const lbl = labels[lang];

  if (!project) {
    return (
      <div className="w-full px-4 md:px-0 md:max-w-[95%] lg:max-w-[90%] xl:max-w-[80%] mx-auto py-20 text-center text-gray-500">
        Proyecto no encontrado.
      </div>
    );
  }

  const prev = index > 0 ? projects[index - 1] : null;
  const next = index < projects.length - 1 ? projects[index + 1] : null;

  return (
    <div className="w-full px-4 md:px-0 md:max-w-[95%] lg:max-w-[90%] xl:max-w-[80%] mx-auto py-20">

      {/* Lightbox */}
      {lightbox && (
        <Lightbox
          src={lightbox}
          alt={project.title[lang]}
          onClose={() => setLightbox(null)}
        />
      )}

      {/* Volver */}
      <Link
        href="/projects"
        className="inline-flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400 hover:text-[#111] dark:hover:text-white transition-colors mb-8"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
        </svg>
        {lbl.back}
      </Link>

      {/* Imagen principal */}
      <div
        className={`w-full h-56 md:h-72 rounded-xl border border-[var(--border)] bg-gradient-to-b from-[var(--card-from)] to-[var(--card-to)] flex items-center justify-center mb-6 overflow-hidden ${project.image ? "cursor-zoom-in" : ""}`}
        onClick={() => project.image && setLightbox(project.image)}
      >
        {project.image
          ? <img src={project.image} alt={project.title[lang]} className="w-full h-full object-cover" />
          : <IconImage />
        }
      </div>

      {/* Título + botones */}
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-xl font-bold text-[#111] dark:text-white">{project.title[lang]}</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{project.description[lang]}</p>
        </div>
        <div className="flex gap-2 flex-shrink-0">
          {project.private ? (
            <span className="flex items-center gap-2 px-4 py-2 rounded-lg border border-[var(--border)] bg-gradient-to-b from-[var(--inner-from)] to-[var(--inner-to)] text-sm text-gray-500 dark:text-gray-400">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
              </svg>
              {lbl.private}
            </span>
          ) : (
            <>
              <a
                href={project.github || "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-lg border border-[var(--border)] bg-gradient-to-b from-[var(--inner-from)] to-[var(--inner-to)] text-sm text-gray-500 dark:text-gray-400 hover:border-[var(--border-hover)] hover:text-[#111] dark:hover:text-white transition-all duration-200"
              >
                <IconGitHub />
                {lbl.code}
              </a>
              <a
                href={project.demo || "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-lg border border-[var(--border)] bg-gradient-to-b from-[var(--inner-from)] to-[var(--inner-to)] text-sm text-gray-500 dark:text-gray-400 hover:border-[var(--border-hover)] hover:text-[#111] dark:hover:text-white transition-all duration-200"
              >
                <IconExternalLink />
                {lbl.demo}
              </a>
            </>
          )}
        </div>
      </div>

      {/* Contenido — 2 columnas */}
      <div className="grid grid-cols-1 md:grid-cols-[1fr_220px] gap-8 mb-10">

        {/* Columna izquierda */}
        <div className="flex flex-col gap-8">

          {/* Sobre el proyecto */}
          <div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">{lbl.about}</p>
            <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">{project.fullDescription[lang]}</p>
          </div>

          {/* Funcionalidades */}
          <div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">{lbl.features}</p>
            <ul className="flex flex-col gap-2">
              {project.features[lang].map((f, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-300">
                  <svg className="w-4 h-4 flex-shrink-0 mt-0.5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                  {f}
                </li>
              ))}
            </ul>
          </div>

          {/* Galería */}
          <div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">{lbl.gallery}</p>
            <div className="grid grid-cols-3 gap-3">
              {project.gallery.map((img, i) => (
                <div
                  key={i}
                  className={`h-28 rounded-lg border border-[var(--border)] bg-gradient-to-b from-[var(--card-from)] to-[var(--card-to)] flex items-center justify-center overflow-hidden transition-opacity duration-200 ${img ? "cursor-zoom-in hover:opacity-90" : ""}`}
                  onClick={() => img && setLightbox(img)}
                >
                  {img
                    ? <img src={img} alt={`${project.title[lang]} ${i + 1}`} className="w-full h-full object-cover" />
                    : <svg className="w-6 h-6 text-gray-600 dark:text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 18h16.5M3.75 4.5h16.5A1.5 1.5 0 0121.75 6v12a1.5 1.5 0 01-1.5 1.5H3.75A1.5 1.5 0 012.25 18V6a1.5 1.5 0 011.5-1.5z" />
                      </svg>
                  }
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Columna derecha */}
        <div className="flex flex-col gap-6">

          {/* Stack */}
          <div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">{lbl.stack}</p>
            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((s) => (
                <span
                  key={s}
                  className="text-xs px-2 py-1 rounded-md border border-[var(--border)] bg-gradient-to-b from-[var(--inner-from)] to-[var(--inner-to)] text-[#111] dark:text-white"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          {/* Detalles */}
          <div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">{lbl.details}</p>
            <div className="flex flex-col gap-3">
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">{lbl.role}</p>
                <p className="text-sm font-semibold text-[#111] dark:text-white mt-0.5">{project.role[lang]}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">{lbl.year}</p>
                <p className="text-sm font-semibold text-[#111] dark:text-white mt-0.5">{project.year}</p>
              </div>
              {project.company && (
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{lbl.company}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <img
                      src={project.company.logo}
                      alt={project.company.name}
                      className="h-5 w-auto object-contain"
                    />
                    <p className="text-sm font-semibold text-[#111] dark:text-white">{project.company.name}</p>
                  </div>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>

      {/* Navegación prev / next */}
      <div className="flex items-center justify-between border-t border-[var(--border)] pt-6">
        {prev ? (
          <Link
            href={`/projects/${prev.slug}`}
            className="flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400 hover:text-[#111] dark:hover:text-white transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
            </svg>
            {prev.title[lang]}
          </Link>
        ) : <span />}

        {next && (
          <Link
            href={`/projects/${next.slug}`}
            className="flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400 hover:text-[#111] dark:hover:text-white transition-colors"
          >
            {next.title[lang]}
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </Link>
        )}
      </div>

    </div>
  );
}
