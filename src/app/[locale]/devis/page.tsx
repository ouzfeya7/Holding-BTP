import { redirect } from "next/navigation";

// Redirect bare /fr/devis back to main page devis section
export default function DevisPage({ params }: { params: { locale: string } }) {
  redirect(`/${params.locale}#devis`);
}
