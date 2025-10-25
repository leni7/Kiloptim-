import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kiloptim – Prototype",
  description: "Place de marché des kilos en soute – Maquette interactive",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
