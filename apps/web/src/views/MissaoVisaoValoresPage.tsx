"use client";

import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from '@/lib/router-shim';
import { ChevronRight, Target, Eye, Heart, Users, Microscope, Stethoscope } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function MissaoVisaoValoresPage() {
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
        <title>Missão, Visão e Valores - MedPrime</title>
        <meta name="description" content="Conheça a missão, visão e valores da Clínica MedPrime. Nosso compromisso é promover a melhoria da qualidade de vida das pessoas oferecendo serviços de saúde de excelência." />
        <meta name="keywords" content="missão medprime, visão, valores, propósito, cultura organizacional, Goiânia" />
        <link rel="canonical" href="https://medprime.com.br/missao-visao-valores" />
      </Helmet>

      <Header />

      {/* Hero Section */}
      <div className="relative h-[300px] bg-gradient-to-r from-[#004861]/90 to-[#00A3C8]/90 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: 'url(https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/2b5a782f-19c7-4b22-b6ae-573d72fbf16e.jpg)' }}
        />
        <div className="relative container mx-auto px-4 h-full flex flex-col justify-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Missão, Visão e Valores
          </h1>
          <p className="text-xl text-white/90 max-w-2xl">
            Nosso propósito e compromisso com você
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
            <span className="text-gray-900 font-medium">Missão, Visão e Valores</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            
            {/* Missão, Visão e Valores Grid */}
            <div className="grid md:grid-cols-3 gap-8 mb-16">
              
              {/* Missão */}
              <div className="bg-gradient-to-br from-[#004861] to-[#00A3C8] rounded-xl p-8 text-white">
                <div className="flex items-center gap-3 mb-6">
                  <Target className="w-10 h-10" />
                  <h2 className="text-2xl font-bold">Missão</h2>
                </div>
                <p className="text-white/95 leading-relaxed text-lg">
                  Promover a melhoria da qualidade de vida das pessoas oferecendo uma melhor experiência em serviços de saúde.
                </p>
              </div>

              {/* Visão */}
              <div className="bg-gradient-to-br from-[#00A3C8] to-[#004861] rounded-xl p-8 text-white">
                <div className="flex items-center gap-3 mb-6">
                  <Eye className="w-10 h-10" />
                  <h2 className="text-2xl font-bold">Visão</h2>
                </div>
                <p className="text-white/95 leading-relaxed text-lg">
                  Ser uma empresa de múltiplos serviços em saúde, inovadora, moderna e ágil, capaz de facilitar o acesso e a jornada do paciente, construindo relações humanas e inspirando pessoas.
                </p>
              </div>

              {/* Valores */}
              <div className="bg-gradient-to-br from-[#004861] to-[#00A3C8] rounded-xl p-8 text-white">
                <div className="flex items-center gap-3 mb-6">
                  <Heart className="w-10 h-10" />
                  <h2 className="text-2xl font-bold">Valores</h2>
                </div>
                <ul className="space-y-3 text-white/95 text-lg">
                  <li className="flex items-start gap-2">
                    <span className="text-white mt-1.5">•</span>
                    <span>Envolvimento humano</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-white mt-1.5">•</span>
                    <span>Confiança e credibilidade</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-white mt-1.5">•</span>
                    <span>Preço justo</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-white mt-1.5">•</span>
                    <span>Integridade e lealdade</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-white mt-1.5">•</span>
                    <span>Crescimento e evolução</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Clínica Completa */}
            <section className="mb-16">
              <div className="bg-gradient-to-r from-[#E0F2F7] to-[#F0F9FA] rounded-xl p-8 md:p-12">
                <h2 className="text-3xl md:text-4xl font-bold text-[#004861] mb-6 text-center">
                  Clínica médica completa, em um só lugar!
                </h2>
                
                <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-[#00A3C8] rounded-lg flex items-center justify-center">
                        <Stethoscope className="w-6 h-6 text-white" />
                      </div>
                    </div>
                    <div>
                      <h3 className="font-semibold text-[#004861] mb-2 text-lg">Mais de 20 especialidades</h3>
                      <p className="text-gray-700">
                        Para cuidar da sua saúde com excelência. Médicos especialistas ao seu alcance, com atendimento de qualidade e preço justo.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-[#00A3C8] rounded-lg flex items-center justify-center">
                        <Microscope className="w-6 h-6 text-white" />
                      </div>
                    </div>
                    <div>
                      <h3 className="font-semibold text-[#004861] mb-2 text-lg">Exames completos</h3>
                      <p className="text-gray-700">
                        Oferecemos uma ampla variedade de exames laboratoriais e de imagem, realizados com precisão, tecnologia e total confiabilidade.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Confiança e Credibilidade */}
            <section className="mb-16">
              <div className="grid lg:grid-cols-2 gap-8 items-center">
                <div>
                  <h2 className="text-3xl md:text-4xl font-bold text-[#004861] mb-6">
                    Confiança e credibilidade que você pode sentir
                  </h2>
                  
                  <div className="space-y-6">
                    <div className="flex gap-4">
                      <div className="flex-shrink-0">
                        <div className="w-10 h-10 bg-[#00A3C8]/20 rounded-full flex items-center justify-center">
                          <Users className="w-5 h-5 text-[#004861]" />
                        </div>
                      </div>
                      <div>
                        <h3 className="font-semibold text-[#004861] mb-2">Atendimento Ambulatorial Completo</h3>
                        <p className="text-gray-700">
                          Nosso atendimento ambulatorial é preparado para acolher pacientes com diferentes necessidades clínicas, sempre com atenção, cuidado e profissionalismo.
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <div className="flex-shrink-0">
                        <div className="w-10 h-10 bg-[#00A3C8]/20 rounded-full flex items-center justify-center">
                          <Microscope className="w-5 h-5 text-[#004861]" />
                        </div>
                      </div>
                      <div>
                        <h3 className="font-semibold text-[#004861] mb-2">Posto de Coleta Próprio</h3>
                        <p className="text-gray-700">
                          Contamos com posto de coleta próprio para realização de exames laboratoriais, como sangue, parasitológico e urina, garantindo mais comodidade e agilidade para você.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="order-first lg:order-last">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-4">
                      <div className="bg-[#00A3C8]/10 rounded-xl p-6 text-center">
                        <div className="text-4xl font-bold text-[#004861] mb-2">86.481+</div>
                        <div className="text-gray-600 text-sm">Pacientes Atendidos</div>
                      </div>
                      <div className="bg-[#004861]/10 rounded-xl p-6 text-center">
                        <div className="text-4xl font-bold text-[#004861] mb-2">24</div>
                        <div className="text-gray-600 text-sm">Especialidades</div>
                      </div>
                    </div>
                    <div className="space-y-4 mt-8">
                      <div className="bg-[#004861]/10 rounded-xl p-6 text-center">
                        <div className="text-4xl font-bold text-[#004861] mb-2">42+</div>
                        <div className="text-gray-600 text-sm">Profissionais</div>
                      </div>
                      <div className="bg-[#00A3C8]/10 rounded-xl p-6 text-center">
                        <div className="text-4xl font-bold text-[#004861] mb-2">114.840+</div>
                        <div className="text-gray-600 text-sm">Exames Realizados</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

          </div>
        </div>
      </div>

      {/* CTA Section - Full Width */}
      <div className="bg-gradient-to-r from-[#004861] to-[#00A3C8] py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Faça Parte da Nossa História
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Conheça nossa trajetória e junte-se à nossa equipe.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              to="/sobre-a-clinica"
              className="bg-white text-[#004861] font-semibold py-3 px-8 rounded-lg hover:bg-gray-100 transition-colors inline-flex items-center justify-center gap-2"
            >
              Conheça Nossa História
            </Link>
            <Link
              to="/trabalhe-conosco"
              className="bg-white text-[#004861] font-semibold py-3 px-8 rounded-lg hover:bg-gray-100 transition-colors inline-flex items-center justify-center gap-2"
            >
              Trabalhe Conosco
            </Link>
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
