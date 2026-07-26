import type { Metadata } from "next";
import { Manrope , Cairo, Tajawal} from "next/font/google";
import {NextIntlClientProvider, hasLocale} from 'next-intl';
import {notFound} from 'next/navigation';
import {routing} from '@/i18n/routing';
import "../globals.css";

// Arabic Font
// const noto_sans_arabic = Cairo({
//   variable: "--font-noto-sans-arabic",
//   subsets: ["arabic"],
// });

const noto_sans_arabic = Tajawal({
  variable: "--font-noto-sans-arabic",
  subsets: ["arabic"],
  weight: ["300", "400", "500", "700"],
});


// English Font
const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});


export const metadata: Metadata = {
  applicationName: "Arwa Portfolio",
  title: "Arwa Mohammad | Full-Stack Developer",
  description:
    "Portfolio of Arwa Mohammad, a Full-Stack Developer specializing in modern web applications.",
  keywords: [
    "Arwa Mohammad",
    "Full-Stack Developer",
    "Next.js",
    "React",
    "TypeScript",
    "Express.js",
    "Node.js",
    "AI",
    "Portfolio",
  ],
  authors: [{ name: "Arwa Mohammad" }],
  creator: "Arwa Mohammad",

  openGraph: {
    title: "Arwa Mohammad | Full-Stack Developer",
    description:
      "Portfolio of Arwa Mohammad showcasing modern web applications and AI-powered solutions.",
    images: ["/og-image.png"], //1200 × 630 px
    type: "website",
  }
};


export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{locale: string}>;
}>) {
  const {locale} = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  return (
    <html
      lang={locale}
      dir={locale === "ar" ? "rtl" : "ltr"}
      className={`${noto_sans_arabic.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="">
        <NextIntlClientProvider>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
