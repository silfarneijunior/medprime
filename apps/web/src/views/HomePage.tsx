'use client';

/* eslint-disable @typescript-eslint/no-unused-vars */
import { useState, useEffect, useRef } from 'react';
import 'aos/dist/aos.css';
import AOS from 'aos';
import { Link } from '@/lib/router-shim';
import {
  Shield,
  Heart,
  Stethoscope,
  Sparkles,
  Activity,
  Apple,
  Baby,
  Users,
  Flower2,
  ShieldAlert,
  Brain,
  Ribbon,
  Salad,
  SmilePlus,
  Eye,
  Bone,
  Ear,
  Wind,
  CloudSun,
  MessageCircleHeart,
  BrainCircuit,
  Hand,
  Droplets,
  ChevronRight,
} from 'lucide-react';
import Header from '../components/Header';
import HeroCarousel from '../components/HeroCarousel';
import Features from '../components/Features';
import { specialties, examTypes } from '../data/specialties';
import { trackWhatsAppClick } from '@/utils/tracking';

declare global {
  interface Window {
    trackTelefoneConversion?: () => void;
    trackAgendamentoConversion?: (url: string) => boolean;
  }
}

const handleTelefoneClick = () => {
  if (window.trackTelefoneConversion) {
    window.trackTelefoneConversion();
  }
};

