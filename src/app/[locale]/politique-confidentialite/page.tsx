import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BRAND } from "@/content/site";

export default async function PolitiqueConfidentialitePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  return (
    <>
      <Navbar locale={locale} />
      <main
        style={{
          minHeight: "100dvh",
          background: "var(--sand)",
          paddingTop: "8rem",
          paddingBottom: "4rem",
        }}
      >
        <div className="container" style={{ maxWidth: "760px" }}>
          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 800,
              fontSize: "var(--text-h2)",
              color: "var(--teal-900)",
              marginBottom: "2rem",
            }}
          >
            Politique de confidentialité
          </h1>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "1.5rem",
              color: "var(--teal-700)",
              lineHeight: "var(--leading-normal)",
            }}
          >
            <section>
              <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "var(--teal-900)", marginBottom: "0.5rem" }}>
                Collecte des données
              </h2>
              <p>
                {BRAND.name} collecte uniquement les données que vous nous transmettez volontairement via le formulaire de demande de devis :
                nom, téléphone, email et description du projet. Ces données sont utilisées exclusivement pour vous répondre.
              </p>
            </section>

            <section>
              <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "var(--teal-900)", marginBottom: "0.5rem" }}>
                Utilisation des données
              </h2>
              <p>
                Vos données personnelles ne sont jamais vendues, partagées ou cédées à des tiers.
                Elles sont conservées le temps nécessaire au traitement de votre demande.
              </p>
            </section>

            <section>
              <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "var(--teal-900)", marginBottom: "0.5rem" }}>
                Vos droits
              </h2>
              <p>
                Vous disposez d'un droit d'accès, de rectification et de suppression de vos données.
                Pour toute demande, contactez-nous à : {BRAND.email}
              </p>
            </section>

            <section>
              <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "var(--teal-900)", marginBottom: "0.5rem" }}>
                Cookies
              </h2>
              <p>
                Ce site n'utilise pas de cookies de traçage ou publicitaires.
                Les seuls cookies présents sont fonctionnels et nécessaires au bon fonctionnement du site.
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer locale={locale} />
    </>
  );
}
