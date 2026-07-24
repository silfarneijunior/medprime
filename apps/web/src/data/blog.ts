export interface BlogPost {
  id: number;
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  tags: string[];
  image: string;
  date: string;
  readTime: string;
  views: number;
  excerpt: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    slug: 'sindrome-de-burnout',
    title: 'Síndrome de Burnout',
    subtitle: 'Causas, sintomas e como prevenir o esgotamento profissional',
    category: 'Saúde Mental',
    tags: ['Burnout', 'Estresse', 'Saúde Ocupacional', 'Prevenção'],
    image: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/a29f4e17-a50d-4b91-8f5f-8a83ef40418a.jpg',
    date: '2025-04-20',
    readTime: '8 min',
    views: 3247,
    excerpt: 'O esgotamento profissional afeta milhares de pessoas. Entenda as causas, identifique os sintomas e saiba como prevenir esta condição cada vez mais comum.'
  },
  {
    id: 2,
    slug: 'dores-na-coluna',
    title: 'Dores na coluna: causas e tratamentos',
    subtitle: 'Hérnia de disco, lordose, cifose e como aliviar o desconforto',
    category: 'Ortopedia',
    tags: ['Coluna', 'Hérnia de Disco', 'Postura', 'Dor Crônica'],
    image: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/a3ebd066-3f0b-4e57-bfe7-0fdf58194d3f.jpg',
    date: '2025-04-20',
    readTime: '7 min',
    views: 5821,
    excerpt: 'Dores na coluna são cada vez mais comuns. Conheça as principais causas, desde hérnia de disco até problemas posturais, e descubra tratamentos eficazes.'
  },
  {
    id: 3,
    slug: 'papanicolau-importancia',
    title: 'Papanicolau: por que fazer?',
    subtitle: 'Importância do exame preventivo e quando realizá-lo',
    category: 'Ginecologia',
    tags: ['Prevenção', 'Saúde da Mulher', 'Papanicolau', 'Exame Preventivo'],
    image: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/65a02346-aa41-4046-8e79-689baace76f5.jpg',
    date: '2025-04-20',
    readTime: '6 min',
    views: 4392,
    excerpt: 'O exame de Papanicolau é fundamental para a saúde da mulher. Saiba quando fazer, qual a importância e como ele pode salvar vidas.'
  },
  {
    id: 4,
    slug: 'hipertensao-arterial-silenciosa',
    title: 'Hipertensão arterial silenciosa',
    subtitle: 'Como identificar, controlar e evitar complicações cardíacas',
    category: 'Cardiologia',
    tags: ['Hipertensão', 'Pressão Alta', 'Saúde do Coração', 'Prevenção'],
    image: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/cc55e0b7-4ab7-43e6-8afd-5dc3931b9aff.jpg',
    date: '2025-04-20',
    readTime: '7 min',
    views: 6154,
    excerpt: 'A hipertensão não apresenta sintomas na maioria dos casos. Aprenda a identificar, controlar e evitar complicações graves para o coração.'
  },
  {
    id: 5,
    slug: 'diabetes-tipo-2-prevencao',
    title: 'Diabetes tipo 2: prevenção e controle',
    subtitle: 'Alimentação, exames e estilo de vida para manter a glicemia',
    category: 'Endocrinologia',
    tags: ['Diabetes', 'Glicemia', 'Alimentação', 'Estilo de Vida'],
    image: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/a21e7886-0dd7-4d63-9a0c-3d06df7b45af.jpg',
    date: '2025-04-20',
    readTime: '9 min',
    views: 7238,
    excerpt: 'O diabetes tipo 2 pode ser prevenido e controlado. Descubra como a alimentação, exercícios e exames regulares ajudam a manter a glicemia equilibrada.'
  },
  {
    id: 6,
    slug: 'ansiedade-transtorno-panico',
    title: 'Ansiedade e transtorno do pânico',
    subtitle: 'Diferenças, sintomas físicos e opções de tratamento eficaz',
    category: 'Saúde Mental',
    tags: ['Ansiedade', 'Pânico', 'Saúde Mental', 'Tratamento'],
    image: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/3c3635ca-b3d4-49ff-bdf6-86793dcceacd.jpg',
    date: '2025-04-20',
    readTime: '8 min',
    views: 8965,
    excerpt: 'Ansiedade e pânico não são a mesma coisa. Entenda as diferenças, reconheça os sintomas físicos e conheça as opções de tratamento disponíveis.'
  },
  {
    id: 7,
    slug: 'checkup-medico-anual',
    title: 'Check-up médico anual: o que avaliar?',
    subtitle: 'Quais exames fazer por faixa etária e por que não adiar',
    category: 'Medicina Preventiva',
    tags: ['Check-up', 'Prevenção', 'Exames', 'Saúde Preventiva'],
    image: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/d1264df8-2eb5-4eb8-bd25-29c0b86c04ee.jpg',
    date: '2025-04-20',
    readTime: '10 min',
    views: 5476,
    excerpt: 'O check-up anual é essencial para prevenir doenças. Veja quais exames são recomendados para cada faixa etária e por que não deve ser adiado.'
  },
  {
    id: 8,
    slug: 'asma-rinite-controle',
    title: 'Asma e rinite: controle no dia a dia',
    subtitle: 'Gatilhos, medicações e como melhorar a qualidade de vida',
    category: 'Pneumologia',
    tags: ['Asma', 'Rinite', 'Alergia', 'Respiração'],
    image: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/8f33432f-5133-49d1-97be-a4a37fab7eb7.jpg',
    date: '2025-04-20',
    readTime: '7 min',
    views: 4823,
    excerpt: 'Asma e rinite afetam a qualidade de vida de milhões. Identifique os gatilhos, conheça as medicações e aprenda a controlar os sintomas.'
  },
  {
    id: 9,
    slug: 'tendinite-lesoes-esforco-repetitivo',
    title: 'Tendinite e lesões por esforço repetitivo',
    subtitle: 'Prevenção, diagnóstico e retorno seguro às atividades',
    category: 'Ortopedia',
    tags: ['Tendinite', 'LER', 'DORT', 'Prevenção'],
    image: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/741e57ee-7ad2-4f00-a697-d56371904bb8.jpg',
    date: '2025-04-20',
    readTime: '8 min',
    views: 3891,
    excerpt: 'As lesões por esforço repetitivo são cada vez mais comuns. Saiba como prevenir, diagnosticar precocemente e retornar com segurança às suas atividades.'
  },
  {
    id: 10,
    slug: 'hipotireoidismo-sintomas',
    title: 'Hipotireoidismo: sintomas que muitos ignoram',
    subtitle: 'Cansaço, ganho de peso e como o exame de TSH pode ajudar',
    category: 'Endocrinologia',
    tags: ['Tireoide', 'Hipotireoidismo', 'TSH', 'Hormônios'],
    image: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/37817abd-7f22-4e3b-9493-6767b8bd1c86.jpg',
    date: '2025-04-20',
    readTime: '7 min',
    views: 6742,
    excerpt: 'O hipotireoidismo apresenta sintomas sutis que muitos ignoram. Descubra os sinais de alerta e como o exame de TSH pode diagnosticar o problema.'
  },
  {
    id: 11,
    slug: 'colesterol-alto-riscos',
    title: 'Colesterol alto: riscos e como reduzir',
    subtitle: 'Diferença entre LDL e HDL, alimentação e medicação',
    category: 'Cardiologia',
    tags: ['Colesterol', 'LDL', 'HDL', 'Saúde do Coração'],
    image: 'https://images.unsplash.com/photo-1505576399279-565b52d4ac71?w=800&q=80',
    date: '2025-04-20',
    readTime: '8 min',
    views: 5267,
    excerpt: 'O colesterol alto é um fator de risco silencioso. Entenda a diferença entre LDL e HDL e saiba como reduzir através de alimentação e medicação.'
  },
  {
    id: 12,
    slug: 'endometriose-diagnostico',
    title: 'Endometriose: uma doença subdiagnosticada',
    subtitle: 'Sintomas, impacto na fertilidade e opções de tratamento',
    category: 'Ginecologia',
    tags: ['Endometriose', 'Saúde da Mulher', 'Fertilidade', 'Dor Pélvica'],
    image: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/e06bf342-be94-4b5d-845d-c263fe3afb74.jpg',
    date: '2025-04-20',
    readTime: '9 min',
    views: 7519,
    excerpt: 'A endometriose afeta milhões de mulheres e é frequentemente subdiagnosticada. Conheça os sintomas, o impacto na fertilidade e as opções de tratamento.'
  },
  {
    id: 13,
    slug: 'vacinacao-adulto',
    title: 'Vacinação no adulto: quais tomar?',
    subtitle: 'Calendário vacinal para adultos e idosos frequentemente esquecido',
    category: 'Medicina Preventiva',
    tags: ['Vacinação', 'Imunização', 'Prevenção', 'Saúde do Adulto'],
    image: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/965599d5-d2ad-4e97-9e41-58bba71650b7.jpg',
    date: '2025-04-20',
    readTime: '6 min',
    views: 3628,
    excerpt: 'A vacinação não é só para crianças. Conheça o calendário vacinal para adultos e idosos e proteja-se de doenças evitáveis.'
  },
  {
    id: 14,
    slug: 'sindrome-intestino-irritavel',
    title: 'Síndrome do intestino irritável',
    subtitle: 'Como o estresse, a dieta e a microbiota afetam o intestino',
    category: 'Gastroenterologia',
    tags: ['Intestino', 'SII', 'Microbiota', 'Estresse'],
    image: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/8719b786-d35c-434f-831b-a767d2ee0fe3.jpg',
    date: '2025-04-20',
    readTime: '8 min',
    views: 4156,
    excerpt: 'A síndrome do intestino irritável é complexa e multifatorial. Descubra como estresse, dieta e microbiota influenciam os sintomas e o que fazer.'
  },
  {
    id: 15,
    slug: 'depressao-alem-da-tristeza',
    title: 'Depressão: além da tristeza',
    subtitle: 'Sinais de alerta, quando buscar ajuda e o papel da família',
    category: 'Saúde Mental',
    tags: ['Depressão', 'Saúde Mental', 'Sinais de Alerta', 'Tratamento'],
    image: 'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=800&q=80',
    date: '2025-04-20',
    readTime: '9 min',
    views: 9234,
    excerpt: 'A depressão vai muito além da tristeza. Reconheça os sinais de alerta, saiba quando buscar ajuda e entenda o papel fundamental da família.'
  },
  {
    id: 16,
    slug: 'deficiencia-vitamina-d',
    title: 'Deficiência de vitamina D e seus efeitos',
    subtitle: 'Imunidade, ossos, humor — e como repor de forma segura',
    category: 'Nutrologia',
    tags: ['Vitamina D', 'Imunidade', 'Saúde Óssea', 'Suplementação'],
    image: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/9c1c00e9-7604-4792-87ee-7c22360dc795.jpg',
    date: '2025-04-20',
    readTime: '7 min',
    views: 6847,
    excerpt: 'A vitamina D é essencial para imunidade, ossos e até o humor. Saiba identificar a deficiência e como fazer a reposição de forma segura.'
  },
  {
    id: 17,
    slug: 'fortalecer-imunidade-evitar-gripe',
    title: '5 dicas para fortalecer a imunidade e evitar a gripe',
    subtitle: 'Os principais sintomas da gripe são coriza nasal, dor de garganta, dores nos músculos, febre e dor de cabeça. Confira as dicas para evitar pegar a doença',
    category: 'Infectologia',
    tags: ['Coriza', 'Gripe', 'Imunidade'],
    image: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/b4bce7de-befc-451c-8162-59e9e44050ad.jpg',
    date: '2025-04-20',
    readTime: '10 min',
    views: 8672,
    excerpt: 'Febre alta, tosse e dor no corpo são sintomas comuns da gripe. Saiba como fortalecer sua imunidade e evitar a doença, especialmente no inverno.'
  }
];

export const categories = [
  'Todos',
  'Saúde Mental',
  'Cardiologia',
  'Endocrinologia',
  'Ginecologia',
  'Ortopedia',
  'Medicina Preventiva',
  'Pneumologia',
  'Gastroenterologia',
  'Nutrologia',
  'Infectologia'
];

export const allTags = [
  'Prevenção',
  'Saúde Mental',
  'Tratamento',
  'Alimentação',
  'Exames',
  'Estilo de Vida',
  'Saúde da Mulher',
  'Saúde do Coração',
  'Dor Crônica',
  'Imunidade'
];
