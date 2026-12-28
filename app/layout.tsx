import type { Metadata } from "next";
import { Inter, Rajdhani } from "next/font/google";
import CartDrawer from "@/components/CartDrawer";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import QuickView from "@/components/QuickView";
import Toasts from "@/components/Toasts";
import { StoreProvider } from "@/lib/store";
import "./globals.css";

const rajdhani = Rajdhani({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.firstclassracing.com.au"),
  title: {
    default: "Firstclass Racing — Premium Australian Karting Superstore",
    template: "%s | Firstclass Racing",
  },
  description:
    "Firstclass Racing (FCR) is your complete Australian karting superstore — premium kart parts, engines, racing equipment and professional race team services.",
  keywords: [
    "karting Australia",
    "kart parts",
    "racing karts",
    "kart engines",
    "racewear",
    "Firstclass Racing",
  ],
  openGraph: {
    type: "website",
    siteName: "Firstclass Racing",
    title: "Firstclass Racing — Premium Australian Karting Superstore",
    description:
      "Premium karting parts, engines, racing equipment and professional race team services.",
    images: ["/logo-original.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Firstclass Racing — Premium Australian Karting Superstore",
    description:
      "Premium karting parts, engines, racing equipment and professional race team services.",
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "Firstclass Racing",
      alternateName: "FCR",
      url: "https://www.firstclassracing.com.au",
      sameAs: ["https://www.instagram.com/firstclass_racing/"],
    },
    {
      "@type": "WebSite",
      name: "Firstclass Racing",
      url: "https://www.firstclassracing.com.au",
      potentialAction: {
        "@type": "SearchAction",
        target: "https://www.firstclassracing.com.au/search?q={search_term_string}",
        "query-input": "required name=search_term_string",
      },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-AU" className={`${rajdhani.variable} ${inter.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <StoreProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <CartDrawer />
          <QuickView />
          <Toasts />
        </StoreProvider>
      </body>
    </html>
  );
}
