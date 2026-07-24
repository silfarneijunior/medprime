import { NextResponse } from "next/server";
import { sendEmail } from "@/app/api/_helpers/email";

export const runtime = "nodejs";

// POST /api/trabalhe-conosco
export async function POST(req: Request) {
  try {
    const formData = await req.formData();

    const nome = formData.get("nome") as string;
    const email = formData.get("email") as string;
    const telefone = formData.get("telefone") as string;
    const especialidade = formData.get("especialidade") as string;
    const mensagem = formData.get("mensagem") as string;
    const curriculo = formData.get("curriculo") as File | null;

    if (!nome || !email || !telefone || !especialidade || !curriculo) {
      return NextResponse.json(
        { error: "Todos os campos obrigatórios devem ser preenchidos" },
        { status: 400 }
      );
    }

    // Upload the curriculum to the Anything platform upload endpoint (replaces
    // the original R2 put). The endpoint returns a public URL we can link to
    // directly from the notification email.
    console.log("[TRABALHE-CONOSCO] Uploading curriculum via platform upload:", {
      name: curriculo.name,
      type: curriculo.type,
      size: curriculo.size,
    });

    const uploadForm = new FormData();
    uploadForm.append("file", curriculo);

    const uploadRes = await fetch(new URL("/_create/api/upload", req.url), {
      method: "POST",
      body: uploadForm,
    });

    if (!uploadRes.ok) {
      console.error(
        "[TRABALHE-CONOSCO] ERROR: platform upload failed with status",
        uploadRes.status
      );
      throw new Error("Falha ao enviar o arquivo do currículo");
    }

    const uploadData = (await uploadRes.json()) as {
      url?: string;
      mimeType?: string | null;
    };

    const downloadUrl = uploadData.url;
    if (!downloadUrl) {
      console.error("[TRABALHE-CONOSCO] ERROR: upload response missing url", uploadData);
      throw new Error("Falha ao verificar upload do arquivo");
    }

    console.log("[TRABALHE-CONOSCO] Curriculum uploaded, download URL:", downloadUrl);

    // Email template helper functions
    const emailTemplate = (content: string) => `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin: 0; padding: 40px 20px; background-color: #f4f4f5; font-family: Arial, Helvetica, sans-serif;">
  <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 8px;">
    ${content}
  </div>
</body>
</html>
`;

    const emailHeader = (title: string) => `
<div style="padding: 32px 40px 24px 40px; border-bottom: 1px solid #e4e4e7; background: linear-gradient(135deg, #004861 0%, #00A3C8 100%);">
  <h1 style="margin: 0; font-size: 24px; font-weight: 600; color: #ffffff;">${title}</h1>
</div>
`;

    const emailBody = (content: string) => `
<div style="padding: 32px 40px;">
  ${content}
</div>
`;

    const emailFooter = (text: string) => `
<div style="padding: 24px 40px; border-top: 1px solid #e4e4e7; background-color: #f9fafb;">
  <p style="margin: 0; font-size: 12px; color: #71717a; text-align: center;">${text}</p>
</div>
`;

    // Build email HTML
    const htmlBody = emailTemplate(`
      ${emailHeader("Nova Candidatura - Trabalhe Conosco")}
      ${emailBody(`
        <div style="margin-bottom: 24px;">
          <h2 style="margin: 0 0 16px 0; font-size: 18px; font-weight: 600; color: #004861;">Informações do Candidato</h2>

          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #e4e4e7;">
                <strong style="color: #004861;">Nome:</strong>
              </td>
              <td style="padding: 8px 0; border-bottom: 1px solid #e4e4e7; color: #3f3f46;">
                ${nome}
              </td>
            </tr>
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #e4e4e7;">
                <strong style="color: #004861;">E-mail:</strong>
              </td>
              <td style="padding: 8px 0; border-bottom: 1px solid #e4e4e7; color: #3f3f46;">
                <a href="mailto:${email}" style="color: #00A3C8; text-decoration: none;">${email}</a>
              </td>
            </tr>
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #e4e4e7;">
                <strong style="color: #004861;">Telefone:</strong>
              </td>
              <td style="padding: 8px 0; border-bottom: 1px solid #e4e4e7; color: #3f3f46;">
                ${telefone}
              </td>
            </tr>
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #e4e4e7;">
                <strong style="color: #004861;">Especialidade/Área:</strong>
              </td>
              <td style="padding: 8px 0; border-bottom: 1px solid #e4e4e7; color: #3f3f46;">
                ${especialidade}
              </td>
            </tr>
            <tr>
              <td style="padding: 8px 0;">
                <strong style="color: #004861;">Currículo:</strong>
              </td>
              <td style="padding: 8px 0; color: #3f3f46;">
                ${curriculo.name}
              </td>
            </tr>
          </table>
        </div>

        ${mensagem ? `
        <div style="margin-top: 24px;">
          <h3 style="margin: 0 0 12px 0; font-size: 16px; font-weight: 600; color: #004861;">Mensagem:</h3>
          <p style="margin: 0; font-size: 14px; line-height: 20px; color: #3f3f46; padding: 16px; background-color: #f9fafb; border-left: 3px solid #00A3C8; border-radius: 4px;">
            ${String(mensagem).replace(/\n/g, "<br>")}
          </p>
        </div>
        ` : ""}

        <div style="margin-top: 24px; padding: 16px; background-color: #f0f7fa; border: 1px solid #b3d9e6;">
          <p style="margin: 0 0 12px 0; font-size: 14px; color: #333333;">
            <strong>Curriculo anexado:</strong> ${curriculo.name} (${(curriculo.size / 1024).toFixed(2)} KB)
          </p>
          <p style="margin: 8px 0 0 0;">
            <a href="${downloadUrl}" style="color: #004861; text-decoration: underline; font-size: 14px;">
              Clique aqui para baixar o curriculo
            </a>
          </p>
        </div>
      `)}
      ${emailFooter("MedPrime - Clínica Médica • Av. T-9, 2392 - Setor Bueno, Goiânia - GO")}
    `);

    // Plain text version
    const textBody = `
Nova Candidatura - Trabalhe Conosco

INFORMAÇÕES DO CANDIDATO
========================

Nome: ${nome}
E-mail: ${email}
Telefone: ${telefone}
Especialidade/Área: ${especialidade}
Currículo: ${curriculo.name}

${mensagem ? `MENSAGEM:\n${mensagem}\n` : ""}

BAIXAR CURRÍCULO:
${downloadUrl}

---
MedPrime - Clínica Médica
Av. T-9, 2392 - Setor Bueno, Goiânia - GO
`;

    const result = await sendEmail({
      to: "vagas@medprime.com.br",
      subject: `Candidatura ${especialidade} - ${nome}`,
      html_body: htmlBody,
      text_body: textBody,
      reply_to: email,
    });

    if (result.success) {
      return NextResponse.json({
        success: true,
        message: "Currículo enviado com sucesso! Entraremos em contato em breve.",
      });
    } else {
      console.error("Failed to send email:", result.error);
      return NextResponse.json(
        { error: "Erro ao enviar currículo. Por favor, tente novamente." },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error("Error in trabalhe-conosco endpoint:", error);
    return NextResponse.json(
      { error: "Erro ao processar solicitação. Por favor, tente novamente." },
      { status: 500 }
    );
  }
}
