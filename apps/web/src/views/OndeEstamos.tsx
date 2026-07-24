"use client";

import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from '@/lib/router-shim';
import { ChevronRight, MapPin, Navigation, Phone, Clock, Car } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function OndeEstamos() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Coordenadas e endereço
  const latitude = -16.70758;
  const longitude = -49.28315;
  const endereco = 'Av. T-9, nº 2392, Jardim América, Goiânia - GO';
  const cep = '74.255-220';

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

  const openGoogleMaps = () => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`;
    window.open(url, '_blank');
  };

  const openWaze = () => {
    const url = `https://www.waze.com/ul?ll=${latitude},${longitude}&navigate=yes`;
    window.open(url, '_blank');
  };

  return (
    <>
      <Helmet>
        <title>Onde Estamos - MedPrime</title>
        <meta name="description" content="Saiba onde estamos localizados. MedPrime na Av. T-9, 2392, Jardim América, Goiânia - GO. Rotas pelo Google Maps e Waze." />
        <meta name="keywords" content="onde estamos medprime, localização, endereço, mapa, rota, Goiânia, Jardim América" />
        <link rel="canonical" href="https://medprime.com.br/onde-estamos" />
      </Helmet>

      <Header />

      {/* Hero Section */}
      <div className="relative h-[300px] bg-gradient-to-r from-[#004861]/90 to-[#00A3C8]/90 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{ backgroundImage: 'url(https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/443cc065-91e0-47d5-8676-61b2b7143a75.jpg)' }}
        />
        <div className="relative container mx-auto px-4 h-full flex flex-col justify-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Onde Estamos
          </h1>
          <p className="text-xl text-white/90 max-w-2xl">
            Estamos localizados no coração de Goiânia, com fácil acesso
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
            <span className="text-gray-900 font-medium">Onde Estamos</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            
            {/* Informações de Localização */}
            <div className="grid lg:grid-cols-2 gap-12 mb-12">
              {/* Endereço e Botões de Navegação */}
              <div>
                <h2 className="text-3xl font-bold text-[#004861] mb-6">Nossa Localização</h2>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4 p-6 bg-gradient-to-br from-[#004861]/5 to-[#00A3C8]/5 rounded-lg border border-[#00A3C8]/20">
                    <MapPin className="w-6 h-6 text-[#00A3C8] flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-semibold text-[#004861] mb-2">Endereço</h3>
                      <p className="text-gray-700 leading-relaxed">
                        {endereco}
                      </p>
                      <p className="text-gray-600 text-sm mt-1">CEP: {cep}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-6 bg-gradient-to-br from-[#004861]/5 to-[#00A3C8]/5 rounded-lg border border-[#00A3C8]/20">
                    <Clock className="w-6 h-6 text-[#00A3C8] flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-semibold text-[#004861] mb-2">Horário de Atendimento</h3>
                      <p className="text-gray-700">Segunda a Sexta: 7h às 18h</p>
                      <p className="text-gray-700">Sábado: 7h às 12h</p>
                      <p className="text-gray-600 mt-1">Domingo: Fechado</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-6 bg-gradient-to-br from-[#004861]/5 to-[#00A3C8]/5 rounded-lg border border-[#00A3C8]/20">
                    <Phone className="w-6 h-6 text-[#00A3C8] flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-semibold text-[#004861] mb-2">Telefone</h3>
                      <p className="text-gray-700">(62) 3996-0508</p>
                      <a 
                        href="https://wa.me/556239960508?text=Olá,%20vi%20no%20site.%20Gostaria%20de%20agendar%20uma%20consulta."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#00A3C8] hover:text-[#004861] transition-colors text-sm mt-2 inline-block"
                      >
                        Fale conosco pelo WhatsApp
                      </a>
                    </div>
                  </div>

                  {/* Botões de Navegação */}
                  <div className="space-y-4 pt-4">
                    <h3 className="font-semibold text-[#004861] text-lg mb-4">Trace sua rota:</h3>
                    
                    <button
                      onClick={openGoogleMaps}
                      className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-gradient-to-r from-[#004861] to-[#00A3C8] text-white font-semibold rounded-lg hover:shadow-lg hover:scale-[1.02] transition-all duration-300"
                    >
                      <Navigation className="w-5 h-5" />
                      Abrir no Google Maps
                    </button>

                    <button
                      onClick={openWaze}
                      className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-gradient-to-r from-[#00A3C8] to-[#004861] text-white font-semibold rounded-lg hover:shadow-lg hover:scale-[1.02] transition-all duration-300"
                    >
                      <Car className="w-5 h-5" />
                      Navegar com Waze
                    </button>
                  </div>
                </div>
              </div>

              {/* Mapa Embutido */}
              <div>
                <h2 className="text-3xl font-bold text-[#004861] mb-6">Visualize no Mapa</h2>
                <div className="rounded-lg overflow-hidden shadow-lg border border-gray-200">
                  <iframe
                    src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3821.8977894567744!2d${longitude}!3d${latitude}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTbCsDQyJzI3LjMiUyA0OcKwMTYnNTkuMyJX!5e0!3m2!1spt-BR!2sbr!4v1620000000000!5m2!1spt-BR!2sbr`}
                    width="100%"
                    height="500"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Localização MedPrime"
                  />
                </div>
                
                <div className="mt-6 p-4 bg-blue-50 border-l-4 border-[#00A3C8] rounded">
                  <p className="text-sm text-gray-700">
                    <strong className="text-[#004861]">Dica:</strong> Clique nos botões acima para abrir a navegação diretamente no seu aplicativo preferido e visualizar a melhor rota em tempo real.
                  </p>
                </div>
              </div>
            </div>

            {/* Referências de Localização */}
            <div className="mt-16 bg-gradient-to-br from-gray-50 to-white p-8 rounded-lg border border-gray-200">
              <div className="grid md:grid-cols-2 gap-8">
                {/* Pontos de Referência - Coluna Esquerda */}
                <div>
                  <h2 className="text-2xl font-bold text-[#004861] mb-6">Pontos de Referência</h2>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-[#00A3C8] rounded-full mt-2 flex-shrink-0"></div>
                      <p className="text-gray-700">
                        Em frente a agência da <strong>Caixa Econômica Federal (Praça C-220)</strong>
                      </p>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-[#00A3C8] rounded-full mt-2 flex-shrink-0"></div>
                      <p className="text-gray-700">
                        Nas proximidades do <strong>Inove Intelligent Place</strong>
                      </p>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-[#00A3C8] rounded-full mt-2 flex-shrink-0"></div>
                      <p className="text-gray-700">
                        <strong>Cartório João Teixeira - 1º Tabelionato de Notas</strong> e agência Sicredi
                      </p>
                    </div>
                  </div>
                </div>

                {/* Distâncias - Coluna Direita */}
                <div>
                  <h2 className="text-2xl font-bold text-[#004861] mb-6">Distâncias</h2>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-[#00A3C8] rounded-full mt-2 flex-shrink-0"></div>
                      <p className="text-gray-700">
                        A <strong>5 min.</strong> do Goiânia Shopping (1,9 Km)
                      </p>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-[#00A3C8] rounded-full mt-2 flex-shrink-0"></div>
                      <p className="text-gray-700">
                        A <strong>8 min.</strong> do Parque Areião (4 Km)
                      </p>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-[#00A3C8] rounded-full mt-2 flex-shrink-0"></div>
                      <p className="text-gray-700">
                        A <strong>13 min.</strong> do Flamboyant Shopping (6,6 Km)
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 bg-[#00A3C8] text-white p-3 rounded-full shadow-lg hover:bg-[#004861] transition-all duration-300 z-50"
          aria-label="Voltar ao topo"
        >
          <ChevronRight className="w-6 h-6 -rotate-90" />
        </button>
      )}

      <Footer />
    </>
  );
}
