import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { sora, inter } from "@/lib/fonts";
import { BRAND } from "@/content/site";
import "@/app/globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://holding-btp.vercel.app";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === "en";

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: isEn
        ? "Génie Holding BTP SUARL — Construction Company in Dakar, Senegal"
        : "Génie Holding BTP SUARL — Entreprise de Construction & BTP Dakar",
      template: "%s | Génie Holding BTP",
    },
    description: isEn
      ? "Construction, renovation and civil engineering company in Dakar, Senegal. Tailored projects, 10-year warranty, diaspora live tracking. Request your free quote."
      : "Entreprise de BTP, construction gros œuvre, rénovation et génie civil à Dakar, Sénégal. Votre projet sur mesure, garantie décennale, suivi diaspora. Devis sous 48h.",
    keywords: isEn
      ? [
          "Génie Holding BTP",
          "Holding BTP",
          "BTP",
          "Genie BTP",
          "construction company Dakar",
          "civil engineering Senegal",
          "renovation Dakar",
          "villa construction Dakar",
          "structural works Dakar",
          "building contractors Senegal",
        ]
      : [
          "Génie Holding BTP",
          "Holding BTP",
          "Holding Btp",
          "BTP",
          "Genie",
          "Génie BTP",
          "BTP Dakar",
          "BTP Sénégal",
          "entreprise BTP Dakar",
          "construction villa Dakar",
          "rénovation Dakar",
          "génie civil Sénégal",
          "gros œuvre Sénégal",
          "bureau d'études BTP",
          "constructeur Dakar",
        ],
    authors: [{ name: "Génie Holding BTP SUARL" }],
    openGraph: {
      type: "website",
      locale: locale === "fr" ? "fr_SN" : "en_US",
      alternateLocale: locale === "fr" ? "en_US" : "fr_SN",
      siteName: "Génie Holding BTP SUARL",
      title: isEn
        ? "Génie Holding BTP — Construction & Civil Engineering in Dakar"
        : "Génie Holding BTP — Entreprise de Construction & BTP à Dakar",
      description: isEn
        ? "Construction, renovation and civil engineering in Dakar, Senegal. Tailored projects."
        : "Entreprise de construction, gros œuvre, rénovation et génie civil à Dakar, Sénégal. Votre projet sur mesure.",
      url: `${siteUrl}/${locale}`,
    },
    twitter: {
      card: "summary_large_image",
      title: "Génie Holding BTP SUARL",
      description: "Votre projet sur mesure — Dakar, Sénégal",
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large" },
    },
    verification: {
      google: "iiGsk3EupeshUfwLKre6CrpvRKzTbp6JUAuZXMSpmn8",
    },
    alternates: {
      canonical: `${siteUrl}/${locale}`,
      languages: {
        fr: `${siteUrl}/fr`,
        en: `${siteUrl}/en`,
      },
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as "fr" | "en")) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        <meta name="google-site-verification" content="iiGsk3EupeshUfwLKre6CrpvRKzTbp6JUAuZXMSpmn8" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": ["GeneralContractor", "ConstructionBusiness", "LocalBusiness"],
              name: "Génie Holding BTP SUARL",
              alternateName: [
                "Génie Holding BTP",
                "Holding BTP",
                "Holding Btp",
                "Génie BTP",
                "Holding BTP Dakar",
                "Genie BTP",
              ],
              description:
                "Entreprise de BTP, construction, gros œuvre, rénovation et génie civil à Dakar, Sénégal. Votre projet sur mesure.",
              slogan: "Votre projet sur mesure",
              url: siteUrl,
              telephone: BRAND.phoneRaw,
              email: BRAND.email,
              address: {
                "@type": "PostalAddress",
                streetAddress: "ZAC Mbao",
                addressLocality: "Dakar",
                addressRegion: "Dakar",
                addressCountry: "SN",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: 14.7645,
                longitude: -17.3503,
              },
              areaServed: [
                {
                  "@type": "AdministrativeArea",
                  name: "Dakar",
                },
                {
                  "@type": "Country",
                  name: "Sénégal",
                },
              ],
              serviceType: [
                "BTP",
                "Construction de villas et bâtiments",
                "Rénovation complète",
                "Génie civil et gros œuvre",
                "Plans architecturaux 2D/3D",
                "Suivi et pilotage de chantier",
              ],
              currenciesAccepted: "XOF",
              priceRange: "$$",
            }),
          }}
        />
      </head>
      <body className={`${sora.variable} ${inter.variable}`}>
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
