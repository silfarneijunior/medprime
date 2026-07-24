"use client";

import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from '@/lib/router-shim';
import { ChevronRight, Calendar, Check, CreditCard } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function CheckupMasculinoPage() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  const handleAgendamentoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (typeof window !== 'undefined' && window.trackAgendamentoConversion) {
      const url = 'https://agendaonline.feegow.com/v7/ao/?L=10890';
      if (window.trackAgendamentoConversion(url)) {
        window.open(url, '_blank');
      }
    }
  };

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

  const exams = [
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
  ];

  return (
    <>
      <Helmet>
        <title>Pacote Check-up Masculino - Goiânia | Clínica MedPrime</title>
        <meta name="description" content="Check-up Masculino por R$ 360 em até 6x. Consulta + ultrassom de próstata + 15 exames laboratoriais completos. Recomendado para homens com mais de 40 anos." />
        <meta name="keywords" content="check-up masculino, próstata, PSA, ultrassom próstata, saúde do homem, Goiânia" />
        <link rel="canonical" href="https://medprime.com.br/checkup/masculino" />
      </Helmet>

      <Header />

      {/* Hero Section */}
      <div className="relative h-[300px] overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/57f6bc89-6a66-4ca7-a7a4-1d45f5a19726.jpg)' }}
        />
        <div 
          className="absolute inset-0 bg-gradient-to-t from-gray-600/90 via-gray-800/70 to-transparent"
        />
        <div className="relative container mx-auto px-4 h-full flex flex-col justify-center">
          <div className="text-white/80 text-sm mb-2">Pacote Check-up</div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Masculino
          </h1>
          <p className="text-xl text-white/90 max-w-2xl mb-4">
            Recomendado para homens com mais de 40 anos
          </p>
          <div className="flex items-baseline gap-2">
            <span className="text-white/80 text-sm">Por apenas</span>
            <span className="text-4xl md:text-5xl font-bold text-white">R$ 360</span>
            <span className="text-white/80 text-sm">até 6x sem juros</span>
          </div>
        </div>
      </div>

      {/* Breadcrumb */}
      <div className="bg-gray-50 border-b">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center gap-2 text-sm style={{ color: '#4b5563' }}">
            <Link to="/" className="hover:text-[#00A3C8] transition-colors">
              Início
            </Link>
            <ChevronRight className="w-4 h-4" />
            <Link to="/checkup" className="hover:text-[#00A3C8] transition-colors">
              Check-up
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900">Masculino</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="prose max-w-none">
              <h2 className="text-2xl font-bold text-[#004861] mb-4">Sobre o Pacote</h2>
              <p className="text-gray-700 mb-6">
                O Pacote Check-up Masculino é o mais completo para a saúde do homem, especialmente desenvolvido para homens acima de 40 anos. Inclui consulta médica de clínica geral, ultrassom de próstata via abdominal e 15 exames laboratoriais essenciais, incluindo o importante PSA para rastreamento de câncer de próstata.
              </p>

              <div className="bg-gray-100 border-l-4 border-gray-600 p-4 mb-8">
                <p className="text-sm text-gray-700">
                  <strong>Importante:</strong> O câncer de próstata é o segundo tipo mais comum entre homens brasileiros. A detecção precoce através do exame de PSA e ultrassom aumenta significativamente as chances de cura. Recomenda-se rastreamento anual a partir dos 50 anos, ou 45 anos para quem tem histórico familiar.
                </p>
              </div>

              <h2 className="text-2xl font-bold text-[#004861] mb-4">O que está incluído?</h2>
              <div className="grid md:grid-cols-3 gap-4 mb-8">
                <div className="bg-gradient-to-br from-gray-50 to-white border border-gray-300 rounded-lg p-6">
                  <div className="w-12 h-12 bg-gray-700 rounded-full flex items-center justify-center mb-4">
                    <Check className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">Consulta Clínica Geral</h3>
                  <p className="text-sm style={{ color: '#4b5563' }}">Avaliação completa com médico clínico geral</p>
                </div>
                <div className="bg-gradient-to-br from-gray-50 to-white border border-gray-300 rounded-lg p-6">
                  <div className="w-12 h-12 bg-gray-700 rounded-full flex items-center justify-center mb-4">
                    <Check className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">Ultrassom Próstata</h3>
                  <p className="text-sm style={{ color: '#4b5563' }}">Ultrassom de próstata via abdominal</p>
                </div>
                <div className="bg-gradient-to-br from-gray-50 to-white border border-gray-300 rounded-lg p-6">
                  <div className="w-12 h-12 bg-gray-700 rounded-full flex items-center justify-center mb-4">
                    <Check className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">Exames Laboratoriais</h3>
                  <p className="text-sm style={{ color: '#4b5563' }}">15 exames de sangue e urina</p>
                </div>
              </div>

              <h2 className="text-2xl font-bold text-[#004861] mb-4">Exames Laboratoriais Completos</h2>
              <div className="grid md:grid-cols-2 gap-3 mb-8">
                {exams.map((exam, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-gray-700 flex-shrink-0" />
                    <span className="text-gray-700">{exam}</span>
                  </div>
                ))}
              </div>

              <h2 className="text-2xl font-bold text-[#004861] mb-4">Por que fazer este check-up?</h2>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-gray-700 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Rastreamento de câncer de próstata (PSA + Ultrassom)</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-gray-700 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Avaliação completa da saúde masculina</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-gray-700 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Controle metabólico (colesterol, triglicérides, glicemia)</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-gray-700 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Avaliação da função hepática (TGO, TGP)</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-gray-700 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Função renal e risco de cálculos (Creatinina, Ácido Úrico)</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-gray-700 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Saúde óssea e imunidade (Vitamina D)</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-gray-700 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Avaliação da tireoide (TSH)</span>
                </li>
              </ul>

              <h2 className="text-2xl font-bold text-[#004861] mb-4">Quem deve fazer?</h2>
              <div className="bg-gray-50 rounded-lg p-6 mb-8">
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start gap-2">
                    <ChevronRight className="w-5 h-5 text-gray-700 mt-0.5 flex-shrink-0" />
                    <span>Homens acima de 40 anos</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ChevronRight className="w-5 h-5 text-gray-700 mt-0.5 flex-shrink-0" />
                    <span>Histórico familiar de câncer de próstata</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ChevronRight className="w-5 h-5 text-gray-700 mt-0.5 flex-shrink-0" />
                    <span>Homens com sintomas urinários (dificuldade, frequência aumentada)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ChevronRight className="w-5 h-5 text-gray-700 mt-0.5 flex-shrink-0" />
                    <span>Pessoas com fatores de risco cardiovascular</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ChevronRight className="w-5 h-5 text-gray-700 mt-0.5 flex-shrink-0" />
                    <span>Quem busca check-up completo e abrangente</span>
                  </li>
                </ul>
              </div>

              <h2 className="text-2xl font-bold text-[#004861] mb-4">Como funciona?</h2>
              <div className="grid md:grid-cols-3 gap-4 mb-8">
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3" style={{ backgroundColor: 'rgba(75, 85, 99, 0.2)' }}>
                    <span className="text-2xl font-bold" style={{ color: '#4b5563' }}>1</span>
                  </div>
                  <h3 className="font-semibold mb-2">Agende</h3>
                  <p className="text-sm text-gray-600">Entre em contato e agende seu check-up</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3" style={{ backgroundColor: 'rgba(75, 85, 99, 0.2)' }}>
                    <span className="text-2xl font-bold" style={{ color: '#4b5563' }}>2</span>
                  </div>
                  <h3 className="font-semibold mb-2">Realize</h3>
                  <p className="text-sm text-gray-600">Faça a consulta e os exames na clínica</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3" style={{ backgroundColor: 'rgba(75, 85, 99, 0.2)' }}>
                    <span className="text-2xl font-bold" style={{ color: '#4b5563' }}>3</span>
                  </div>
                  <h3 className="font-semibold mb-2">Receba</h3>
                  <p className="text-sm text-gray-600">Obtenha seus resultados e orientações médicas</p>
                </div>
              </div>

              {/* FAQ */}
              <h2 className="text-2xl font-bold text-[#004861] mb-4">Perguntas Frequentes</h2>
              <div className="space-y-4">
                <details className="bg-white border border-gray-200 rounded-lg">
                  <summary className="px-6 py-4 cursor-pointer font-semibold text-gray-900 hover:text-[#00A3C8] transition-colors">
                    Preciso estar em jejum para os exames?
                  </summary>
                  <div className="px-6 pb-4 text-gray-700">
                    Sim, é necessário jejum de 8 a 12 horas para os exames de glicemia e colesterol. Para o ultrassom de próstata, é recomendado bexiga cheia (tomar água 1 hora antes do exame).
                  </div>
                </details>

                <details className="bg-white border border-gray-200 rounded-lg">
                  <summary className="px-6 py-4 cursor-pointer font-semibold text-gray-900 hover:text-[#00A3C8] transition-colors">
                    O que é o exame de PSA?
                  </summary>
                  <div className="px-6 pb-4 text-gray-700">
                    O PSA (Antígeno Prostático Específico) é uma proteína produzida pela próstata. Níveis elevados podem indicar aumento benigno da próstata, inflamação ou câncer. É o principal marcador para rastreamento de câncer de próstata.
                  </div>
                </details>

                <details className="bg-white border border-gray-200 rounded-lg">
                  <summary className="px-6 py-4 cursor-pointer font-semibold text-gray-900 hover:text-[#00A3C8] transition-colors">
                    Quando recebo os resultados?
                  </summary>
                  <div className="px-6 pb-4 text-gray-700">
                    O ultrassom é entregue no mesmo dia. Os exames laboratoriais ficam prontos em 2 a 3 dias úteis. O médico fará a interpretação completa dos resultados na consulta de retorno.
                  </div>
                </details>

                <details className="bg-white border border-gray-200 rounded-lg">
                  <summary className="px-6 py-4 cursor-pointer font-semibold text-gray-900 hover:text-[#00A3C8] transition-colors">
                    O ultrassom de próstata dói?
                  </summary>
                  <div className="px-6 pb-4 text-gray-700">
                    Não, o ultrassom de próstata via abdominal é um exame não invasivo e indolor, realizado externamente sobre a região inferior do abdômen, sem necessidade de sedação ou preparo especial além da bexiga cheia.
                  </div>
                </details>

                <details className="bg-white border border-gray-200 rounded-lg">
                  <summary className="px-6 py-4 cursor-pointer font-semibold text-gray-900 hover:text-[#00A3C8] transition-colors">
                    Com que frequência devo fazer este check-up?
                  </summary>
                  <div className="px-6 pb-4 text-gray-700">
                    Recomenda-se fazer o check-up masculino completo anualmente a partir dos 50 anos, ou 45 anos se houver histórico familiar de câncer de próstata. Homens com PSA alterado podem precisar de acompanhamento mais frequente.
                  </div>
                </details>

                <details className="bg-white border border-gray-200 rounded-lg">
                  <summary className="px-6 py-4 cursor-pointer font-semibold text-gray-900 hover:text-[#00A3C8] transition-colors">
                    O pacote substitui o exame de toque retal?
                  </summary>
                  <div className="px-6 pb-4 text-gray-700">
                    O PSA e ultrassom são importantes para rastreamento, mas não substituem completamente o exame de toque retal. O médico avaliará a necessidade de exame físico complementar durante a consulta.
                  </div>
                </details>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-4 space-y-6">
              {/* CTA Card */}
              <div className="bg-gradient-to-br from-[#004861] to-[#00A3C8] text-white rounded-lg p-6 shadow-lg">
                <Calendar className="w-12 h-12 mb-4" />
                <h3 className="text-2xl font-bold mb-3">Agende seu Check-up</h3>
                <p className="text-white/90 mb-6">
                  Cuide da sua saúde com excelência
                </p>
                <div className="space-y-3">
                  <a
                    href="https://agendaonline.feegow.com/v7/ao/?L=10890"
                    onClick={handleAgendamentoClick}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full bg-white text-[#004861] px-4 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                  >
                    <Calendar className="w-5 h-5" />
                    Agendamento Online
                  </a>
                  <a
                    href="https://api.whatsapp.com/send?phone=556239960508&text=Olá, vi no site. Gostaria de agendar o Pacote Check-up Masculino."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full bg-green-500 text-white px-4 py-3 rounded-lg font-semibold hover:bg-green-600 transition-colors"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                    Agendar pelo WhatsApp
                  </a>
                </div>
              </div>

              {/* Forma de Pagamento */}
              <div className="bg-white rounded-lg shadow-md p-6 border">
                <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-[#00A3C8]" />
                  Forma de Pagamento
                </h3>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-center gap-2">
                    <ChevronRight className="w-4 h-4 text-[#00A3C8]" />
                    Dinheiro
                  </li>
                  <li className="flex items-center gap-2">
                    <ChevronRight className="w-4 h-4 text-[#00A3C8]" />
                    Cartão de Débito
                  </li>
                  <li className="flex items-center gap-2">
                    <ChevronRight className="w-4 h-4 text-[#00A3C8]" />
                    Cartão de Crédito
                  </li>
                  <li className="flex items-center gap-2">
                    <ChevronRight className="w-4 h-4 text-[#00A3C8]" />
                    PIX
                  </li>
                </ul>
              </div>

              {/* Info Box */}
              <div className="bg-gray-100 border border-gray-300 rounded-lg p-6">
                <h3 className="font-semibold text-gray-900 mb-3">Informações Importantes</h3>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-gray-700 mt-0.5 flex-shrink-0" />
                    <span>Valor promocional para pagamento particular</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-gray-700 mt-0.5 flex-shrink-0" />
                    <span>Parcelamento em até 6x sem juros no cartão</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-gray-700 mt-0.5 flex-shrink-0" />
                    <span>Validade do pacote: 90 dias após a compra</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-gray-700 mt-0.5 flex-shrink-0" />
                    <span>15 exames laboratoriais completos inclusos</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Packages */}
      <div className="bg-gray-50 py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-[#004861] mb-8 text-center">Outros Pacotes de Check-up</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Link to="/checkup/clinico-basico" className="group">
              <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow">
                <div className="h-48 relative overflow-hidden flex items-center justify-center">
                  <div 
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: 'url(https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/e9f6328c-0a20-4115-a6a7-cd57dd167437.jpg)' }}
                  />
                  <div 
                    className="absolute inset-0 bg-gradient-to-t from-cyan-400/90 via-cyan-600/70 to-transparent"
                  />
                  <div className="relative text-center text-white p-6">
                    <div className="text-sm mb-2">Pacote Check-up</div>
                    <div className="text-2xl font-bold">Clínico Básico</div>
                    <div className="text-3xl font-bold mt-2">R$ 150</div>
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-sm text-gray-600">Manutenção de saúde</p>
                </div>
              </div>
            </Link>

            <Link to="/checkup/cardiologico" className="group">
              <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow">
                <div className="h-48 relative overflow-hidden flex items-center justify-center">
                  <div 
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: 'url(https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/59ae4ce2-cce5-46b3-9b57-519006a390fc.jpg)' }}
                  />
                  <div 
                    className="absolute inset-0 bg-gradient-to-t from-red-700/90 via-red-500/70 to-transparent"
                  />
                  <div className="relative text-center text-white p-6">
                    <div className="text-sm mb-2">Pacote Check-up</div>
                    <div className="text-2xl font-bold">Cardiológico</div>
                    <div className="text-3xl font-bold mt-2">R$ 250</div>
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-sm text-gray-600">Saúde do coração</p>
                </div>
              </div>
            </Link>

            <Link to="/checkup/feminino-basico" className="group">
              <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow">
                <div className="h-48 relative overflow-hidden flex items-center justify-center">
                  <div 
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: 'url(https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/3b6d6fac-3410-4748-b247-a80e6bf2ed1a.jpg)' }}
                  />
                  <div 
                    className="absolute inset-0 bg-gradient-to-t from-purple-500/90 via-purple-600/70 to-transparent"
                  />
                  <div className="relative text-center text-white p-6">
                    <div className="text-sm mb-2">Pacote Feminino</div>
                    <div className="text-2xl font-bold">Básico</div>
                    <div className="text-3xl font-bold mt-2">R$ 320</div>
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-sm text-gray-600">Mulheres 18-39 anos</p>
                </div>
              </div>
            </Link>

            <Link to="/checkup/feminino-premium" className="group">
              <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow">
                <div className="h-48 relative overflow-hidden flex items-center justify-center">
                  <div 
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: 'url(https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/b6ca5195-2f69-437e-9b51-3b8e591faf3b.jpg)' }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-pink-500/90 via-pink-600/70 to-transparent" />
                  <div className="relative text-center text-white p-6">
                    <div className="text-sm mb-2">Pacote Feminino</div>
                    <div className="text-2xl font-bold">Premium</div>
                    <div className="text-3xl font-bold mt-2">R$ 520</div>
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-sm text-gray-600">Mulheres 40+</p>
                </div>
              </div>
            </Link>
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
