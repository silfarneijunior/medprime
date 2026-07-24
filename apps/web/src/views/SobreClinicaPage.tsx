"use client";

import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from '@/lib/router-shim';
import { ChevronRight, Calendar, Award, Heart, TrendingUp } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function SobreClinicaPage() {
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
        <title>Sobre a Clínica - MedPrime</title>
        <meta name="description" content="Conheça a história da Clínica MedPrime, inaugurada em 2019 com o compromisso de oferecer atendimento médico de qualidade e acessível para toda a família em Goiânia." />
        <meta name="keywords" content="sobre medprime, história clínica, medicina popular, Goiânia, atendimento familiar" />
        <link rel="canonical" href="https://medprime.com.br/sobre-a-clinica" />
      </Helmet>

      <Header />

      {/* Hero Section */}
      <div className="relative h-[300px] bg-gradient-to-r from-[#004861]/90 to-[#00A3C8]/90 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: 'url(https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/60662aee-3911-493c-818a-fd851b34d0a1.jpg)' }}
        />
        <div className="relative container mx-auto px-4 h-full flex flex-col justify-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Sobre a Clínica
          </h1>
          <p className="text-xl text-white/90 max-w-2xl">
            Nossa história de compromisso com a saúde da comunidade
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
            <span className="text-gray-900 font-medium">Sobre a Clínica</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            
            {/* Nossa História */}
            <section className="mb-16">
              <div className="grid lg:grid-cols-2 gap-8 items-center mb-8">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <Calendar className="w-8 h-8 text-[#00A3C8]" />
                    <h2 className="text-3xl font-bold text-[#004861]">Nossa História</h2>
                  </div>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    Inaugurada em <strong>8 de abril de 2019</strong> com o nome Docctor Med Jardim América, nossa clínica nasceu com uma missão clara: ser referência em atendimento médico popular no bairro, cuidando de toda a família com qualidade e acessibilidade.
                  </p>
                  <p className="text-gray-700 leading-relaxed">
                    Desde o início, oferecemos um amplo leque de especialidades: Alergia, Cardiologia, Clínica Geral, Dermatologia, Endocrinologia, Gastroenterologia, Ginecologia, Neurologia, Ortopedia, Pediatria e Psiquiatria.
                  </p>
                </div>
                <div className="order-first lg:order-last">
                  <img 
                    src="https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/988ec1a2-eb8f-4ce3-9835-4b7dc381f4a2.jpg" 
                    alt="Consultório MedPrime" 
                    className="w-full rounded-xl shadow-lg"
                  />
                </div>
              </div>

              <p className="text-gray-700 leading-relaxed mb-4">
                Também contávamos com sala de coleta para exames laboratoriais, processados em parceria com o Laboratório Jarbas Doles, referência em Goiânia fundado pelo renomado médico patologista Dr. Jarbas Doles.
              </p>

              <p className="text-gray-700 leading-relaxed">
                Diversas parcerias foram firmadas com renomados centros de imagem para oferecer serviços de qualidade a preços acessíveis, incluindo exames cardiológicos, raio-x, tomografia, ressonância magnética, endoscopia e colonoscopia.
              </p>
            </section>

            {/* Crescimento */}
            <section className="mb-16">
              <div className="grid lg:grid-cols-2 gap-8 items-center mb-8">
                <div>
                  <img 
                    src="https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/bb783c25-4de9-467b-a66c-8efd7b12ff5c.jpg" 
                    alt="Consultório Médico MedPrime" 
                    className="w-full rounded-xl shadow-lg"
                  />
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <TrendingUp className="w-8 h-8 text-[#00A3C8]" />
                    <h2 className="text-3xl font-bold text-[#004861]">Crescimento e Expansão</h2>
                  </div>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    Nosso crescimento foi rápido e fundamentado em um sólido compromisso de entregar serviços de excelência. Apenas um mês após a inauguração, expandimos os serviços para incluir Geriatria, Otorrinolaringologia, Fisioterapia e Psicologia.
                  </p>
                  <p className="text-gray-700 leading-relaxed">
                    Em julho de 2019, demos mais um passo importante ao adquirir aparelho de ultrassonografia, passando a oferecer diversos exames de imagem: Ecodoppler, Ecocardiograma e Ultrassonografia obstétrica para gestantes.
                  </p>
                </div>
              </div>
            </section>

            {/* Reposicionamento */}
            <section className="mb-16 bg-gradient-to-r from-[#E0F2F7] to-[#F0F9FA] rounded-xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <Award className="w-8 h-8 text-[#00A3C8]" />
                <h2 className="text-3xl font-bold text-[#004861]">Nascimento da MedPrime</h2>
              </div>
              <p className="text-gray-700 leading-relaxed mb-4">
                Em <strong>13 de julho de 2020</strong>, durante o período desafiador da pandemia de Covid-19, realizamos um reposicionamento estratégico que incluiu a mudança de nome fantasia e identidade visual, mantendo o mesmo compromisso e a mesma estrutura societária. Nasceu então a <strong>Clínica MedPrime</strong>.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Ainda em julho de 2020, iniciamos a operação por meio de laboratório próprio, oferecendo mais de 3.000 tipos de exames laboratoriais que auxiliam diariamente diversos médicos a realizarem diagnósticos assertivos para conduzir tratamentos amparados em conhecimento científico.
              </p>
            </section>

            {/* Investimentos */}
            <section className="mb-16">
              <div className="flex items-center gap-3 mb-6">
                <TrendingUp className="w-8 h-8 text-[#00A3C8]" />
                <h2 className="text-3xl font-bold text-[#004861]">Investimentos e Modernização</h2>
              </div>
              
              <div className="space-y-8 mb-8">
                <p className="text-gray-700 leading-relaxed">
                  Novos investimentos foram sendo realizados para expandir os serviços oferecidos e aumentar a capacidade de atendimento, proporcionando maior comodidade aos nossos clientes.
                </p>
                
                {/* Timeline Alternada - Zigue-zague */}
                <div className="relative">
                  {/* Linha central */}
                  <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 bg-[#00A3C8] -ml-0.5"></div>
                  
                  {/* Agosto 2020 - ESQUERDA */}
                  <div className="relative mb-12 md:mb-8">
                    <div className="md:grid md:grid-cols-2 md:gap-8">
                      {/* Conteúdo à esquerda (desktop) */}
                      <div className="md:text-right md:pr-8">
                        <div className="bg-gradient-to-r from-[#E0F2F7] to-white border border-[#00A3C8]/30 rounded-lg p-5 shadow-sm hover:shadow-md transition-shadow">
                          <h3 className="font-bold text-[#004861] text-lg mb-2">Agosto 2020</h3>
                          <p className="text-gray-700">Aquisição de aparelhos de MAPA, Holter e ECG</p>
                        </div>
                      </div>
                      {/* Espaço vazio à direita */}
                      <div className="hidden md:block"></div>
                    </div>
                    {/* Círculo central */}
                    <div className="hidden md:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-[#00A3C8] rounded-full border-4 border-white shadow-lg"></div>
                  </div>
                  
                  {/* Novembro 2020 - DIREITA */}
                  <div className="relative mb-12 md:mb-8">
                    <div className="md:grid md:grid-cols-2 md:gap-8">
                      {/* Espaço vazio à esquerda */}
                      <div className="hidden md:block"></div>
                      {/* Conteúdo à direita */}
                      <div className="md:pl-8">
                        <div className="bg-gradient-to-r from-white to-[#E0F2F7] border border-[#00A3C8]/30 rounded-lg p-5 shadow-sm hover:shadow-md transition-shadow">
                          <h3 className="font-bold text-[#004861] text-lg mb-2">Novembro 2020</h3>
                          <p className="text-gray-700">Esteira moderna para Teste Ergométrico</p>
                        </div>
                      </div>
                    </div>
                    {/* Círculo central */}
                    <div className="hidden md:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-[#00A3C8] rounded-full border-4 border-white shadow-lg"></div>
                  </div>
                  
                  {/* Abril 2021 - ESQUERDA */}
                  <div className="relative mb-12 md:mb-8">
                    <div className="md:grid md:grid-cols-2 md:gap-8">
                      {/* Conteúdo à esquerda */}
                      <div className="md:text-right md:pr-8">
                        <div className="bg-gradient-to-r from-[#E0F2F7] to-white border border-[#00A3C8]/30 rounded-lg p-5 shadow-sm hover:shadow-md transition-shadow">
                          <h3 className="font-bold text-[#004861] text-lg mb-2">Abril 2021</h3>
                          <p className="text-gray-700">Equipamento para Eletroencefalograma (EEG)</p>
                        </div>
                      </div>
                      {/* Espaço vazio à direita */}
                      <div className="hidden md:block"></div>
                    </div>
                    {/* Círculo central */}
                    <div className="hidden md:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-[#00A3C8] rounded-full border-4 border-white shadow-lg"></div>
                  </div>
                  
                  {/* Março 2022 - DIREITA */}
                  <div className="relative mb-12 md:mb-8">
                    <div className="md:grid md:grid-cols-2 md:gap-8">
                      {/* Espaço vazio à esquerda */}
                      <div className="hidden md:block"></div>
                      {/* Conteúdo à direita */}
                      <div className="md:pl-8">
                        <div className="bg-gradient-to-r from-white to-[#E0F2F7] border border-[#00A3C8]/30 rounded-lg p-5 shadow-sm hover:shadow-md transition-shadow">
                          <h3 className="font-bold text-[#004861] text-lg mb-2">Março 2022</h3>
                          <p className="text-gray-700">Segundo aparelho de Ultrassonografia</p>
                        </div>
                      </div>
                    </div>
                    {/* Círculo central */}
                    <div className="hidden md:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-[#00A3C8] rounded-full border-4 border-white shadow-lg"></div>
                  </div>
                  
                  {/* Abril 2022 - ESQUERDA */}
                  <div className="relative">
                    <div className="md:grid md:grid-cols-2 md:gap-8">
                      {/* Conteúdo à esquerda */}
                      <div className="md:text-right md:pr-8">
                        <div className="bg-gradient-to-r from-[#E0F2F7] to-white border border-[#00A3C8]/30 rounded-lg p-5 shadow-sm hover:shadow-md transition-shadow">
                          <h3 className="font-bold text-[#004861] text-lg mb-2">Abril 2022</h3>
                          <p className="text-gray-700">Equipamento para Endoscopia e Colonoscopia nas próprias instalações</p>
                        </div>
                      </div>
                      {/* Espaço vazio à direita */}
                      <div className="hidden md:block"></div>
                    </div>
                    {/* Círculo central */}
                    <div className="hidden md:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-[#00A3C8] rounded-full border-4 border-white shadow-lg"></div>
                  </div>
                </div>
              </div>

              <div className="grid lg:grid-cols-2 gap-8 items-center">
                <div>
                  <p className="text-gray-700 leading-relaxed">
                    Além dos serviços assistenciais, periodicamente promovemos campanhas internas de conscientização, como Janeiro Branco (saúde mental), Setembro Amarelo (prevenção ao suicídio), Outubro Rosa (prevenção ao câncer de mama) e Novembro Azul (prevenção ao câncer de próstata), reforçando nosso compromisso com a saúde integral da comunidade.
                  </p>
                </div>
                <div>
                  <img 
                    src="https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/d5c411ac-2479-46d7-956c-e5a292c60bff.jpg" 
                    alt="Equipe MedPrime" 
                    className="w-full rounded-xl shadow-lg"
                  />
                </div>
              </div>
            </section>

            {/* Presente e Futuro */}
            <section className="mb-16">
              <div className="bg-gradient-to-br from-[#004861] to-[#00A3C8] rounded-xl p-8 md:p-12 text-white">
                <div className="flex items-center gap-3 mb-6">
                  <Heart className="w-10 h-10" />
                  <h2 className="text-3xl font-bold">MedPrime Hoje</h2>
                </div>
                
                <p className="text-white/95 leading-relaxed mb-4 text-lg">
                  Em <strong>8 de abril de 2024</strong>, a Clínica MedPrime completou seu quinto ano de existência, consolidando forte presença institucional e conquistando a confiança de milhares de pessoas pelo atendimento de excelência e resolutivo.
                </p>

                <p className="text-white/95 leading-relaxed mb-4 text-lg">
                  Hoje, a Clínica MedPrime é referência em Goiânia e atende pacientes de diversos estados e regiões que buscam as variadas especialidades oferecidas. Complementam nosso portfólio serviços multidisciplinares nas áreas de Neurologia Pediátrica, Gastropediatria e Pneumopediatria.
                </p>

                <p className="text-white/95 leading-relaxed text-lg">
                  Desde então, temos nos consolidado como referência em excelência no atendimento à comunidade, oferecendo mais de 20 especialidades médicas, consultas e exames, sempre mantendo nosso propósito original: <strong>cuidar de você e de toda sua família com qualidade, dedicação e respeito.</strong>
                </p>
              </div>
            </section>



          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-[#004861] to-[#00A3C8] py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Faça Parte da Nossa História
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Conheça mais sobre nossos valores e a equipe que cuida de você.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              to="/missao-visao-valores"
              className="bg-white text-[#004861] font-semibold py-3 px-8 rounded-lg hover:bg-gray-100 transition-colors inline-flex items-center justify-center gap-2"
            >
              Missão, Visão e Valores
            </Link>
            <Link
              to="/corpo-clinico"
              className="bg-white text-[#004861] font-semibold py-3 px-8 rounded-lg hover:bg-gray-100 transition-colors inline-flex items-center justify-center gap-2"
            >
              Nosso Corpo Clínico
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
