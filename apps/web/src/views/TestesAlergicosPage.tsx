"use client";

import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from '@/lib/router-shim';
import { ChevronRight, Calendar } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function TestesAlergicosPage() {
  const [showScrollTop, setShowScrollTop] = useState(false);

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

  return (
    <>
      <Helmet>
        <title>Testes Alérgicos em Goiânia - Clínica MedPrime</title>
        <meta name="description" content="Testes alérgicos em Goiânia: prick test, patch test e testes cutâneos para identificar alergias respiratórias, alimentares e de contato. Diagnóstico preciso de rinite, asma e dermatite. Clínica MedPrime." />
        <meta name="keywords" content="teste alérgico, prick test, patch test, teste cutâneo, alergia respiratória, alergia alimentar, rinite, asma, dermatite de contato, Goiânia" />
        <link rel="canonical" href="https://medprime.com.br/exames/testes-alergicos" />
      </Helmet>

      <Header />

      {/* Hero Section */}
      <div className="relative h-[300px] bg-gradient-to-r from-[#004861]/80 to-[#00A3C8]/80 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: 'url(https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/03a999ea-200c-4014-8b3f-d9ec8d22d09f.jpg)' }}
        />
        <div className="relative container mx-auto px-4 h-full flex flex-col justify-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Testes Alérgicos
          </h1>
          <p className="text-xl text-white/90 max-w-2xl">
            Diagnóstico preciso de alergias através de testes cutâneos especializados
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
            <span className="text-gray-900 font-medium">Testes Alérgicos</span>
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
                Os testes alérgicos são procedimentos diagnósticos essenciais para identificar substâncias que causam reações alérgicas no organismo. Realizados por alergista especializado, os testes cutâneos como prick test e patch test permitem detectar alergias respiratórias (ácaros, pólen, fungos), alergias alimentares (leite, ovo, amendoim, frutos do mar), alergias a medicamentos e dermatites de contato.
              </p>
              <figure className="my-6">
                <img 
                  src="https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/03a999ea-200c-4014-8b3f-d9ec8d22d09f.jpg" 
                  alt="Teste cutâneo de alergia" 
                  className="w-full max-h-[280px] object-cover rounded-lg shadow-md"
                />
                <figcaption className="mt-2 text-sm text-gray-600 italic text-center">
                  Teste cutâneo de alergia - Identificação precisa de alérgenos
                </figcaption>
              </figure>
            </section>

            {/* Alert Box */}
            <div className="bg-[#00A3C8]/10 border-l-4 border-[#00A3C8] p-6 rounded-r">
              <h3 className="text-xl font-bold text-[#004861] mb-3">
                Identifique suas Alergias com Precisão!
              </h3>
              <p className="text-gray-700">
                Os testes alérgicos são fundamentais para o diagnóstico correto e tratamento eficaz de rinite alérgica, asma, conjuntivite alérgica, dermatite atópica, urticária e alergias alimentares. Com resultados em minutos, permitem tratamento personalizado e melhor qualidade de vida.
              </p>
            </div>

            <section>
              <p className="text-gray-700 leading-relaxed">
                Na Clínica MedPrime, realizamos testes alérgicos com protocolo internacional e alergista experiente. Os testes são seguros, minimamente invasivos e fornecem informações valiosas para definir o melhor tratamento, incluindo medicações específicas, imunoterapia (vacinas de alergia) e orientações sobre evitação de alérgenos.
              </p>
            </section>

            {/* Additional Info */}
            <section>
              <p className="text-gray-700 leading-relaxed">
                <strong>Importante:</strong> Evite o uso de anti-histamínicos (antialérgicos) por 7 dias antes do teste. Traga lista de medicamentos em uso e relate sintomas detalhadamente ao alergista.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-[#004861] mb-6">Tipos de Testes Alérgicos</h2>
              <p className="text-gray-700 mb-6">
                Realizamos diferentes modalidades de testes alérgicos conforme a suspeita clínica:
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                {[
                  {
                    title: 'Prick Test (Teste de Puntura)',
                    description: 'Pequenas picadas na pele com alérgenos para detectar alergias respiratórias e alimentares. Resultado em 15-20 minutos.'
                  },
                  {
                    title: 'Patch Test (Teste de Contato)',
                    description: 'Adesivos com substâncias aplicados nas costas por 48 horas para identificar dermatite de contato.'
                  },
                  {
                    title: 'Teste Intradérmico',
                    description: 'Injeção de pequena quantidade de alérgeno sob a pele para casos específicos de maior sensibilidade.'
                  },
                  {
                    title: 'Testes para Aeroalérgenos',
                    description: 'Identificação de alergias a ácaros, pólen, fungos, pelos de animais e outros alérgenos inaláveis.'
                  },
                  {
                    title: 'Testes para Alimentos',
                    description: 'Detecção de alergias alimentares a leite, ovo, soja, trigo, amendoim, frutos do mar e outros alimentos.'
                  },
                  {
                    title: 'Testes para Medicamentos',
                    description: 'Avaliação de reações alérgicas a antibióticos, analgésicos e outros medicamentos.'
                  }
                ].map((test, index) => (
                  <div key={index} className="bg-white border border-gray-200 rounded-lg p-5 hover:shadow-md transition-shadow">
                    <h3 className="font-bold text-[#004861] mb-2">{test.title}</h3>
                    <p className="text-gray-600 text-sm">{test.description}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* When to Do Tests */}
            <section>
              <h2 className="text-3xl font-bold text-[#004861] mb-6">
                Quando fazer Testes Alérgicos?
              </h2>
              <p className="text-gray-700 mb-6">
                Os testes alérgicos são indicados nas seguintes situações:
              </p>
              <div className="grid md:grid-cols-2 gap-6">
                {[
                  {
                    title: 'Sintomas Respiratórios',
                    symptoms: ['Espirros frequentes e coriza', 'Congestão nasal persistente', 'Chiado no peito e falta de ar']
                  },
                  {
                    title: 'Sintomas Cutâneos',
                    symptoms: ['Coceira intensa na pele', 'Urticária recorrente', 'Eczema ou dermatite']
                  },
                  {
                    title: 'Sintomas Oculares',
                    symptoms: ['Coceira e vermelhidão nos olhos', 'Lacrimejamento excessivo', 'Inchaço das pálpebras']
                  },
                  {
                    title: 'Outros Sintomas',
                    symptoms: ['Reações após alimentos específicos', 'Sintomas piores em ambientes fechados', 'Histórico familiar de alergias']
                  }
                ].map((category, index) => (
                  <div key={index} className="bg-gray-50 rounded-lg p-5">
                    <h3 className="font-bold text-[#004861] mb-3">{category.title}</h3>
                    <ul className="space-y-2">
                      {category.symptoms.map((symptom, i) => (
                        <li key={i} className="flex items-start gap-2 text-gray-700 text-sm">
                          <ChevronRight className="w-4 h-4 text-[#00A3C8] mt-0.5 flex-shrink-0" />
                          <span>{symptom}</span>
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
                Testes Alérgicos em Goiânia – Clínica MedPrime
              </h2>
              <p className="mb-4 leading-relaxed">
                Na Clínica MedPrime, realizamos testes alérgicos com alergista especializado, seguindo protocolos internacionais de segurança e precisão. Nossa estrutura conta com consultório adequado e extratos alergênicos padronizados de alta qualidade.
              </p>
              <p className="leading-relaxed">
                Os testes são realizados de forma segura e indolor, com monitoramento médico durante todo o procedimento. Após os resultados, o alergista fornece orientações detalhadas sobre evitação de alérgenos, prescreve tratamento medicamentoso quando necessário e avalia a indicação de imunoterapia (vacinas de alergia) para casos selecionados.
              </p>
            </section>

            {/* Why Choose Us */}
            <section>
              <h2 className="text-3xl font-bold text-[#004861] mb-6">
                Por que escolher a MedPrime para Testes Alérgicos?
              </h2>
              <div className="grid gap-4">
                {[
                  'Alergista especializado e experiente',
                  'Extratos alergênicos de alta qualidade e padronizados',
                  'Ambiente seguro com monitoramento médico',
                  'Resultados rápidos e interpretação detalhada',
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
                  <strong>Dica:</strong> Suspenda anti-histamínicos 7 dias antes do teste para resultados precisos. Consulte o alergista sobre outros medicamentos.
                </p>
              </div>
            </section>

            {/* FAQ */}
            <section>
              <h2 className="text-3xl font-bold text-[#004861] mb-6">Perguntas Frequentes</h2>
              <div className="space-y-4">
                {[
                  {
                    question: 'Os testes alérgicos doem?',
                    answer: 'O prick test causa apenas uma leve picada, semelhante a uma coceira superficial. O patch test não causa dor, apenas adesivos que ficam colados nas costas. A maioria dos pacientes tolera muito bem os procedimentos.'
                  },
                  {
                    question: 'Quanto tempo demora o resultado?',
                    answer: 'O prick test fornece resultado em 15 a 20 minutos. O patch test requer leitura após 48 e 96 horas. O alergista interpreta os resultados e fornece orientações no mesmo dia para testes imediatos.'
                  },
                  {
                    question: 'Preciso parar meus medicamentos?',
                    answer: 'Anti-histamínicos (antialérgicos) devem ser suspensos 7 dias antes. Corticoides inalatórios e nasais geralmente podem ser mantidos. Informe todos os medicamentos ao alergista, que orientará caso a caso.'
                  },
                  {
                    question: 'Crianças podem fazer testes alérgicos?',
                    answer: 'Sim, os testes alérgicos podem ser realizados em crianças a partir de 2 anos de idade. São seguros e bem tolerados. O alergista pediatra está habituado a tranquilizar e conduzir o exame em crianças.'
                  },
                  {
                    question: 'O teste pode causar reação grave?',
                    answer: 'Reações graves são extremamente raras. Os testes são realizados com quantidade mínima de alérgenos e sob supervisão médica. A clínica está preparada para qualquer eventualidade, com medicamentos de emergência disponíveis.'
                  },
                  {
                    question: 'Como me preparar para o teste?',
                    answer: 'Suspenda anti-histamínicos 7 dias antes. Evite usar cremes ou loções na região do teste no dia. Traga lista de medicamentos em uso e informações sobre sintomas. Não é necessário jejum.'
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
              <h3 className="text-2xl font-bold mb-3">Agende seu Teste</h3>
              <p className="mb-6 text-white/90">
                Identifique suas alergias e receba tratamento personalizado. Agende seus testes alérgicos com alergista especializado.
              </p>
              <a
                href="https://wa.me/556239960508?text=Olá,%20vi%20no%20site.%20Gostaria%20de%20agendar%20uma%20consulta."
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full bg-white text-[#004861] text-center font-bold py-3 px-6 rounded-lg hover:bg-gray-100 transition-colors"
              >
                Agendar pelo WhatsApp
              </a>
              <a
                href="https://agendaonline.feegow.com/v7/ao/?L=10890"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full bg-[#FF6B35] text-white text-center font-bold py-3 px-6 rounded-lg hover:bg-[#FF6B35]/90 transition-colors mt-3"
              >
                Agendamento Online
              </a>
            </div>

            {/* Insurance */}
            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <h3 className="text-xl font-bold text-[#004861] mb-4">Forma de Pagamento</h3>
              <p className="text-gray-700 text-sm mb-4">
                Testes alérgicos são realizados mediante pagamento particular.
              </p>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-sm text-gray-700">
                  <strong>Aceitamos:</strong>
                </p>
                <ul className="text-sm text-gray-600 mt-2 space-y-1">
                  <li>• Dinheiro</li>
                  <li>• Cartão de débito</li>
                  <li>• Cartão de crédito</li>
                  <li>• PIX</li>
                </ul>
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
            Páginas Relacionadas
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {[
              { 
                name: 'Alergia e Imunologia', 
                slug: 'alergia-imunologia',
                image: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/44cc0db2-cd35-4787-ad64-0ef17ba8230b.webp'
              },
              { 
                name: 'Pneumologia', 
                slug: 'pneumologia',
                image: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/c268571e-f993-4668-8677-29ec9bb23dea.jpg'
              },
              { 
                name: 'Dermatologia', 
                slug: 'dermatologia',
                image: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/86c4473e-2f40-4dd8-ac60-6b9419ddf289.jpg'
              },
              { 
                name: 'Exames de Laboratório', 
                slug: 'exames-de-laboratorio',
                image: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/b6ab4f2d-72a4-436f-8545-d3083e599c06.jpg'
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
