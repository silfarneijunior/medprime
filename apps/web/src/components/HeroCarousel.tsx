"use client";

import { useState, useEffect } from 'react';
import { trackWhatsAppClick } from '@/utils/tracking';

const heroSlides = [
  {
    image: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/9c68e4ca-3008-4e8f-b3c5-a999a1ace8a0.webp',
    title: 'Cuidando da sua saúde\n com excelência',
    subtitle: 'Mais de 20 especialidades médicas e exames com preços acessíveis',
  },
  {
    image: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/bebdf849-f4d6-4c32-aea5-cc70b2ab41ac.webp',
    title: 'Exames de laboratório\n confiáveis',
    subtitle: 'Exames laboratoriais completos, diagnóstico por imagem e atendimento humanizado',
  },
  {
    image: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/89ec89c1-a72e-4615-9c01-174c56ba1446.webp',
    title: 'Cuidado que vai além dos exames',
    subtitle: 'Atendimento humanizado em todos os exames de imagem e laboratório',
  },
  {
    image: 'https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/466da88e-fcbc-473a-ad5f-f9daf20b1abb.webp',
    title: 'Exames por imagem de alta precisão',
    subtitle: 'Tecnologia avançada em exames de imagem, laboratório e atendimento humanizado',
  },
];

export default function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  return (
    <div className="relative h-[400px] md:h-[450px] overflow-hidden">
      {heroSlides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <img
            src={slide.image}
            alt={`Hero ${index + 1}`}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#004861]/40 to-[#00A3C8]/40"></div>
        </div>
      ))}

      <div className="relative h-full flex items-center">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className={`w-full lg:max-w-[50%] text-white ${currentSlide === 3 ? 'ml-auto text-right' : ''}`}>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 leading-tight whitespace-pre-line">
              {heroSlides[currentSlide].title}
            </h1>
            <p className="text-lg md:text-xl mb-8 text-white/90">
              {heroSlides[currentSlide].subtitle}
            </p>
            <a
              href="https://wa.me/556239960508?text=Olá,%20vi%20no%20site.%20Gostaria%20de%20agendar%20uma%20consulta."
              target="_blank"
              rel="noopener noreferrer"
              onClick={trackWhatsAppClick}
              className="inline-block bg-[#00A3C8] hover:bg-[#004861] text-white font-semibold px-8 py-3 rounded-lg transition-all transform hover:scale-105 shadow-lg"
            >
              Agende sua consulta
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-1.5">
        {heroSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`h-2 rounded-full transition-all ${
              index === currentSlide
                ? 'bg-white w-5'
                : 'bg-white/50 hover:bg-white/75 w-2'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
