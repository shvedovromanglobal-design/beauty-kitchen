import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Beauty Kitchen — студия красоты в Comcity",
  description: "Маникюр, педикюр, брови, ресницы, перманентный макияж и уход за лицом. Онлайн-запись в Beauty Kitchen.",
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
