import nodemailer from "nodemailer";

// Shape preserved from the original Mocha `c.env.EMAILS.send(...)` binding so
// the route handlers can keep branching on `result.success` / `result.error`.
export interface SendEmailInput {
  to: string;
  subject: string;
  html_body: string;
  text_body: string;
  reply_to?: string;
}

export interface SendEmailResult {
  success: boolean;
  error?: unknown;
}

// Build an SMTP transport from env vars. On the Anything platform the mail
// credentials are injected via env (SMTP_HOST / SMTP_PORT / SMTP_USER /
// SMTP_PASS / EMAIL_FROM). If they are absent we fail gracefully instead of
// throwing so the caller still returns a clean JSON error.
function getTransport() {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!host || !user || !pass) {
    return null;
  }
  const port = process.env.SMTP_PORT ? Number(process.env.SMTP_PORT) : 587;
  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });
}

export async function sendEmail(input: SendEmailInput): Promise<SendEmailResult> {
  const transport = getTransport();
  if (!transport) {
    console.error(
      "[email] SMTP is not configured; set SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS and EMAIL_FROM to enable outbound mail."
    );
    return { success: false, error: "Email transport not configured" };
  }

  try {
    await transport.sendMail({
      from: process.env.EMAIL_FROM || "no-reply@medprime.com.br",
      to: input.to,
      subject: input.subject,
      html: input.html_body,
      text: input.text_body,
      replyTo: input.reply_to,
    });
    return { success: true };
  } catch (error) {
    console.error("[email] Failed to send:", error);
    return { success: false, error };
  }
}
