export interface CheckupPackage {
  id: string;
  name: string;
  slug: string;
  price: number;
  installments: number;
  targetAudience: string;
  description: string;
  includes: string[];
  exams: string[];
  color: 'pink' | 'purple' | 'blue' | 'teal' | 'gray';
  image: string;
}

export const checkupPackages: CheckupPackage[] = [
  {
    id: 'feminino-preventivo',
    name: 'Pacote Feminino Preventivo',
    slug: 'feminino-preventivo',
    price: 220,
    installments: 6,
    targetAudience: 'Recomendado para a prevenção básica do dia-a-dia',
    description: 'Pacote completo para cuidado preventivo da saúde feminina com consulta ginecológica e exame de ultrassom.',
    includes: [
      'Consulta Ginecologista',
      'Preventivo',
      'Ultrassom Endovaginal'
    ],
    exams: [],
    color: 'pink',
    image: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/a3b110a0-fe30-4e2d-b788-f390b2dd8f5b.jpg'
  },
  {
    id: 'feminino-basico',
    name: 'Pacote Feminino Básico',
    slug: 'feminino-basico',
    price: 320,
    installments: 6,
    targetAudience: 'Recomendado para mulheres de 18 a 39 anos',
    description: 'Check-up ginecológico completo com consulta, preventivo, ultrassom e exames laboratoriais essenciais.',
    includes: [
      'Consulta Ginecologista',
      'Preventivo',
      'Ultrassom Endovaginal',
      'Laboratoriais'
    ],
    exams: [
      'Hemograma',
      'Colesterol Total',
      'Colesterol HDL',
      'Colesterol LDL',
      'Colesterol VLDL',
      'Glicemia (jejum)',
      'Triglicérides',
      'Urina rotina'
    ],
    color: 'purple',
    image: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/3b6d6fac-3410-4748-b247-a80e6bf2ed1a.jpg'
  },
  {
    id: 'feminino-premium',
    name: 'Pacote Feminino Premium',
    slug: 'feminino-premium',
    price: 520,
    installments: 6,
    targetAudience: 'Recomendado para mulheres com mais de 40 anos',
    description: 'Check-up completo e abrangente para mulheres, incluindo consulta, preventivo, mamografia, ultrassom e exames laboratoriais avançados.',
    includes: [
      'Consulta Ginecologista',
      'Preventivo',
      'Mamografia',
      'Ultrassom Endovaginal',
      'Exames Laboratoriais'
    ],
    exams: [
      'Hemograma',
      'Colesterol Total',
      'Colesterol HDL',
      'Colesterol LDL',
      'Colesterol VLDL',
      'Glicemia (jejum)',
      'Triglicérides',
      'Urina Rotina',
      'Estradiol',
      'Ácido Úrico',
      'Ferro Sérico',
      'Ferritina',
      'Creatinina',
      'Vitamina D',
      'T4-Livre',
      'TGO',
      'TGP',
      'TSH'
    ],
    color: 'pink',
    image: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/b6ca5195-2f69-437e-9b51-3b8e591faf3b.jpg'
  },
  {
    id: 'cardiologico',
    name: 'Pacote Check-up Cardiológico',
    slug: 'cardiologico',
    price: 250,
    installments: 6,
    targetAudience: 'Recomendado para cuidar bem da saúde do seu coração',
    description: 'Avaliação cardiológica completa com consulta especializada, eletrocardiograma e exames laboratoriais.',
    includes: [
      'Consulta Cardiologia',
      'Eletrocardiograma',
      'Exames Laboratoriais'
    ],
    exams: [
      'Hemograma',
      'Colesterol Total',
      'Colesterol LDL',
      'Colesterol HDL',
      'Colesterol VLDL',
      'Glicemia (jejum)',
      'Urina rotina',
      'Creatinina',
      'TSH',
      'T4 Livre',
      'Uréia',
      'Ácido úrico'
    ],
    color: 'blue',
    image: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/59ae4ce2-cce5-46b3-9b57-519006a390fc.jpg'
  },
  {
    id: 'clinico-basico',
    name: 'Pacote Check-up Clínico Básico',
    slug: 'clinico-basico',
    price: 150,
    installments: 3,
    targetAudience: 'Recomendado para a manutenção de saúde do dia-a-dia',
    description: 'Check-up essencial com consulta de clínica geral e exames laboratoriais básicos para acompanhamento da saúde.',
    includes: [
      'Consulta Clínica Geral',
      'Exames Laboratoriais'
    ],
    exams: [
      'Hemograma',
      'Glicemia (jejum)',
      'Urina rotina',
      'TSH',
      'Colesterol Total',
      'Colesterol HDL',
      'Colesterol LDL',
      'Colesterol VLDL'
    ],
    color: 'teal',
    image: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/e9f6328c-0a20-4115-a6a7-cd57dd167437.jpg'
  },
  {
    id: 'masculino',
    name: 'Pacote Check-up Masculino',
    slug: 'masculino',
    price: 360,
    installments: 6,
    targetAudience: 'Recomendado para homens com mais de 40 anos',
    description: 'Check-up completo masculino com consulta, ultrassom de próstata e exames laboratoriais abrangentes.',
    includes: [
      'Consulta Clínica Geral',
      'Ultrassom Próstata (via abdominal)',
      'Exames Laboratoriais'
    ],
    exams: [
      'PSA Total',
      'Hemograma',
      'Colesterol Total',
      'Colesterol HDL',
      'Colesterol LDL',
      'Colesterol VLDL',
      'TGO',
      'TGP',
      'Vitamina D',
      'Triglicérides',
      'Ácido Úrico',
      'Glicemia Jejum',
      'Parcial de Urina',
      'TSH',
      'Creatinina'
    ],
    color: 'gray',
    image: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/57f6bc89-6a66-4ca7-a7a4-1d45f5a19726.jpg'
  }
];

export const getCheckupBySlug = (slug: string): CheckupPackage | undefined => {
  return checkupPackages.find(pkg => pkg.slug === slug);
};
