import { NextResponse } from "next/server";
import { z } from "zod";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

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

  try {
    await resend.emails.send({
      from: "Génie Holding BTP <onboarding@resend.dev>",
      to: ["Genieholdingbtp@gmail.com", "fayette0103@gmail.com"],
      subject: `📋 Nouvelle demande de devis — ${data.projectType}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #f9f9f9; padding: 24px; border-radius: 12px;">
          <div style="background: #063c32; color: white; padding: 24px; border-radius: 8px; margin-bottom: 24px;">
            <h1 style="margin: 0; font-size: 22px;">📋 Nouvelle Demande de Devis</h1>
            <p style="margin: 8px 0 0; opacity: 0.8; font-size: 14px;">Génie Holding BTP SUARL</p>
          </div>

          <div style="background: white; padding: 20px; border-radius: 8px; margin-bottom: 16px; border-left: 4px solid #e8692b;">
            <h2 style="margin: 0 0 16px; color: #063c32; font-size: 16px;">👤 Coordonnées du client</h2>
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 6px 0; color: #666; width: 140px; font-size: 14px;">Nom</td>
                <td style="padding: 6px 0; font-weight: bold; color: #1a1a1a; font-size: 14px;">${data.name}</td>
              </tr>
              <tr>
                <td style="padding: 6px 0; color: #666; font-size: 14px;">Téléphone</td>
                <td style="padding: 6px 0; font-weight: bold; color: #1a1a1a; font-size: 14px;">
                  <a href="tel:${data.phone}" style="color: #e8692b;">${data.phone}</a>
                </td>
              </tr>
              ${data.email ? `
              <tr>
                <td style="padding: 6px 0; color: #666; font-size: 14px;">Email</td>
                <td style="padding: 6px 0; font-weight: bold; color: #1a1a1a; font-size: 14px;">
                  <a href="mailto:${data.email}" style="color: #e8692b;">${data.email}</a>
                </td>
              </tr>` : ""}
            </table>
          </div>

          <div style="background: white; padding: 20px; border-radius: 8px; margin-bottom: 16px; border-left: 4px solid #063c32;">
            <h2 style="margin: 0 0 16px; color: #063c32; font-size: 16px;">🏗️ Détails du projet</h2>
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 6px 0; color: #666; width: 140px; font-size: 14px;">Type de projet</td>
                <td style="padding: 6px 0; font-weight: bold; color: #1a1a1a; font-size: 14px;">${data.projectType}</td>
              </tr>
              <tr>
                <td style="padding: 6px 0; color: #666; font-size: 14px;">Localisation</td>
                <td style="padding: 6px 0; font-weight: bold; color: #1a1a1a; font-size: 14px;">${data.location}</td>
              </tr>
              ${data.surface ? `
              <tr>
                <td style="padding: 6px 0; color: #666; font-size: 14px;">Surface</td>
                <td style="padding: 6px 0; font-weight: bold; color: #1a1a1a; font-size: 14px;">${data.surface} m²</td>
              </tr>` : ""}
              ${data.budget ? `
              <tr>
                <td style="padding: 6px 0; color: #666; font-size: 14px;">Budget</td>
                <td style="padding: 6px 0; font-weight: bold; color: #1a1a1a; font-size: 14px;">${data.budget}</td>
              </tr>` : ""}
              ${data.timeline ? `
              <tr>
                <td style="padding: 6px 0; color: #666; font-size: 14px;">Délai souhaité</td>
                <td style="padding: 6px 0; font-weight: bold; color: #1a1a1a; font-size: 14px;">${data.timeline}</td>
              </tr>` : ""}
            </table>
          </div>

          ${data.message ? `
          <div style="background: white; padding: 20px; border-radius: 8px; margin-bottom: 16px; border-left: 4px solid #52c9a9;">
            <h2 style="margin: 0 0 12px; color: #063c32; font-size: 16px;">💬 Message</h2>
            <p style="margin: 0; color: #444; font-size: 14px; line-height: 1.6;">${data.message}</p>
          </div>` : ""}

          <div style="text-align: center; padding: 16px; background: #e8692b; border-radius: 8px;">
            <a href="https://wa.me/221776212059?text=Bonjour+${encodeURIComponent(data.name)}%2C+j%27ai+bien+reçu+votre+demande+de+devis..."
               style="color: white; text-decoration: none; font-weight: bold; font-size: 15px;">
              📲 Répondre via WhatsApp
            </a>
          </div>

          <p style="text-align: center; color: #999; font-size: 12px; margin-top: 16px;">
            Reçu le ${new Date().toLocaleString("fr-SN", { timeZone: "Africa/Dakar", dateStyle: "full", timeStyle: "short" })}
          </p>
        </div>
      `,
    });
  } catch (emailError) {
    console.error("[RESEND ERROR]", emailError);
    // Don't fail the request if email fails — log and continue
  }

  console.log("[DEVIS SUBMISSION]", {
    name: data.name,
    phone: data.phone,
    projectType: data.projectType,
    location: data.location,
    timestamp: new Date().toISOString(),
  });

  return NextResponse.json({ ok: true, message: "Demande reçue" });
}
