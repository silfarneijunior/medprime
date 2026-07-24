"use client";

import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from '@/lib/router-shim';
import { ChevronRight, Calendar, X, ChevronLeft } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function ExamesToxicologicosPage() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const galleryImages = [
    {
      url: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/65a77d85-0b67-48f5-b05e-77d87316b2e2.jpg',
      alt: 'Análise laboratorial de amostra'
    },
    {
      url: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/c6450baa-a0df-4aab-8068-fc57dcae78d8.jpg',
      alt: 'Coleta de amostra de sangue'
    },
    {
      url: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/3c5fe8c5-1527-4904-b59d-6947c7281920.jpg',
      alt: 'Motorista profissional'
    },
    {
      url: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/37d81d30-fa2e-4387-9ead-ea01123ff6be.jpg',
      alt: 'Coleta de amostra capilar'
    }
  ];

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

  const nextImage = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % galleryImages.length);
    }
  };

  const prevImage = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + galleryImages.length) % galleryImages.length);
    }
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    if (lightboxIndex !== null) {
      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'ArrowLeft') prevImage();
      if (e.key === 'Escape') setLightboxIndex(null);
    }
  };

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex]);

  return (
    <>
      <Helmet>
        <title>Exames Toxicológicos em Goiânia - Clínica MedPrime</title>
        <meta name="description" content="Exames toxicológicos em Goiânia para CNH, concursos, empresas e processos de admissão. Teste de drogas com resultados rápidos e certificação reconhecida. Atendimento profissional na Clínica MedPrime." />
        <meta name="keywords" content="exame toxicológico, teste de drogas, exame toxicológico CNH, toxicológico motorista, exame admissional, detecção de drogas, larga janela, Goiânia" />
        <link rel="canonical" href="https://medprime.com.br/exames/exames-toxicologicos" />
      </Helmet>

      <Header />

      {/* Lightbox Modal */}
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
          style={{ backgroundImage: 'url(https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/ea36e347-689e-4585-b426-35c4824b7585.jpg)' }}
        />
        <div className="relative container mx-auto px-4 h-full flex flex-col justify-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Exames Toxicológicos
          </h1>
          <p className="text-xl text-white/90 max-w-2xl">
            Testes de detecção de substâncias psicoativas para CNH, empresas e concursos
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
            <span className="text-gray-900 font-medium">Exames Toxicológicos</span>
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
                O exame toxicológico é um teste laboratorial que detecta o uso de substâncias psicoativas (drogas) através da análise de amostras biológicas como cabelo, urina ou sangue. É exigido por lei para motoristas profissionais na renovação ou obtenção da CNH categorias C, D e E, além de ser requisito em processos seletivos de empresas, concursos públicos e programas de controle de uso de drogas.
              </p>
              <figure className="my-6">
                <img 
                  src="https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/ea36e347-689e-4585-b426-35c4824b7585.jpg" 
                  alt="Coleta de amostra para exame toxicológico" 
                  className="w-full max-h-[280px] object-cover rounded-lg shadow-md"
                />
                <figcaption className="mt-2 text-sm text-gray-600 italic text-center">
                  Laboratório especializado - Coleta profissional e resultados confiáveis
                </figcaption>
              </figure>
            </section>

            {/* Alert Box */}
            <div className="bg-[#00A3C8]/10 border-l-4 border-[#00A3C8] p-6 rounded-r">
              <h3 className="text-xl font-bold text-[#004861] mb-3">
                Exame Toxicológico Obrigatório para CNH!
              </h3>
              <p className="text-gray-700">
                Desde 2016, motoristas profissionais (categorias C, D e E) devem realizar o exame toxicológico de larga janela de detecção a cada 2 anos e 6 meses. O exame identifica o uso de drogas nos últimos 90 dias através da análise de cabelo ou pelos.
              </p>
            </div>

            <section>
              <p className="text-gray-700 leading-relaxed">
                Na Clínica MedPrime, realizamos exames toxicológicos com laboratórios certificados e reconhecidos pelo DENATRAN e Ministério do Trabalho. O processo é rápido, sigiloso e profissional, com coleta de amostra em nossa unidade e resultado disponível em até 10 dias úteis.
              </p>
            </section>

            {/* Additional Info */}
            <section>
              <p className="text-gray-700 leading-relaxed">
                <strong>Importante:</strong> Traga documento de identidade com foto no dia da coleta. O exame toxicológico não pode ser agendado de última hora - planeje-se com antecedência para renovação da CNH.
              </p>
            </section>

            {/* Image Gallery */}
            <section className="my-8">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {galleryImages.map((image, index) => (
                  <div 
                    key={index}
                    className="relative aspect-square overflow-hidden rounded-lg cursor-pointer group"
                    onClick={() => setLightboxIndex(index)}
                  >
                    <img 
                      src={image.url}
                      alt={image.alt}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-all duration-300 flex items-center justify-center">
                      <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-sm font-medium">
                        Clique para ampliar
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-[#004861] mb-6">Tipos de Exames Toxicológicos</h2>
              <p className="text-gray-700 mb-6">
                Realizamos diferentes modalidades de exames toxicológicos conforme a finalidade:
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                {[
                  {
                    title: 'Toxicológico de Larga Janela',
                    description: 'Análise de cabelo ou pelos que detecta uso de drogas nos últimos 90 dias. Obrigatório para CNH C, D e E.'
                  },
                  {
                    title: 'Toxicológico Admissional',
                    description: 'Exame pré-admissional exigido por empresas de transporte, logística e setores regulamentados.'
                  },
                  {
                    title: 'Toxicológico para Concursos',
                    description: 'Teste de detecção de drogas exigido em concursos públicos para diversas carreiras.'
                  },
                  {
                    title: 'Toxicológico Periódico',
                    description: 'Monitoramento regular para empresas que mantêm programa de controle de uso de drogas.'
                  },
                  {
                    title: 'Teste de Urina',
                    description: 'Detecção rápida de uso recente de substâncias psicoativas (janela de 3 a 7 dias).'
                  },
                  {
                    title: 'Análise Sanguínea',
                    description: 'Exame de sangue para detecção de substâncias específicas quando solicitado.'
                  }
                ].map((exam, index) => (
                  <div key={index} className="bg-white border border-gray-200 rounded-lg p-5 hover:shadow-md transition-shadow">
                    <h3 className="font-bold text-[#004861] mb-2">{exam.title}</h3>
                    <p className="text-gray-600 text-sm">{exam.description}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* When to Do the Exam */}
            <section>
              <h2 className="text-3xl font-bold text-[#004861] mb-6">
                Quando fazer o Exame Toxicológico?
              </h2>
              <p className="text-gray-700 mb-6">
                O exame toxicológico é necessário nas seguintes situações:
              </p>
              <div className="grid md:grid-cols-2 gap-6">
                {[
                  {
                    title: 'Para Motoristas',
                    situations: ['Renovação de CNH categorias C, D ou E', 'Primeira habilitação C, D ou E', 'A cada 2 anos e 6 meses (periodicidade)']
                  },
                  {
                    title: 'Para Empresas',
                    situations: ['Exame admissional', 'Exame periódico de funcionários', 'Programas de compliance']
                  },
                  {
                    title: 'Para Concursos',
                    situations: ['Concursos públicos específicos', 'Forças armadas e segurança', 'Carreiras regulamentadas']
                  },
                  {
                    title: 'Outros Casos',
                    situations: ['Processos judiciais', 'Investigações trabalhistas', 'Reabilitação profissional']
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
                Exames Toxicológicos em Goiânia – Clínica MedPrime
              </h2>
              <p className="mb-4 leading-relaxed">
                Na Clínica MedPrime, realizamos exames toxicológicos com laboratórios certificados e reconhecidos nacionalmente. Nosso serviço é ágil, profissional e totalmente sigiloso, garantindo a privacidade e segurança das informações dos pacientes.
              </p>
              <p className="leading-relaxed">
                A coleta de amostras (cabelo, pelos, urina ou sangue) é feita por profissionais treinados em nossa unidade. Os resultados são emitidos com certificação digital e podem ser utilizados para renovação de CNH, processos admissionais, concursos públicos e outras finalidades. Atendemos todas as exigências do DENATRAN e legislação vigente.
              </p>
            </section>

            {/* Why Choose Us */}
            <section>
              <h2 className="text-3xl font-bold text-[#004861] mb-6">
                Por que escolher a MedPrime para Exames Toxicológicos?
              </h2>
              <div className="grid gap-4">
                {[
                  'Laboratórios certificados e reconhecidos pelo DENATRAN',
                  'Resultados rápidos em até 10 dias úteis',
                  'Coleta profissional e ambiente adequado',
                  'Atendimento sigilosoe respeitoso',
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
                  <strong>Dica:</strong> Agende com antecedência! O prazo de 10 dias úteis para resultado deve ser considerado no planejamento da renovação da CNH.
                </p>
              </div>
            </section>

            {/* FAQ */}
            <section>
              <h2 className="text-3xl font-bold text-[#004861] mb-6">Perguntas Frequentes</h2>
              <div className="space-y-4">
                {[
                  {
                    question: 'Qual a validade do exame toxicológico para CNH?',
                    answer: 'O exame toxicológico de larga janela é válido por 60 dias a partir da data de coleta. Após esse prazo, é necessário realizar novo exame para renovação da CNH.'
                  },
                  {
                    question: 'Quanto tempo demora o resultado?',
                    answer: 'O resultado do exame toxicológico fica pronto em até 10 dias úteis após a coleta. Você receberá o laudo digital por e-mail e poderá retirá-lo impresso na clínica.'
                  },
                  {
                    question: 'O que é janela de detecção de 90 dias?',
                    answer: 'A janela de detecção é o período em que o exame consegue identificar o uso de drogas. No exame de cabelo/pelos (larga janela), essa detecção cobre aproximadamente 90 dias antes da coleta.'
                  },
                  {
                    question: 'Preciso estar em jejum para o exame?',
                    answer: 'Não é necessário jejum para o exame toxicológico de cabelo/pelos. Para exames de sangue ou urina, siga as orientações específicas fornecidas no agendamento.'
                  },
                  {
                    question: 'E se eu não tiver cabelo comprido?',
                    answer: 'Se não houver cabelo suficiente no couro cabeludo, a coleta pode ser feita de pelos de outras partes do corpo (axilas, pernas, braços, tórax). O laboratório define o local mais adequado.'
                  },
                  {
                    question: 'O que acontece se o resultado for positivo?',
                    answer: 'Resultado positivo indica detecção de substâncias psicoativas. Neste caso, o motorista não poderá renovar a CNH e deverá seguir as orientações do DETRAN e buscar tratamento adequado antes de nova tentativa.'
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
              <h3 className="text-2xl font-bold mb-3">Agende seu Exame</h3>
              <p className="mb-6 text-white/90">
                Precisa renovar sua CNH ou fazer exame toxicológico para empresa? Agende com antecedência e garanta seu horário.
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
                  Os exames toxicológicos são realizados em modalidade particular. Entre em contato para consultar valores, horários disponíveis e formas de pagamento.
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
                name: 'Exames de Laboratório', 
                slug: '/exames/exames-de-laboratorio',
                image: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/035e908e-0555-466f-8b8b-63f22aa993b7.jpg'
              },
              { 
                name: 'Exames de Imagem', 
                slug: '/exames/exames-de-imagem',
                image: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/64c4957f-6ecc-4871-b094-3217e922e7e8.jpg'
              },
              { 
                name: 'Exames Neurológicos', 
                slug: '/exames/exames-neurologicos',
                image: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/2a541c26-d0d3-4262-88ce-6843207eabb6.jpg'
              },
              { 
                name: 'Psiquiatria', 
                slug: '/especialidades/psiquiatria',
                image: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/ea5d4dd5-85cc-4131-bd80-87d976d78afc.jpg'
              }
            ].map((item, index) => (
              <Link
                key={index}
                to={item.slug}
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

      <Footer />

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
    </>
  );
}
