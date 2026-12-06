import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { LocaleProvider } from "@/context/LocaleContext";
import "./globals.css";

export const metadata: Metadata = {
  title: "Exclusive Tint | Polarizado y protección vehicular",
  description:
    "Polarizado cerámico, protección de pintura PPF y recubrimiento cerámico con corte digital de precisión.",
};

export const viewport: Viewport = {
  themeColor: "#0a0a0b",
  colorScheme: "dark light",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es" className="h-full" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `try{var theme=localStorage.getItem("exclusive-tint-theme");document.documentElement.dataset.theme=theme==="light"?"light":"dark";document.documentElement.style.colorScheme=theme==="light"?"light":"dark"}catch(e){document.documentElement.dataset.theme="dark"}` }} />
      </head>
      <body className="min-h-screen bg-canvas text-ink antialiased">
        <LocaleProvider>{children}</LocaleProvider>
      </body>
    </html>
  );
}
