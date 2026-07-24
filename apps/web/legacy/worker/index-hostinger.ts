import { Hono } from 'hono';
import { serve } from '@hono/node-server';
import { serveStatic } from '@hono/node-server/serve-static';
import nodemailer from 'nodemailer';
import { writeFile, mkdir, readFile } from 'fs/promises';
import path from 'path';

const app = new Hono();

// Configure Nodemailer transporter with Hostinger SMTP
const transporter = nodemailer.createTransport({
  host: 'smtp.hostinger.com',
  port: 465,
  secure: true,
  auth: {
    user: process.env.EMAIL_USER || 'contato@medprime.com.br',
    pass: process.env.EMAIL_PASSWORD || '',
  },
});

// Verify transporter configuration on startup
transporter.verify((error) => {
  if (error) {
    console.error('[EMAIL] SMTP configuration error:', error);
  } else {
    console.log('[EMAIL] SMTP server ready to send emails');
  }
});

app.get('/api/health', (c) => {
  return c.json({ status: 'ok', environment: 'hostinger' });
});

app.post('/api/trabalhe-conosco', async (c) => {
  try {
    const formData = await c.req.formData();
    
    const nome = formData.get('nome') as string;
    const email = formData.get('email') as string;
    const telefone = formData.get('telefone') as string;
    const especialidade = formData.get('especialidade') as string;
    const mensagem = formData.get('mensagem') as string;
    const curriculo = formData.get('curriculo') as File;

    if (!nome || !email || !telefone || !especialidade || !curriculo) {
      return c.json({ error: 'Todos os campos obrigatórios devem ser preenchidos' }, 400);
    }

    // Save curriculum to local filesystem
    const timestamp = Date.now();
    const sanitizedFileName = curriculo.name.replace(/[^a-zA-Z0-9.-]/g, '_');
    const filename = `${timestamp}_${sanitizedFileName}`;
    
    // Create uploads directory if it doesn't exist
    const uploadDir = path.join(process.cwd(), 'uploads', 'curriculos');
    await mkdir(uploadDir, { recursive: true });
    
    const filepath = path.join(uploadDir, filename);
    
    console.log('[TRABALHE-CONOSCO] Saving curriculum to filesystem:', filepath);
    console.log('[TRABALHE-CONOSCO] File details:', {
      name: curriculo.name,
      type: curriculo.type,
      size: curriculo.size
    });
    
    // Convert File to Buffer and save
    const fileBuffer = await curriculo.arrayBuffer();
    await writeFile(filepath, Buffer.from(fileBuffer));
    
    console.log('[TRABALHE-CONOSCO] Curriculum saved successfully');
    
    // Generate download URL (relative to current host)
    const downloadUrl = `${new URL(c.req.url).origin}/api/curriculos/${filename}`;
    
    console.log('[TRABALHE-CONOSCO] Download URL:', downloadUrl);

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
      ${emailHeader('Nova Candidatura - Trabalhe Conosco')}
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
            ${mensagem.replace(/\n/g, '<br>')}
          </p>
        </div>
        ` : ''}
        
        <div style="margin-top: 24px; padding: 16px; background-color: #e0f2f7; border-radius: 8px; border: 1px solid #00A3C8;">
          <p style="margin: 0 0 12px 0; font-size: 14px; color: #004861;">
            <strong>📎 Currículo anexado:</strong> ${curriculo.name} (${(curriculo.size / 1024).toFixed(2)} KB)
          </p>
          <a href="${downloadUrl}" style="display: inline-block; margin-top: 8px; padding: 10px 20px; background-color: #00A3C8; color: #ffffff; text-decoration: none; font-size: 14px; font-weight: 500; border-radius: 6px;">
            ⬇️ Baixar Currículo
          </a>
        </div>
      `)}
      ${emailFooter('MedPrime - Clínica Médica • Av. T-9, 2392 - Setor Bueno, Goiânia - GO')}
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

${mensagem ? `MENSAGEM:\n${mensagem}\n` : ''}

BAIXAR CURRÍCULO:
${downloadUrl}

---
MedPrime - Clínica Médica
Av. T-9, 2392 - Setor Bueno, Goiânia - GO
`;

    try {
      // Send email with Nodemailer
      const info = await transporter.sendMail({
        from: process.env.EMAIL_USER || 'contato@medprime.com.br',
        to: 'vagas@medprime.com.br',
        subject: `Nova Candidatura: ${especialidade} - ${nome}`,
        html: htmlBody,
        text: textBody,
        replyTo: email,
      });

      console.log('[TRABALHE-CONOSCO] Email sent successfully:', info.messageId);

      return c.json({ 
        success: true, 
        message: 'Currículo enviado com sucesso! Entraremos em contato em breve.' 
      });
    } catch (emailError) {
      console.error('[TRABALHE-CONOSCO] Failed to send email:', emailError);
      return c.json({ 
        error: 'Erro ao enviar currículo. Por favor, tente novamente.' 
      }, 500);
    }
  } catch (error) {
    console.error('[TRABALHE-CONOSCO] Error in endpoint:', error);
    return c.json({ 
      error: 'Erro ao processar solicitação. Por favor, tente novamente.' 
    }, 500);
  }
});

// Endpoint to download curriculum files from filesystem
app.get('/api/curriculos/:filename', async (c) => {
  try {
    const filename = c.req.param('filename');
    
    console.log('[DOWNLOAD] Attempting to download curriculum:', filename);
    
    // Sanitize filename to prevent path traversal
    const sanitized = filename.replace(/[^a-zA-Z0-9._-]/g, '_');
    const filepath = path.join(process.cwd(), 'uploads', 'curriculos', sanitized);
    
    // Read file from filesystem
    const fileBuffer = await readFile(filepath);
    
    console.log('[DOWNLOAD] Curriculum file found, size:', fileBuffer.length);
    
    const headers = new Headers();
    headers.set('Content-Type', 'application/pdf');
    headers.set('Content-Disposition', `attachment; filename="${sanitized}"`);
    headers.set('Content-Length', fileBuffer.length.toString());
    
    return new Response(fileBuffer, { 
      status: 200,
      headers 
    });
  } catch (error) {
    console.error('[DOWNLOAD] Error downloading curriculum:', error);
    return c.html(`
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>Arquivo não encontrado</title>
        <style>
          body { font-family: Arial, sans-serif; max-width: 600px; margin: 50px auto; padding: 20px; }
          h1 { color: #dc2626; }
          p { color: #4b5563; }
        </style>
      </head>
      <body>
        <h1>Arquivo não encontrado</h1>
        <p>O arquivo solicitado não foi encontrado no sistema.</p>
        <p>Por favor, tente enviar o currículo novamente através do site: <a href="https://medprime.com.br/trabalhe-conosco">https://medprime.com.br/trabalhe-conosco</a></p>
      </body>
      </html>
    `, 404);
  }
});

app.post('/api/contato', async (c) => {
  try {
    const body = await c.req.json();
    
    const { nome, email, telefone, assunto, mensagem } = body;

    if (!nome || !email || !telefone || !assunto || !mensagem) {
      return c.json({ error: 'Todos os campos são obrigatórios' }, 400);
    }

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
      ${emailHeader('Nova Mensagem do Site - Formulário de Contato')}
      ${emailBody(`
        <div style="margin-bottom: 24px;">
          <h2 style="margin: 0 0 16px 0; font-size: 18px; font-weight: 600; color: #004861;">Informações do Contato</h2>
          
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
              <td style="padding: 8px 0;">
                <strong style="color: #004861;">Assunto:</strong>
              </td>
              <td style="padding: 8px 0; color: #3f3f46;">
                ${assunto}
              </td>
            </tr>
          </table>
        </div>
        
        <div style="margin-top: 24px;">
          <h3 style="margin: 0 0 12px 0; font-size: 16px; font-weight: 600; color: #004861;">Mensagem:</h3>
          <p style="margin: 0; font-size: 14px; line-height: 20px; color: #3f3f46; padding: 16px; background-color: #f9fafb; border-left: 3px solid #00A3C8; border-radius: 4px;">
            ${mensagem.replace(/\n/g, '<br>')}
          </p>
        </div>
        
        <div style="margin-top: 24px; padding: 16px; background-color: #e0f2f7; border-radius: 8px; border: 1px solid #00A3C8;">
          <p style="margin: 0; font-size: 14px; color: #004861;">
            <strong>💡 Dica:</strong> Responda diretamente a este e-mail para entrar em contato com ${nome}.
          </p>
        </div>
      `)}
      ${emailFooter('MedPrime - Clínica Médica • Av. T-9, 2392 - Jardim América, Goiânia - GO')}
    `);

    // Plain text version
    const textBody = `
Nova Mensagem do Site - Formulário de Contato

INFORMAÇÕES DO CONTATO
========================

Nome: ${nome}
E-mail: ${email}
Telefone: ${telefone}
Assunto: ${assunto}

MENSAGEM:
${mensagem}

---
Responda diretamente a este e-mail para entrar em contato com ${nome}.

MedPrime - Clínica Médica
Av. T-9, 2392 - Jardim América, Goiânia - GO
`;

    try {
      const info = await transporter.sendMail({
        from: process.env.EMAIL_USER || 'contato@medprime.com.br',
        to: 'contato@medprime.com.br',
        subject: `Contato Site: ${assunto} - ${nome}`,
        html: htmlBody,
        text: textBody,
        replyTo: email,
      });

      console.log('[CONTATO] Email sent successfully:', info.messageId);

      return c.json({ 
        success: true, 
        message: 'Mensagem enviada com sucesso! Entraremos em contato em breve.' 
      });
    } catch (emailError) {
      console.error('[CONTATO] Failed to send email:', emailError);
      return c.json({ 
        error: 'Erro ao enviar mensagem. Por favor, tente novamente.' 
      }, 500);
    }
  } catch (error) {
    console.error('[CONTATO] Error in endpoint:', error);
    return c.json({ 
      error: 'Erro ao processar solicitação. Por favor, tente novamente.' 
    }, 500);
  }
});

// Serve static files from Vite build output
app.use('/*', serveStatic({ 
  root: './dist/client',
  rewriteRequestPath: (path) => {
    // Serve index.html for all non-API routes (SPA routing)
    if (!path.startsWith('/api/') && !path.match(/\.(js|css|png|jpg|jpeg|gif|svg|ico|webp|woff|woff2|ttf|eot|json)$/)) {
      return '/index.html';
    }
    return path;
  }
}));

// Start server
const port = parseInt(process.env.PORT || '3000');

console.log(`
╔════════════════════════════════════════════════════╗
║                                                    ║
║        🏥  MedPrime - Clínica Médica  🏥          ║
║                                                    ║
║  Servidor rodando em http://localhost:${port}     ║
║  Ambiente: Hostinger Node.js                      ║
║                                                    ║
╚════════════════════════════════════════════════════╝
`);

serve({
  fetch: app.fetch,
  port
});
