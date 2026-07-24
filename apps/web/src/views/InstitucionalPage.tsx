"use client";

import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from '@/lib/router-shim';
import { ChevronRight, Building2, Target, Users, Briefcase, Mail, MapPin } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { institutionalItems } from '@/data/institutional';

export default function InstitucionalPage() {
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

  const filteredItems = institutionalItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesSearch;
  });

  const getGradientColors = (color: string) => {
    switch (color) {
      case 'blue':
        return 'from-[#004861]/90 to-[#00A3C8]/90';
      case 'teal':
        return 'from-teal-500/90 to-teal-600/90';
      case 'purple':
        return 'from-purple-500/90 to-purple-600/90';
      case 'orange':
        return 'from-orange-500/90 to-orange-600/90';
      case 'green':
        return 'from-green-500/90 to-green-600/90';
      case 'red':
        return 'from-red-500/90 to-red-600/90';
      default:
        return 'from-[#004861]/90 to-[#00A3C8]/90';
    }
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'building':
        return <Building2 className="w-12 h-12" />;
      case 'target':
        return <Target className="w-12 h-12" />;
      case 'users':
        return <Users className="w-12 h-12" />;
      case 'briefcase':
        return <Briefcase className="w-12 h-12" />;
      case 'mail':
        return <Mail className="w-12 h-12" />;
      case 'map-pin':
        return <MapPin className="w-12 h-12" />;
      default:
        return <Building2 className="w-12 h-12" />;
    }
  };

  return (
    <>
      <Helmet>
        <title>Institucional - MedPrime</title>
        <meta name="description" content="Conheça a MedPrime: nossa história, missão, visão, valores, equipe médica e como entrar em contato conosco." />
        <meta name="keywords" content="sobre medprime, clínica Goiânia, missão visão valores, corpo clínico, contato, trabalhe conosco" />
        <link rel="canonical" href="https://medprime.com.br/institucional" />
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
            Institucional
          </h1>
          <p className="text-xl text-white/90 max-w-2xl">
            Conheça a MedPrime e nosso compromisso com sua saúde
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
            <span className="text-gray-900 font-medium">Institucional</span>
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
                placeholder="Buscar informação institucional..."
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
              {filteredItems.length} {filteredItems.length === 1 ? 'item encontrado' : 'itens encontrados'}
            </p>
          </div>
        </div>
      </div>

      {/* Items Grid */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            {filteredItems.map((item, index) => (
              <Link
                key={index}
                to={item.slug}
                className="group relative overflow-hidden rounded-xl shadow-lg cursor-pointer transition-transform hover:scale-105"
              >
                <div className="aspect-[4/3] overflow-hidden relative">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Default Banner - Visible by default */}
                  <div className={`absolute bottom-0 left-0 right-0 bg-gradient-to-t ${getGradientColors(item.color)} to-transparent p-5 h-24 flex items-end`}>
                    <div className="w-full">
                      <h3 className="font-semibold text-white text-lg mb-1">
                        {item.name}
                      </h3>
                    </div>
                  </div>

                  {/* Hover Overlay - Ascending from bottom */}
                  <div className={`absolute bottom-0 left-0 right-0 bg-gradient-to-t ${getGradientColors(item.color)} transition-transform duration-300 translate-y-full group-hover:translate-y-0 flex flex-col justify-end p-6 h-full`}>
                    <div className="text-white mb-4">
                      {getIcon(item.icon)}
                    </div>
                    <h3 className="font-semibold text-white text-xl mb-3">
                      {item.name}
                    </h3>
                    <p className="text-white/90 text-sm mb-6">
                      {item.description}
                    </p>
                    <button className="bg-white text-[#004861] font-semibold py-3 px-4 rounded-lg hover:bg-gray-100 transition-colors text-sm w-full">
                      Saiba mais →
                    </button>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {filteredItems.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">Nenhum item encontrado.</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 bg-gradient-to-r from-[#004861] to-[#00A3C8]">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Pronto para cuidar da sua saúde?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Agende sua consulta e conheça nosso atendimento diferenciado
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://agendaonline.feegow.com/v7/ao/?L=10890"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-[#004861] font-bold py-3 px-8 rounded-lg hover:bg-gray-100 transition-colors inline-flex items-center justify-center gap-2"
            >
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
          className="fixed bottom-8 right-8 w-16 h-16 rounded-full bg-[#00A3C8] text-white flex items-center justify-center shadow-lg hover:bg-[#0891b2] transition-all hover:scale-110 z-50"
          aria-label="Scroll to top"
        >
          <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 15l7-7 7 7" />
          </svg>
        </button>
      )}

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
