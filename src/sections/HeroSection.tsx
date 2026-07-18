"use client";

import Card from "@/components/Card";
import Image from "next/image";
import GitHub from "@/components/icons/Github";
import LinkedIn from "@/components/icons/LinkedIn";
import { experienceItems } from "@/data/experience";
import { useLang } from "@/context/LangContext";
import { stackItems } from "@/data/stack";
import Link from "next/link";
import { ExperienceItem } from "@/components/ExperienceItem";
import { StackModal } from "@/components/StackModal";

const heroContent = {
  es: {
    status:          "Disponible",
    role:            "DESARROLLADOR DE SOFTWARE",
    description:     "Especialista en Backend, capaz de moverme por todo el stack cuando se necesita.",
    descriptionTablet: "Especialista en Backend, capaz de moverme por todo el stack cuando se necesita.",
    visitMy:         "VISITA MIS",
    profiles:        "Perfiles",
    checkMy:         "REVISA MIS",
    projects:        "Proyectos",
    experience:      "Experiencia",
    education:       "Educación",
    degree:          "Ingeniería en Informática",
    university:      "Universidad Integración de las Américas",
    period:          "2022 - Actualidad",
    otherCourses:    "Otros Cursos",
    courses:         ["Seminario Java", "Seminario Python", "Seminario Flutter"],
    stack:           "Stack",
    summary:         "Resumen",
    yearsExp:        "Años de experiencia",
    technologies:    "Tecnologías conocidas",
    available:       "Disponible para nuevas oportunidades",
    contact:         "Ponte en contacto conmigo o descarga mi curriculum.",
    downloadCV:      "Descargar CV",
  },
  en: {
    status:          "Available",
    role:            "SOFTWARE DEVELOPER",
    description:     "Backend specialist, able to move across the full stack when needed.",
    descriptionTablet: "I'm a Software Developer and Computer Engineering student.",
    visitMy:         "VISIT MY",
    profiles:        "Profiles",
    checkMy:         "CHECK MY",
    projects:        "Projects",
    experience:      "Experience",
    education:       "Education",
    degree:          "Computer Engineering",
    university:      "Universidad Integración de las Américas",
    period:          "2022 - Present",
    otherCourses:    "Other Courses",
    courses:         ["Java Seminar", "Python Seminar", "Flutter Seminar"],
    stack:           "Stack",
    summary:         "Summary",
    yearsExp:        "Years of experience",
    technologies:    "Known technologies",
    available:       "Available for new opportunities",
    contact:         "Get in touch with me or download my resume.",
    downloadCV:      "Download CV",
  },
};

