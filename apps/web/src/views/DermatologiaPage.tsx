'use client';

import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from '@/lib/router-shim';
import { ChevronRight, Calendar, X, ChevronLeft } from 'lucide-react';
import Header from '../components/Header';
import { trackWhatsAppClick } from '@/utils/tracking';

export default function DermatologiaPage() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const handleAgendamentoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (typeof window !== 'undefined' && window.trackAgendamentoConversion) {
      const url = 'https://agendaonline.feegow.com/v7/ao/?L=10890';
      if (window.trackAgendamentoConversion(url)) {
        window.open(url, '_blank');
      }
    }
  };

  const galleryImages = [
    {
      url: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/91479d9b-93bc-4c29-b98b-9f8e39442626.jpg',
      alt: 'Avaliação dermatológica com dermatoscopia',
    },
    {
      url: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/9da4de6c-6f27-4bad-9a60-387b184eda6c.jpg',
      alt: 'Consulta dermatológica',
    },
    {
      url: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/655c0d1c-e619-44c6-8b44-5e5977be5093.jpg',
      alt: 'Exame de pele',
    },
    {
      url: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/63c56284-38f7-4e7f-acd1-6d5e8e5c0ab2.jpg',
      alt: 'Procedimento dermatológico',
    },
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

  useEffect(() => {
    const len = galleryImages.length;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex !== null) {
        if (e.key === 'ArrowRight') setLightboxIndex((lightboxIndex + 1) % len);
        if (e.key === 'ArrowLeft') setLightboxIndex((lightboxIndex - 1 + len) % len);
        if (e.key === 'Escape') setLightboxIndex(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, galleryImages.length]);

  return (
    <>
      <Helmet>
        <title>
          Dermatologia em Goiânia - Tratamento de Pele, Cabelo e Unhas | Clínica MedPrime
        </title>
        <meta
          name="description"
          content="Dermatologista em Goiânia. Tratamento de acne, manchas, câncer de pele, dermatite, psoríase, queda de cabelo. Procedimentos dermatológicos e estéticos. Agende sua consulta."
        />
        <meta
          name="keywords"
          content="dermatologia, dermatologista, acne, manchas na pele, câncer de pele, queda de cabelo, melasma, psoríase, dermatite, Goiânia"
        />
        <link rel="canonical" href="https://medprime.com.br/especialidades/dermatologia" />
      </Helmet>

      <Header />

      {/* Lightbox Modal */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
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

          {/* Image */}
          <img
            src={galleryImages[lightboxIndex].url}
            alt={galleryImages[lightboxIndex].alt}
            className="max-h-[90vh] max-w-[90vw] object-contain"
            onClick={(e) => e.stopPropagation()}
          />

          {/* Counter */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white text-sm bg-black/50 px-4 py-2 rounded-full">
            {lightboxIndex + 1} / {galleryImages.length}
          </div>
        </div>
      )}

      {/* Hero Section */}
      <div className="relative h-[300px] bg-gradient-to-r from-[#004861]/80 to-[#00A3C8]/80 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{
            backgroundImage:
              'url(https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/62b1c074-4533-4dcf-8320-cdc7ef6b84f4.jpg)',
          }}
        />
        <div className="relative container mx-auto px-4 h-full flex flex-col justify-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Dermatologia</h1>
          <p className="text-xl text-white/90 max-w-2xl">
            Tratamento de Doenças de Pele, Cabelo e Unhas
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
            <Link to="/especialidades" className="hover:text-[#00A3C8] transition-colors">
              Especialidades
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900 font-medium">Dermatologia</span>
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
                A Dermatologia é a especialidade médica dedicada ao diagnóstico e tratamento das
                doenças da pele, cabelos, unhas e mucosas. O dermatologista cuida de acne, manchas,
                câncer de pele, dermatites, psoríase, queda de cabelo e realiza procedimentos
                estéticos para rejuvenescimento e saúde da pele.
              </p>
              <figure className="my-6">
                <img
                  src="https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/62b1c074-4533-4dcf-8320-cdc7ef6b84f4.jpg"
                  alt="Consulta dermatológica com dermatoscopia"
                  className="w-full max-h-[280px] object-cover rounded-lg shadow-md"
                />
                <figcaption className="mt-2 text-sm text-gray-600 italic text-center">
                  Avaliação dermatológica - Diagnóstico e tratamento especializado
                </figcaption>
              </figure>
            </section>

            {/* Alert Box */}
            <div className="bg-[#00A3C8]/10 border-l-4 border-[#00A3C8] p-6 rounded-r">
              <h3 className="text-xl font-bold text-[#004861] mb-3">Cuide da Saúde da Sua Pele!</h3>
              <p className="text-gray-700">
                A pele é o maior órgão do corpo humano e requer cuidados especializados. Problemas
                dermatológicos como acne, manchas, lesões suspeitas e alergias cutâneas merecem
                atenção profissional. A detecção precoce do câncer de pele pode salvar vidas.
              </p>
            </div>

            <section>
              <p className="text-gray-700 leading-relaxed">
                Com o tratamento adequado, incluindo medicações tópicas e orais, procedimentos
                dermatológicos e orientações sobre fotoproteção, é possível controlar doenças de
                pele e manter sua saúde e aparência. Consultas regulares com dermatologista são
                essenciais para prevenção.
              </p>
            </section>

            {/* Additional Info */}
            <section>
              <p className="text-gray-700 leading-relaxed">
                <strong>Importante:</strong> Consulte um dermatologista ao apresentar lesões
                suspeitas, manchas que mudam de aspecto, acne persistente ou qualquer alteração na
                pele, cabelo ou unhas.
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
              <h2 className="text-3xl font-bold text-[#004861] mb-6">Doenças Tratadas</h2>
              <p className="text-gray-700 mb-6">
                Nossa equipe de dermatologia trata uma ampla variedade de condições dermatológicas,
                proporcionando cuidados especializados:
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                {[
                  {
                    title: 'Acne',
                    description:
                      'Tratamento de espinhas, cravos e cicatrizes com medicamentos tópicos, orais e procedimentos.',
                  },
                  {
                    title: 'Manchas na Pele',
                    description:
                      'Melasma, manchas de idade e hiperpigmentações com clareadores e procedimentos estéticos.',
                  },
                  {
                    title: 'Câncer de Pele',
                    description:
                      'Rastreamento, diagnóstico precoce e tratamento de lesões suspeitas e câncer cutâneo.',
                  },
                  {
                    title: 'Dermatite e Eczema',
                    description:
                      'Controle de inflamações cutâneas, coceira e lesões com tratamento adequado.',
                  },
                  {
                    title: 'Psoríase',
                    description:
                      'Tratamento de lesões descamativas com medicações tópicas, sistêmicas e fototerapia.',
                  },
                  {
                    title: 'Queda de Cabelo',
                    description:
                      'Investigação e tratamento de alopecia com medicamentos e procedimentos tricológicos.',
                  },
                  {
                    title: 'Rosácea',
                    description:
                      'Controle de vermelhidão facial, vasinhos e pústulas com tratamento específico.',
                  },
                  {
                    title: 'Micoses e Verrugas',
                    description:
                      'Tratamento de infecções fúngicas e lesões virais com medicações e procedimentos.',
                  },
                ].map((disease, index) => (
                  <div
                    key={index}
                    className="bg-white border border-gray-200 rounded-lg p-5 hover:shadow-md transition-shadow"
                  >
                    <h3 className="font-bold text-[#004861] mb-2">{disease.title}</h3>
                    <p className="text-gray-600 text-sm">{disease.description}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* When to See a Doctor */}
            <section>
              <h2 className="text-3xl font-bold text-[#004861] mb-6">
                Quando procurar um Dermatologista?
              </h2>
              <p className="text-gray-700 mb-6">
                É importante procurar um dermatologista quando você apresenta problemas de pele,
                cabelos ou unhas:
              </p>
              <div className="grid md:grid-cols-2 gap-6">
                {[
                  {
                    title: 'Alterações na Pele',
                    symptoms: [
                      'Manchas ou pintas que mudaram',
                      'Lesões que não cicatrizam',
                      'Vermelhidão persistente',
                      'Descamação ou ressecamento intenso',
                    ],
                  },
                  {
                    title: 'Problemas Comuns',
                    symptoms: [
                      'Acne e espinhas persistentes',
                      'Coceira intensa na pele',
                      'Queda excessiva de cabelo',
                      'Unhas quebradiças ou manchadas',
                    ],
                  },
                  {
                    title: 'Sinais de Alerta',
                    symptoms: [
                      'Pinta com bordas irregulares',
                      'Lesão que sangra facilmente',
                      'Ferida que não sara em 4 semanas',
                      'Crescimento rápido de lesão',
                    ],
                  },
                  {
                    title: 'Outros Motivos',
                    symptoms: [
                      'Check-up de pele preventivo',
                      'Orientação sobre fotoproteção',
                      'Tratamentos estéticos',
                      'Cuidados com envelhecimento',
                    ],
                  },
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
                Dermatologia em Goiânia – Clínica MedPrime
              </h2>
              <p className="mb-4 leading-relaxed">
                Na Clínica MedPrime, oferecemos atendimento dermatológico completo com consultas
                especializadas, dermatoscopia, biópsias de pele e procedimentos estéticos. Nossa
                dermatologista utiliza protocolos atualizados para diagnóstico e tratamento de acne,
                manchas, câncer de pele, dermatites e outras condições dermatológicas.
              </p>
              <p className="leading-relaxed">
                Realizamos rastreamento de câncer de pele, tratamento de doenças cutâneas,
                procedimentos para rejuvenescimento e orientação sobre fotoproteção. Tratamos uma
                ampla variedade de problemas dermatológicos com abordagem humanizada, incluindo
                acne, melasma, psoríase, queda de cabelo, rosácea e dermatites.
              </p>
            </section>

            {/* Why Choose Us */}
            <section>
              <h2 className="text-3xl font-bold text-[#004861] mb-6">
                Por que escolher a MedPrime para Dermatologia?
              </h2>
              <div className="grid gap-4">
                {[
                  'Dermatologista experiente e especializada',
                  'Dermatoscopia disponível na clínica',
                  'Procedimentos dermatológicos e estéticos',
                  'Atendimento humanizado e personalizado',
                  'Localização conveniente em Goiânia/GO, no Jardim América',
                ].map((item, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 bg-white border border-gray-200 rounded-lg p-4"
                  >
                    <div className="w-6 h-6 rounded-full bg-[#00A3C8] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <ChevronRight className="w-4 h-4 text-white" />
                    </div>
                    <p className="text-gray-700">{item}</p>
                  </div>
                ))}
              </div>
              <div className="mt-6 bg-[#00A3C8]/10 border border-[#00A3C8]/30 rounded-lg p-4">
                <p className="text-gray-700 text-sm">
                  <strong>Dica:</strong> Agende sua consulta e cuide da saúde da sua pele com
                  dermatologista especializado. Previna e trate problemas dermatológicos.
                </p>
              </div>
            </section>

            {/* FAQ */}
            <section>
              <h2 className="text-3xl font-bold text-[#004861] mb-6">Perguntas Frequentes</h2>
              <div className="space-y-4">
                {[
                  {
                    question: 'Com que frequência devo consultar um dermatologista?',
                    answer:
                      'Recomenda-se consulta anual para check-up preventivo de pele, especialmente se houver histórico familiar de câncer de pele ou muitas pintas. Pessoas com problemas dermatológicos ativos devem ter acompanhamento conforme orientação médica.',
                  },
                  {
                    question: 'Como identificar sinais de câncer de pele?',
                    answer:
                      'Use a regra ABCDE: Assimetria, Bordas irregulares, Cores variadas, Diâmetro maior que 6mm, Evolução (mudanças). Qualquer pinta que muda de forma, cor ou tamanho, ou lesão que sangra e não cicatriza, deve ser avaliada por dermatologista.',
                  },
                  {
                    question: 'Qual o melhor tratamento para acne?',
                    answer:
                      'O tratamento varia conforme a gravidade: casos leves respondem a limpeza adequada e medicações tópicas; casos moderados podem precisar de medicação oral específica; casos graves podem requerer tratamentos mais avançados, com acompanhamento médico rigoroso. O dermatologista indicará o melhor tratamento para o seu caso.',
                  },
                  {
                    question: 'Como clarear manchas na pele?',
                    answer:
                      'Manchas como melasma são tratadas com despigmentantes tópicos, protetor solar rigoroso e procedimentos como peelings químicos. O tratamento deve ser individualizado e acompanhado por dermatologista, pois manchas têm diversas causas.',
                  },
                  {
                    question: 'Como prevenir o envelhecimento da pele?',
                    answer:
                      'Fotoproteção diária é fundamental. Use protetor solar FPS 30+ diariamente, evite exposição solar em horários de pico, hidrate a pele, não fume e tenha alimentação saudável. Procedimentos dermatológicos podem complementar os cuidados.',
                  },
                  {
                    question: 'O que causa queda de cabelo?',
                    answer:
                      'Causas incluem genética, hormônios, estresse, deficiências nutricionais, doenças autoimunes e uso de medicamentos. O dermatologista investiga a causa através de exames e indica tratamento adequado, que pode incluir medicações tópicas, orais ou procedimentos.',
                  },
                ].map((faq, index) => (
                  <details
                    key={index}
                    className="bg-white border border-gray-200 rounded-lg p-5 group"
                  >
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
              <h3 className="text-2xl font-bold mb-3">Agende sua Consulta</h3>
              <p className="mb-6 text-white/90">
                Cuide da saúde da sua pele com quem entende. Agende sua consulta dermatológica e
                receba avaliação completa.
              </p>
              <a
                href="https://agendaonline.feegow.com/v7/ao/?L=10890"
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleAgendamentoClick}
                className="block w-full bg-white text-[#004861] text-center font-bold py-3 px-6 rounded-lg hover:bg-gray-100 transition-colors"
              >
                Agendamento Online
              </a>
              <a
                href="https://wa.me/556239960508?text=Olá,%20vi%20no%20site.%20Gostaria%20de%20agendar%20uma%20consulta."
                target="_blank"
                rel="noopener noreferrer"
                onClick={trackWhatsAppClick}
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
                <li className="flex items-start gap-2">
                  <ChevronRight className="w-4 h-4 text-[#00A3C8] mt-0.5 flex-shrink-0" />
                  <span>Convênios Médicos</span>
                </li>
              </ul>
            </div>

            {/* Insurance */}
            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <h3 className="text-xl font-bold text-[#004861] mb-4">Convênios Aceitos</h3>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <img
                  src="https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/f9e0081e-5bd9-4a00-9fb9-ba233273d1c2.png"
                  alt="Select Saúde"
                  className="w-full h-auto object-contain"
                />
                <img
                  src="https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/aaa6ca44-051c-4dab-a69a-d90644c67fb2.png"
                  alt="Itaú Saúde"
                  className="w-full h-auto object-contain"
                />
                <img
                  src="https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/ca6a77a9-81d6-4e2f-ac53-97afbc938edb.png"
                  alt="Vivacom"
                  className="w-full h-auto object-contain"
                />
                <img
                  src="https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/bd25cb6e-3a2a-43fb-8bb4-3dbfc26d3380.png"
                  alt="GEAP Saúde"
                  className="w-full h-auto object-contain"
                />
                <img
                  src="https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/713da4f4-d0f8-4e4b-8c92-d9a793968591.png"
                  alt="Ipasgo Saúde"
                  className="w-full h-auto object-contain"
                />
              </div>
              <div className="bg-[#00A3C8]/10 border border-[#00A3C8]/30 rounded-lg p-4">
                <p className="text-gray-700 text-sm">
                  Consulte disponibilidade e cobertura do seu plano.
                </p>
              </div>
            </div>

            {/* Contact Info */}
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-[#004861] mb-4">Informações</h3>
              <div className="space-y-3 text-sm text-gray-700">
                <p>
                  <strong>Endereço:</strong>
                  <br />
                  Av. T-9 2392, Jardim América
                  <br />
                  Goiânia - GO
                </p>
                <p>
                  <strong>Telefone:</strong>
                  <br />
                  (62) 3996-0508
                </p>
                <p>
                  <strong>Horário:</strong>
                  <br />
                  Seg-Sex: 7h às 18h
                  <br />
                  Sábado: 7h às 12h
                </p>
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
                name: 'Alergia e Imunologia',
                slug: 'alergia-imunologia',
                image:
                  'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/44cc0db2-cd35-4787-ad64-0ef17ba8230b.webp',
              },
              {
                name: 'Clínica Geral',
                slug: 'clinica-geral',
                image:
                  'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/90d32202-10a9-4f02-b8ef-a09828d4a7dc.jpg',
              },
              {
                name: 'Endocrinologia',
                slug: 'endocrinologia',
                image:
                  'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/aebe9300-c7c8-4d9a-aeb6-fbf1960f6a4b.jpg',
              },
              {
                name: 'Ginecologia',
                slug: 'ginecologia',
                image:
                  'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/788f6eab-4069-4fe5-a588-d25a9890a583.jpg',
              },
            ].map((specialty, index) => (
              <Link
                key={index}
                to={`/especialidades/${specialty.slug}`}
                className="group relative overflow-hidden rounded-xl shadow-lg cursor-pointer transition-transform hover:scale-105"
              >
                {/* Square Image */}
                <div className="aspect-square overflow-hidden relative">
                  <img
                    src={specialty.image}
                    alt={specialty.name}
                    className="w-full h-full object-cover"
                  />

                  {/* Blue Banner with Title - Hidden on Hover */}
                  <div className="absolute bottom-0 left-0 right-0 bg-[#00A3C8] py-3 px-3 z-10 group-hover:opacity-0 transition-opacity duration-300">
                    <h3 className="font-medium text-white text-center text-sm">{specialty.name}</h3>
                  </div>

                  {/* Hover Overlay - Ascending from bottom */}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#00A3C8]/95 via-[#00A3C8]/90 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex flex-col justify-end p-5 h-full">
                    <h3 className="font-semibold text-white text-base mb-3">{specialty.name}</h3>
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
          className="fixed bottom-8 right-8 p-4 rounded-full bg-[#004861] text-white shadow-lg hover:bg-[#00A3C8] transition-all z-50"
          aria-label="Voltar ao topo"
        >
          <ChevronRight className="w-6 h-6 transform -rotate-90" />
        </button>
      )}

      {/* Footer */}
      <footer className="bg-[#004861] text-white py-12">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            {/* Logo and Description */}
            <div className="space-y-4">
              <img
                src="https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/175ba462-53bf-4d3f-8582-dce2831644bd.png"
                alt="MedPrime Logo"
                className="h-24"
              />
              <p className="text-sm leading-relaxed text-gray-300">
                Centro médico com mais de 20 especialidades, exames de laboratório e de imagem, tudo
                em um só lugar! Referência em Neurologia adulto e infantil em Goiânia e no
                Centro-Oeste. Cuidado completo, preço justo e atendimento humanizado.
              </p>
              <p className="font-bold text-white">MedPrime – Saúde de qualidade ao seu alcance!</p>
            </div>

            {/* Contato */}
            <div>
              <h3 className="font-bold text-lg mb-4">Contato</h3>
              <div className="space-y-3 text-sm text-gray-300">
                <div className="flex items-start gap-2">
                  <svg
                    className="w-5 h-5 flex-shrink-0 mt-0.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  <span>Av. T-9, nº 2392 - Goiânia - GO 74.255-220</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg
                    className="w-5 h-5 flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                  <span>(62) 3996-0508</span>
                  <a
                    href="https://wa.me/556239960508?text=Olá,%20vi%20no%20site.%20Gostaria%20de%20agendar%20uma%20consulta."
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <svg
                      className="w-5 h-5 text-white hover:text-white/80 transition-colors"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                    </svg>
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <svg
                    className="w-5 h-5 flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                  <span>contato@medprime.com.br</span>
                </div>

                {/* Social Media Icons */}
                <div className="flex items-center gap-3 mt-6">
                  <a
                    href="https://www.instagram.com/medprimecmi/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                    aria-label="Instagram"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                  </a>
                  <a
                    href="https://www.facebook.com/medprimego/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                    aria-label="Facebook"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                  </a>
                  <a
                    href="https://www.tiktok.com/@medprimecmi"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                    aria-label="TikTok"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
                    </svg>
                  </a>
                  <a
                    href="https://www.youtube.com/@medprimecmi"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                    aria-label="YouTube"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            {/* Horário de Atendimento */}
            <div>
              <h3 className="font-bold text-lg mb-4">Horário de Atendimento</h3>
              <div className="space-y-2 text-sm text-gray-300">
                <p>Segunda a Sexta: 7h às 18h</p>
                <p>Sábado: 7h às 12h</p>
                <p>Domingo: Fechado</p>
              </div>
            </div>

            {/* Links Rápidos */}
            <div>
              <h3 className="font-bold text-lg mb-4">Links Rápidos</h3>
              <div className="space-y-2 text-sm">
                <Link to="/" className="block text-gray-300 hover:text-white transition-colors">
                  Home
                </Link>
                <Link
                  to="/especialidades"
                  className="block text-gray-300 hover:text-white transition-colors"
                >
                  Especialidades
                </Link>
                <Link
                  to="/exames"
                  className="block text-gray-300 hover:text-white transition-colors"
                >
                  Exames
                </Link>
                <Link
                  to="/checkups"
                  className="block text-gray-300 hover:text-white transition-colors"
                >
                  Check-up
                </Link>
                <Link
                  to="/institucional"
                  className="block text-gray-300 hover:text-white transition-colors"
                >
                  Institucional
                </Link>
                <Link to="/blog" className="block text-gray-300 hover:text-white transition-colors">
                  Blog
                </Link>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="pt-6 border-t border-white/20 text-xs text-gray-300">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div className="text-left">
                <p>
                  © 2026. MEDGYN CONSULTAS MÉDICAS LTDA, CNPJ 32.146.372/0001-17. CNES 0479829;
                  CRM-GO 6298; CRBM-3: Nº 2022/02431.
                </p>
                <p className="mt-1">
                  Resp. Técnico: Dr. Guilherme Melo - CRM-GO 17916 | RQE 11780. Todos os direitos
                  reservados. Lei 9610 de 19/02/1998.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-white/5 border border-white/10">
                  <svg
                    className="h-4 w-4 text-gray-400"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M4 3h16l-2 18-7-2-7 2L2 3z" />
                    <path d="M8 8h8l-.5 5.5L12 15l-3.5-1.5L8 8z" />
                  </svg>
                  <span className="text-xs text-gray-400">HTML5</span>
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-white/5 border border-white/10">
                  <svg
                    className="h-4 w-4 text-gray-400"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M4 3h16l-2 18-7-2-7 2L2 3z" />
                    <path d="M8 11h8M8 15h5" />
                  </svg>
                  <span className="text-xs text-gray-400">CSS3</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>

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
