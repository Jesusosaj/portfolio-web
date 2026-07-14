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
  title: "Desarrollador Backend .NET | APIs REST | Microservicios | Azure | +3 años experiencia",
  description: "Soy un desarrollador backend especializado en .NET, con experiencia en la creación de APIs REST y microservicios. Tengo más de 3 años de experiencia en el desarrollo de aplicaciones escalables y eficientes, utilizando tecnologías como Azure para implementar soluciones en la nube. Mi enfoque se centra en la calidad del código, la optimización del rendimiento y la entrega de soluciones que satisfagan las necesidades del cliente.",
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