export default function HeroSection() {
  const { lang } = useLang();
  const experience = experienceItems[lang];
  const t = heroContent[lang];

  return (
    <section id="home" className="py-20">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-auto">

        {/* Hero card */}
        <Card phantom={true} className="col-span-2 xl:col-span-2 xl:row-span-3 flex flex-col md:flex-row items-center justify-center gap-4 md:gap-6 p-6 md:p-8 xl:p-10">
          <Image
            src="/images/foto.webp"
            alt="Jesús Sosa"
            width={150}
            height={150}
            className="rounded-br-4xl rounded-tl-4xl w-24 h-24 md:w-20 md:h-20 xl:w-44 xl:h-44 object-cover flex-shrink-0"
          />
          <div className="flex flex-col items-center md:items-start gap-2 text-center md:text-left">
            <button className="flex items-center justify-center gap-2 mt-4 md:mt-0 px-3 py-1 bg-gradient-to-b from-[var(--inner-from)] to-[var(--inner-to)] border border-[var(--border)] rounded-lg text-xs text-gray-500 dark:text-gray-400 hover:bg-gradient-to-b hover:from-[var(--inner-hover-from)] hover:to-[var(--inner-hover-to)] transition-colors duration-200 cursor-pointer">
              <div className="flex items-center justify-center rounded-full w-2 h-2 bg-green-500"></div>
              {t.status}
            </button>
            <span className="text-gray-400 text-xs md:text-sm">{t.role}</span>
            <h1 className="text-2xl xl:text-3xl font-bold text-[#111] dark:text-white">Jesús Sosa.</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400 md:hidden xl:block">{t.description}</p>
          </div>
        </Card>

        {/* Perfiles */}
        <Card className="col-span-1 xl:col-span-1 xl:row-span-3 p-3 md:p-4 xl:p-6 flex flex-col gap-2 justify-center">
          <div className="flex items-center justify-center gap-2 md:gap-4 xl:gap-10 mb-2 md:mb-3 xl:mb-4 relative bg-gradient-to-b from-[var(--inner-from)] to-[var(--inner-to)] border border-[var(--border)] rounded-4xl p-3 md:p-4 xl:p-6">
            <Link href="https://github.com/Jesusosaj" target="_blank">
              <div className="relative bg-gradient-to-b from-[var(--inner-from)] to-[var(--inner-to)] border border-[var(--border)] p-2 md:p-3 xl:p-4 rounded-full hover:bg-gradient-to-b hover:from-[var(--inner-hover-from)] hover:to-[var(--inner-hover-to)] transition-colors duration-200 cursor-pointer">
                <GitHub size={28} className="fill-[#111] dark:fill-[#e3e3e3]" />
              </div>
            </Link>
            <Link href="https://www.linkedin.com/in/jesusjsosa" target="_blank">
              <div className="relative bg-gradient-to-b from-[var(--inner-from)] to-[var(--inner-to)] border border-[var(--border)] p-2 md:p-3 xl:p-4 rounded-full hover:bg-gradient-to-b hover:from-[var(--inner-hover-from)] hover:to-[var(--inner-hover-to)] transition-colors duration-200 cursor-pointer">
                <LinkedIn size={28} className="fill-[#111] dark:fill-[#e3e3e3]" />
              </div>
            </Link>
          </div>
          <span className="text-[10px] md:text-xs font-regular text-gray-500 dark:text-gray-400 tracking-widest uppercase">{t.visitMy}</span>
          <span className="text-base md:text-lg font-bold text-[#111] dark:text-white">
            {t.profiles}
            <div className="w-12 md:w-16 h-1 bg-[var(--accent)] rounded-full mb-1 mt-1"></div>
          </span>
        </Card>

        {/* Proyectos */}
        <Card className="col-span-1 xl:col-span-1 xl:row-span-3 p-3 md:p-4 xl:p-6 flex flex-col gap-2 justify-center">
          <Link href={"/projects"}>
            <div className="flex items-center justify-center relative bg-gradient-to-b from-[var(--inner-from)] to-[var(--inner-to)] border border-[var(--border)] rounded-4xl mb-2 md:mb-3 xl:mb-4 overflow-hidden hover:bg-gradient-to-b hover:from-[var(--inner-hover-from)] hover:to-[var(--inner-hover-to)] transition-colors duration-200 cursor-pointer">
              <Image
                src="/images/projects.webp"
                alt={t.projects}
                width={500}
                height={500}
                className="w-20 h-20 md:w-24 md:h-24 xl:w-30 xl:h-30 object-contain transition-all duration-300 group-hover:blur-sm group-hover:scale-105"
              />
            </div>
          </Link>
          <span className="text-[10px] md:text-xs font-regular text-gray-500 dark:text-gray-400 tracking-widest uppercase">{t.checkMy}</span>
          <span className="text-base md:text-lg font-bold text-[#111] dark:text-white">
            {t.projects}
            <div className="w-12 md:w-16 h-1 bg-[var(--accent)] rounded-full mb-1 mt-1"></div>
          </span>
        </Card>

        {/* Descripción tablet */}
        <p className="hidden md:block xl:hidden col-span-4 text-sm text-gray-500 dark:text-gray-400 -mt-1">
          {t.descriptionTablet}
        </p>

        {/* Experiencia */}
        <Card className="col-span-2 md:col-span-4 xl:col-span-2 xl:row-span-3 p-6 md:order-3 xl:order-2">
          <h4 className="text-lg font-bold text-[#111] dark:text-white">
            {t.experience}
            <div className="w-16 h-1 bg-[var(--accent)] rounded-full mt-1"></div>
          </h4>
          <div className="relative mt-4">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-1 gap-2 overflow-y-auto max-h-[250px] md:max-h-none xl:max-h-[250px] pr-2 no-scrollbar">
              {experience.map((item, index) => (
                <ExperienceItem key={index} item={item} />
              ))}
            </div>
            <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-10 bg-gradient-to-t from-[var(--card-to)] to-transparent md:hidden xl:block" />
          </div>
        </Card>

        {/* Educación */}
        <Card phantom={true} className="col-span-2 xl:col-span-1 xl:row-span-3 p-6 md:order-1 xl:order-1">
          <h4 className="text-lg font-bold text-[#111] dark:text-white">
            {t.education}
            <div className="w-16 h-1 bg-[var(--accent)] rounded-full mt-1"></div>
          </h4>
          <div className="flex flex-col gap-2 mt-4">
            <span className="font-semibold text-[#111] dark:text-white text-md">{t.degree}</span>
            <span className="text-gray-500 dark:text-gray-400 font-regular text-xs">{t.university}</span>
            <div className="flex items-center gap-2 border border-[var(--border)] bg-gradient-to-b from-[var(--inner-from)] to-[var(--inner-to)] rounded-lg px-3 py-1 w-max">
              <span className="text-gray-500 dark:text-gray-400 font-regular text-xs">{t.period}</span>
            </div>
            <span className="text-md font-bold text-[#111] dark:text-white">
              {t.otherCourses}
              <div className="w-16 h-1 bg-[var(--accent)] rounded-full mb-1 mt-1"></div>
            </span>
            <ul className="flex flex-col gap-1 mt-1">
              {t.courses.map((course) => (
                <li key={course} className="text-gray-500 dark:text-gray-400 font-regular text-xs">
                  <div className="w-2 h-2 bg-[var(--accent)] rounded-full inline-block mr-2"></div>
                  {course}
                </li>
              ))}
            </ul>
          </div>
        </Card>

        {/* Stack */}
        <Card phantom={true} className="col-span-2 xl:col-span-1 xl:row-span-3 p-6 md:order-2 xl:order-3">
          <h4 className="text-lg font-bold text-[#111] dark:text-white">
            {t.stack}
            <div className="w-16 h-1 bg-[var(--accent)] rounded-full mt-1"></div>
          </h4>
          <div className="grid grid-cols-4 gap-3 mt-4">
            {stackItems.map((item, index) => (
              <div
                key={index}
                data-tooltip={item.name}
                className={`flex items-center justify-center border border-[var(--border)] bg-gradient-to-b from-[var(--inner-from)] to-[var(--inner-to)] rounded-lg p-3 hover:border-white/15 hover:from-[var(--inner-hover-from)] hover:to-[var(--inner-hover-to)] transition-all duration-200 cursor-pointer tooltip ${index >= 12 ? "hidden" : ""}`}
              >
                <Image
                  src={item.logo}
                  alt={item.name}
                  width={30}
                  height={30}
                  className="w-8 h-8 object-contain"
                />
              </div>
            ))}
          </div>
          <div className="flex items-center justify-start">
            <StackModal />
          </div>
        </Card>

        {/* Resumen */}
        <Card className="col-span-2 md:col-span-4 xl:col-span-4 xl:row-span-1 p-6 md:order-4 xl:order-4">
          <h4 className="text-lg font-bold text-[#111] dark:text-white">
            {t.summary}
            <div className="w-16 h-1 bg-[var(--accent)] rounded-full mt-1"></div>
          </h4>
          <div className="flex flex-col md:flex-row items-start md:items-center gap-4 mt-4 w-full">
            <div className="flex items-center justify-start gap-8 md:gap-10">
              <div className="flex flex-col items-center justify-center">
                <p className="text-xl text-gray-500 dark:text-gray-400 mt-4">+3</p>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{t.yearsExp}</p>
              </div>
              <div className="flex flex-col items-center justify-center">
                <p className="text-xl text-gray-500 dark:text-gray-400 mt-4">+10</p>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{t.technologies}</p>
              </div>
            </div>
            <div className="hidden md:block w-1 h-10 bg-white/5 rounded-full"></div>
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 md:gap-2 w-full">
              <div className="flex flex-col items-start justify-center">
                <span className="text-lg md:text-2xl text-gray-500 dark:text-gray-400">{t.available}</span>
                <span className="text-sm text-gray-500 dark:text-gray-400 mt-1">{t.contact}</span>
              </div>
              <div className="flex items-center justify-start md:justify-center md:mr-4">
                <a
                  href="/CV Jesus Sosa.pdf"
                  download
                  className="group flex items-center gap-2 px-4 py-2 bg-gradient-to-b from-[var(--inner-from)] to-[var(--inner-to)] border border-[var(--border-hover)] rounded-lg text-sm text-gray-700 dark:text-gray-300 hover:border-[var(--border-active)] hover:from-[var(--inner-hover-from)] hover:to-[var(--inner-hover-to)] hover:text-[#111] dark:hover:text-white transition-all duration-200"
                >
                  <svg
                    className="w-4 h-4 text-gray-600 dark:text-gray-400 group-hover:text-[#111] dark:group-hover:text-white group-hover:translate-y-0.5 transition-all duration-200"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
                  </svg>
                  {t.downloadCV}
                </a>
              </div>
            </div>
          </div>
        </Card>

      </div>
    </section>
  );
}
