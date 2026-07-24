import { NextResponse } from "next/server";
import { sendEmail } from "@/app/api/_helpers/email";

export const runtime = "nodejs";

// POST /api/contato
export async function POST(req: Request) {
  try {
    const body = await req.json();

    const { nome, email, telefone, assunto, mensagem } = body ?? {};

    if (!nome || !email || !telefone || !assunto || !mensagem) {
      return NextResponse.json(
        { error: "Todos os campos são obrigatórios" },
        { status: 400 }
      );
    }

    // Email template helper functions (otimizado para evitar spam)
    const emailTemplate = (content: string) => `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin: 0; padding: 20px; background-color: #f5f5f5; font-family: Arial, Helvetica, sans-serif;">
  <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border: 1px solid #e0e0e0;">
    ${content}
  </div>
</body>
</html>
`;

    const emailHeader = (title: string) => `
<div style="padding: 24px; border-bottom: 2px solid #004861; background-color: #f8f9fa;">
  <h1 style="margin: 0; font-size: 20px; font-weight: 600; color: #004861;">${title}</h1>
</div>
`;

    const emailBody = (content: string) => `
<div style="padding: 24px;">
  ${content}
</div>
`;

    const emailFooter = (text: string) => `
<div style="padding: 16px 24px; border-top: 1px solid #e0e0e0; background-color: #f8f9fa;">
  <p style="margin: 0; font-size: 12px; color: #666666; text-align: center;">${text}</p>
</div>
`;

    // Build email HTML
    const htmlBody = emailTemplate(`
      ${emailHeader("Mensagem do Site - Formulario de Contato")}
      ${emailBody(`
        <div style="margin-bottom: 20px;">
          <h2 style="margin: 0 0 16px 0; font-size: 16px; font-weight: 600; color: #004861;">Informacoes do Contato</h2>

          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #e0e0e0;">
                <strong style="color: #333333;">Nome:</strong>
              </td>
              <td style="padding: 8px 0; border-bottom: 1px solid #e0e0e0; color: #333333;">
                ${nome}
              </td>
            </tr>
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #e0e0e0;">
                <strong style="color: #333333;">E-mail:</strong>
              </td>
              <td style="padding: 8px 0; border-bottom: 1px solid #e0e0e0; color: #333333;">
                <a href="mailto:${email}" style="color: #004861; text-decoration: underline;">${email}</a>
              </td>
            </tr>
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #e0e0e0;">
                <strong style="color: #333333;">Telefone:</strong>
              </td>
              <td style="padding: 8px 0; border-bottom: 1px solid #e0e0e0; color: #333333;">
                ${telefone}
              </td>
            </tr>
            <tr>
              <td style="padding: 8px 0;">
                <strong style="color: #333333;">Assunto:</strong>
              </td>
              <td style="padding: 8px 0; color: #333333;">
                ${assunto}
              </td>
            </tr>
          </table>
        </div>

        <div style="margin-top: 20px;">
          <h3 style="margin: 0 0 12px 0; font-size: 15px; font-weight: 600; color: #004861;">Mensagem:</h3>
          <p style="margin: 0; font-size: 14px; line-height: 1.6; color: #333333; padding: 12px; background-color: #f8f9fa; border-left: 3px solid #004861;">
            ${String(mensagem).replace(/\n/g, "<br>")}
          </p>
        </div>
      `)}
      ${emailFooter("MedPrime - Clinica Medica - Av. T-9, 2392 - Jardim America, Goiania - GO")}
    `);

    // Plain text version
    const textBody = `
Mensagem do Site - Formulario de Contato

INFORMACOES DO CONTATO
========================

Nome: ${nome}
E-mail: ${email}
Telefone: ${telefone}
Assunto: ${assunto}

MENSAGEM:
${mensagem}

---
Responda diretamente a este e-mail para entrar em contato com ${nome}.

MedPrime - Clinica Medica
Av. T-9, 2392 - Jardim America, Goiania - GO
`;

    const result = await sendEmail({
      to: "contato@medprime.com.br",
      subject: `Contato ${assunto} - ${nome}`,
      html_body: htmlBody,
      text_body: textBody,
      reply_to: email,
    });

    if (result.success) {
      return NextResponse.json({
        success: true,
        message: "Mensagem enviada com sucesso! Entraremos em contato em breve.",
      });
    } else {
      console.error("Failed to send contact email:", result.error);
      return NextResponse.json(
        { error: "Erro ao enviar mensagem. Por favor, tente novamente." },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error("Error in contato endpoint:", error);
    return NextResponse.json(
      { error: "Erro ao processar solicitação. Por favor, tente novamente." },
      { status: 500 }
    );
  }
}
