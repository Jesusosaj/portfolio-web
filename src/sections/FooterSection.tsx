"use client";

import { useLang } from "@/context/LangContext";
import { navbarLinks } from "@/data/navbar";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function FooterSection() {
    const { lang } = useLang();
    const links = navbarLinks[lang];
    const pathname = usePathname();

    return (
        <div className="w-full md:max-w-[85%] lg:max-w-[80%] xl:max-w-[65%] mx-auto flex flex-col justify-center items-center py-5 gap-8">
            <div className="text-[#0f0f0f] text-xl font-bold dark:text-white">jhezus.</div>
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
            <span className="text-sm text-gray-400">© Integramente desarrollado por Jesus Sosa.</span>
        </div>
    );
}