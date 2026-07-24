export interface Doctor {
  name: string;
  specialty: string;
  crm: string;
  rqe?: string;
  photo: string;
  qualifications: string;
}

export const doctors: Doctor[] = [
  {
    name: 'Dra. Belkiss Taine Dos Reis Brocos Auad',
    specialty: 'Alergia e Imunologia',
    crm: 'CRM-GO 14306',
    photo: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/2e169ddc-dacc-44c5-98e2-6a2fd584f0e1.jpg',
    qualifications: 'Atua no diagnóstico e tratamento de alergias respiratórias, alimentares, dermatológicas e doenças imunológicas.'
  },
  {
    name: 'Dr. Khauan Henrique Da Silva Mendes',
    specialty: 'Cardiologia',
    crm: 'CRM-GO 27996',
    rqe: 'RQE 21255',
    photo: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/cd766309-79a9-4e3a-811e-6e6ed6ffdcc1.jpg',
    qualifications: 'Cardiologista especializado em prevenção e tratamento de doenças cardiovasculares, hipertensão, arritmias e insuficiência cardíaca.'
  },
  {
    name: 'Dra. Barbara Alvim Vieira',
    specialty: 'Dermatologia',
    crm: 'CRM-GO 16558',
    rqe: 'RQE 17696',
    photo: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/1811ac5a-220b-4f50-b767-8298d0796a30.jpg',
    qualifications: 'Dermatologista especializada em tratamentos clínicos e estéticos da pele, cabelos e unhas, incluindo acne, melasma e envelhecimento cutâneo.'
  },
  {
    name: 'Dra. Samara Da Mota Pacheco Pittelkow',
    specialty: 'Dermatologia',
    crm: 'CRM-GO 15924',
    photo: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/e9b5a918-7320-4f84-83e1-8fa76cd24e6a.jpg',
    qualifications: 'Dermatologista com atuação em dermatologia clínica, cirúrgica e cosmética, tratando diversas condições dermatológicas com abordagem personalizada.'
  },
  {
    name: 'Dr. Ricardo Volpatto',
    specialty: 'Ecocardiografia',
    crm: 'CRM-GO 26441',
    rqe: 'RQE 14233',
    photo: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/c945164a-b49a-49d2-a066-8314cb6f18bb.jpg',
    qualifications: 'Especialista em cardiologia, realiza ecocardiograma transtorácico para avaliação cardíaca precisa e diagnóstico de doenças cardiovasculares.'
  },
  {
    name: 'Dr. José Manoel Dos Santos Júnior',
    specialty: 'Endocrinologia',
    crm: 'CRM-GO 25150',
    rqe: 'RQE 19910',
    photo: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/37489a45-4588-4c44-9287-e9090f6af8b1.jpg',
    qualifications: 'Endocrinologista especializado no tratamento de diabetes, doenças da tireoide, obesidade e distúrbios hormonais.'
  },
  {
    name: 'Dr. Lucas Teixeira De Cezere',
    specialty: 'Endocrinologia',
    crm: 'CRM-GO 23934',
    rqe: 'RQE 21082',
    photo: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/c2f84c05-1bf8-4a59-836e-e0d3b76d4f37.jpg',
    qualifications: 'Endocrinologista com foco em endocrinologia clínica, metabolismo, diabetes e tratamento de obesidade.'
  },
  {
    name: 'Dra. Caroline Quilice Naccarato',
    specialty: 'Endocrinopediatria',
    crm: 'CRM-GO 39885',
    rqe: 'RQE 21627',
    photo: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/7a5a4517-815b-4834-87f2-3d7b2c0f866e.jpg',
    qualifications: 'Endocrinopediatra especializada em crescimento, desenvolvimento puberal, diabetes infantil e distúrbios hormonais em crianças e adolescentes.'
  },
  {
    name: 'Dr. Simao Tkatchuk Junior',
    specialty: 'Gastroenterologia',
    crm: 'CRM-GO 16090',
    rqe: 'RQE 12950',
    photo: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/47dfa09e-8e7d-4df8-ae05-e2b8cfa1a3d2.jpg',
    qualifications: 'Gastroenterologista com expertise em endoscopia digestiva, doenças do aparelho digestivo, fígado e pâncreas.'
  },
  {
    name: 'Dra. Camila Chavier De Oliveira',
    specialty: 'Gastropediatria',
    crm: 'CRM-GO 22066',
    rqe: 'RQE 19641',
    photo: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/6a28e7c4-ad32-464f-80e6-64221cc2174f.jpg',
    qualifications: 'Gastropediatra especializada em doenças digestivas infantis, refluxo, constipação, alergias alimentares e distúrbios nutricionais.'
  },
  {
    name: 'Dra. Lívia Evangelista Da Rocha Aguilar',
    specialty: 'Geriatria',
    crm: 'CRM-GO 13679',
    rqe: 'RQE 8532',
    photo: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/33383da2-85ed-4eef-8990-5fe0787995d1.jpg',
    qualifications: 'Geriatra dedicada ao cuidado integral da saúde do idoso, prevenção de doenças e promoção do envelhecimento saudável.'
  },
  {
    name: 'Dra. Andressa Caroline Silva',
    specialty: 'Ginecologia e Obstetrícia',
    crm: 'CRM-GO 26177',
    rqe: 'RQE 18313',
    photo: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/40fd71b9-24dd-45a0-ba4e-48a205b765f5.jpg',
    qualifications: 'Ginecologista e obstetra com atuação em saúde da mulher, pré-natal, parto e tratamento de patologias ginecológicas.'
  },
  {
    name: 'Dra. Carine Pacheco Alexandre',
    specialty: 'Ginecologia e Obstetrícia',
    crm: 'CRM-GO 34024',
    photo: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/bf6b8da7-9832-4487-a99c-2f62e5eb923d.jpg',
    qualifications: 'Ginecologista e obstetra com atuação em saúde feminina, planejamento familiar, climatério e cirurgias ginecológicas.'
  },
  {
    name: 'Dra. Cristielly Guimarães Franco',
    specialty: 'Infectologia',
    crm: 'CRM-GO 19791',
    rqe: 'RQE 14014',
    photo: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/3c4819a8-4c5a-4fb5-97ac-757b348ecd93.jpg',
    qualifications: 'Infectologista especializada em diagnóstico e tratamento de doenças infecciosas, imunizações e medicina do viajante.'
  },
  {
    name: 'Dr. Diego José Fernandes Lourenço',
    specialty: 'Neurofisiologia',
    crm: 'CRM-GO 19214',
    rqe: 'RQE 13369',
    photo: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/3fbda680-5092-43ce-bc8d-d3659d0c6d55.jpg',
    qualifications: 'Neurofisiologista especializado em eletroneuromiografia para diagnóstico de doenças neuromusculares e do sistema nervoso periférico.'
  },
  {
    name: 'Dr. Guilherme Da Silva Melo',
    specialty: 'Neurologia',
    crm: 'CRM-GO 17916',
    rqe: 'RQE 11780',
    photo: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/348c7cac-0b63-4a94-b0c7-0f724c0ddacd.jpg',
    qualifications: 'Neurologista com Residência Médica pelo HC-UFG e Membro da Academia Brasileira de Neurologia.'
  },
  {
    name: 'Dra. Paula Jardim Jacomo',
    specialty: 'Neurologia',
    crm: 'CRM-GO 16120',
    rqe: 'RQE 12002',
    photo: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/4434df2a-41e5-4d6d-ad82-263fd3f5e614.jpg',
    qualifications: 'Neurologista especializada no diagnóstico e tratamento de doenças neurológicas, cefaleia, epilepsia e transtornos do movimento.'
  },
  {
    name: 'Dr. Erick Nunes Melo',
    specialty: 'Neuropediatria',
    crm: 'CRM-GO 20697',
    rqe: 'RQE 19176',
    photo: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/0679708a-9c74-4966-a0d2-088045fc0881.jpg',
    qualifications: 'Neuropediatra com atuação em avaliação neurológica infantil, epilepsia, autismo e distúrbios do desenvolvimento.'
  },
  {
    name: 'Dra. Gabriela Melgaço Miranda Alvarenga',
    specialty: 'Neuropediatria',
    crm: 'CRM-GO 18265',
    rqe: 'RQE 11859',
    photo: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/6ae56783-2263-4da7-87d5-0b19b2e2823b.jpg',
    qualifications: 'Neuropediatra com atuação em neuropediatria clínica, transtornos do neurodesenvolvimento e cefaleia infantil.'
  },
  {
    name: 'Dr. Guilherme Silva Augusto',
    specialty: 'Neuropediatria',
    crm: 'CRM-GO 25806',
    photo: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/bbea82d3-a174-4723-9af3-669e8e5fdc58.jpg',
    qualifications: 'Neuropediatra com atuação no diagnóstico e tratamento de doenças neurológicas infantis, epilepsia e distúrbios neurocomportamentais.'
  },
  {
    name: 'Dra. Laisa Fernandes Bonatto',
    specialty: 'Neuropediatria',
    crm: 'CRM-RJ 125887-7',
    photo: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/77637b43-b6bf-4bcc-be09-ef8b71226efb.jpg',
    qualifications: 'Neuropediatra com atuação em avaliação e acompanhamento de crianças com alterações neurológicas e do desenvolvimento.'
  },
  {
    name: 'Dr. Pedro Aleixo Teles De Alcantara',
    specialty: 'Neuropediatria',
    crm: 'CRM-GO 14235',
    rqe: 'RQE 15463',
    photo: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/47dfa09e-8e7d-4df8-ae05-e2b8cfa1a3d2.jpg',
    qualifications: 'Neuropediatra com atuação em desenvolvimento neuropsicomotor, epilepsia, TDAH e distúrbios do aprendizado.'
  },
  {
    name: 'Dra. Raquel Nogueira De Sousa Jácomo',
    specialty: 'Neuropediatria',
    crm: 'CRM-GO 17751',
    rqe: 'RQE 11995',
    photo: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/c2dddaae-f2ce-4c45-863b-429bbe7d9d17.jpg',
    qualifications: 'Neuropediatra especializada em epilepsia infantil, atraso do desenvolvimento, autismo e distúrbios neurológicos pediátricos.'
  },
  {
    name: 'Dr. Paulo Ovidius Stival Veneziano Filho',
    specialty: 'Oftalmologia',
    crm: 'CRM-GO 13217',
    rqe: 'RQE 7497',
    photo: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/e950a361-80b4-4469-b179-79f31c74bb99.jpg',
    qualifications: 'Oftalmologista com expertise em cirurgias de catarata, glaucoma, retina e tratamentos clínicos das doenças oculares.'
  },
  {
    name: 'Dr. Marcelo Barbosa Teixeira',
    specialty: 'Ortopedia',
    crm: 'CRM-GO 12953',
    rqe: 'RQE 8496',
    photo: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/74534d47-95d1-41d2-be60-4233cb9607db.jpg',
    qualifications: 'Ortopedista e traumatologista especializado em cirurgias ortopédicas, tratamento de fraturas e lesões articulares.'
  },
  {
    name: 'Dr. Felipe Da Silva Braz',
    specialty: 'Otorrinolaringologia',
    crm: 'CRM-GO 27172',
    rqe: 'RQE 18412',
    photo: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/c91c2fa3-f6f8-40f6-910f-8c20540bf676.jpg',
    qualifications: 'Otorrinolaringologista especializado em doenças do ouvido, nariz e garganta, cirurgias otológicas e rinológicas.'
  },
  {
    name: 'Dra. Priscila Guimarães Cardoso',
    specialty: 'Pediatria',
    crm: 'CRM-GO 14298',
    photo: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/47dfa09e-8e7d-4df8-ae05-e2b8cfa1a3d2.jpg',
    qualifications: 'Pediatra com atuação em puericultura, acompanhamento do desenvolvimento infantil e tratamento de doenças pediátricas.'
  },
  {
    name: 'Dr. Petronor De Carvalho Fonseca',
    specialty: 'Pneumologia',
    crm: 'CRM-GO 5216',
    photo: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/d57251a4-b2ad-41a0-962c-d0418f9b2604.jpg',
    qualifications: 'Pneumologista com atuação no diagnóstico e tratamento de doenças respiratórias, asma, DPOC e pneumonias.'
  },
  {
    name: 'Dra. Taissa Naves Araujo',
    specialty: 'Pneumopediatria',
    crm: 'CRM-GO 23559',
    rqe: 'RQE 18161',
    photo: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/802f78ab-660f-4a15-ba51-6c1a846c0656.jpg',
    qualifications: 'Pneumopediatra especializada em doenças respiratórias infantis, asma, bronquiolite e fibrose cística.'
  },
  {
    name: 'Dra. Raymara Alves Da Silva Mendes',
    specialty: 'Proctologia',
    crm: 'CRM-GO 23610',
    rqe: 'RQE 21206',
    photo: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/2a8a2405-722d-4cc7-b7d8-b9c5cabbca7c.jpg',
    qualifications: 'Proctologista especializada em doenças do intestino, ânus e reto, incluindo hemorroidas, fissuras e doenças inflamatórias intestinais.'
  },
  {
    name: 'Andressa Ribeiro Gonçalves',
    specialty: 'Psicologia',
    crm: 'CRP 09/012222-GO',
    photo: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/b8bf764a-aafa-4321-8e07-957d0ecc68b0.jpg',
    qualifications: 'Psicóloga com atuação clínica individual e familiar, em questões emocionais, ansiedade e desenvolvimento pessoal.'
  },
  {
    name: 'Cinthia Ferreira Da Silva',
    specialty: 'Psicologia',
    crm: 'CRP 09/012227-GO',
    photo: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/47dfa09e-8e7d-4df8-ae05-e2b8cfa1a3d2.jpg',
    qualifications: 'Psicóloga com atuação em terapia cognitivo-comportamental, atendimento de crianças, adolescentes e adultos.'
  },
  {
    name: 'Miriam Cristina Zaidan Mota',
    specialty: 'Psicologia',
    crm: 'CRP 09/17130-GO',
    photo: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/b05da56c-d6c6-45bc-86ad-3a41dc2a0df6.jpg',
    qualifications: 'Psicóloga com atuação em psicoterapia individual e de grupo, transtornos de ansiedade, depressão e orientação familiar.'
  },
  {
    name: 'Dra. Cynthia Cristina De Souza Pinto',
    specialty: 'Psiquiatria',
    crm: 'CRM-GO 8953',
    rqe: 'RQE 4811',
    photo: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/6bc5ed26-43ec-44d3-bcb8-6f7db52864da.jpg',
    qualifications: 'Psiquiatra especializada em saúde mental, transtornos psiquiátricos, depressão, ansiedade e terapia medicamentosa.'
  },
  {
    name: 'Dr. Guilherme Meneses Dourado',
    specialty: 'Psiquiatria',
    crm: 'CRM-GO 34247',
    rqe: 'RQE 18747',
    photo: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/86571c05-b924-458e-aaf5-1ceee0578009.jpg',
    qualifications: 'Psiquiatra especializado em transtornos mentais, bipolaridade, esquizofrenia e tratamento de dependências químicas.'
  },
  {
    name: 'Dra. Maria Flavia Vetorasso Mendes De Souza',
    specialty: 'Psiquiatria',
    crm: 'CRM-GO 25708',
    rqe: 'RQE 16667',
    photo: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/6692551c-b0b5-4e68-bf54-69d603220af3.jpg',
    qualifications: 'Psiquiatra especializada em transtornos de humor, ansiedade, depressão e tratamento psicofarmacológico.'
  },
  {
    name: 'Dr. Jose Thiago Alves Moreira',
    specialty: 'Reumatologia',
    crm: 'CRM-GO 18257',
    photo: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/37afc693-c5ad-43fe-a474-1f4ec6b6f073.jpg',
    qualifications: 'Reumatologista com atuação em doenças autoimunes, artrite, lúpus, fibromialgia e doenças osteoarticulares.'
  },
  {
    name: 'Dr. Danilo Nunes Vargas',
    specialty: 'Ultrassonografia',
    crm: 'CRM-GO 15964',
    photo: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/69390c24-b96e-49af-936c-0e83f451c516.jpg',
    qualifications: 'Médico ultrassonografista com atuação em diagnóstico por imagem, ultrassonografia geral, obstétrica e vascular.'
  },
  {
    name: 'Dr. Thiago Henrique Pimenta Machado',
    specialty: 'Urologia',
    crm: 'CRM-GO 17756',
    rqe: 'RQE 12861',
    photo: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/09dce58e-8728-40a9-b06a-9059d3a82347.jpg',
    qualifications: 'Urologista com expertise em doenças da próstata, cálculos renais, incontinência urinária e cirurgias urológicas.'
  }
];
