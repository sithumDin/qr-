import { SITE_NAME } from "./env";

/** Sends via Resend when RESEND_API_KEY is set. In development without a key, prints the message to the server console. */
export async function sendMail(to: string, subject: string, html: string, text: string) {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    if (process.env.NODE_ENV === "production") throw new Error("RESEND_API_KEY is required to send email");
    console.log(`\n--- EMAIL (dev, not sent) ---\nTo: ${to}\nSubject: ${subject}\n${text}\n-----------------------------\n`);
    return;
  }
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { authorization: `Bearer ${key}`, "content-type": "application/json" },
    body: JSON.stringify({ from: process.env.MAIL_FROM || `${SITE_NAME} <onboarding@resend.dev>`, to, subject, html, text }),
  });
  if (!res.ok) throw new Error(`Email send failed: ${res.status}`);
}
