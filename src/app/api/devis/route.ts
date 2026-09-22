import { NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  projectType: z.string().min(1),
  surface: z.string().optional(),
  location: z.string().min(2),
  budget: z.string().optional(),
  timeline: z.string().optional(),
  name: z.string().min(2),
  phone: z.string().min(8),
  email: z.string().email().optional().or(z.literal("")),
  message: z.string().optional(),
  honeypot: z.string().max(0).optional(),
});

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: "Corps de requête invalide" }, { status: 400 });
  }

  const result = schema.safeParse(body);
  if (!result.success) {
    return NextResponse.json(
      { ok: false, message: "Données invalides", issues: result.error.issues },
      { status: 400 }
    );
  }

  const data = result.data;

  // Honeypot check — silently reject spam
  if (data.honeypot && data.honeypot.length > 0) {
    return NextResponse.json({ ok: true });
  }

  // TODO: Send email to contact@genie-holding-btp.sn
  // e.g. await sendEmail({ to: BRAND.email, subject: "Nouveau devis", data });

  console.log("[DEVIS SUBMISSION]", {
    name: data.name,
    phone: data.phone,
    projectType: data.projectType,
    location: data.location,
    timestamp: new Date().toISOString(),
  });

  return NextResponse.json({ ok: true, message: "Demande reçue" });
}
