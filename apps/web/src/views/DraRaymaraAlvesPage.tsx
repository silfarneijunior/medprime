"use client";

import { Helmet } from 'react-helmet-async';
import { Phone, MapPin, Calendar, ChevronRight, Star, MessageCircle, Award, Shield, Users } from 'lucide-react';
import { trackWhatsAppClick } from '../utils/tracking';

declare global {
  interface Window {
    trackTelefoneConversion?: () => void;
  }
}

export default function DraRaymaraAlvesPage() {
  const whatsappNumber = '556239960508';
  const whatsappMessage = encodeURIComponent('Olá, vi no site. Gostaria de agendar uma consulta com a Dra. Raymara.');
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  const handleWhatsAppClick = () => {
    trackWhatsAppClick();
    window.open(whatsappUrl, '_blank');
  };

  const handlePhoneClick = () => {
    if (window.trackTelefoneConversion) {
      window.trackTelefoneConversion();
    }
    window.location.href = 'tel:+556239960508';
  };

  return (
    <>
      <Helmet>
        <title>Dra. Raymara Mendes - Coloproctologia em Goiânia | MedPrime</title>
        <meta name="description" content="Consultas especializadas em Coloproctologia, Colonoscopia e tratamento de Hemorróidas com a Dra. Raymara Mendes. Atendimento humano e diagnóstico preciso em Goiânia/GO." />
        <meta name="keywords" content="proctologista goiania, coloproctologia, colonoscopia, hemorroidas, dra raymara mendes, medprime" />
      </Helmet>

      {/* Top Bar */}
      <div className="bg-[#00A3C8] text-white py-3 px-4">
        <div className="container mx-auto flex flex-wrap items-center justify-center gap-4 text-sm md:text-base">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            <span>Atendendo em Goiânia/GO — Clínica MedPrime</span>
          </div>
          <span className="hidden md:inline">|</span>
          <div className="flex items-center gap-2">
            <Phone className="w-4 h-4" />
            <a href="tel:+556239960508" onClick={handlePhoneClick} className="hover:underline font-semibold">(62) 3996-0508</a>
          </div>
          <span className="hidden md:inline">|</span>
          <span className="font-semibold">Agende sua consulta hoje</span>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#004861] via-[#0D5C7D] to-[#00A3C8] text-white py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDEzNGgxMnYxMkg0OHptMCAxNmgxMnYxMkg0OHoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-30"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left Content */}
              <div>
                <div className="mb-6">
                  <h2 className="text-2xl md:text-3xl font-bold mb-2">Dra. Raymara Mendes</h2>
                  <p className="text-lg text-white/90">Especialista em Coloproctologia</p>
                </div>
                
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
                  Cuide da sua saúde intestinal com quem realmente entende do assunto
                </h1>
                <p className="text-lg md:text-xl mb-8 text-white/90 leading-relaxed">
                  Consultas especializadas em <strong>Coloproctologia</strong>, <strong>Colonoscopia</strong> e tratamento de <strong>Hemorróidas</strong> — com atendimento humano, diagnóstico preciso e resultados comprovados.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 mb-8">
                  <button
                    onClick={handleWhatsAppClick}
                    className="bg-green-500 text-white font-bold py-4 px-8 rounded-lg hover:bg-green-600 transition-all transform hover:scale-105 shadow-xl flex items-center justify-center gap-2 text-lg"
                  >
                    <MessageCircle className="w-6 h-6" />
                    Agendar Consulta pelo WhatsApp
                  </button>
                  <button
                    onClick={handlePhoneClick}
                    className="bg-white text-[#004861] font-bold py-4 px-8 rounded-lg hover:bg-gray-100 transition-all transform hover:scale-105 shadow-xl flex items-center justify-center gap-2 text-lg"
                  >
                    <Phone className="w-6 h-6" />
                    Ligar agora: (62) 3996-0508
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 flex items-start gap-3">
                    <Shield className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-bold text-sm">CRM-GO 23610</p>
                      <p className="text-xs text-white/80">RQE Nº 21206</p>
                    </div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 flex items-start gap-3">
                    <Users className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-bold text-sm">800+</p>
                      <p className="text-xs text-white/80">Pacientes atendidos</p>
                    </div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 flex items-start gap-3">
                    <Award className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-bold text-sm">98%</p>
                      <p className="text-xs text-white/80">De satisfação</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Image */}
              <div className="relative hidden lg:block">
                <div className="relative">
                  <img 
                    src="https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/8d82d2e8-6d57-4025-9414-58c9b35a3c14.png"
                    alt="Dra. Raymara Mendes"
                    className="w-full h-auto relative z-10"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-[#004861] mb-6">
              Por que tantos pacientes de Goiânia confiam na Dra. Raymara?
            </h2>
            <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
              Porque ser proctologista exige mais do que técnica — exige <strong>escuta</strong>, <strong>cuidado</strong> e a coragem de falar sobre o que muitos evitam. Aqui, não há julgamentos. Há diagnóstico, tratamento eficaz e alívio de verdade.
            </p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <img 
                  src="https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/8584a398-718b-4b86-ad85-c56cedcfecbe.jpg"
                  alt="Dra. Raymara Mendes"
                  className="rounded-2xl shadow-2xl w-full"
                />
              </div>
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-[#004861] mb-4">
                  Sobre a Dra. Raymara
                </h2>
                <h3 className="text-xl md:text-2xl font-semibold text-[#00A3C8] mb-6">
                  Formação de excelência, atendimento de verdade
                </h3>
                <p className="text-gray-700 leading-relaxed mb-6">
                  A Dra. Raymara Mendes é especialista em Coloproctologia com residência no Hospital Alberto Rassi (HGG), referência em cirurgia em Goiás. Sua formação inclui Cirurgia Básica e Gestão do Cuidado em Saúde pela Universidade Federal de Minas Gerais, com graduação pela Faculdade de Medicina de Barbacena.
                </p>
                <p className="text-gray-700 leading-relaxed mb-6">
                  Mais do que um currículo sólido, o que define seu atendimento é a capacidade de acolher cada paciente com empatia — porque ela sabe que procurar um proctologista já exige coragem.
                </p>
                <div className="bg-[#00A3C8]/10 border-l-4 border-[#00A3C8] p-5 rounded">
                  <h4 className="font-bold text-[#004861] mb-3">Credenciais:</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start gap-2">
                      <ChevronRight className="w-5 h-5 text-[#00A3C8] flex-shrink-0 mt-0.5" />
                      <span>Residência em Coloproctologia — Hospital Alberto Rassi (HGG)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ChevronRight className="w-5 h-5 text-[#00A3C8] flex-shrink-0 mt-0.5" />
                      <span>Especialização em Cirurgia Básica — UFMG</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ChevronRight className="w-5 h-5 text-[#00A3C8] flex-shrink-0 mt-0.5" />
                      <span>Graduação em Medicina — Faculdade de Medicina de Barbacena</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ChevronRight className="w-5 h-5 text-[#00A3C8] flex-shrink-0 mt-0.5" />
                      <span>CRM-GO 23610</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-[#004861] text-center mb-4">
              Serviços
            </h2>
            <p className="text-xl text-gray-600 text-center mb-12">
              Tudo que você precisa em um só lugar
            </p>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  title: 'Consulta Proctológica',
                  description: 'Avaliação completa e individualizada para doenças do intestino, reto e ânus. Diagnóstico claro e orientação sem rodeios.'
                },
                {
                  title: 'Colonoscopia',
                  description: 'Exame realizado com sedação — sem dor, sem desconforto. Fundamental para a prevenção do câncer colorretal e diagnóstico precoce de diversas doenças intestinais.'
                },
                {
                  title: 'Tratamento de Hemorróidas',
                  description: 'Do diagnóstico ao tratamento, com técnicas minimamente invasivas como a ligadura elástica. Sem sofrimento desnecessário.'
                },
                {
                  title: 'Exames Ambulatoriais',
                  description: 'Anuscopia, retossigmoidoscopia e outros exames realizados diretamente no consultório, com agilidade e conforto.'
                },
                {
                  title: 'Drenagem de Abscessos',
                  description: 'Tratamento de abscessos anorretais com segurança, técnica e cuidado pós-procedimento.'
                },
                {
                  title: 'Plicomectomia',
                  description: 'Remoção de plicomas (marcas de pele) na região anal com procedimento simples, rápido e eficaz.'
                }
              ].map((service, index) => (
                <div key={index} className="bg-white rounded-xl shadow-lg p-6 border-t-4 border-[#00A3C8] hover:shadow-xl transition-shadow">
                  <h3 className="text-xl font-bold text-[#004861] mb-3">{service.title}</h3>
                  <p className="text-gray-700 leading-relaxed">{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Urgency Section */}
      <section className="py-16 bg-gradient-to-br from-red-50 to-orange-50 border-y-4 border-[#00A3C8]">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-[#004861] mb-6">
              Não ignore os sinais que seu corpo está dando
            </h2>
            <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                <strong>Sangramento nas fezes. Dor ao evacuar. Coceira ou desconforto anal. Mudança no hábito intestinal.</strong> Esses sintomas têm nome — e tratamento.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                Muitas pessoas adiam a consulta por vergonha ou medo. Mas o diagnóstico precoce faz toda a diferença, especialmente no <strong>câncer colorretal</strong> — o segundo tipo de câncer mais comum no Brasil.
              </p>
              <p className="text-xl font-semibold text-[#004861]">
                A consulta com a Dra. Raymara é discreta, acolhedora e sem julgamentos.
              </p>
            </div>
            <button
              onClick={handleWhatsAppClick}
              className="bg-[#00A3C8] text-white font-bold py-4 px-10 rounded-lg hover:bg-[#004861] transition-all transform hover:scale-105 shadow-xl text-lg inline-flex items-center gap-2"
            >
              <Calendar className="w-6 h-6" />
              Quero agendar minha consulta agora
            </button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-[#004861] text-center mb-4">
              Depoimentos
            </h2>
            <p className="text-xl text-gray-600 text-center mb-12">
              Pacientes que encontraram o cuidado que precisavam
            </p>

            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  name: 'Maria S.',
                  service: 'Colonoscopia',
                  text: 'Realizei minha colonoscopia com a Dra. Raymara e me senti completamente segura durante todo o procedimento. Profissional atenciosa e altamente competente.'
                },
                {
                  name: 'João P.',
                  service: 'Consulta Proctológica',
                  text: 'Ela explica tudo com clareza e paciência. Nunca me senti constrangido. Recomendo para qualquer pessoa que precise de acompanhamento proctológico.'
                },
                {
                  name: 'Ana C.',
                  service: 'Tratamento de Hemorróidas',
                  text: 'Resolvi meu problema de hemorróidas de forma eficaz e humanizada. Não sabia que era possível ter esse nível de cuidado em um consultório.'
                },
                {
                  name: 'Carlos R.',
                  service: 'Consulta Proctológica',
                  text: 'Me senti muito bem acolhido desde o primeiro contato. A Dra. Raymara é uma profissional fora do comum.'
                }
              ].map((testimonial, index) => (
                <div key={index} className="bg-gray-50 rounded-xl p-6 border-l-4 border-[#00A3C8] shadow-md hover:shadow-lg transition-shadow">
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-700 leading-relaxed mb-4 italic">"{testimonial.text}"</p>
                  <div className="flex items-center justify-between">
                    <p className="font-bold text-[#004861]">{testimonial.name}</p>
                    <p className="text-sm text-gray-500">{testimonial.service}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-[#004861] text-center mb-4">
              Perguntas Frequentes
            </h2>
            <p className="text-xl text-gray-600 text-center mb-12">
              Tudo o que você quer saber antes de agendar
            </p>

            <div className="space-y-4">
              {[
                {
                  question: 'Quando devo procurar um proctologista?',
                  answer: 'Se você tem sangramento nas fezes, dor ou desconforto anal, alteração no hábito intestinal, histórico familiar de câncer colorretal — ou mesmo se nunca fez um check-up proctológico e tem mais de 45 anos — é hora de agendar.'
                },
                {
                  question: 'A colonoscopia dói?',
                  answer: 'Não. O exame é realizado com sedação e é completamente indolor. O paciente fica confortável do início ao fim.'
                },
                {
                  question: 'Com que frequência devo fazer colonoscopia?',
                  answer: 'Para pessoas sem fatores de risco, a primeira colonoscopia é recomendada aos 45 anos. A periodicidade seguinte varia de 1 a 10 anos conforme os resultados e histórico clínico de cada paciente.'
                },
                {
                  question: 'Como é o tratamento de hemorróidas?',
                  answer: 'Depende do grau. Pode ser feito com mudanças na dieta, medicamentos ou procedimentos ambulatoriais como a ligadura elástica — rápida, segura e minimamente invasiva. A Dra. Raymara avalia cada caso individualmente.'
                },
                {
                  question: 'O consultório aceita convênios?',
                  answer: 'Sim. A Clínica MedPrime trabalha com diversos convênios médicos, além de atendimento particular com parcelamento. Entre em contato para verificar sua cobertura.'
                },
                {
                  question: 'Como funciona a ligadura elástica de hemorróidas?',
                  answer: 'É um procedimento ambulatorial em que pequenos anéis elásticos são colocados na base das hemorróidas internas, promovendo sua redução natural. É rápido, seguro e com mínimo desconforto.'
                }
              ].map((faq, index) => (
                <details key={index} className="bg-white border border-gray-200 rounded-lg p-5 group shadow-sm hover:shadow-md transition-shadow">
                  <summary className="font-bold text-[#004861] cursor-pointer list-none flex items-center justify-between">
                    {faq.question}
                    <ChevronRight className="w-5 h-5 text-[#00A3C8] group-open:rotate-90 transition-transform" />
                  </summary>
                  <p className="mt-3 text-gray-700 leading-relaxed">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-[#004861] to-[#00A3C8] text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Dê o primeiro passo. Seu bem-estar não pode esperar.
            </h2>
            <p className="text-xl mb-8">
              Agende sua consulta com a Dra. Raymara Mendes e retome sua qualidade de vida com segurança e cuidado especializado.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={handleWhatsAppClick}
                className="bg-green-500 text-white font-bold py-4 px-8 rounded-lg hover:bg-green-600 transition-all transform hover:scale-105 shadow-xl flex items-center justify-center gap-2 text-lg"
              >
                <MessageCircle className="w-6 h-6" />
                Agendar pelo WhatsApp
              </button>
              <button
                onClick={handlePhoneClick}
                className="bg-white text-[#004861] font-bold py-4 px-8 rounded-lg hover:bg-gray-100 transition-all transform hover:scale-105 shadow-xl flex items-center justify-center gap-2 text-lg"
              >
                <Phone className="w-6 h-6" />
                Ligar: (62) 3996-0508
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-[#004861] mb-6">
                  Local de Atendimento
                </h2>
                <h3 className="text-2xl font-semibold text-[#00A3C8] mb-4">
                  Clínica MedPrime
                </h3>
                <div className="space-y-4 text-gray-700 mb-6">
                  <p className="flex items-start gap-3">
                    <MapPin className="w-6 h-6 text-[#00A3C8] flex-shrink-0 mt-1" />
                    <span>Av. T-9, nº 2392, Jardim América — Goiânia/GO</span>
                  </p>
                  <p className="flex items-start gap-3">
                    <Calendar className="w-6 h-6 text-[#00A3C8] flex-shrink-0 mt-1" />
                    <span>Horário de atendimento mediante agendamento</span>
                  </p>
                  <p className="flex items-start gap-3">
                    <Phone className="w-6 h-6 text-[#00A3C8] flex-shrink-0 mt-1" />
                    <span>(62) 3996-0508</span>
                  </p>
                </div>
                <div className="bg-[#00A3C8]/10 border-l-4 border-[#00A3C8] p-5 rounded mb-6">
                  <p className="text-gray-700 leading-relaxed">
                    <strong>Agendamento online</strong> ou pelo WhatsApp.
                  </p>
                </div>
                <div className="bg-gray-50 rounded-xl p-5">
                  <h4 className="font-bold text-[#004861] mb-3">Formas de pagamento:</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start gap-2">
                      <ChevronRight className="w-5 h-5 text-[#00A3C8] flex-shrink-0 mt-0.5" />
                      <span>Convênios médicos aceitos</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ChevronRight className="w-5 h-5 text-[#00A3C8] flex-shrink-0 mt-0.5" />
                      <span>Particular com parcelamento</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div>
                <div className="rounded-xl overflow-hidden shadow-2xl h-full min-h-[400px]">
                  <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3821.383604318519!2d-49.283120499999995!3d-16.7077009!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x935ef1e5d81453e5%3A0x270c3a172ee53bf7!2sMedPrime%20Cl%C3%ADnica%20M%C3%A9dica%20-%20Goi%C3%A2nia!5e0!3m2!1spt-BR!2sbr!4v1776952509937!5m2!1spt-BR!2sbr" 
                    width="100%" 
                    height="100%" 
                    style={{ border: 0, minHeight: '400px' }}
                    allowFullScreen 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Localização da Clínica MedPrime"
                  ></iframe>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#004861] text-white py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8 mb-8">
              {/* Logo and Doctor Info */}
              <div className="flex flex-col items-center md:items-start">
                <img 
                  src="https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/175ba462-53bf-4d3f-8582-dce2831644bd.png"
                  alt="MedPrime"
                  className="h-16 mb-4"
                />
                <h3 className="text-xl font-bold mb-2">Dra. Raymara Mendes</h3>
                <p className="text-white/80 mb-1">Especialista em Coloproctologia</p>
                <p className="text-sm text-white/70 mb-1">CRM-GO 23610 | RQE Nº 21206</p>
                <div className="flex items-center gap-4 mt-3">
                  <a href="https://instagram.com/raymaramendes" target="_blank" rel="noopener noreferrer" className="hover:text-[#00A3C8] transition-colors">
                    @raymaramendes
                  </a>
                </div>
              </div>

              {/* Location Info */}
              <div>
                <h4 className="text-lg font-bold mb-4">Local de Atendimento</h4>
                <p className="font-semibold mb-2">Clínica MedPrime</p>
                <div className="space-y-2 text-sm text-white/80">
                  <p className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" />
                    <span>Av. T-9, nº 2392, Jardim América<br />Goiânia/GO</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Phone className="w-4 h-4 flex-shrink-0" />
                    <a href="tel:+556239960508" onClick={handlePhoneClick} className="hover:text-[#00A3C8] transition-colors">(62) 3996-0508</a>
                  </p>
                  <p className="flex items-center gap-2">
                    <MessageCircle className="w-4 h-4 flex-shrink-0" />
                    <button onClick={handleWhatsAppClick} className="hover:text-[#00A3C8] transition-colors">WhatsApp</button>
                  </p>
                </div>
              </div>

              {/* Mini Map */}
              <div>
                <h4 className="text-lg font-bold mb-4">Como Chegar</h4>
                <div className="rounded-lg overflow-hidden shadow-lg h-48">
                  <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3821.383604318519!2d-49.283120499999995!3d-16.7077009!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x935ef1e5d81453e5%3A0x270c3a172ee53bf7!2sMedPrime%20Cl%C3%ADnica%20M%C3%A9dica%20-%20Goi%C3%A2nia!5e0!3m2!1spt-BR!2sbr!4v1776952509937!5m2!1spt-BR!2sbr" 
                    width="100%" 
                    height="100%" 
                    style={{ border: 0 }}
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Localização da Clínica MedPrime"
                  ></iframe>
                </div>
              </div>
            </div>

            <div className="border-t border-white/20 pt-6 text-center">
              <p className="text-sm text-white/70">
                Informações deste site têm caráter educativo e não substituem a consulta médica.
              </p>
              <p className="text-xs text-white/50 mt-2">
                © {new Date().getFullYear()} Clínica MedPrime. Todos os direitos reservados.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
