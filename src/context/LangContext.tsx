"use client";

import { createContext, useContext, useState } from "react";
import { Montserrat } from "next/font/google";

type Lang = "es" | "en";

interface LangContextType {
  lang: Lang;
  setLang: (lang: Lang) => void;
}

const LangContext = createContext<LangContextType>({
  lang: "es",
  setLang: () => {},
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("es");

  return (
    <LangContext.Provider value={{ lang, setLang }}>
      <html lang={lang} className={`${montserrat.variable} h-full antialiased`}>
        {children}
      </html>
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}