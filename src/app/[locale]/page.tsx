import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { Process } from "@/components/sections/Process";
import { Realisations } from "@/components/sections/Realisations";
import { Mission } from "@/components/sections/Mission";
import { Devis } from "@/components/sections/Devis";
import { Contact } from "@/components/sections/Contact";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  return (
    <>
      <Navbar locale={locale} />
      <main>
        <Hero locale={locale} />
        <Services locale={locale} />
        <Process locale={locale} />
        <Realisations locale={locale} />
        <Mission locale={locale} />
        <Devis locale={locale} />
        <Contact locale={locale} />
      </main>
      <Footer locale={locale} />
      <MobileActionBar locale={locale} />
      {/* Global styles (ripple, mobile padding) moved to globals.css */}
    </>
  );
}
