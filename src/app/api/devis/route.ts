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
  try {
    const body = await request.json();
    const data = schema.parse(body);

    // Honeypot check
    if (data.honeypot && data.honeypot.length > 0) {
      return NextResponse.json({ ok: true }); // silently reject spam
    }

    // TODO: Send email to [PLACEHOLDER: contact@genie-holding-btp.sn]
    // Example using nodemailer, Resend, or SendGrid:
    // await sendEmail({ to: BRAND.email, subject: "Nouveau devis", data });

    console.log("[DEVIS SUBMISSION]", {
      name: data.name,
      phone: data.phone,
      projectType: data.projectType,
      location: data.location,
      timestamp: new Date().toISOString(),
    });

    return NextResponse.json({ ok: true, message: "Demande reçue" });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ ok: false, errors: (error as z.ZodError).errors }, { status: 400 });
    }
    return NextResponse.json({ ok: false, message: "Erreur serveur" }, { status: 500 });
  }
}
