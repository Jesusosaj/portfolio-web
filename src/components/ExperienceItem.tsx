"use client";
import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { useLang } from "@/context/LangContext";

interface ExperienceItemProps {
  item: {
    logo: string;
    company: string;
    title: string;
    date: string;
    duration: string;
    mode: string;
    stack: string[];
    achievements: string[];
    description: string;
  };
}

const achievementIcons = [
  // Globe
  <svg key="globe" className="w-4 h-4 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253" />
  </svg>,
  // Sync
  <svg key="sync" className="w-4 h-4 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
  </svg>,
  // Bolt
  <svg key="bolt" className="w-4 h-4 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
  </svg>,
  // Document
  <svg key="doc" className="w-4 h-4 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
  </svg>,
];

const labels = {
  es: {
    period: "Periodo",
    duration: "Duración",
    modality: "Modalidad",
    stack: "Stack usado",
    achievements: "Logros y responsabilidades",
  },
  en: {
    period: "Period",
    duration: "Duration",
    modality: "Modality",
    stack: "Stack used",
    achievements: "Achievements & responsibilities",
  },
};

export function ExperienceItem({ item }: ExperienceItemProps) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { lang } = useLang();
  const lbl = labels[lang];

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <>
      {/* Card clickeable */}
      <div
        onClick={() => setOpen(true)}
        className="border border-[var(--border)] rounded-lg p-3 cursor-pointer transition-all duration-200 bg-gradient-to-b from-[var(--inner-from)] to-[var(--inner-to)] hover:border-[var(--border-hover)] hover:from-[var(--inner-hover-from)] hover:to-[var(--inner-hover-to)]"
      >
        <div className="flex items-center gap-4">
          <Image
            src={item.logo}
            alt={item.company}
            width={40}
            height={40}
            className="w-10 h-10 object-contain rounded-sm flex-shrink-0"
          />
          <div className="flex-1 min-w-0">
            <h5 className="text-xs md:text-sm font-semibold text-[#111] dark:text-white">{item.title}</h5>
            <span className="text-[10px] md:text-xs text-gray-500 dark:text-gray-400">
              {item.company} | {item.date}
              <span className="hidden md:inline"> | {item.mode}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Modal via portal */}
      {mounted && open && createPortal(
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/30 dark:bg-black/60 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <div className="absolute inset-0" />

          {/* Card — ancho normal en mobile/tablet, más ancho en desktop */}
          <div
            className="relative z-10 w-full max-w-md md:max-w-2xl max-h-[90vh] overflow-y-auto rounded-xl border border-[var(--border-hover)] bg-gradient-to-b from-[var(--card-from)] to-[var(--card-to)] p-6 shadow-2xl no-scrollbar"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Botón cerrar */}
            <button
              onClick={() => setOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-[#111] dark:hover:text-white transition-colors cursor-pointer"
              aria-label="Cerrar"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* ── Layout mobile / tablet ── */}
            <div className="md:hidden">
              <div className="flex items-center gap-4 mb-4">
                <Image
                  src={item.logo}
                  alt={item.company}
                  width={48}
                  height={48}
                  className="w-12 h-12 object-contain rounded-sm flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <h5 className="text-sm md:text-base font-semibold text-[#111] dark:text-white">{item.title}</h5>
                  <span className="text-[10px] md:text-xs text-gray-500 dark:text-gray-400">
                    {item.company} | {item.date}
                  </span>
                  <span className="block text-[10px] md:text-xs text-gray-500 dark:text-gray-400">{item.mode}</span>
                </div>
              </div>
              <div className="border-t border-[var(--border)] pt-4">
                <p className="text-xs md:text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{item.description}</p>
              </div>
            </div>

            {/* ── Layout desktop (xl) ── */}
            <div className="hidden md:block">
              {/* Header */}
              <div className="mb-5 pr-6">
                <h2 className="text-xl font-bold text-[#111] dark:text-white">{item.title}</h2>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">{item.company}</p>
              </div>

              {/* 2 columnas */}
              <div className="grid grid-cols-[180px_1fr] gap-0">
                {/* Columna izquierda */}
                <div className="flex flex-col gap-5 pr-6 border-r border-[var(--border)]">
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">{lbl.period}</p>
                    <p className="text-sm font-semibold text-[#111] dark:text-white">{item.date}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">{lbl.duration}</p>
                    <p className="text-sm font-semibold text-[#111] dark:text-white">{item.duration}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">{lbl.modality}</p>
                    <p className="text-sm font-semibold text-[#111] dark:text-white">{item.mode}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">{lbl.stack}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {item.stack.map((s) => (
                        <span
                          key={s}
                          className="text-xs px-2 py-0.5 rounded-md border border-[var(--border)] bg-gradient-to-b from-[var(--inner-from)] to-[var(--inner-to)] text-[#111] dark:text-white"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Columna derecha */}
                <div className="pl-6">
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">{lbl.achievements}</p>
                  <ul className="flex flex-col gap-3">
                    {item.achievements.map((achievement, i) => (
                      <li key={i} className="flex gap-3 items-start">
                        <span className="text-gray-500 dark:text-gray-400">
                          {achievementIcons[i % achievementIcons.length]}
                        </span>
                        <p className="text-sm text-gray-600 dark:text-gray-300 leading-snug">{achievement}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
