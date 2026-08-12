// Force Node.js runtime — the MongoDB driver requires net/TLS APIs not
// available in the Edge runtime.
export const runtime = "nodejs";

import { NextRequest, NextResponse } from "next/server";
import { MongoServerError } from "mongodb";
import clientPromise from "@/lib/mongodb";
import { checkRateLimit } from "@/lib/rateLimit";
import { Resend } from "resend";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Lazy — instantiated per-request so missing env var doesn't crash the build
function getResend(): Resend {
  const key = process.env.RESEND_API_KEY;
  if (!key) throw new Error("RESEND_API_KEY is not set");
  return new Resend(key);
}

const FROM_EMAIL =
  process.env.RESEND_FROM_EMAIL ?? "Anteroom <onboarding@resend.dev>";

function thankYouEmail(email: string): string {
  return `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Listeye hoş geldin — Anteroom</title>
</head>
<body style="margin:0;padding:0;background:#F6F4EF;font-family:'Inter',-apple-system,sans-serif;color:#1B1B19;">
  <table width="100%" cellpadding="0" cellspacing="0" style="padding:48px 0;">
    <tr>
      <td align="center">
        <table width="560" cellpadding="0" cellspacing="0" style="background:#FFFFFF;border:1px solid #E4E1D9;border-radius:14px;overflow:hidden;">

          <!-- Header -->
          <tr>
            <td style="background:#1B1B19;padding:32px 40px;">
              <table cellpadding="0" cellspacing="0">
                <tr>
                  <td>
                    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <rect x="0.5" y="0.5" width="27" height="27" rx="6" fill="#F6F4EF" stroke="#1B1B19"/>
                      <rect x="7" y="11" width="3.2" height="9" fill="#0F6E56"/>
                      <rect x="12.4" y="7" width="3.2" height="13" fill="#0F6E56"/>
                      <rect x="17.8" y="11" width="3.2" height="9" fill="#0F6E56"/>
                    </svg>
                  </td>
                  <td style="padding-left:12px;font-family:'Inter',-apple-system,sans-serif;font-size:18px;font-weight:500;color:#F6F4EF;letter-spacing:-0.01em;">
                    anteroom
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:40px 40px 32px;">
              <p style="font-family:monospace;font-size:11px;letter-spacing:0.04em;text-transform:lowercase;color:#8A8780;margin:0 0 20px;">
                erken erişim listesi
              </p>
              <h1 style="font-size:26px;font-weight:500;letter-spacing:-0.02em;line-height:1.2;margin:0 0 16px;color:#1B1B19;">
                Listedesin. 🎉
              </h1>
              <p style="font-size:15px;line-height:1.65;color:#4a4944;margin:0 0 24px;">
                Merhaba,<br/><br/>
                <strong>${email}</strong> adresin Anteroom erken erişim listesine eklendi.
                İlk davetler hazır olduğunda sana doğrudan yazacağız.
              </p>

              <div style="background:#DCEEE8;border:1px solid #b8ddd2;border-radius:10px;padding:20px 24px;margin:0 0 28px;">
                <p style="font-family:monospace;font-size:11px;letter-spacing:0.04em;text-transform:lowercase;color:#0b5643;margin:0 0 8px;">
                  ne bekliyorsun?
                </p>
                <p style="font-size:14px;line-height:1.55;color:#1c3a32;margin:0;">
                  Anteroom; takvimindeki her görüşmeden önce <strong>toplantı brief'i</strong> hazırlar,
                  riskli dealleri önceden işaretler ve follow-up taslaklarını senin onayınla gönderir.
                  5–50 kişilik B2B ekipler için tasarlandı.
                </p>
              </div>

              <p style="font-size:14px;color:#8A8780;margin:0;">
                Soru veya önerilerin için yanıt olarak bu maile yazabilirsin.
              </p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="border-top:1px solid #E4E1D9;padding:20px 40px;">
              <p style="font-size:12px;color:#8A8780;margin:0;">
                anteroom, 2026 ·
                <a href="mailto:hello@anteroom.so" style="color:#0F6E56;text-decoration:none;">hello@anteroom.so</a>
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export async function POST(req: NextRequest) {
  // ── 1. Rate limiting ─────────────────────────────────────────
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0].trim() ??
    req.headers.get("x-real-ip") ??
    "unknown";

  const { allowed, resetAt } = checkRateLimit(ip);

  if (!allowed) {
    return NextResponse.json(
      { error: "Çok fazla istek. Bir dakika sonra tekrar dene." },
      {
        status: 429,
        headers: {
          "Retry-After": String(Math.ceil((resetAt - Date.now()) / 1000)),
        },
      }
    );
  }

  // ── 2. Parse & validate body ─────────────────────────────────
  let body: { email?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Geçersiz istek gövdesi." }, { status: 400 });
  }

  const email =
    typeof body.email === "string" ? body.email.trim().toLowerCase() : "";

  if (!email || !EMAIL_REGEX.test(email)) {
    return NextResponse.json(
      { error: "Geçerli bir e-posta adresi gir." },
      { status: 400 }
    );
  }

  // ── 3. Save to MongoDB ───────────────────────────────────────
  try {
    const client = await clientPromise;
    const db = client.db("anteroom");
    const collection = db.collection("waitlist");

    // Ensure unique index exists (idempotent)
    await collection.createIndex({ email: 1 }, { unique: true });

    await collection.insertOne({
      email,
      createdAt: new Date(),
      source: "landing" as const,
    });
  } catch (err) {
    if (err instanceof MongoServerError && err.code === 11000) {
      // Duplicate key — email already registered
      return NextResponse.json(
        { error: "Bu e-posta zaten listede." },
        { status: 409 }
      );
    }
    console.error("[waitlist] MongoDB error:", err);
    return NextResponse.json(
      { error: "Bir hata oluştu, lütfen tekrar dene." },
      { status: 500 }
    );
  }

  // ── 4. Send thank-you email via Resend ───────────────────────
  try {
    const resend = getResend();
    await resend.emails.send({
      from: FROM_EMAIL,
      to: email,
      subject: "Anteroom erken erişim listesine hoş geldin 🎉",
      html: thankYouEmail(email),
    });
  } catch (err) {
    // Email failure should NOT roll back the registration
    console.error("[waitlist] Resend error:", err);
  }

  return NextResponse.json(
    { message: `Teşekkürler — ${email} listeye eklendi.` },
    { status: 201 }
  );
}
