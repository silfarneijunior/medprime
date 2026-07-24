import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import './global.css';
import { Providers } from './providers';

export const metadata: Metadata = {
  title: 'Clínica MedPrime – Especialidades Médicas e Exames em Goiânia',
  description:
    'Clínica MedPrime em Goiânia: mais de 20 especialidades médicas, exames de laboratório e de imagem. Referência em Neurologia adulto e infantil. Atendimento humanizado, preço justo. Agende sua consulta!',
  icons: {
    icon: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/ce659450-1324-4154-b0cc-92bc3d2fff05.png',
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="/fontawesome/releases/v6.3.0/css/pro.min.css?token=2c15cc0cc7"
        />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
