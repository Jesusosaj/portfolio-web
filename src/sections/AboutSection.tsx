"use client";

import Card from "@/components/Card";
import { useLang } from "@/context/LangContext";
import { aboutContent } from "@/data/about";

const icons: Record<string, React.ReactNode> = {
  list: (
    <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 6.75h12M8.25 12h12m-12 5.25h12M3.75 6.75h.007v.008H3.75V6.75zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zM3.75 12h.007v.008H3.75V12zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm-.375 5.25h.007v.008H3.75v-.008zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
    </svg>
  ),
  sync: (
    <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
    </svg>
  ),
  code: (
    <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
    </svg>
  ),
  bolt: (
    <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
    </svg>
  ),
};

function parseBold(text: string) {
  const parts = text.split(/(<b>.*?<\/b>)/g);
  return parts.map((part, i) => {
    if (part.startsWith("<b>") && part.endsWith("</b>")) {
      return <strong key={i} className="font-semibold text-[#111] dark:text-white">{part.slice(3, -4)}</strong>;
    }
    return part;
  });
}

export default function AboutSection() {
  const { lang } = useLang();
  const c = aboutContent[lang];

  return (
    <section id="about" className="py-20">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">

        {/* Columna izquierda — Bio (sin card) */}
        <div className="flex flex-col gap-6">
          <div>
            <h2 className="text-lg font-bold text-[#111] dark:text-white mb-1">{c.title}</h2>
            <div className="w-16 h-1 bg-[var(--accent)] rounded-full mb-4" />
            <div className="flex flex-col gap-4">
              {c.bio.map((paragraph, i) => (
                <p key={i} className="text-base text-gray-500 dark:text-gray-400 leading-relaxed">
                  {parseBold(paragraph)}
                </p>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="flex gap-6">
            {c.stats.map((stat, i) => (
              <div key={i}>
                <p className="text-2xl font-bold text-[#111] dark:text-white">{stat.value}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Chips */}
          <div className="flex flex-wrap gap-2">
            {c.chips.map((chip, i) => (
              <span
                key={i}
                className="text-xs px-3 py-1.5 rounded-lg border border-[var(--border)] bg-gradient-to-b from-[var(--inner-from)] to-[var(--inner-to)] text-gray-600 dark:text-gray-300"
              >
                {chip}
              </span>
            ))}
          </div>
        </div>

        {/* Columna derecha — Card con Como trabajo + Trayectoria */}
        <Card className="p-6 flex flex-col gap-8">

          {/* Como trabajo */}
          <div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">{c.workTitle}</p>
            <div className="flex flex-col gap-2">
              {c.work.map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 px-4 py-3 rounded-lg border border-[var(--border)] bg-gradient-to-b from-[var(--inner-from)] to-[var(--inner-to)] text-gray-600 dark:text-gray-300"
                >
                  <span className="text-gray-400 dark:text-gray-500">{icons[item.icon]}</span>
                  <span className="text-sm">{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Trayectoria */}
          <div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">{c.trajectoryTitle}</p>
            <div className="flex flex-col gap-4">
              {c.trajectory.map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="flex flex-col items-center mt-1">
                    <div className="w-2 h-2 rounded-full bg-gray-400 dark:bg-gray-500 flex-shrink-0" />
                    {i < c.trajectory.length - 1 && (
                      <div className="w-px flex-1 min-h-[24px] bg-[var(--border)] mt-1" />
                    )}
                  </div>
                  <div className="pb-1">
                    <p className="text-xs text-gray-500 dark:text-gray-400">{item.year}</p>
                    <p className="text-sm font-semibold text-[#111] dark:text-white">{item.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </Card>
      </div>
    </section>
  );
}
