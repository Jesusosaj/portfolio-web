"use client";
import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { stackItems } from "@/data/stack";
import { useLang } from "@/context/LangContext";

const labels = {
  es: { title: "Stack tecnológico", button: "Ver todas las tecnologías", groups: { "Backend": "Backend", "Base de Datos": "Base de Datos", "DevOps y nube": "DevOps y nube", "Frontend": "Frontend", "Otros": "Otros" } },
  en: { title: "Tech stack",        button: "View all technologies",     groups: { "Backend": "Backend", "Base de Datos": "Databases",           "DevOps y nube": "DevOps & Cloud",  "Frontend": "Frontend", "Otros": "Other" } },
};

const groupOrder = ["Backend", "Base de Datos", "DevOps y nube", "Frontend", "Otros"];

export function StackModal() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { lang } = useLang();
  const lbl = labels[lang];

  useEffect(() => {
    setMounted(true);
  }, []);

  const grouped = groupOrder.reduce<Record<string, typeof stackItems>>((acc, group) => {
    const items = stackItems.filter((i) => i.group === group);
    if (items.length) acc[group] = items;
    return acc;
  }, {});

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="mt-4 px-3 py-1 bg-gradient-to-b from-[var(--inner-from)] to-[var(--inner-to)] border border-[var(--border)] rounded-lg text-xs text-gray-500 dark:text-gray-400 hover:bg-gradient-to-b hover:from-[var(--inner-hover-from)] hover:to-[var(--inner-hover-to)] transition-colors duration-200 cursor-pointer"
      >
        {lbl.button}
      </button>

      {mounted && open && createPortal(
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/30 dark:bg-black/60 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <div
            className="relative z-10 w-full max-w-lg rounded-xl border border-[var(--border-hover)] bg-gradient-to-b from-[var(--card-from)] to-[var(--card-to)] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-bold text-[#111] dark:text-white">{lbl.title}</h2>
              <button
                onClick={() => setOpen(false)}
                className="text-gray-400 hover:text-[#111] dark:hover:text-white transition-colors cursor-pointer"
                aria-label="Cerrar"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Grupos */}
            <div className="flex flex-col gap-4">
              {Object.entries(grouped).map(([group, items]) => (
                <div key={group}>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">{lbl.groups[group as keyof typeof lbl.groups]}</p>
                  <div className="flex flex-wrap gap-2 cursor-pointer">
                    {items.map((item) => (
                      <div
                        key={item.name}
                        className="flex items-center gap-2 px-3 py-2 rounded-lg border border-[var(--border)] bg-gradient-to-b from-[var(--inner-from)] to-[var(--inner-to)] hover:border-[var(--border-hover)] hover:from-[var(--inner-hover-from)] hover:to-[var(--inner-hover-to)] transition-all duration-200"
                      >
                        <Image
                          src={item.logo}
                          alt={item.name}
                          width={18}
                          height={18}
                          className="w-4 h-4 object-contain"
                        />
                        <span className="text-xs font-medium text-[#111] dark:text-white whitespace-nowrap">
                          {item.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
