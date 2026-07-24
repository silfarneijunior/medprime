"use client";

import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from '@/lib/router-shim';
import { ChevronRight, Calendar, X, ChevronLeft } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function AvaliacaoNeuropsicologicaPage() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const galleryImages = [
    {
      url: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/38ef47bf-b25a-4204-b577-f2c3d5c61209.jpg',
      alt: 'Avaliação Neuropsicológica - Sessão 1'
    },
    {
      url: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/487c946b-2c44-4e50-85d2-192755932563.jpg',
      alt: 'Avaliação Neuropsicológica - Sessão 2'
    },
    {
      url: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/7a770370-debe-4e8e-8864-8bedb9b6c8dc.jpg',
      alt: 'Avaliação Neuropsicológica - Sessão 3'
    },
    {
      url: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/611d2e39-26e8-471a-bc2c-a1862ccbec8f.jpg',
      alt: 'Avaliação Neuropsicológica - Sessão 4'
    }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowLeft') {
        prevImage();
      } else if (e.key === 'ArrowRight') {
        nextImage();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex]);

  const nextImage = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % galleryImages.length);
  };

  const prevImage = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex - 1 + galleryImages.length) % galleryImages.length);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <Helmet>
        <title>Avaliação Neuropsicológica em Goiânia - Clínica MedPrime</title>
        <meta name="description" content="Avaliação neuropsicológica em Goiânia: testes cognitivos, diagnóstico de TDAH, Alzheimer, dificuldades de aprendizagem e transtornos neurológicos. Avaliação completa de memória, atenção e funções executivas. Clínica MedPrime." />
        <meta name="keywords" content="avaliação neuropsicológica, teste cognitivo, TDAH, dislexia, Alzheimer, demência, memória, atenção, funções executivas, neuropsicologia, Goiânia" />
        <link rel="canonical" href="https://medprime.com.br/exames/avaliacao-neuropsicologica" />
      </Helmet>

      <Header />

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div 
          className="fixed inset-0 bg-black/90 z-[60] flex items-center justify-center p-4"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors z-10"
            onClick={() => setLightboxIndex(null)}
          >
            <X className="w-8 h-8" />
          </button>
          
          {/* Previous Button */}
          <button
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:text-gray-300 transition-colors bg-black/50 p-3 rounded-full z-10"
            onClick={(e) => {
              e.stopPropagation();
              prevImage();
            }}
          >
            <ChevronLeft className="w-8 h-8" />
          </button>

          {/* Next Button */}
          <button
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:text-gray-300 transition-colors bg-black/50 p-3 rounded-full z-10"
            onClick={(e) => {
              e.stopPropagation();
              nextImage();
            }}
          >
            <ChevronRight className="w-8 h-8" />
          </button>

          <img 
            src={galleryImages[lightboxIndex].url}
            alt={galleryImages[lightboxIndex].alt}
            className="max-w-full max-h-full object-contain"
            onClick={(e) => e.stopPropagation()}
          />
          
          {/* Image Counter */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white bg-black/50 px-4 py-2 rounded-full text-sm">
            {lightboxIndex + 1} / {galleryImages.length}
          </div>
        </div>
      )}

      {/* Hero Section */}
      <div className="relative h-[300px] bg-gradient-to-r from-[#004861]/80 to-[#00A3C8]/80 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: 'url(https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/b0f3b32c-df1e-4f4e-bdfe-eddefaa82edc.jpg)' }}
        />
        <div className="relative container mx-auto px-4 h-full flex flex-col justify-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Avaliação Neuropsicológica
          </h1>
          <p className="text-xl text-white/90 max-w-2xl">
            Avaliação completa das funções cognitivas e comportamentais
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
            <Link to="/#exames" className="hover:text-[#00A3C8] transition-colors">
              Exames
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900 font-medium">Avaliação Neuropsicológica</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Introduction */}
            <section className="prose prose-lg max-w-none">
              <p className="leading-relaxed text-gray-700">
                A avaliação neuropsicológica é um exame especializado que investiga o funcionamento cognitivo e comportamental do paciente através de testes padronizados e validados cientificamente. Este procedimento avalia funções como memória, atenção, linguagem, raciocínio, funções executivas, habilidades visuoespaciais e velocidade de processamento. É fundamental para diagnóstico de TDAH, dislexia, discalculia, transtornos de aprendizagem, Alzheimer, demências, sequelas de AVC e outras condições neurológicas.
              </p>
              <figure className="my-6">
                <img 
                  src="https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/b0f3b32c-df1e-4f4e-bdfe-eddefaa82edc.jpg" 
                  alt="Profissional realizando avaliação neuropsicológica" 
                  className="w-full max-h-[280px] object-cover rounded-lg shadow-md"
                />
                <figcaption className="mt-2 text-sm text-gray-600 italic text-center">
                  Avaliação Neuropsicológica - Diagnóstico preciso e personalizado
                </figcaption>
              </figure>
            </section>

            {/* Alert Box */}
            <div className="bg-[#00A3C8]/10 border-l-4 border-[#00A3C8] p-6 rounded-r">
              <h3 className="text-xl font-bold text-[#004861] mb-3">
                Entenda o Funcionamento do seu Cérebro!
              </h3>
              <p className="text-gray-700">
                A avaliação neuropsicológica fornece um mapeamento detalhado das capacidades cognitivas, identificando pontos fortes e fracos. É essencial para diagnóstico diferencial, planejamento de tratamento, acompanhamento de evolução e orientações educacionais ou profissionais.
              </p>
            </div>

            <section>
              <p className="text-gray-700 leading-relaxed">
                Na Clínica MedPrime, a avaliação neuropsicológica é realizada por neuropsicólogo especializado, utilizando bateria de testes reconhecidos internacionalmente. O processo inclui entrevista inicial, aplicação de testes, análise dos resultados e elaboração de laudo completo com conclusões diagnósticas e recomendações terapêuticas.
              </p>
            </section>

            {/* Additional Info */}
            <section>
              <p className="text-gray-700 leading-relaxed">
                <strong>Importante:</strong> A avaliação neuropsicológica geralmente requer múltiplas sessões (5 a 10 encontros) e não deve ser realizada com o paciente cansado, com sono ou sob efeito de medicações sedativas.
              </p>
            </section>

            {/* Image Gallery */}
            <section>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {galleryImages.map((image, index) => (
                  <div 
                    key={index}
                    className="relative aspect-square overflow-hidden rounded-lg shadow-md cursor-pointer group"
                    onClick={() => setLightboxIndex(index)}
                  >
                    <img 
                      src={image.url}
                      alt={image.alt}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                      <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-sm font-medium">
                        Clique para ampliar
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-[#004861] mb-6">Áreas Avaliadas</h2>
              <p className="text-gray-700 mb-6">
                A avaliação neuropsicológica investiga diferentes domínios cognitivos e comportamentais:
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                {[
                  {
                    title: 'Memória',
                    description: 'Memória de curto e longo prazo, memória verbal e visual, capacidade de aprendizagem e recordação.'
                  },
                  {
                    title: 'Atenção e Concentração',
                    description: 'Atenção seletiva, sustentada e dividida, capacidade de foco e resistência à distração.'
                  },
                  {
                    title: 'Funções Executivas',
                    description: 'Planejamento, organização, flexibilidade mental, controle inibitório e tomada de decisões.'
                  },
                  {
                    title: 'Linguagem',
                    description: 'Compreensão verbal, expressão oral e escrita, nomeação, fluência verbal e leitura.'
                  },
                  {
                    title: 'Habilidades Visuoespaciais',
                    description: 'Percepção visual, orientação espacial, construção e organização visuoespacial.'
                  },
                  {
                    title: 'Velocidade de Processamento',
                    description: 'Rapidez e eficiência no processamento de informações, tempo de reação e agilidade mental.'
                  }
                ].map((area, index) => (
                  <div key={index} className="bg-white border border-gray-200 rounded-lg p-5 hover:shadow-md transition-shadow">
                    <h3 className="font-bold text-[#004861] mb-2">{area.title}</h3>
                    <p className="text-gray-600 text-sm">{area.description}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* When to Do Assessment */}
            <section>
              <h2 className="text-3xl font-bold text-[#004861] mb-6">
                Quando fazer Avaliação Neuropsicológica?
              </h2>
              <p className="text-gray-700 mb-6">
                A avaliação neuropsicológica é indicada nas seguintes situações:
              </p>
              <div className="grid md:grid-cols-2 gap-6">
                {[
                  {
                    title: 'Crianças e Adolescentes',
                    situations: ['Dificuldades de aprendizagem', 'Suspeita de TDAH ou dislexia', 'Problemas de comportamento ou atenção']
                  },
                  {
                    title: 'Adultos',
                    situations: ['Queixas de memória ou concentração', 'Sequelas de AVC ou TCE', 'Diagnóstico de transtornos psiquiátricos']
                  },
                  {
                    title: 'Idosos',
                    situations: ['Suspeita de Alzheimer ou demência', 'Esquecimentos frequentes', 'Declínio cognitivo']
                  },
                  {
                    title: 'Outras Indicações',
                    situations: ['Perícia médica ou judicial', 'Avaliação pré-cirúrgica', 'Monitoramento de tratamento']
                  }
                ].map((category, index) => (
                  <div key={index} className="bg-gray-50 rounded-lg p-5">
                    <h3 className="font-bold text-[#004861] mb-3">{category.title}</h3>
                    <ul className="space-y-2">
                      {category.situations.map((situation, i) => (
                        <li key={i} className="flex items-start gap-2 text-gray-700 text-sm">
                          <ChevronRight className="w-4 h-4 text-[#00A3C8] mt-0.5 flex-shrink-0" />
                          <span>{situation}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* About Service */}
            <section className="bg-gradient-to-r from-[#004861] to-[#00A3C8] rounded-xl p-8 text-white">
              <h2 className="text-3xl font-bold mb-4">
                Avaliação Neuropsicológica em Goiânia – Clínica MedPrime
              </h2>
              <p className="mb-4 leading-relaxed">
                Na Clínica MedPrime, realizamos avaliação neuropsicológica completa com neuropsicólogo especializado e experiente. Utilizamos instrumentos validados e reconhecidos cientificamente, garantindo precisão diagnóstica e confiabilidade dos resultados.
              </p>
              <p className="leading-relaxed">
                O processo inclui entrevista clínica detalhada, aplicação de bateria de testes neuropsicológicos, correção e análise dos dados, elaboração de laudo técnico completo e devolutiva presencial com explicação dos resultados e orientações. O laudo pode ser utilizado para fins clínicos, escolares, jurídicos ou previdenciários.
              </p>
            </section>

            {/* Why Choose Us */}
            <section>
              <h2 className="text-3xl font-bold text-[#004861] mb-6">
                Por que escolher a MedPrime para Avaliação Neuropsicológica?
              </h2>
              <div className="grid gap-4">
                {[
                  'Neuropsicólogo especializado e com vasta experiência',
                  'Testes padronizados e validados cientificamente',
                  'Laudo técnico completo e detalhado',
                  'Devolutiva presencial com orientações práticas',
                  'Localização conveniente em Goiânia/GO, no Jardim América'
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-3 bg-white border border-gray-200 rounded-lg p-4">
                    <div className="w-6 h-6 rounded-full bg-[#00A3C8] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <ChevronRight className="w-4 h-4 text-white" />
                    </div>
                    <p className="text-gray-700">{item}</p>
                  </div>
                ))}
              </div>
              <div className="mt-6 bg-[#00A3C8]/10 border border-[#00A3C8]/30 rounded-lg p-4">
                <p className="text-gray-700 text-sm">
                  <strong>Dica:</strong> Traga relatórios médicos, exames anteriores e histórico escolar/profissional para enriquecer a avaliação.
                </p>
              </div>
            </section>

            {/* FAQ */}
            <section>
              <h2 className="text-3xl font-bold text-[#004861] mb-6">Perguntas Frequentes</h2>
              <div className="space-y-4">
                {[
                  {
                    question: 'Quanto tempo dura a avaliação neuropsicológica?',
                    answer: 'A avaliação completa geralmente requer de 2 a 5 sessões de 1 a 2 horas cada, dependendo da complexidade do caso e da idade do paciente. Crianças pequenas podem precisar de sessões mais curtas e em maior número.'
                  },
                  {
                    question: 'Como é feita a avaliação?',
                    answer: 'A avaliação inclui entrevista clínica inicial, aplicação de testes padronizados (tarefas de memória, atenção, raciocínio, entre outras), análise dos resultados, elaboração de laudo e sessão de devolutiva com explicação dos achados e recomendações.'
                  },
                  {
                    question: 'A avaliação neuropsicológica diagnostica TDAH?',
                    answer: 'A avaliação neuropsicológica é uma ferramenta importante no diagnóstico de TDAH, mas não substitui a avaliação médica. O diagnóstico de TDAH é clínico e multidisciplinar, envolvendo neuropsicólogo, neurologista ou psiquiatra.'
                  },
                  {
                    question: 'Preciso de encaminhamento médico?',
                    answer: 'Não é obrigatório, mas é recomendável trazer encaminhamento ou relatório médico quando houver. Isso ajuda o neuropsicólogo a entender melhor as queixas e direcionar a avaliação.'
                  },
                  {
                    question: 'O laudo serve para solicitar benefícios ou adaptações escolares?',
                    answer: 'Sim, o laudo neuropsicológico pode ser utilizado para solicitar adaptações curriculares, tempo estendido em provas, sala de recursos, benefícios previdenciários (BPC/LOAS) e outros direitos garantidos por lei.'
                  },
                  {
                    question: 'Qual a diferença entre avaliação neuropsicológica e psicológica?',
                    answer: 'A avaliação neuropsicológica foca nas funções cognitivas (memória, atenção, raciocínio) e sua relação com o funcionamento cerebral. A avaliação psicológica é mais ampla e investiga aspectos emocionais, personalidade e comportamento.'
                  }
                ].map((faq, index) => (
                  <details key={index} className="bg-white border border-gray-200 rounded-lg p-5 group">
                    <summary className="font-bold text-[#004861] cursor-pointer list-none flex items-center justify-between">
                      {faq.question}
                      <ChevronRight className="w-5 h-5 text-[#00A3C8] group-open:rotate-90 transition-transform" />
                    </summary>
                    <p className="mt-3 text-gray-700 leading-relaxed">{faq.answer}</p>
                  </details>
                ))}
              </div>
            </section>
          </div>

          {/* Right Column - Sidebar */}
          <div className="lg:sticky lg:top-24 lg:self-start space-y-6">
            {/* CTA Card */}
            <div className="bg-gradient-to-br from-[#004861] to-[#00A3C8] rounded-xl p-6 text-white">
              <Calendar className="w-12 h-12 mb-4" />
              <h3 className="text-2xl font-bold mb-3">Agende sua Avaliação</h3>
              <p className="mb-6 text-white/90">
                Entenda melhor seu funcionamento cognitivo e receba diagnóstico preciso. Agende sua avaliação neuropsicológica.
              </p>
              <a
                href="https://agendaonline.feegow.com/v7/ao/?L=10890"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full bg-white text-[#004861] text-center font-bold py-3 px-6 rounded-lg hover:bg-gray-100 transition-colors"
              >
                Agendamento Online
              </a>
              <a
                href="https://wa.me/556239960508?text=Olá,%20vi%20no%20site.%20Gostaria%20de%20agendar%20uma%20consulta."
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full bg-green-500 text-white text-center font-bold py-3 px-6 rounded-lg hover:bg-green-600 transition-colors mt-3"
              >
                Agendar pelo WhatsApp
              </a>
            </div>

            {/* Payment Method */}
            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <h3 className="text-xl font-bold text-[#004861] mb-4">Forma de Pagamento</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start gap-2">
                  <ChevronRight className="w-4 h-4 text-[#00A3C8] mt-0.5 flex-shrink-0" />
                  <span>Dinheiro</span>
                </li>
                <li className="flex items-start gap-2">
                  <ChevronRight className="w-4 h-4 text-[#00A3C8] mt-0.5 flex-shrink-0" />
                  <span>Cartão de Débito</span>
                </li>
                <li className="flex items-start gap-2">
                  <ChevronRight className="w-4 h-4 text-[#00A3C8] mt-0.5 flex-shrink-0" />
                  <span>Cartão de Crédito (Visa, Mastercard, Elo)</span>
                </li>
                <li className="flex items-start gap-2">
                  <ChevronRight className="w-4 h-4 text-[#00A3C8] mt-0.5 flex-shrink-0" />
                  <span>PIX</span>
                </li>
              </ul>
            </div>

            {/* Modalidade de Atendimento */}
            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <h3 className="text-xl font-bold text-[#004861] mb-4">Modalidade de Atendimento</h3>
              <div className="bg-[#00A3C8]/10 border border-[#00A3C8]/30 rounded-lg p-4">
                <p className="text-gray-700 text-sm mb-3">
                  <strong>Atendimento Particular</strong>
                </p>
                <p className="text-gray-600 text-sm">
                  As avaliações neuropsicológicas são realizadas em modalidade particular. Entre em contato para consultar valores, horários disponíveis e formas de pagamento.
                </p>
              </div>
            </div>

            {/* Contact Info */}
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-[#004861] mb-4">Informações</h3>
              <div className="space-y-3 text-sm text-gray-700">
                <p><strong>Endereço:</strong><br />Av. T-9 2392, Jardim América<br />Goiânia - GO</p>
                <p><strong>Telefone:</strong><br />(62) 3996-0508</p>
                <p><strong>Horário:</strong><br />Seg-Sex: 7h às 18h<br />Sábado: 7h às 12h</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Pages */}
      <div className="bg-gray-50 py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-[#004861] mb-8 text-center">
            Serviços Relacionados
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {[
              { 
                name: 'Neurologia', 
                slug: 'neurologia',
                image: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/a4e7bd4e-baa0-4107-b144-83a76e44f100.jpg'
              },
              { 
                name: 'Psicologia', 
                slug: 'psicologia',
                image: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/d6a58097-afd0-4989-9518-cba33d20ddb9.jpg'
              },
              { 
                name: 'Psiquiatria', 
                slug: 'psiquiatria',
                image: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/ea5d4dd5-85cc-4131-bd80-87d976d78afc.jpg'
              },
              { 
                name: 'Exames Neurológicos', 
                slug: 'exames-neurologicos',
                image: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/2a541c26-d0d3-4262-88ce-6843207eabb6.jpg'
              }
            ].map((item, index) => (
              <Link
                key={index}
                to={item.slug.includes('exames') ? `/exames/${item.slug}` : `/especialidades/${item.slug}`}
                className="group relative overflow-hidden rounded-xl shadow-lg cursor-pointer transition-transform hover:scale-105"
              >
                {/* Square Image */}
                <div className="aspect-square overflow-hidden relative">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Blue Banner with Title - Hidden on Hover */}
                  <div className="absolute bottom-0 left-0 right-0 bg-[#00A3C8] py-3 px-3 z-10 group-hover:opacity-0 transition-opacity duration-300">
                    <h3 className="font-medium text-white text-center text-sm">
                      {item.name}
                    </h3>
                  </div>

                  {/* Hover Overlay - Ascending from bottom */}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#00A3C8]/95 via-[#00A3C8]/90 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex flex-col justify-end p-5 h-full">
                    <h3 className="font-semibold text-white text-base mb-3">
                      {item.name}
                    </h3>
                    <button className="bg-white text-[#00A3C8] font-semibold py-2 px-4 rounded-lg hover:bg-gray-100 transition-colors text-sm w-full">
                      Saiba mais →
                    </button>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 bg-[#00A3C8] text-white p-4 rounded-full shadow-lg hover:bg-[#004861] transition-all duration-300 z-50"
          aria-label="Voltar ao topo"
        >
          <ChevronRight className="w-6 h-6 transform -rotate-90" />
        </button>
      )}

      <Footer />
    </>
  );
}
