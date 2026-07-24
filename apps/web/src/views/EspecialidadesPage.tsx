"use client";

import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from '@/lib/router-shim';
import { ChevronRight, Calendar } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function EspecialidadesPage() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const specialties = [
    {
      name: 'Alergia e Imunologia',
      description: 'Diagnóstico e tratamento de alergias, asma e doenças imunológicas',
      image: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/c0563bf2-76dc-41b0-bb6f-5128c6c7424e.jpg',
      slug: 'alergia-imunologia'
    },
    {
      name: 'Cardiologia',
      description: 'Cuidados especializados para o coração e sistema cardiovascular',
      image: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/8ea47530-3455-46b1-b38c-7d0414468b40.jpg',
      slug: 'cardiologia'
    },
    {
      name: 'Clínica Geral',
      description: 'Atendimento clínico completo e check-ups preventivos',
      image: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/90d32202-10a9-4f02-b8ef-a09828d4a7dc.jpg',
      slug: 'clinica-geral'
    },
    {
      name: 'Dermatologia',
      description: 'Tratamento de doenças da pele, cabelo e unhas',
      image: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/62b1c074-4533-4dcf-8320-cdc7ef6b84f4.jpg',
      slug: 'dermatologia'
    },
    {
      name: 'Endocrinologia',
      description: 'Tratamento de diabetes, tireoide e distúrbios hormonais',
      image: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/aebe9300-c7c8-4d9a-aeb6-fbf1960f6a4b.jpg',
      slug: 'endocrinologia'
    },
    {
      name: 'Endocrinopediatria',
      description: 'Cuidados endocrinológicos para crianças e adolescentes',
      image: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/d5781d07-2eeb-43f7-82b0-019f87261f38.jpg',
      slug: 'endocrinopediatria'
    },
    {
      name: 'Gastroenterologia',
      description: 'Tratamento de doenças do sistema digestivo',
      image: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/231ef6c7-b7a7-476d-a760-6419b2d90f0a.jpg',
      slug: 'gastroenterologia'
    },
    {
      name: 'Gastropediatria',
      description: 'Cuidados digestivos especializados para crianças',
      image: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/da8971f8-258c-46d4-bb7a-7f919a1aab40.jpg',
      slug: 'gastropediatria'
    },
    {
      name: 'Geriatria',
      description: 'Atenção integral à saúde do idoso',
      image: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/d8be4e26-bc9b-4899-8f19-67f00c9f16ee.jpg',
      slug: 'geriatria'
    },
    {
      name: 'Ginecologia',
      description: 'Saúde integral da mulher em todas as fases da vida',
      image: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/788f6eab-4069-4fe5-a588-d25a9890a583.jpg',
      slug: 'ginecologia'
    },
    {
      name: 'Infectologia',
      description: 'Tratamento especializado de doenças infecciosas',
      image: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/baaab91d-36dd-40f4-a0ae-d83f4f4c1df2.jpg',
      slug: 'infectologia'
    },
    {
      name: 'Neurologia',
      description: 'Diagnóstico e tratamento de doenças neurológicas',
      image: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/a4e7bd4e-baa0-4107-b144-83a76e44f100.jpg',
      slug: 'neurologia'
    },
    {
      name: 'Neuropediatria',
      description: 'Cuidados neurológicos para bebês, crianças e adolescentes',
      image: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/fed8b54b-b85d-4a96-b209-468757de9d16.jpg',
      slug: 'neuropediatria'
    },
    {
      name: 'Obstetrícia',
      description: 'Acompanhamento completo da gestação e parto',
      image: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/13904a49-f404-428a-b54c-a97052ee4457.jpg',
      slug: 'obstetricia'
    },
    {
      name: 'Oftalmologia',
      description: 'Cuidados especializados para a saúde dos olhos',
      image: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/90414c08-210d-491b-8e1e-bb24c928a9f7.jpg',
      slug: 'oftalmologia'
    },
    {
      name: 'Ortopedia',
      description: 'Tratamento de problemas ósseos e articulares',
      image: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/a99dbed0-ccc7-4b81-be85-7bee9e81a809.jpg',
      slug: 'ortopedia'
    },
    {
      name: 'Otorrinolaringologia',
      description: 'Tratamento de doenças do nariz, ouvido e garganta',
      image: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/6bd11e70-3f45-4e25-8835-4084a14fcef8.jpg',
      slug: 'otorrinolaringologia'
    },
    {
      name: 'Pediatria',
      description: 'Acompanhamento completo do desenvolvimento infantil',
      image: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/0b5ceece-20a3-4c57-9fd1-f10271046cb7.jpg',
      slug: 'pediatria'
    },
    {
      name: 'Pneumologia',
      description: 'Tratamento de doenças respiratórias',
      image: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/0eb29ba0-e141-4da6-8bfb-f575df7f5902.jpg',
      slug: 'pneumologia'
    },
    {
      name: 'Pneumopediatria',
      description: 'Cuidados respiratórios para bebês e crianças',
      image: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/4d890dc2-c176-4992-a827-e3fc13c27366.jpg',
      slug: 'pneumopediatria'
    },
    {
      name: 'Proctologia',
      description: 'Tratamento de doenças do intestino, reto e ânus',
      image: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/be9929b6-32ea-4cf0-953a-a518b102e9c5.jpg',
      slug: 'proctologia'
    },
    {
      name: 'Psicologia',
      description: 'Psicoterapia individual, familiar e de casal',
      image: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/d6a58097-afd0-4989-9518-cba33d20ddb9.jpg',
      slug: 'psicologia'
    },
    {
      name: 'Psiquiatria',
      description: 'Tratamento de transtornos mentais e emocionais',
      image: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/ea5d4dd5-85cc-4131-bd80-87d976d78afc.jpg',
      slug: 'psiquiatria'
    },
    {
      name: 'Reumatologia',
      description: 'Tratamento de doenças autoimunes e articulares',
      image: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/6fc877b7-d2c7-46c6-9cb3-c73065211e85.jpg',
      slug: 'reumatologia'
    },
    {
      name: 'Urologia',
      description: 'Tratamento do sistema urinário e reprodutor masculino',
      image: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/d9caf3ac-79f2-4a29-b3d8-6d9d53416263.jpg',
      slug: 'urologia'
    }
  ];

  const filteredSpecialties = specialties.filter(specialty =>
    specialty.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    specialty.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      <Helmet>
        <title>Especialidades Médicas - MedPrime</title>
        <meta name="description" content="Conheça todas as especialidades médicas disponíveis na Clínica MedPrime em Goiânia. Mais de 20 especialidades com profissionais qualificados para cuidar da sua saúde." />
        <meta name="keywords" content="especialidades médicas, clínica médica Goiânia, consultas especializadas, médicos especialistas" />
        <link rel="canonical" href="https://medprime.com.br/especialidades" />
      </Helmet>

      <Header />

      {/* Hero Section */}
      <div className="relative h-[300px] bg-gradient-to-r from-[#004861]/90 to-[#00A3C8]/90 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: 'url(https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/020fee80-5546-4efd-b622-d537836cb254.jpg)' }}
        />
        <div className="relative container mx-auto px-4 h-full flex flex-col justify-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Nossas Especialidades
          </h1>
          <p className="text-xl text-white/90 max-w-2xl">
            Mais de 20 especialidades médicas para cuidar da sua saúde e bem-estar
          </p>
        </div>
      </div>

      {/* Breadcrumb */}
      <div className="bg-gray-50 border-b">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Link to="/" className="hover:text-[#00A3C8] transition-colors">
              Início
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900 font-medium">Especialidades</span>
          </div>
        </div>
      </div>

      {/* Search Section */}
      <div className="bg-white py-8 border-b">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <input
                type="text"
                placeholder="Buscar especialidade..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-6 py-4 pr-12 text-lg border-2 border-gray-200 rounded-xl focus:border-[#00A3C8] focus:outline-none transition-colors"
              />
              <svg
                className="absolute right-4 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <p className="text-center text-gray-600 mt-4">
              {filteredSpecialties.length} {filteredSpecialties.length === 1 ? 'especialidade encontrada' : 'especialidades encontradas'}
            </p>
          </div>
        </div>
      </div>

      {/* Specialties Grid */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            {filteredSpecialties.map((specialty, index) => (
              <Link
                key={index}
                to={`/especialidades/${specialty.slug}`}
                className="group relative overflow-hidden rounded-xl shadow-lg cursor-pointer transition-transform hover:scale-105"
              >
                <div className="aspect-[4/3] overflow-hidden relative">
                  <img
                    src={specialty.image}
                    alt={specialty.name}
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Default Blue Banner - Visible by default */}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#004861]/95 to-transparent p-5 h-24 flex items-end">
                    <h3 className="font-semibold text-white text-lg">
                      {specialty.name}
                    </h3>
                  </div>

                  {/* Hover Overlay - Ascending from bottom */}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#00A3C8]/95 via-[#00A3C8]/90 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex flex-col justify-end p-5 h-full">
                    <h3 className="font-semibold text-white text-base mb-3">
                      {specialty.name}
                    </h3>
                    <p className="text-white/90 text-sm mb-4">
                      {specialty.description}
                    </p>
                    <button className="bg-white text-[#00A3C8] font-semibold py-2 px-4 rounded-lg hover:bg-gray-100 transition-colors text-sm w-full">
                      Saiba mais →
                    </button>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {filteredSpecialties.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">Nenhuma especialidade encontrada.</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 bg-gradient-to-r from-[#004861] to-[#00A3C8]">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Agende sua Consulta
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Nossos especialistas estão prontos para cuidar da sua saúde
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://agendaonline.feegow.com/v7/ao/?L=10890"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-[#004861] font-bold py-3 px-8 rounded-lg hover:bg-gray-100 transition-colors inline-flex items-center justify-center gap-2"
            >
              <Calendar className="w-5 h-5" />
              Agendamento Online
            </a>
            <a
              href="https://wa.me/556239960508?text=Olá,%20vi%20no%20site.%20Gostaria%20de%20agendar%20uma%20consulta."
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#25D366] text-white font-semibold py-3 px-8 rounded-lg hover:bg-[#20BA5A] transition-colors inline-flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
              </svg>
              Agendar pelo Whatsapp
            </a>
          </div>
        </div>
      </section>

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 bg-[#004861] hover:bg-[#00A3C8] text-white p-4 rounded-full shadow-lg transition-all duration-300 z-50 flex items-center justify-center"
          aria-label="Voltar ao topo"
        >
          <ChevronRight className="h-6 w-6 -rotate-90" />
        </button>
      )}

      <Footer />
    </>
  );
}
