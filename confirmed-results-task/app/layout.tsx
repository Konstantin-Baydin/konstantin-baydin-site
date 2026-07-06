import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Константин Байдин - руководитель коммерческого направления",
  description:
    "Руководитель по развитию продаж, клиентской базы и коммерческих процессов. Управление командами, аналитика, рост выручки, снижение оттока и развитие сотрудников.",
  openGraph: {
    title: "Константин Байдин - Executive Portfolio",
    description:
      "Коммерческие системы роста через людей, процессы и аналитику.",
    type: "website",
    locale: "ru_RU",
  },
  icons: {
    icon: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
