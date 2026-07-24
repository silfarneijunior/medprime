export interface InstitutionalItem {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  image: string;
  color: 'blue' | 'teal' | 'purple' | 'orange' | 'green' | 'red';
}

export const institutionalItems: InstitutionalItem[] = [
  {
    id: 'sobre-clinica',
    name: 'Sobre a Clínica',
    slug: '/sobre-a-clinica',
    description: 'Conheça nossa história, estrutura e compromisso com a saúde de qualidade e acessível.',
    icon: 'building',
    image: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/60662aee-3911-493c-818a-fd851b34d0a1.jpg',
    color: 'blue'
  },
  {
    id: 'missao-visao-valores',
    name: 'Missão, Visão e Valores',
    slug: '/missao-visao-valores',
    description: 'Nossos princípios e objetivos que guiam nosso trabalho e atendimento aos pacientes.',
    icon: 'target',
    image: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/2b5a782f-19c7-4b22-b6ae-573d72fbf16e.jpg',
    color: 'blue'
  },
  {
    id: 'corpo-clinico',
    name: 'Corpo Clínico',
    slug: '/corpo-clinico',
    description: 'Conheça nossa equipe de 42 profissionais especializados e dedicados à sua saúde.',
    icon: 'users',
    image: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/9f13618a-588e-44dd-96c6-0b68b18118c5.jpg',
    color: 'blue'
  },
  {
    id: 'trabalhe-conosco',
    name: 'Trabalhe Conosco',
    slug: '/trabalhe-conosco',
    description: 'Faça parte da nossa equipe. Envie seu currículo e venha crescer conosco.',
    icon: 'briefcase',
    image: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/74d55306-2e70-4f02-822e-84f6d8b7cc36.jpg',
    color: 'blue'
  },
  {
    id: 'contato',
    name: 'Contato',
    slug: '/contato',
    description: 'Entre em contato conosco. Estamos prontos para atender você.',
    icon: 'mail',
    image: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/34bfa825-cac9-471f-a9a5-4e2eeaea6c94.jpg',
    color: 'blue'
  },
  {
    id: 'onde-estamos',
    name: 'Onde Estamos',
    slug: '/onde-estamos',
    description: 'Veja nossa localização, horários de atendimento e como chegar à clínica.',
    icon: 'map-pin',
    image: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/443cc065-91e0-47d5-8676-61b2b7143a75.jpg',
    color: 'blue'
  }
];

export const getInstitutionalBySlug = (slug: string): InstitutionalItem | undefined => {
  return institutionalItems.find(item => item.slug === slug);
};
