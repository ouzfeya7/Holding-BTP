import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { sora, inter } from "@/lib/fonts";
import { BRAND } from "@/content/site";
import "@/app/globals.css";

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
    title: {
      default: "Génie Holding BTP SUARL — Votre projet sur mesure",
      template: "%s | Génie Holding BTP",
    },
    description: isEn
      ? "Construction, renovation and civil engineering in Dakar, Senegal. Your project, tailored. Contact us for a free quote."
      : "Construction, rénovation et génie civil à Dakar, Sénégal. Votre projet sur mesure. Contactez-nous pour un devis gratuit.",
    keywords: isEn
      ? ["construction", "renovation", "civil engineering", "Dakar", "Senegal", "villa", "BTP"]
      : ["construction", "rénovation", "génie civil", "Dakar", "Sénégal", "villa", "BTP", "béton armé"],
    authors: [{ name: "Génie Holding BTP SUARL" }],
    openGraph: {
      type: "website",
      locale: locale === "fr" ? "fr_SN" : "en_US",
      alternateLocale: locale === "fr" ? "en_US" : "fr_SN",
      siteName: "Génie Holding BTP SUARL",
      title: "Génie Holding BTP SUARL — Votre projet sur mesure",
      description: isEn
        ? "Construction, renovation and civil engineering in Dakar, Senegal."
        : "Construction, rénovation et génie civil à Dakar, Sénégal.",
      url: `https://genie-holding-btp.sn/${locale}`,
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
    alternates: {
      canonical: `https://genie-holding-btp.sn/${locale}`,
      languages: {
        fr: "https://genie-holding-btp.sn/fr",
        en: "https://genie-holding-btp.sn/en",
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
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": ["GeneralContractor", "LocalBusiness"],
              name: "Génie Holding BTP SUARL",
              alternateName: "Génie Holding BTP",
              description:
                "Construction, rénovation et génie civil à Dakar, Sénégal. Votre projet sur mesure.",
              slogan: "Votre projet sur mesure",
              url: "https://genie-holding-btp.sn",
              telephone: BRAND.phoneRaw,
              address: {
                "@type": "PostalAddress",
                streetAddress: "ZAC Mbao",
                addressLocality: "Dakar",
                addressCountry: "SN",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: 14.7645,
                longitude: -17.3503,
              },
              areaServed: {
                "@type": "Country",
                name: "Sénégal",
              },
              serviceType: [
                "Construction",
                "Rénovation",
                "Génie civil",
                "Plans 2D/3D",
                "Suivi de chantier",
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
