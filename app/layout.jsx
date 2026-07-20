import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";

const siteUrl = "https://afactoredtech.com.ng";
const description =
  "A-Factor EdTech Solutions designs and operates software for schools, students, and professionals across Africa — including AfacPara, AFacSIMS, A-Factor Exam Voucher Hub, and Credential Chain.";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "A-Factor EdTech Solutions",
    template: "%s",
  },
  description,
  openGraph: {
    title: "A-Factor EdTech Solutions",
    description,
    url: siteUrl,
    siteName: "A-Factor EdTech Solutions",
    locale: "en_NG",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "A-Factor EdTech Solutions",
    description,
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "A-Factor EdTech Solutions",
  url: siteUrl,
  logo: `${siteUrl}/icon.svg`,
  description,
  email: "hello@afactoredtech.com.ng",
  areaServed: "NG",
  sameAs: ["https://mrdof-portfolio.vercel.app/"],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </head>
      <body>
        <Header />
        {children}
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