export default function HomePage() {
  const [currentPage, setCurrentPage] = useState(0);
  const [hoveredSpecialty, setHoveredSpecialty] = useState<(typeof specialties)[0] | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedExamCategory, setSelectedExamCategory] = useState<string>('Todos');
  const [statsAnimated, setStatsAnimated] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [showCookieBanner, setShowCookieBanner] = useState(true);
  const [counters, setCounters] = useState({
    patients: 0,
    professionals: 0,
    offices: 0,
    exams: 0,
  });
  const statsRef = useRef<HTMLDivElement>(null);

  // Initialize AOS
  useEffect(() => {
    AOS.init({
      once: true,
      disable: false,
    });
  }, []);

  // Scroll to top functionality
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

  // Scroll reveal effect for images (fade in up)
  useEffect(() => {
    const revealElements = document.querySelectorAll('[data-scroll-reveal]');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const element = entry.target as HTMLElement;
            element.classList.remove('opacity-0', 'translate-y-12');
            element.classList.add('opacity-100', 'translate-y-0');
          } else {
            // Reset animation when scrolling back up
            const element = entry.target as HTMLElement;
            element.classList.remove('opacity-100', 'translate-y-0');
            element.classList.add('opacity-0', 'translate-y-12');
          }
        });
      },
      {
        threshold: 0.1,
      }
    );

    revealElements.forEach((element) => observer.observe(element));

    return () => {
      revealElements.forEach((element) => observer.unobserve(element));
    };
  }, []);

  // Detect screen size for responsive items per page
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 1024);

  useEffect(() => {
    const handleResize = () => {
      const newIsDesktop = window.innerWidth >= 1024;
      if (newIsDesktop !== isDesktop) {
        setIsDesktop(newIsDesktop);
        setCurrentPage(0); // Reset to first page when switching between mobile/desktop
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isDesktop]);

  const itemsPerPage = isDesktop ? 3 : 2;
  const filteredSpecialties = specialties.filter((s) => {
    const query = searchQuery.toLowerCase();
    return s.name.toLowerCase().includes(query) || s.description.toLowerCase().includes(query);
  });
  const totalPages = Math.ceil(filteredSpecialties.length / itemsPerPage);
  const currentSpecialties = filteredSpecialties.slice(
    currentPage * itemsPerPage,
    (currentPage + 1) * itemsPerPage
  );

  // Filter exams by category
  const filteredExams =
    selectedExamCategory === 'Todos'
      ? examTypes
      : examTypes.filter((exam) => exam.category === selectedExamCategory);

  // Animate counters when section comes into view
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !statsAnimated) {
          setStatsAnimated(true);

          const targets = {
            patients: 86481,
            professionals: 42,
            offices: 8,
            exams: 114840,
          };

          const duration = 2000; // 2 seconds
          const steps = 60;
          const interval = duration / steps;

          let currentStep = 0;
          const timer = setInterval(() => {
            currentStep++;
            const progress = currentStep / steps;

            setCounters({
              patients: Math.floor(targets.patients * progress),
              professionals: Math.floor(targets.professionals * progress),
              offices: Math.floor(targets.offices * progress),
              exams: Math.floor(targets.exams * progress),
            });

            if (currentStep >= steps) {
              clearInterval(timer);
              setCounters(targets);
            }
          }, interval);
        }
      },
      { threshold: 0.3 }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => observer.disconnect();
  }, [statsAnimated]);

  return (
    <>
      <div className="min-h-screen bg-gray-50">
        <Header />
        <HeroCarousel />
        <Features />

        {/* Sobre Section */}
        <section className="py-16 bg-background relative overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage:
                'url(https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/020fee80-5546-4efd-b622-d537836cb254.jpg)',
              backgroundAttachment: 'fixed',
              opacity: 0.03,
            }}
          />
          <div className="container mx-auto px-2 md:px-3 lg:px-4 max-w-7xl relative">
            <div className="flex flex-col lg:flex-row items-start gap-8">
              {/* Left Content */}
              <div className="flex-1 lg:flex-[0.5] flex flex-col items-start">
                {/* Title and content wrapper for alignment */}
                <div className="w-full">
                  {/* Title */}
                  <p
                    className="text-[12px] font-bold text-[#00A3C8] tracking-wide mb-4 opacity-0 translate-y-12 transition-all duration-700"
                    data-scroll-reveal="bemvindo-title"
                  >
                    CLÍNICA MEDPRIME
                  </p>

                  {/* Divider */}
                  <div
                    className="w-[48px] h-[3px] bg-[#00A3C8] mb-6 opacity-0 translate-y-12 transition-all duration-700"
                    data-scroll-reveal="bemvindo-divider"
                  ></div>

                  {/* Paragraphs */}
                  <div
                    className="space-y-4 mb-8 opacity-0 translate-y-12 transition-all duration-700"
                    data-scroll-reveal="bemvindo-text"
                  >
                    <p className="text-[16px] text-muted-foreground leading-[1.8]">
                      Somos uma clínica médica completa, dedicada a oferecer cuidado integral à sua
                      saúde e à da sua família. Com{' '}
                      <strong>mais de 20 especialidades médicas</strong> e uma ampla gama de exames
                      diagnósticos disponíveis em um só lugar, garantimos praticidade, agilidade e
                      conforto em cada etapa do seu atendimento.
                    </p>
                    <p className="text-[16px] text-muted-foreground leading-[1.8]">
                      Contamos com{' '}
                      <strong>profissionais altamente qualificados e atendimento humanizado</strong>{' '}
                      que coloca o seu bem-estar no centro de tudo. Na MedPrime, você encontra muito
                      mais do que medicina — encontra cuidado de verdade.
                    </p>
                  </div>
                </div>

                {/* CTA Button */}
                <a
                  href="https://wa.me/556239960508?text=Olá,%20vi%20no%20site.%20Gostaria%20de%20agendar%20uma%20consulta."
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={trackWhatsAppClick}
                  className="inline-block bg-[#00A3C8] hover:bg-[#004861] text-white font-semibold px-8 py-3 rounded-lg transition-all transform hover:scale-105 shadow-lg opacity-0 translate-y-12 duration-700"
                  data-scroll-reveal="bemvindo-cta"
                >
                  Agende sua consulta
                </a>
              </div>

              {/* Right Image - Aligned with bottom of metrics cards */}
              <div className="flex-1 lg:flex-[0.5] w-full lg:self-end">
                <img
                  src="https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/020fee80-5546-4efd-b622-d537836cb254.jpg"
                  alt="Bem-vindo à MedPrime"
                  className="w-full h-[420px] object-cover rounded-2xl shadow-xl transition-all duration-1000 hover:brightness-110 hover:shadow-2xl opacity-0 translate-y-12 lg:mb-8"
                  data-scroll-reveal="bemvindo"
                  style={{
                    filter: 'brightness(1)',
                  }}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Como Funciona Section */}
        <section className="relative py-16 bg-gradient-to-b from-[#E8F4F8] to-white">
          {/* Content */}
          <div className="relative container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
            {/* Header */}
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-[#00A3C8] mb-4">Como Funciona</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Seu atendimento simplificado em 4 passos
              </p>
            </div>

            {/* Steps */}
            <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Step 1 */}
              <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex flex-row items-center justify-center gap-4 mb-4">
                  <div className="text-6xl font-bold text-[#00A3C8]/20">1</div>
                  <div className="flex-shrink-0 w-16 h-16 bg-[#E0F2F7] rounded-2xl flex items-center justify-center">
                    <svg className="w-9 h-9 text-[#00A3C8]" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zM9 14H7v-2h2v2zm4 0h-2v-2h2v2zm4 0h-2v-2h2v2zm-8 4H7v-2h2v2zm4 0h-2v-2h2v2zm4 0h-2v-2h2v2z" />
                    </svg>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-[#00A3C8] mb-3 text-center">Agendamento</h3>
                <p className="text-gray-600 text-sm leading-relaxed text-justify">
                  Agende uma consulta médica ou exame pelo telefone, site ou Whatsapp.
                </p>
              </div>

              {/* Arrow 1 */}
              <div className="hidden lg:flex absolute left-[23.5%] top-1/2 -translate-y-1/2 z-10">
                <svg
                  className="w-8 h-8 text-[#00A3C8]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 7l5 5m0 0l-5 5m5-5H6"
                  />
                </svg>
              </div>

              {/* Step 2 */}
              <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex flex-row items-center justify-center gap-4 mb-4">
                  <div className="text-6xl font-bold text-[#00A3C8]/20">2</div>
                  <div className="flex-shrink-0 w-16 h-16 bg-[#E0F2F7] rounded-2xl flex items-center justify-center">
                    <svg className="w-9 h-9 text-[#00A3C8]" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                    </svg>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-[#00A3C8] mb-3 text-center">Check-in</h3>
                <p className="text-gray-600 text-sm leading-relaxed text-justify">
                  No dia da consulta, você realiza o check-in na recepção, onde são confirmados seus
                  dados.
                </p>
              </div>

              {/* Arrow 2 */}
              <div className="hidden lg:flex absolute left-[48.5%] top-1/2 -translate-y-1/2 z-10">
                <svg
                  className="w-8 h-8 text-[#00A3C8]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 7l5 5m0 0l-5 5m5-5H6"
                  />
                </svg>
              </div>

              {/* Step 3 */}
              <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex flex-row items-center justify-center gap-4 mb-4">
                  <div className="text-6xl font-bold text-[#00A3C8]/20">3</div>
                  <div className="flex-shrink-0 w-16 h-16 bg-[#E0F2F7] rounded-2xl flex items-center justify-center">
                    <svg className="w-9 h-9 text-[#00A3C8]" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20 6h-2.18c.11-.31.18-.65.18-1 0-1.66-1.34-3-3-3-1.05 0-1.96.54-2.5 1.35l-.5.67-.5-.68C10.96 2.54 10.05 2 9 2 7.34 2 6 3.34 6 5c0 .35.07.69.18 1H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-5-2c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zM9 4c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm11 15H4v-2h16v2zm0-5H4V8h5.08L7 10.83 8.62 12 11 8.76l1-1.36 1 1.36L15.38 12 17 10.83 14.92 8H20v6z" />
                    </svg>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-[#00A3C8] mb-3 text-center">Atendimento</h3>
                <p className="text-gray-600 text-sm leading-relaxed text-justify">
                  Você será atendido(a) de acordo com a especialidade solicitada.
                </p>
              </div>

              {/* Arrow 3 */}
              <div className="hidden lg:flex absolute left-[73.5%] top-1/2 -translate-y-1/2 z-10">
                <svg
                  className="w-8 h-8 text-[#00A3C8]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 7l5 5m0 0l-5 5m5-5H6"
                  />
                </svg>
              </div>

              {/* Step 4 */}
              <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex flex-row items-center justify-center gap-4 mb-4">
                  <div className="text-6xl font-bold text-[#00A3C8]/20">4</div>
                  <div className="flex-shrink-0 w-16 h-16 bg-[#E0F2F7] rounded-2xl flex items-center justify-center">
                    <svg className="w-9 h-9 text-[#00A3C8]" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                    </svg>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-[#00A3C8] mb-3 text-center">Pós-consulta</h3>
                <p className="text-gray-600 text-sm leading-relaxed text-justify">
                  Agende os exames solicitados e o seu retorno, para conclusão diagnóstica e
                  orientações finais.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Especialidades Section */}
        <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
          <div className="container mx-auto px-3 md:px-4 lg:px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-[hsl(var(--medical-primary))] mb-4">
                Nossas Especialidades
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Contamos com profissionais altamente qualificados em diversas áreas da medicina
              </p>
            </div>

            <div className="flex flex-col lg:flex-row gap-8 lg:items-stretch">
              {/* Left Side - Search Box (1/3) */}
              <div className="lg:w-1/3 flex">
                <div className="bg-gradient-to-br from-[#004861] to-[#00648B] rounded-xl shadow-lg p-6 border-2 border-[#004861]/30 flex flex-col w-full">
                  <div className="mb-6">
                    <label
                      htmlFor="specialty-search"
                      className="block text-sm font-semibold text-white mb-3"
                    >
                      Buscar Especialidade
                    </label>
                    <div className="relative">
                      <input
                        id="specialty-search"
                        type="text"
                        value={searchQuery}
                        onChange={(e) => {
                          setSearchQuery(e.target.value);
                          setCurrentPage(0);
                        }}
                        placeholder="Pesquise por especialidade, condição, tratamento ou sintoma."
                        className="w-full px-4 py-3 pr-10 border-2 border-[#00A3C8] rounded-lg focus:ring-2 focus:ring-white focus:border-white bg-white text-gray-900 placeholder-gray-500"
                      />
                      <svg
                        className="absolute right-3 top-3.5 w-5 h-5 text-[#004861]"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                        />
                      </svg>
                    </div>
                    {searchQuery && (
                      <p className="text-xs text-white/80 mt-2">
                        {filteredSpecialties.length} resultado
                        {filteredSpecialties.length !== 1 ? 's' : ''} encontrado
                        {filteredSpecialties.length !== 1 ? 's' : ''}
                      </p>
                    )}
                  </div>

                  {/* Specialty Info Display Area */}
                  {hoveredSpecialty ? (
                    <div className="border-t border-white/20 pt-6 flex-grow">
                      <div className="animate-fadeIn">
                        <div className="flex items-start gap-3 mb-3">
                          <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                            {hoveredSpecialty.name === 'Alergia e Imunologia' ? (
                              <Shield className="w-6 h-6 text-white" />
                            ) : hoveredSpecialty.name === 'Cardiologia' ? (
                              <Heart className="w-6 h-6 text-white" />
                            ) : hoveredSpecialty.name === 'Clínica Geral' ? (
                              <Stethoscope className="w-6 h-6 text-white" />
                            ) : hoveredSpecialty.name === 'Dermatologia' ? (
                              <Sparkles className="w-6 h-6 text-white" />
                            ) : hoveredSpecialty.name === 'Endocrinologia' ? (
                              <Activity className="w-6 h-6 text-white" />
                            ) : hoveredSpecialty.name === 'Gastroenterologia' ? (
                              <Apple className="w-6 h-6 text-white" />
                            ) : hoveredSpecialty.name === 'Gastropediatria' ? (
                              <Baby className="w-6 h-6 text-white" />
                            ) : hoveredSpecialty.name === 'Geriatria' ? (
                              <Users className="w-6 h-6 text-white" />
                            ) : hoveredSpecialty.name === 'Ginecologia' ? (
                              <Flower2 className="w-6 h-6 text-white" />
                            ) : hoveredSpecialty.name === 'Infectologia' ? (
                              <ShieldAlert className="w-6 h-6 text-white" />
                            ) : hoveredSpecialty.name === 'Neurologia' ? (
                              <Brain className="w-6 h-6 text-white" />
                            ) : hoveredSpecialty.name === 'Neuropediatria' ? (
                              <Ribbon className="w-6 h-6 text-white" />
                            ) : hoveredSpecialty.name === 'Nutrologia' ? (
                              <Salad className="w-6 h-6 text-white" />
                            ) : hoveredSpecialty.name === 'Obstetrícia' ? (
                              <SmilePlus className="w-6 h-6 text-white" />
                            ) : hoveredSpecialty.name === 'Oftalmologia' ? (
                              <Eye className="w-6 h-6 text-white" />
                            ) : hoveredSpecialty.name === 'Ortopedia e Traumatologia' ? (
                              <Bone className="w-6 h-6 text-white" />
                            ) : hoveredSpecialty.name === 'Otorrinolaringologia' ? (
                              <Ear className="w-6 h-6 text-white" />
                            ) : hoveredSpecialty.name === 'Pediatria' ? (
                              <Baby className="w-6 h-6 text-white" />
                            ) : hoveredSpecialty.name === 'Pneumologia' ? (
                              <Wind className="w-6 h-6 text-white" />
                            ) : hoveredSpecialty.name === 'Pneumopediatria' ? (
                              <CloudSun className="w-6 h-6 text-white" />
                            ) : hoveredSpecialty.name === 'Psicologia' ? (
                              <MessageCircleHeart className="w-6 h-6 text-white" />
                            ) : hoveredSpecialty.name === 'Psiquiatria' ? (
                              <BrainCircuit className="w-6 h-6 text-white" />
                            ) : hoveredSpecialty.name === 'Reumatologia' ? (
                              <Hand className="w-6 h-6 text-white" />
                            ) : hoveredSpecialty.name === 'Urologia' ? (
                              <Droplets className="w-6 h-6 text-white" />
                            ) : (
                              <Stethoscope className="w-6 h-6 text-white" />
                            )}
                          </div>
                          <h3 className="font-bold text-lg text-white mt-1">
                            {hoveredSpecialty.name}
                          </h3>
                        </div>
                        <p className="text-white/90 text-sm leading-relaxed text-justify">
                          {hoveredSpecialty.description}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="border-t border-white/20 pt-6 flex-grow flex items-center justify-center">
                      <div className="text-center px-4">
                        <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-4">
                          <svg
                            className="w-8 h-8 text-white/60"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                            />
                          </svg>
                        </div>
                        <p className="text-white/70 text-sm leading-relaxed">
                          Passe o mouse sobre o card para mais detalhes
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Right Side - Specialty Cards with Navigation Arrows (2/3) */}
              <div className="lg:w-2/3 relative">
                {/* Cards Grid */}
                <div className="w-full">
                  <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
                    {currentSpecialties.map((specialty, index) => {
                      const SpecialtyCard = (
                        <div
                          className="group relative overflow-hidden rounded-xl shadow-lg cursor-pointer transition-transform hover:scale-105"
                          onMouseEnter={() => setHoveredSpecialty(specialty)}
                          onMouseLeave={() => setHoveredSpecialty(null)}
                        >
                          {/* Image Background */}
                          <div className="aspect-[3/5] md:aspect-[3/5] overflow-hidden">
                            <img
                              src={specialty.image}
                              alt={specialty.name}
                              className="w-full h-full object-cover"
                            />
                          </div>

                          {/* Blue Banner with Specialty Name - Hidden on Hover */}
                          <div className="absolute bottom-0 left-0 right-0 bg-[#00A3C8] py-3 px-3 z-10 group-hover:opacity-0 transition-opacity duration-300">
                            <h3 className="font-medium text-white text-center text-sm">
                              {specialty.name}
                            </h3>
                          </div>

                          {/* Hover Overlay - Ascending from bottom */}
                          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#00A3C8]/95 via-[#00A3C8]/90 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex flex-col justify-end p-5 h-full">
                            <h3 className="font-semibold text-white text-base mb-3">
                              {specialty.name}
                            </h3>
                            <p className="text-white/90 text-sm mb-4 line-clamp-3">
                              {specialty.description}
                            </p>
                            <button className="bg-white text-[#00A3C8] font-semibold py-2 px-4 rounded-lg hover:bg-gray-100 transition-colors text-sm w-full">
                              Saiba mais →
                            </button>
                          </div>
                        </div>
                      );

                      return specialty.slug ? (
                        <Link key={index} to={`/especialidades/${specialty.slug}`}>
                          {SpecialtyCard}
                        </Link>
                      ) : (
                        <div key={index}>{SpecialtyCard}</div>
                      );
                    })}
                  </div>
                </div>

                {/* Left Arrow - Positioned over cards */}
                <button
                  onClick={() => setCurrentPage(Math.max(0, currentPage - 1))}
                  disabled={currentPage === 0}
                  className="absolute left-2 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full flex items-center justify-center disabled:opacity-30 disabled:cursor-not-allowed hover:shadow-xl transition-all bg-white/90 backdrop-blur-sm shadow-lg z-20"
                >
                  <svg
                    className="w-6 h-6 text-[#00A3C8]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 19l-7-7 7-7"
                    />
                  </svg>
                </button>

                {/* Right Arrow - Positioned over cards */}
                <button
                  onClick={() => setCurrentPage(Math.min(totalPages - 1, currentPage + 1))}
                  disabled={currentPage === totalPages - 1}
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full flex items-center justify-center disabled:opacity-30 disabled:cursor-not-allowed hover:shadow-xl transition-all bg-white/90 backdrop-blur-sm shadow-lg z-20"
                >
                  <svg
                    className="w-6 h-6 text-[#00A3C8]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Exames Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-3 md:px-4 lg:px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-[hsl(var(--medical-primary))] mb-4">
                Exames e Diagnósticos
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Equipamentos modernos e resultados rápidos para cuidar da sua saúde
              </p>
            </div>

            {/* Category Filters */}
            <div className="flex flex-wrap justify-center gap-3 mb-10">
              <button
                onClick={() => setSelectedExamCategory('Todos')}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  selectedExamCategory === 'Todos'
                    ? 'bg-[#00A3C8] text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Todos
              </button>
              <button
                onClick={() => setSelectedExamCategory('Laboratório')}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  selectedExamCategory === 'Laboratório'
                    ? 'bg-[#00A3C8] text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Laboratório
              </button>
              <button
                onClick={() => setSelectedExamCategory('Imagem')}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  selectedExamCategory === 'Imagem'
                    ? 'bg-[#00A3C8] text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Imagem
              </button>
              <button
                onClick={() => setSelectedExamCategory('Cardiológico')}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  selectedExamCategory === 'Cardiológico'
                    ? 'bg-[#00A3C8] text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Cardiológico
              </button>
              <button
                onClick={() => setSelectedExamCategory('Neurológico')}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  selectedExamCategory === 'Neurológico'
                    ? 'bg-[#00A3C8] text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Neurológico
              </button>
              <button
                onClick={() => setSelectedExamCategory('Mulher')}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  selectedExamCategory === 'Mulher'
                    ? 'bg-[#00A3C8] text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Exames da Mulher
              </button>
              <button
                onClick={() => setSelectedExamCategory('Toxicológico')}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  selectedExamCategory === 'Toxicológico'
                    ? 'bg-[#00A3C8] text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Toxicológico
              </button>
              <button
                onClick={() => setSelectedExamCategory('Gastro')}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  selectedExamCategory === 'Gastro'
                    ? 'bg-[#00A3C8] text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Endoscopia e Colonoscopia
              </button>
            </div>

            {/* Exam Cards */}
            <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
              {filteredExams.map((exam, index) => (
                <Link
                  key={index}
                  to={exam.slug}
                  className="group relative overflow-hidden rounded-xl shadow-lg cursor-pointer transition-transform hover:scale-105"
                >
                  {/* Popular Badge */}
                  {exam.popular && (
                    <div className="absolute top-3 right-3 bg-[#FF6B35] text-white text-xs font-bold px-3 py-1 rounded-full z-20 shadow-md">
                      Mais solicitado
                    </div>
                  )}

                  {/* Square Image */}
                  <div className="aspect-square overflow-hidden relative">
                    <img src={exam.image} alt={exam.title} className="w-full h-full object-cover" />

                    {/* Blue Banner with Title - Hidden on Hover */}
                    <div className="absolute bottom-0 left-0 right-0 bg-[#00A3C8] py-3 px-3 z-10 group-hover:opacity-0 transition-opacity duration-300">
                      <h3 className="font-medium text-white text-center text-sm">{exam.title}</h3>
                    </div>

                    {/* Hover Overlay - Ascending from bottom */}
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#00A3C8]/95 via-[#00A3C8]/90 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex flex-col justify-end p-5 h-full">
                      <h3 className="font-semibold text-white text-base mb-3">{exam.title}</h3>
                      <p className="text-white/90 text-sm mb-4">{exam.description}</p>
                      <button className="bg-white text-[#00A3C8] font-semibold py-2 px-4 rounded-lg hover:bg-gray-100 transition-colors text-sm w-full">
                        Saiba mais →
                      </button>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Institucional Section */}
        <section className="relative py-16 overflow-hidden text-white">
          {/* Background Image */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage:
                'url(https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/020fee80-5546-4efd-b622-d537836cb254.jpg)',
              backgroundAttachment: 'fixed',
            }}
          />
          {/* Blue Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#004861]/90 to-[#00A3C8]/80" />
          <div className="container mx-auto px-3 md:px-4 lg:px-6 relative text-white">
            <div className="flex flex-col lg:flex-row items-center gap-12">
              {/* Text Content - Left */}
              <div className="flex-1">
                <h2
                  className="text-3xl md:text-4xl font-bold mb-6 opacity-0 translate-y-12 transition-all duration-700"
                  data-scroll-reveal="missao-title"
                >
                  Nossa Missão
                </h2>
                <p
                  className="text-xl italic mb-6 text-white/95 opacity-0 translate-y-12 transition-all duration-700"
                  data-scroll-reveal="missao-quote"
                >
                  "Promover a melhoria da qualidade de vida das pessoas oferecendo uma melhor
                  experiência em serviços de saúde."
                </p>
                <p
                  className="text-lg leading-relaxed text-white/90 opacity-0 translate-y-12 transition-all duration-700"
                  data-scroll-reveal="missao-text"
                >
                  Há mais de 6 anos no mercado, somos uma clínica particular dedicados em oferecer
                  serviços médicos especializados e exames de qualidade e precisão, para o
                  diagnóstico e tratamento de pacientes de todas as idades.
                </p>
              </div>

              {/* YouTube Video - Right */}
              <div
                className="flex-1 w-full max-w-2xl opacity-0 translate-y-12 transition-all duration-700"
                data-scroll-reveal="missao-video"
              >
                <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
                  <iframe
                    className="absolute top-0 left-0 w-full h-full rounded-xl shadow-2xl"
                    src="https://www.youtube.com/embed/7nNFBrneuig"
                    title="MedPrime Institucional"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Statistics Section */}
        <section ref={statsRef} className="py-16 bg-[#E8F2F7]">
          <div className="container mx-auto px-3 md:px-4 lg:px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
              {/* Stat 1 */}
              <div className="text-center group">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#00A3C8] to-[#0891b2] flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <svg
                    className="w-10 h-10 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                    />
                  </svg>
                </div>
                <div className="text-4xl font-bold text-[#00A3C8] mb-2">
                  +{counters.patients.toLocaleString('pt-BR')}
                </div>
                <p className="text-gray-600 font-medium">Pacientes Atendidos</p>
              </div>

              {/* Stat 2 */}
              <div className="text-center group">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#00A3C8] to-[#0891b2] flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <svg
                    className="w-10 h-10 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                  </svg>
                </div>
                <div className="text-4xl font-bold text-[#00A3C8] mb-2">
                  {counters.professionals}
                </div>
                <p className="text-gray-600 font-medium">Profissionais de Saúde</p>
              </div>

              {/* Stat 3 */}
              <div className="text-center group">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#00A3C8] to-[#0891b2] flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <svg
                    className="w-10 h-10 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                    />
                  </svg>
                </div>
                <div className="text-4xl font-bold text-[#00A3C8] mb-2">{counters.offices}</div>
                <p className="text-gray-600 font-medium">Consultórios Médicos</p>
              </div>

              {/* Stat 4 */}
              <div className="text-center group">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#00A3C8] to-[#0891b2] flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <svg
                    className="w-10 h-10 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
                    />
                  </svg>
                </div>
                <div className="text-4xl font-bold text-[#00A3C8] mb-2">
                  +{counters.exams.toLocaleString('pt-BR')}
                </div>
                <p className="text-gray-600 font-medium">Exames Realizados</p>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-3 md:px-4 lg:px-6">
            <div className="text-center mb-12">
              <h2
                className="text-3xl md:text-4xl font-bold text-[hsl(var(--medical-primary))] mb-4 opacity-0 translate-y-12 transition-all duration-700"
                data-scroll-reveal="testimonials-title"
              >
                O que dizem nossos pacientes
              </h2>
              <p
                className="text-lg text-gray-600 mb-6 opacity-0 translate-y-12 transition-all duration-700"
                data-scroll-reveal="testimonials-subtitle"
              >
                Avaliações reais de quem confia na Clínica MedPrime para cuidar da sua saúde
              </p>

              {/* Google Reviews Badge */}
              <div
                className="flex items-center justify-center gap-2 text-gray-700 opacity-0 translate-y-12 transition-all duration-700"
                data-scroll-reveal="testimonials-badge"
              >
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                  <path
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    fill="#4285F4"
                  />
                  <path
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    fill="#34A853"
                  />
                  <path
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    fill="#FBBC05"
                  />
                  <path
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    fill="#EA4335"
                  />
                </svg>
                <span className="font-semibold">Avaliações Google</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto items-stretch">
              {/* Testimonial 1 */}
              <div
                className="bg-gray-50 rounded-xl shadow-md p-8 hover:shadow-lg flex flex-col opacity-0 translate-y-12 transition-all duration-700"
                data-scroll-reveal="testimonial-1"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        className="w-5 h-5 text-yellow-400"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      fill="#4285F4"
                    />
                    <path
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      fill="#34A853"
                    />
                    <path
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                      fill="#FBBC05"
                    />
                    <path
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                      fill="#EA4335"
                    />
                  </svg>
                </div>
                <p className="text-gray-700 mb-6 leading-relaxed flex-grow">
                  "Fiz consultas com Dr. Guilherme Melo e uma ENMG com o Dr. Diego. Sempre muito bem
                  atendido e acolhido, tanto na recepção quanto nas consultas. Excelente
                  atendimento."
                </p>
                <div className="border-t pt-4 mt-auto">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#00A3C8] to-[#004861] flex items-center justify-center flex-shrink-0">
                      <span className="text-white font-bold text-sm">RM</span>
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">Rodrigo Motta</p>
                      <p className="text-sm text-gray-600">Consulta Neurologia</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Testimonial 2 */}
              <div
                className="bg-gray-50 rounded-xl shadow-md p-8 hover:shadow-lg flex flex-col opacity-0 translate-y-12 transition-all duration-700"
                data-scroll-reveal="testimonial-2"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        className="w-5 h-5 text-yellow-400"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      fill="#4285F4"
                    />
                    <path
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      fill="#34A853"
                    />
                    <path
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                      fill="#FBBC05"
                    />
                    <path
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                      fill="#EA4335"
                    />
                  </svg>
                </div>
                <p className="text-gray-700 mb-6 leading-relaxed flex-grow">
                  "Bem localizado, o lugar oferece diversas especialidades. Bom atendimento, além de
                  ser rápido e detalhado. Os exames saem no prazo de 3 dias no máximo."
                </p>
                <div className="border-t pt-4 mt-auto">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#FF6B35] to-[#F7931E] flex items-center justify-center flex-shrink-0">
                      <span className="text-white font-bold text-sm">JM</span>
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">Jhony Martins</p>
                      <p className="text-sm text-gray-600">Exames Laboratoriais</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Testimonial 3 */}
              <div
                className="bg-gray-50 rounded-xl shadow-md p-8 hover:shadow-lg flex flex-col opacity-0 translate-y-12 transition-all duration-700"
                data-scroll-reveal="testimonial-3"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        className="w-5 h-5 text-yellow-400"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      fill="#4285F4"
                    />
                    <path
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      fill="#34A853"
                    />
                    <path
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                      fill="#FBBC05"
                    />
                    <path
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                      fill="#EA4335"
                    />
                  </svg>
                </div>
                <p className="text-gray-700 mb-6 leading-relaxed flex-grow">
                  "Minha filha foi atendida pelo o Dr° Erick Nunes, fiquei muito feliz com a
                  consulta pela primeira vez fui ouvida de verdade, me senti acolhida, recomendo de
                  todo meu coração! A recepção também muito fofa."
                </p>
                <div className="border-t pt-4 mt-auto">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#9333EA] to-[#C084FC] flex items-center justify-center flex-shrink-0">
                      <span className="text-white font-bold text-sm">AS</span>
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">Ávylla Santtos</p>
                      <p className="text-sm text-gray-600">Neurologia Pediátrica</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Cuidar da Saúde Section */}
        <section className="relative py-16 overflow-hidden">
          {/* Background Image */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage:
                'url(https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/152dd7d8-efb1-430c-9c64-3abcffcf5a44.jpg)',
              backgroundAttachment: 'fixed',
            }}
          />
          {/* Blue Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#004861]/85 to-[#00A3C8]/75" />
          <div className="container mx-auto px-3 md:px-4 lg:px-6 relative">
            <div className="flex flex-col lg:flex-row items-center gap-12">
              {/* Text Content */}
              <div className="flex-1 text-white">
                <h2
                  className="text-3xl md:text-4xl font-bold mb-6 opacity-0 translate-y-12 transition-all duration-700"
                  data-scroll-reveal="cuidar-title-2"
                >
                  Cuidar da saúde não precisa ser difícil nem caro
                </h2>
                <p
                  className="text-lg leading-relaxed mb-6 opacity-0 translate-y-12 transition-all duration-700"
                  data-scroll-reveal="cuidar-subtitle-2"
                >
                  Sabemos que tempo é um recurso escasso e precioso, e que você não tem tempo a
                  perder!
                </p>

                <div
                  className="space-y-4 opacity-0 translate-y-12 transition-all duration-700"
                  data-scroll-reveal="cuidar-features-2"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0 mt-1">
                      <svg
                        className="w-4 h-4 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                    <p className="text-lg">
                      <strong>Sem filas nem burocracias!</strong> Agendamento rápido e facilitado!
                    </p>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0 mt-1">
                      <svg
                        className="w-4 h-4 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                    <p className="text-lg">
                      <strong>Tudo em um só lugar!</strong> Consultas e exames em ambiente agradável
                      e confortável.
                    </p>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0 mt-1">
                      <svg
                        className="w-4 h-4 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                    <p className="text-lg">
                      <strong>Precisa de exames?</strong> Parcelamento até 6x sem juros no cartão!
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Image */}
              <div className="flex-1 hidden lg:flex justify-end">
                <img
                  src="https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/152dd7d8-efb1-430c-9c64-3abcffcf5a44.jpg"
                  alt="Mulher cuidando da saúde"
                  className="w-full max-w-sm h-[420px] object-cover rounded-2xl shadow-2xl opacity-90"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Contato Section */}
        <section id="contato" className="py-16 bg-gradient-to-b from-gray-50 to-gray-100">
          <div className="container mx-auto px-3 md:px-4 lg:px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-[hsl(var(--medical-primary))] mb-4">
                Entre em Contato
              </h2>
              <p className="text-lg text-gray-600">Estamos prontos para atender você</p>
            </div>

            {/* Facility Images */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto mb-12">
              <div className="relative overflow-hidden rounded-xl shadow-lg group">
                <img
                  src="https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/60662aee-3911-493c-818a-fd851b34d0a1.jpg"
                  alt="Fachada externa da Clínica MedPrime"
                  className="w-full h-80 object-cover transition-transform group-hover:scale-105 duration-300"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                  <p className="text-white font-semibold text-lg">Nossa Fachada</p>
                  <p className="text-white/90 text-sm">
                    Localização privilegiada no Jardim América
                  </p>
                </div>
              </div>
              <div className="relative overflow-hidden rounded-xl shadow-lg group">
                <img
                  src="https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/31610209-fa76-4f7d-ae8e-6876aca9c8b0.jpg"
                  alt="Recepção da Clínica MedPrime"
                  className="w-full h-80 object-cover transition-transform group-hover:scale-105 duration-300"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                  <p className="text-white font-semibold text-lg">Nossa Recepção</p>
                  <p className="text-white/90 text-sm">Ambiente moderno e acolhedor</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
              <div
                className="bg-white rounded-xl shadow-md p-8 hover:shadow-lg transition-all duration-700 opacity-0 translate-y-12"
                data-scroll-reveal="contact-card-1"
              >
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-4 mx-auto">
                  <svg
                    className="w-7 h-7 text-primary"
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
                </div>
                <h3 className="font-bold text-gray-900 mb-2 text-center">Endereço</h3>
                <p className="text-gray-600 text-center">
                  Av. T-9, nº 2392
                  <br />
                  Goiânia - GO
                  <br />
                  74.255-220
                </p>
              </div>

              <div
                className="bg-white rounded-xl shadow-md p-8 hover:shadow-lg transition-all duration-700 opacity-0 translate-y-12"
                data-scroll-reveal="contact-card-2"
              >
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-4 mx-auto">
                  <svg
                    className="w-7 h-7 text-primary"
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
                </div>
                <h3 className="font-bold text-gray-900 mb-2 text-center">Telefone</h3>
                <p className="text-gray-600 text-center">
                  <a
                    href="tel:+556239960508"
                    onClick={handleTelefoneClick}
                    className="hover:text-primary transition-colors"
                  >
                    (62) 3996-0508
                  </a>
                </p>
                <p className="text-gray-600 text-center mt-2">
                  <a
                    href="mailto:contato@medprime.com.br"
                    className="hover:text-primary transition-colors"
                  >
                    contato@medprime.com.br
                  </a>
                </p>
              </div>

              <div
                className="bg-white rounded-xl shadow-md p-8 hover:shadow-lg transition-all duration-700 md:col-span-2 lg:col-span-1 opacity-0 translate-y-12"
                data-scroll-reveal="contact-card-3"
              >
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-4 mx-auto">
                  <svg
                    className="w-7 h-7 text-primary"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <h3 className="font-bold text-gray-900 mb-2 text-center">Horário de Atendimento</h3>
                <div className="text-gray-600 text-center space-y-1">
                  <p>Segunda a Sexta: 7h às 18h</p>
                  <p>Sábado: 7h às 12h</p>
                  <p className="text-gray-400">Domingo: Fechado</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Tecnologia Section */}
        <section className="relative py-20 overflow-hidden">
          {/* Background Image */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage:
                'url(https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/3cecad5c-3ed3-4a2e-a3c3-7bde74c7f28c.jpg)',
            }}
          />
          {/* Blue Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#004861]/85 to-[#00A3C8]/70" />

          {/* Content */}
          <div className="relative container mx-auto px-4 md:px-6 lg:px-8">
            <div className="max-w-3xl text-white">
              <h2
                className="text-3xl md:text-4xl font-bold mb-6 opacity-0 translate-y-12 transition-all duration-700"
                data-scroll-reveal="tecnologia-title"
              >
                Tecnologia <span className="text-[#FFA500]">a Serviço da Vida</span>
              </h2>
              <p
                className="text-lg md:text-xl leading-relaxed mb-8 opacity-0 translate-y-12 transition-all duration-700"
                data-scroll-reveal="tecnologia-text"
              >
                Investimos constantemente em equipamentos de última geração e tecnologias inovadoras
                para oferecer diagnósticos precisos e tratamentos eficazes para nossos pacientes.
              </p>
              <a
                href="https://wa.me/556239960508?text=Olá,%20vi%20no%20site.%20Gostaria%20de%20agendar%20uma%20consulta."
                target="_blank"
                rel="noopener noreferrer"
                onClick={trackWhatsAppClick}
                className="inline-block bg-[#FF6B35] hover:bg-[#FF6B35]/90 text-white font-semibold px-8 py-3 rounded-lg transition-colors shadow-lg hover:shadow-xl opacity-0 translate-y-12 duration-700"
                data-scroll-reveal="tecnologia-cta"
              >
                Solicitar Orçamento
              </a>
            </div>
          </div>
        </section>

        {/* Cookie Banner */}
        {showCookieBanner && (
          <div className="fixed bottom-0 left-0 right-0 bg-[#004861] border-t-2 border-[#00A3C8] shadow-2xl z-50 py-4 px-4">
            <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-sm text-white text-center md:text-left">
                Este site utiliza cookies para melhorar sua experiência. Ao continuar navegando,
                você concorda com nossa{' '}
                <Link
                  to="/politica-de-privacidade"
                  className="text-white hover:underline font-bold"
                >
                  Política de Privacidade
                </Link>
                .
              </p>
              <button
                onClick={() => setShowCookieBanner(false)}
                className="bg-[#00A3C8] hover:bg-[#0091b3] text-white px-6 py-2 rounded-lg transition-colors font-medium text-sm whitespace-nowrap border-2 border-white"
              >
                Aceitar
              </button>
            </div>
          </div>
        )}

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

        {/* Footer */}
        <footer className="bg-[#004861] text-white py-12">
          <div className="container mx-auto px-3 md:px-4 lg:px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
              {/* Logo and Description */}
              <div className="space-y-4">
                <img
                  src="https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/175ba462-53bf-4d3f-8582-dce2831644bd.png"
                  alt="MedPrime Logo"
                  className="h-24"
                />
                <p className="text-sm leading-relaxed text-gray-300">
                  Centro médico com mais de 20 especialidades, exames de laboratório e de imagem,
                  tudo em um só lugar! Referência em Neurologia adulto e infantil em Goiânia e no
                  Centro-Oeste. Cuidado completo, preço justo e atendimento humanizado.
                </p>
                <p className="font-bold text-white">
                  MedPrime – Saúde de qualidade ao seu alcance!
                </p>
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
                    <a
                      href="tel:+556239960508"
                      onClick={handleTelefoneClick}
                      className="hover:text-white/80 transition-colors"
                    >
                      (62) 3996-0508
                    </a>
                    <a
                      href="https://wa.me/556239960508?text=Olá,%20vi%20no%20site.%20Gostaria%20de%20agendar%20uma%20consulta."
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={trackWhatsAppClick}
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
                  <Link
                    to="/blog"
                    className="block text-gray-300 hover:text-white transition-colors"
                  >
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
      </div>

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 bg-[#004861] hover:bg-[#00A3C8] text-white p-4 rounded-full shadow-lg transition-all duration-300 z-50 flex items-center justify-center"
          aria-label="Voltar ao topo"
        >
          <ChevronRight className="h-6 w-6 -rotate-90" />
        </button>
      )}
    </>
  );
}
