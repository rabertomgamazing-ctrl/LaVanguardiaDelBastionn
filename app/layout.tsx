import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "La Vanguardia del Bastión",
  description: "Página oficial de tu juego de estrategia y fantasía.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
