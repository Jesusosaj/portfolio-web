"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Language from "./icons/Language";
import DarkMode from "./icons/DarkMode";
import LightMode from "./icons/LightMode";
import { useLang } from "@/context/LangContext";
import { useTheme } from "@/context/ThemeContext";
import { navbarLinks } from "@/data/navbar";
import { t } from "@/data/translations";
import Phantom from "./icons/Phantom";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { lang, setLang } = useLang();
  const { theme, toggleTheme } = useTheme();
  const [toast, setToast] = useState("");
  const pathname = usePathname();

  const links = navbarLinks[lang];
  const txt = t[lang];
  const handleLang = (selected: "es" | "en") => {
    setLang(selected);
    setToast(selected === "es" ? txt.toggleLanguage : txt.toggleLanguage);
    setTimeout(() => setToast(""), 2500);
  };

  return (
    <>
      <nav className="w-full py-4 px-6 text-white mx-auto bg-[#fff] dark:bg-[#0f0f0f] fixed top-0 left-0 z-50">
        <div className="w-full md:max-w-[95%] lg:max-w-[90%] xl:max-w-[80%] mx-auto flex justify-between items-center">

          {/* Logo */}
          <div className="text-[#0f0f0f] text-xl font-bold dark:text-white flex items-center gap-2">
            <Phantom size={24} color="#858585ff" />
            jhezus.
          </div>

          {/* Links — desktop */}
          <ul className="hidden md:flex space-x-12">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={pathname === link.href ? "font-semibold text-[#0f0f0f] dark:text-white" : "text-[#3c3c3c] dark:text-gray-400 hover:text-[#0f0f0f] dark:hover:text-white transition"}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Iconos derecha — desktop */}
          <div className="hidden md:flex items-center gap-5">

            {/* Theme */}
            <div className="relative">
              <button
                onClick={toggleTheme}
                className="group flex items-center gap-1.5 hover:cursor-pointer"
              >
                {theme === "dark" ? (
                  <LightMode
                    size={22}
                    className="fill-[#3c3c3c] group-hover:fill-[#0f0f0f] dark:fill-gray-400 dark:group-hover:fill-white transition-all duration-200"
                  />
                ) : (
                  <DarkMode
                    size={22}
                    className="fill-[#3c3c3c] group-hover:fill-[#0f0f0f] dark:fill-gray-400 dark:group-hover:fill-white transition-all duration-200"
                  />
                )}
              </button>
            </div>

            {/* Language */}
            <div className="relative">
              <button
                onClick={() => handleLang(lang === "es" ? "en" : "es")}
                className="group flex items-center gap-1.5 hover:cursor-pointer"
              >
                <Language
                  size={22}
                  className="fill-[#3c3c3c] group-hover:fill-[#0f0f0f] dark:fill-gray-400 dark:group-hover:fill-white transition-all duration-200"
                />
                <span className="text-xs text-[#3c3c3c] group-hover:text-[#0f0f0f] dark:text-gray-400 dark:group-hover:text-white transition uppercase">
                  {lang}
                </span>
              </button>
            </div>
          </div>

          {/* Botón hamburguesa — mobile */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            <span className={`block w-6 h-0.5 bg-[#0f0f0f] dark:bg-white transition-all duration-300 ${isOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block w-6 h-0.5 bg-[#0f0f0f] dark:bg-white transition-all duration-300 ${isOpen ? "opacity-0" : ""}`} />
            <span className={`block w-6 h-0.5 bg-[#0f0f0f] dark:bg-white transition-all duration-300 ${isOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>

        {/* Menú mobile */}
        {isOpen && (
          <div className="md:hidden mt-4 px-6 pb-6 flex flex-col gap-4 bg-white dark:bg-[#0f0f0f] rounded-lg">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={pathname === link.href ? "font-semibold text-[#0f0f0f] dark:text-white" : "text-[#3c3c3c] hover:text-[#0f0f0f] dark:text-gray-400 dark:hover:text-white transition"}
              >
                {link.label}
              </Link>
            ))}
            <div className="flex items-center justify-between mt-2">
              <button onClick={toggleTheme} className="flex items-center gap-2 bg-[#0f0f0f] dark:bg-white/10 px-3 py-1.5 rounded-lg">
                {theme === "dark" ? (
                  <LightMode
                    size={18}
                    className="fill-[#fff] dark:fill-gray-400"
                  />
                ) : (
                  <DarkMode
                    size={18}
                    className="fill-[#fff] dark:fill-gray-400"
                  />
                )}
                <span className="text-sm font-semibold">{txt.theme}</span>
              </button>
              <div className="flex gap-2">
                <button
                  onClick={() => handleLang("es")}
                  className={`text-sm px-3 py-1.5 rounded-lg transition ${lang === "es" ? "bg-[#0f0f0f] dark:bg-white/15 dark:text-white font-semibold" : "text-[#3c3c3c] hover:bg-white/10 dark:text-gray-400 dark:hover:text-white"}`}
                >
                  ES
                </button>
                <button
                  onClick={() => handleLang("en")}
                  className={`text-sm px-3 py-1.5 rounded-lg transition ${lang === "en" ? "bg-[#0f0f0f] dark:bg-white/15 dark:text-white font-semibold" : "text-[#3c3c3c] hover:bg-white/10 dark:text-gray-400 dark:hover:text-white"}`}
                >
                  EN
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-[#1a1a1a] border border-white/10 text-white text-sm px-5 py-3 rounded-2xl shadow-xl">
          {toast}
        </div>
      )}
    </>
  );
}