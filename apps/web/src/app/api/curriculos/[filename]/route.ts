import { NextResponse } from "next/server";

// GET /api/curriculos/:filename
//
// In the original Cloudflare worker this streamed the uploaded CV back out of
// R2 by object key. Under the Anything platform, curriculums are stored via the
// platform upload endpoint and the notification email links their public URL
// directly, so there is no per-key object store to read from here.
//
// This handler is kept to preserve the route contract and to gracefully handle
// links whose `filename` segment is an (encoded) public asset URL: in that case
// we redirect to the real asset. Anything else yields the original friendly
// "arquivo não encontrado" page.
export async function GET(
  _req: Request,
  { params }: { params: Promise<{ filename: string }> }
) {
  const { filename } = await params;
  const decoded = safeDecode(filename);

  if (/^https?:\/\//i.test(decoded)) {
    return NextResponse.redirect(decoded);
  }

  const notFoundHtml = `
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
      `;

  return new NextResponse(notFoundHtml, {
    status: 404,
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}

function safeDecode(value: string): string {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}
