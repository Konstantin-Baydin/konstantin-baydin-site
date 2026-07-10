import type { Metadata } from "next";
import "./globals.css";
import { MotionProvider } from "@/components/MotionProvider";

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
  robots: {
    index: true,
    follow: true,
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
      <body>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
