import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { LangProvider } from "@/context/LangContext";
import { ThemeProvider } from "@/context/ThemeContext";
import FooterSection from "@/sections/FooterSection";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Jesús Sosa — Desarrollador de Software",
  description: "Desarrollador de Software especializado en .NET, microservicios y APIs REST. Experiencia con Docker, Kubernetes, Azure y Oracle PL/SQL. Disponible para nuevas oportunidades.",
  icons: {
    icon: "/favicon/icono.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <LangProvider>
      <body className={`${montserrat.variable} min-h-full flex flex-col antialiased`}>
        <ThemeProvider>
          <Navbar />
          {children}
        </ThemeProvider>
        <FooterSection />
      </body>
    </LangProvider>
  );
}