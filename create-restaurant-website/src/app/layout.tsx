import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Saksaul (Саксаул) | Authentic Kazakh & Central Asian Cuisine in Astana",
  description: "Experience genuine nomad hospitality, masterfully prepared Beshbarmak, Hansky Plov, open-fire grill, and traditional Kazakh cultural attire try-ons near the Bayterek Tower.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-amber-50/30 text-stone-900 antialiased font-sans min-h-screen flex flex-col selection:bg-amber-600 selection:text-white">
        {children}
      </body>
    </html>
  );
}
