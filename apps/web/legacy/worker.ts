// @ts-nocheck
import { Hono } from 'hono';

const app = new Hono<{ Bindings: Env }>();

app.get('/api/health', (c) => {
  return c.json({ status: 'ok' });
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

    // Upload curriculum to R2
    const timestamp = Date.now();
    const sanitizedFileName = curriculo.name.replace(/[^a-zA-Z0-9.-]/g, '_');
    const r2Key = `${timestamp}_${sanitizedFileName}`;
    
    console.log('[TRABALHE-CONOSCO] Uploading curriculum to R2 with key:', r2Key);
    console.log('[TRABALHE-CONOSCO] File details:', {
      name: curriculo.name,
      type: curriculo.type,
      size: curriculo.size
    });
    
    // Convert File to ArrayBuffer for reliable upload
    const fileBuffer = await curriculo.arrayBuffer();
    
    console.log('[TRABALHE-CONOSCO] File buffer size:', fileBuffer.byteLength);
    
    const uploadResult = await c.env.R2_BUCKET.put(r2Key, fileBuffer, {
      httpMetadata: {
        contentType: curriculo.type || 'application/pdf',
        contentDisposition: `attachment; filename="${curriculo.name}"`,
      },
      customMetadata: {
        originalName: curriculo.name,
        uploadedBy: nome,
        uploadedEmail: email,
        uploadedAt: new Date().toISOString(),
      },
    });

    console.log('[TRABALHE-CONOSCO] Curriculum uploaded successfully to R2, etag:', uploadResult?.etag);
    
    // Verify the upload by immediately retrieving the object
    const verification = await c.env.R2_BUCKET.head(r2Key);
    if (!verification) {
      console.error('[TRABALHE-CONOSCO] ERROR: Upload verification failed - file not found in R2');
      throw new Error('Falha ao verificar upload do arquivo');
    }
    
    console.log('[TRABALHE-CONOSCO] Upload verified successfully:', {
      size: verification.size,
      etag: verification.etag
    });
    
    // Generate download URL
    const downloadUrl = `${new URL(c.req.url).origin}/api/curriculos/${r2Key}`;
    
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

    // Note: The curriculum file is uploaded to R2 storage and a download link is included in the email
    const result = await c.env.EMAILS.send({
      to: 'vagas@medprime.com.br',
      subject: `Candidatura ${especialidade} - ${nome}`,
      html_body: htmlBody,
      text_body: textBody,
      reply_to: email,
    });

    if (result.success) {
      return c.json({ 
        success: true, 
        message: 'Currículo enviado com sucesso! Entraremos em contato em breve.' 
      });
    } else {
      console.error('Failed to send email:', result.error);
      return c.json({ 
        error: 'Erro ao enviar currículo. Por favor, tente novamente.' 
      }, 500);
    }
  } catch (error) {
    console.error('Error in trabalhe-conosco endpoint:', error);
    return c.json({ 
      error: 'Erro ao processar solicitação. Por favor, tente novamente.' 
    }, 500);
  }
});

// Endpoint to download curriculum files from R2
app.get('/api/curriculos/:filename', async (c) => {
  try {
    const filename = c.req.param('filename');
    
    console.log('[DOWNLOAD] Attempting to download curriculum with filename:', filename);
    console.log('[DOWNLOAD] R2_BUCKET available:', !!c.env.R2_BUCKET);
    
    const object = await c.env.R2_BUCKET.get(filename);
    
    if (!object) {
      console.error('[DOWNLOAD] ERROR: Curriculum file not found in R2:', filename);
      
      // List all objects to help debug (only in development)
      try {
        const list = await c.env.R2_BUCKET.list({ limit: 10 });
        console.log('[DOWNLOAD] Recent files in R2:', list.objects.map(obj => obj.key));
      } catch (e) {
        console.error('[DOWNLOAD] Could not list R2 objects:', e);
      }
      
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
          <p>Isso pode acontecer se:</p>
          <ul>
            <li>O arquivo foi enviado através do ambiente de preview/desenvolvimento e você está tentando acessá-lo no site publicado (ou vice-versa)</li>
            <li>O link expirou ou o arquivo foi removido</li>
          </ul>
          <p>Por favor, tente enviar o currículo novamente através do site publicado: <a href="https://medprime.com.br/trabalhe-conosco">https://medprime.com.br/trabalhe-conosco</a></p>
        </body>
        </html>
      `, 404);
    }

    console.log('[DOWNLOAD] Curriculum file found, metadata:', {
      size: object.size,
      contentType: object.httpMetadata?.contentType,
      customMetadata: object.customMetadata
    });
    
    const headers = new Headers();
    
    // Set content type from object metadata or default to PDF
    const contentType = object.httpMetadata?.contentType || 'application/pdf';
    headers.set('Content-Type', contentType);
    
    // Force download with original filename from custom metadata or use the key
    const originalName = object.customMetadata?.originalName || filename;
    headers.set('Content-Disposition', `attachment; filename="${originalName}"`);
    
    // Set content length
    headers.set('Content-Length', object.size.toString());
    
    // Set etag for caching
    headers.set('ETag', object.httpEtag);
    
    console.log('[DOWNLOAD] Sending file to client with headers:', Object.fromEntries(headers.entries()));
    
    return new Response(object.body, { 
      status: 200,
      headers 
    });
  } catch (error) {
    console.error('[DOWNLOAD] Error downloading curriculum:', error);
    return c.json({ error: 'Erro ao baixar arquivo' }, 500);
  }
});

app.post('/api/contato', async (c) => {
  try {
    const body = await c.req.json();
    
    const { nome, email, telefone, assunto, mensagem } = body;

    if (!nome || !email || !telefone || !assunto || !mensagem) {
      return c.json({ error: 'Todos os campos são obrigatórios' }, 400);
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
      ${emailHeader('Mensagem do Site - Formulario de Contato')}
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
            ${mensagem.replace(/\n/g, '<br>')}
          </p>
        </div>
      `)}
      ${emailFooter('MedPrime - Clinica Medica - Av. T-9, 2392 - Jardim America, Goiania - GO')}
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

    const result = await c.env.EMAILS.send({
      to: 'contato@medprime.com.br',
      subject: `Contato ${assunto} - ${nome}`,
      html_body: htmlBody,
      text_body: textBody,
      reply_to: email,
    });

    if (result.success) {
      return c.json({ 
        success: true, 
        message: 'Mensagem enviada com sucesso! Entraremos em contato em breve.' 
      });
    } else {
      console.error('Failed to send contact email:', result.error);
      return c.json({ 
        error: 'Erro ao enviar mensagem. Por favor, tente novamente.' 
      }, 500);
    }
  } catch (error) {
    console.error('Error in contato endpoint:', error);
    return c.json({ 
      error: 'Erro ao processar solicitação. Por favor, tente novamente.' 
    }, 500);
  }
});

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    
    // Only handle API routes with Hono
    if (url.pathname.startsWith('/api/')) {
      return app.fetch(request, env);
    }
    
    // Try to serve the static asset
    const res = await env.ASSETS.fetch(request);
    
    // If 404, serve the root HTML for SPA routing
    if (res.status === 404) {
      // Fetch the root (not /index.html which redirects)
      const origin = new URL(request.url).origin;
      const index = await env.ASSETS.fetch(new Request(origin + '/'));
      
      return new Response(index.body, {
        status: 200,
        headers: index.headers,
      });
    }
    
    return res;
  },
};
