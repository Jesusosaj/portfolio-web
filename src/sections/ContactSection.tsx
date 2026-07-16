"use client";

import Card from "@/components/Card";
import GitHub from "@/components/icons/Github";
import LinkedIn from "@/components/icons/LinkedIn";
import { useLang } from "@/context/LangContext";
import { contactContent } from "@/data/contact";
import { useState } from "react";

function IconMail() {
  return (
    <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
    </svg>
  );
}

function IconLocation() {
  return (
    <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
    </svg>
  );
}

function IconSend() {
  return (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
    </svg>
  );
}

const inputClass = "w-full px-3 py-2.5 rounded-lg border border-[var(--border)] bg-[var(--input-bg)] text-sm text-[#111] dark:text-white placeholder:text-gray-500 dark:placeholder:text-gray-600 focus:outline-none focus:border-[var(--border-hover)] transition-colors";

export default function ContactSection() {
  const { lang } = useLang();
  const c = contactContent[lang];

  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    const res = await fetch("/api/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const newStatus = res.ok ? "success" : "error";
    setStatus(newStatus);
    if (res.ok) setForm({ name: "", email: "", subject: "", message: "" });
    setTimeout(() => setStatus("idle"), 4000);
  };

  return (
    <section id="contact" className="py-20">
      <Card className="p-6 md:p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {/* Columna izquierda */}
          <div className="flex flex-col gap-6">
            <div>
              <h2 className="text-xl font-bold text-[#111] dark:text-white mb-1">{c.title}</h2>
              <div className="w-16 h-1 bg-[var(--accent)] rounded-full mb-3" />
              <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{c.subtitle}</p>
            </div>

            {/* Info */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2.5 text-sm text-gray-500 dark:text-gray-400">
                <IconMail />
                <span>{c.email}</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-gray-500 dark:text-gray-400">
                <IconLocation />
                <span>{c.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500 flex-shrink-0" />
                <span className="text-sm text-gray-500 dark:text-gray-400">{c.availability}</span>
              </div>
            </div>

            {/* Redes */}
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">{c.findMe}</p>
              <div className="flex gap-2">
                <a
                  href="https://github.com/jhezus"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-lg border border-[var(--border)] bg-gradient-to-b from-[var(--inner-from)] to-[var(--inner-to)] text-gray-500 dark:text-gray-400 hover:border-[var(--border-hover)] hover:text-[#111] dark:hover:text-white transition-all duration-200"
                >
                  <GitHub size={16} />
                </a>
                <a
                  href="https://linkedin.com/in/jesusjsosa"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-lg border border-[var(--border)] bg-gradient-to-b from-[var(--inner-from)] to-[var(--inner-to)] text-gray-500 dark:text-gray-400 hover:border-[var(--border-hover)] hover:text-[#111] dark:hover:text-white transition-all duration-200"
                >
                  <LinkedIn size={16} />
                </a>
              </div>
            </div>
          </div>

          {/* Columna derecha — Formulario */}
          <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs text-gray-500 dark:text-gray-400">{c.form.name}</label>
                <input type="text" name="name" value={form.name} onChange={handleChange} required placeholder="" className={inputClass} />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs text-gray-500 dark:text-gray-400">{c.form.email}</label>
                <input type="email" name="email" value={form.email} onChange={handleChange} required placeholder="" className={inputClass} />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs text-gray-500 dark:text-gray-400">{c.form.subject}</label>
              <input type="text" name="subject" value={form.subject} onChange={handleChange} required placeholder="" className={inputClass} />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs text-gray-500 dark:text-gray-400">{c.form.message}</label>
              <textarea rows={5} name="message" value={form.message} onChange={handleChange} required placeholder="" className={`${inputClass} resize-none`} />
            </div>

            {status === "success" && (
              <p className="text-sm text-green-500">Mensaje enviado correctamente.</p>
            )}
            {status === "error" && (
              <p className="text-sm text-red-500">Hubo un error al enviar. Intentá de nuevo.</p>
            )}

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={status === "loading"}
                className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#111] dark:bg-white text-white dark:text-[#111] text-sm font-medium hover:opacity-90 transition-opacity cursor-pointer disabled:opacity-50"
              >
                <IconSend />
                {status === "loading" ? "Enviando..." : c.form.submit}
              </button>
            </div>
          </form>

        </div>
      </Card>
    </section>
  );
}
