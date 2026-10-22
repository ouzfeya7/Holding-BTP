import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BRAND } from "@/content/site";

export default async function MentionsLegalesPage({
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
            Mentions légales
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
                Éditeur du site
              </h2>
              <p>{BRAND.name}</p>
              <p>Siège social : {BRAND.address}</p>
              <p>Téléphone : {BRAND.phone}</p>
              <p>Email : {BRAND.email}</p>
              <p>RCCM : {BRAND.rccm}</p>
              <p>NINEA : {BRAND.ninea}</p>
            </section>

            <section>
              <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "var(--teal-900)", marginBottom: "0.5rem" }}>
                Hébergement
              </h2>
              <p>Vercel Inc. — 340 S Lemon Ave #4133, Walnut, CA 91789, USA</p>
            </section>

            <section>
              <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "var(--teal-900)", marginBottom: "0.5rem" }}>
                Propriété intellectuelle
              </h2>
              <p>
                Le contenu de ce site (textes, images, graphismes, logo) est la propriété exclusive de {BRAND.name}.
                Toute reproduction, même partielle, est interdite sans autorisation écrite préalable.
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer locale={locale} />
    </>
  );
}
