import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import WhatsAppLink from "@/components/WhatsAppLink";
import { COMPANY } from "@/lib/content";
import { isProduction } from "@/lib/seo";
import { serializeJsonLd } from "@/lib/structured-data.mjs";
const description =
  "A-Factor EdTech Solutions connects software engineering, digital learning and research to build practical technology for institutions, businesses and individuals.";
export const metadata = {
  metadataBase: new URL(COMPANY.url),
  title: {
    default: "A-Factor EdTech Solutions",
    template: "%s | A-Factor EdTech Solutions",
  },
  description,
  robots: { index: isProduction, follow: isProduction },
  openGraph: {
    title: COMPANY.name,
    description,
    url: COMPANY.url,
    siteName: COMPANY.name,
    locale: "en_NG",
    type: "website",
  },
  twitter: { card: "summary_large_image", title: COMPANY.name, description },
};
const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: COMPANY.name,
  url: COMPANY.url,
  logo: COMPANY.url + "/icon.svg",
  description,
  email: COMPANY.email,
  areaServed: "NG",
};
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd(organization),
          }}
        />
      </head>
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <Header />
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <WhatsAppLink floating />
        <BackToTop />
      </body>
    </html>
  );
}
