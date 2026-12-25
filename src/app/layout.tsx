import type { Metadata, Viewport } from "next";
import { Atkinson_Hyperlegible_Next, Jost } from "next/font/google";
import { ActionBar } from "@/components/ActionBar";
import { BookingProvider } from "@/components/booking/BookingProvider";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { RevealObserver } from "@/components/RevealObserver";
import { SmoothScroll } from "@/components/SmoothScroll";
import { clinic, doctors } from "@/content/site";
import "./globals.css";

// Display: Jost, a Futura-style geometric with a quiet luxury voice. Text: Atkinson Hyperlegible, built for legibility.
const jost = Jost({ variable: "--font-display-face", subsets: ["latin"], weight: ["300", "400", "500"], display: "swap" });
const atkinson = Atkinson_Hyperlegible_Next({ variable: "--font-atkinson", subsets: ["latin"], weight: ["400", "500", "600"], display: "swap", adjustFontFallback: false });

export const metadata: Metadata = {
  metadataBase: new URL(clinic.siteUrl),
  title: {
    default: "Ekadanttalaya Dental Clinic, Kalaburagi (Gulbarga): Root Canal and Implant Specialists",
    template: "%s | Ekadanttalaya, Kalaburagi",
  },
  description:
    "MDS Endodontist and MDS Prosthodontist in Kalaburagi. Root canals designed to be painless, often in a single visit; crowns, implants and veneers. Book on WhatsApp.",
  openGraph: { type: "website", locale: "en_IN", siteName: clinic.fullName, images: ["/photos/reception.jpg"] },
};

export const viewport: Viewport = { themeColor: "#f6f1eb", viewportFit: "cover" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  name: clinic.fullName,
  url: clinic.siteUrl,
  image: `${clinic.siteUrl}/photos/reception.jpg`,
  logo: `${clinic.siteUrl}/icon.svg`,
  telephone: clinic.phoneE164,
  slogan: clinic.tagline,
  medicalSpecialty: ["Endodontic", "Prosthodontic"],
  isAcceptingNewPatients: true,
  currenciesAccepted: "INR",
  hasMap: clinic.mapsUrl,
  address: { "@type": "PostalAddress", addressLocality: clinic.city, addressRegion: clinic.region, addressCountry: "IN" },
  employee: Object.values(doctors).map((d) => ({
    "@type": "Person",
    name: d.name,
    jobTitle: d.specialty,
    ...(d.award ? { award: `${d.award.title}, ${d.award.event}, ${d.award.date}` } : {}),
    alumniOf: d.education.map((e) => ({ "@type": "EducationalOrganization", name: e.school })),
  })),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${jost.variable} ${atkinson.variable} antialiased`} suppressHydrationWarning>
      <head>
        {/* Marks JS as available before first paint, so reveal/draw-in states never hide content without JS */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[90] focus:bg-ink focus:px-4 focus:py-2 focus:text-enamel">
          Skip to content
        </a>
        <SmoothScroll>
          <BookingProvider>
            <Header />
            <main id="main">{children}</main>
            <Footer />
            <ActionBar />
            <RevealObserver />
          </BookingProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}
