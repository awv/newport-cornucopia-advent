import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://advent.newportcornucopia.co.uk"),
  title: "Newport Cornucopia — Christmas Advent Calendar",
  description:
    "Open a window each day in December to discover Victorian Christmas stories and adverts from Newport.",
  openGraph: {
    type: "website",
    url: "https://advent.newportcornucopia.co.uk",
    siteName: "Newport Cornucopia",
    title: "Newport Cornucopia — Victorian Christmas Advent Calendar",
    description:
      "Open a window each day in December to discover Victorian Christmas stories and adverts from Newport.",
    images: [
      {
        url: "/images/adventcalendar.jpg?v=2",
        alt: "Newport Cornucopia Victorian Christmas Advent Calendar",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Newport Cornucopia — Victorian Christmas Advent Calendar",
    description:
      "Open a window each day in December to discover Victorian Christmas stories and adverts from Newport.",
    images: ["/images/adventcalendar.jpg?v=2"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${plusJakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#0b1715] text-[#f6efe2]">
        {children}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-7PZVTC0875"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-7PZVTC0875');
          `}
        </Script>
      </body>
    </html>
  );
}
