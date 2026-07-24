'use client';

import { useState, useEffect } from 'react';
import { Link } from '@/lib/router-shim';
import {
  Phone,
  MessageCircle,
  ChevronDown,
  Menu,
  X,
  Facebook,
  Instagram,
  Youtube,
} from 'lucide-react';
import { specialties, exams, checkups, institutional, blog } from '@/data/menu';
import { trackWhatsAppClick } from '@/utils/tracking';

// Declare global tracking functions
declare global {
  interface Window {
    trackWhatsAppConversion?: () => void;
    trackTelefoneConversion?: () => void;
    trackAgendamentoConversion?: (url: string) => boolean;
  }
}

const AGENDAMENTO_URL = 'https://agendaonline.feegow.com/v7/ao/?L=10890';

const handleTelefoneClick = () => {
  if (window.trackTelefoneConversion) {
    window.trackTelefoneConversion();
  }
};

const handleAgendamentoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
  if (window.trackAgendamentoConversion) {
    e.preventDefault();
    window.trackAgendamentoConversion(AGENDAMENTO_URL);
  }
};

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [activeMobileAccordion, setActiveMobileAccordion] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);

  const toggleMobileAccordion = (menu: string) => {
    setActiveMobileAccordion(activeMobileAccordion === menu ? null : menu);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      {/* Top Contact Bar */}
      <div
        className={`bg-[#00A3C8] text-white transition-all duration-300 overflow-hidden ${
          isScrolled ? 'max-h-0 opacity-0' : 'max-h-10 opacity-100'
        }`}
      >
        <div className="md:container md:mx-auto md:px-6 lg:px-8">
          {/* Desktop version */}
          <div className="hidden md:flex items-center h-10 text-sm">
            {/* Tagline and Contact Buttons - Left */}
            <div className="flex items-center gap-4 flex-1">
              <span className="font-medium text-sm hidden lg:inline">
                MedPrime - Saúde de qualidade ao seu alcance!
              </span>
              <div className="flex items-center gap-2">
                {/* ✅ Telefone com tracking */}
                <a
                  href="tel:6239960508"
                  onClick={handleTelefoneClick}
                  className="bg-[#FF6B35] hover:bg-[#FF6B35]/90 px-3 py-1.5 rounded flex items-center gap-1.5 transition-colors font-medium"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>(62) 3996-0508</span>
                </a>
                {/* ✅ WhatsApp com tracking */}
                <a
                  href="https://wa.me/556239960508?text=Olá,%20vi%20no%20site.%20Gostaria%20de%20agendar%20uma%20consulta."
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={trackWhatsAppClick}
                  className="bg-[#25D366] hover:bg-[#25D366]/90 px-3 py-1.5 rounded flex items-center gap-1.5 transition-colors font-medium"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Social Media Icons - Right */}
            <div className="flex items-center gap-3">
              <a
                href="https://www.instagram.com/medprimecmi/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white/80 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://www.facebook.com/medprimego/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white/80 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://www.tiktok.com/@medprimecmi"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white/80 transition-colors"
                aria-label="TikTok"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                </svg>
              </a>
              <a
                href="https://www.youtube.com/@medprimecmi"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white/80 transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Mobile/Tablet version */}
          <div className="flex md:hidden items-center h-10 gap-0">
            {/* ✅ Telefone mobile com tracking */}
            <a
              href="tel:6239960508"
              onClick={handleTelefoneClick}
              className="flex-1 bg-[#FF6B35] hover:bg-[#FF6B35]/90 text-white flex items-center justify-center gap-1.5 h-full transition-colors font-medium text-sm"
            >
              <Phone className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Ligar</span>
            </a>
            {/* ✅ WhatsApp mobile com tracking */}
            <a
              href="https://wa.me/556239960508?text=Olá,%20vi%20no%20site.%20Gostaria%20de%20agendar%20uma%20consulta."
              target="_blank"
              rel="noopener noreferrer"
              onClick={trackWhatsAppClick}
              className="flex-1 bg-[#25D366] hover:bg-[#25D366]/90 text-white flex items-center justify-center gap-1.5 h-full transition-colors font-medium text-sm"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center">
            <a href="/" className="cursor-pointer">
              <img
                src="https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/ce659450-1324-4154-b0cc-92bc3d2fff05.png"
                alt="MedPrime Logo"
                className="h-12 md:h-14"
              />
            </a>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 flex-1 justify-end mr-4">
            {/* Especialidades Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown('especialidades')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className="flex items-center gap-1 px-4 py-2 text-gray-700 hover:text-[hsl(var(--medical-primary))] font-medium transition-colors">
                Especialidades
                <ChevronDown className="w-4 h-4" />
              </button>
              {activeDropdown === 'especialidades' && (
                <div className="absolute top-full left-0 mt-1 bg-white shadow-lg rounded-lg p-6 w-[1000px] border border-gray-100">
                  <div className="grid grid-cols-6 gap-x-4 gap-y-4">
                    {specialties.map((specialty) => (
                      <Link
                        key={specialty}
                        to={
                          specialty === 'Alergia e Imunologia'
                            ? '/especialidades/alergia-imunologia'
                            : specialty === 'Cardiologia'
                              ? '/especialidades/cardiologia'
                              : specialty === 'Clínica Geral'
                                ? '/especialidades/clinica-geral'
                                : specialty === 'Dermatologia'
                                  ? '/especialidades/dermatologia'
                                  : specialty === 'Endocrinologia'
                                    ? '/especialidades/endocrinologia'
                                    : specialty === 'Endocrinopediatria'
                                      ? '/especialidades/endocrinopediatria'
                                      : specialty === 'Gastroenterologia'
                                        ? '/especialidades/gastroenterologia'
                                        : specialty === 'Gastropediatria'
                                          ? '/especialidades/gastropediatria'
                                          : specialty === 'Geriatria'
                                            ? '/especialidades/geriatria'
                                            : specialty === 'Ginecologia'
                                              ? '/especialidades/ginecologia'
                                              : specialty === 'Infectologia'
                                                ? '/especialidades/infectologia'
                                                : specialty === 'Neurologia'
                                                  ? '/especialidades/neurologia'
                                                  : specialty === 'Neuropediatria'
                                                    ? '/especialidades/neuropediatria'
                                                    : specialty === 'Obstetrícia'
                                                      ? '/especialidades/obstetricia'
                                                      : specialty === 'Oftalmologia'
                                                        ? '/especialidades/oftalmologia'
                                                        : specialty === 'Ortopedia'
                                                          ? '/especialidades/ortopedia'
                                                          : specialty === 'Otorrinolaringologia'
                                                            ? '/especialidades/otorrinolaringologia'
                                                            : specialty === 'Pediatria'
                                                              ? '/especialidades/pediatria'
                                                              : specialty === 'Pneumologia'
                                                                ? '/especialidades/pneumologia'
                                                                : specialty === 'Pneumopediatria'
                                                                  ? '/especialidades/pneumopediatria'
                                                                  : specialty === 'Proctologia'
                                                                    ? '/especialidades/proctologia'
                                                                    : specialty === 'Psicologia'
                                                                      ? '/especialidades/psicologia'
                                                                      : specialty === 'Psiquiatria'
                                                                        ? '/especialidades/psiquiatria'
                                                                        : specialty ===
                                                                            'Reumatologia'
                                                                          ? '/especialidades/reumatologia'
                                                                          : '/especialidades/urologia'
                        }
                        className="text-sm text-gray-600 hover:text-[#00A3C8] transition-colors relative group pb-1"
                        onClick={() => setActiveDropdown(null)}
                      >
                        {specialty}
                        <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#00A3C8] transition-all group-hover:w-full"></span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Exames Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown('exames')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className="flex items-center gap-1 px-4 py-2 text-gray-700 hover:text-[hsl(var(--medical-primary))] font-medium transition-colors">
                Exames
                <ChevronDown className="w-4 h-4" />
              </button>
              {activeDropdown === 'exames' && (
                <div className="absolute top-full left-0 mt-1 bg-white shadow-lg rounded-lg p-4 w-80 border border-gray-100">
                  <div className="flex flex-col gap-2">
                    {exams.map((exam) =>
                      exam.href.startsWith('/') ? (
                        <Link
                          key={exam.label}
                          to={exam.href}
                          className="text-sm text-gray-600 hover:text-[#00A3C8] transition-colors py-1 relative group"
                          onClick={() => setActiveDropdown(null)}
                        >
                          {exam.label}
                          <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#00A3C8] transition-all group-hover:w-full"></span>
                        </Link>
                      ) : (
                        <a
                          key={exam.label}
                          href={exam.href}
                          className="text-sm text-gray-600 hover:text-[#00A3C8] transition-colors py-1 relative group"
                        >
                          {exam.label}
                          <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#00A3C8] transition-all group-hover:w-full"></span>
                        </a>
                      )
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Check-ups Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown('checkups')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className="flex items-center gap-1 px-4 py-2 text-gray-700 hover:text-[hsl(var(--medical-primary))] font-medium transition-colors">
                Check-ups
                <ChevronDown className="w-4 h-4" />
              </button>
              {activeDropdown === 'checkups' && (
                <div className="absolute top-full left-0 mt-1 bg-white shadow-lg rounded-lg p-4 w-72 border border-gray-100">
                  <div className="flex flex-col gap-2">
                    {checkups.map((checkup) => (
                      <Link
                        key={checkup.label}
                        to={checkup.href}
                        className="text-sm text-gray-600 hover:text-[#00A3C8] transition-colors py-1 relative group"
                        onClick={() => setActiveDropdown(null)}
                      >
                        {checkup.label}
                        <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#00A3C8] transition-all group-hover:w-full"></span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Institucional Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown('institucional')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className="flex items-center gap-1 px-4 py-2 text-gray-700 hover:text-[hsl(var(--medical-primary))] font-medium transition-colors">
                Institucional
                <ChevronDown className="w-4 h-4" />
              </button>
              {activeDropdown === 'institucional' && (
                <div className="absolute top-full left-0 mt-1 bg-white shadow-lg rounded-lg p-4 w-64 border border-gray-100">
                  <div className="flex flex-col gap-2">
                    {institutional.map((item) => (
                      <Link
                        key={item.label}
                        to={item.href}
                        className="text-sm text-gray-600 hover:text-[#00A3C8] transition-colors py-1 relative group"
                        onClick={() => setActiveDropdown(null)}
                      >
                        {item.label}
                        <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#00A3C8] transition-all group-hover:w-full"></span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Blog Link */}
            <Link
              to={blog.href}
              className="px-4 py-2 text-gray-700 hover:text-[hsl(var(--medical-primary))] font-medium transition-colors"
            >
              {blog.label}
            </Link>
          </nav>

          {/* Action Buttons - Desktop */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="https://api.feegow.com.br/patient-interface/QP9J/login"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#00A3C8] text-white px-5 py-2.5 rounded-lg hover:bg-[#004861] transition-colors font-medium text-sm"
            >
              Área do Paciente
            </a>
            {/* ✅ Agendamento Online desktop com tracking */}
            <a
              href={AGENDAMENTO_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleAgendamentoClick}
              className="bg-[#004861] text-white px-5 py-2.5 rounded-lg hover:bg-[#FF6B35] transition-colors font-medium text-sm"
            >
              Agendamento Online
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-gray-700 hover:text-[hsl(var(--medical-primary))] transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 max-h-[calc(100vh-180px)] overflow-y-auto">
          <div className="container mx-auto px-4 py-4">
            {/* Especialidades Accordion */}
            <div className="border-b border-gray-100 py-3">
              <button
                onClick={() => toggleMobileAccordion('especialidades')}
                className="flex items-center justify-between w-full text-left font-medium text-gray-700"
              >
                Especialidades
                <ChevronDown
                  className={`w-5 h-5 transition-transform ${
                    activeMobileAccordion === 'especialidades' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {activeMobileAccordion === 'especialidades' && (
                <div className="mt-3 grid grid-cols-2 gap-2">
                  {specialties.map((specialty) => (
                    <Link
                      key={specialty}
                      to={
                        specialty === 'Alergia e Imunologia'
                          ? '/especialidades/alergia-imunologia'
                          : specialty === 'Cardiologia'
                            ? '/especialidades/cardiologia'
                            : specialty === 'Clínica Geral'
                              ? '/especialidades/clinica-geral'
                              : specialty === 'Dermatologia'
                                ? '/especialidades/dermatologia'
                                : specialty === 'Endocrinologia'
                                  ? '/especialidades/endocrinologia'
                                  : specialty === 'Endocrinopediatria'
                                    ? '/especialidades/endocrinopediatria'
                                    : specialty === 'Gastroenterologia'
                                      ? '/especialidades/gastroenterologia'
                                      : specialty === 'Gastropediatria'
                                        ? '/especialidades/gastropediatria'
                                        : specialty === 'Geriatria'
                                          ? '/especialidades/geriatria'
                                          : specialty === 'Ginecologia'
                                            ? '/especialidades/ginecologia'
                                            : specialty === 'Infectologia'
                                              ? '/especialidades/infectologia'
                                              : specialty === 'Neurologia'
                                                ? '/especialidades/neurologia'
                                                : specialty === 'Neuropediatria'
                                                  ? '/especialidades/neuropediatria'
                                                  : specialty === 'Obstetrícia'
                                                    ? '/especialidades/obstetricia'
                                                    : specialty === 'Oftalmologia'
                                                      ? '/especialidades/oftalmologia'
                                                      : specialty === 'Ortopedia'
                                                        ? '/especialidades/ortopedia'
                                                        : specialty === 'Otorrinolaringologia'
                                                          ? '/especialidades/otorrinolaringologia'
                                                          : specialty === 'Pediatria'
                                                            ? '/especialidades/pediatria'
                                                            : specialty === 'Pneumologia'
                                                              ? '/especialidades/pneumologia'
                                                              : specialty === 'Pneumopediatria'
                                                                ? '/especialidades/pneumopediatria'
                                                                : specialty === 'Proctologia'
                                                                  ? '/especialidades/proctologia'
                                                                  : specialty === 'Psicologia'
                                                                    ? '/especialidades/psicologia'
                                                                    : specialty === 'Psiquiatria'
                                                                      ? '/especialidades/psiquiatria'
                                                                      : specialty === 'Reumatologia'
                                                                        ? '/especialidades/reumatologia'
                                                                        : specialty === 'Urologia'
                                                                          ? '/especialidades/urologia'
                                                                          : '#especialidades'
                      }
                      className="text-sm text-gray-600 hover:text-[hsl(var(--medical-primary))] py-1"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {specialty}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Exames Accordion */}
            <div className="border-b border-gray-100 py-3">
              <button
                onClick={() => toggleMobileAccordion('exames')}
                className="flex items-center justify-between w-full text-left font-medium text-gray-700"
              >
                Exames
                <ChevronDown
                  className={`w-5 h-5 transition-transform ${
                    activeMobileAccordion === 'exames' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {activeMobileAccordion === 'exames' && (
                <div className="mt-3 flex flex-col gap-2">
                  {exams.map((exam) =>
                    exam.href.startsWith('/') ? (
                      <Link
                        key={exam.label}
                        to={exam.href}
                        className="text-sm text-gray-600 hover:text-[hsl(var(--medical-primary))] py-1"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {exam.label}
                      </Link>
                    ) : (
                      <a
                        key={exam.label}
                        href={exam.href}
                        className="text-sm text-gray-600 hover:text-[hsl(var(--medical-primary))] py-1"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {exam.label}
                      </a>
                    )
                  )}
                </div>
              )}
            </div>

            {/* Check-ups Accordion */}
            <div className="border-b border-gray-100 py-3">
              <button
                onClick={() => toggleMobileAccordion('checkups')}
                className="flex items-center justify-between w-full text-left font-medium text-gray-700"
              >
                Check-ups
                <ChevronDown
                  className={`w-5 h-5 transition-transform ${
                    activeMobileAccordion === 'checkups' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {activeMobileAccordion === 'checkups' && (
                <div className="mt-3 flex flex-col gap-2">
                  {checkups.map((checkup) => (
                    <Link
                      key={checkup.label}
                      to={checkup.href}
                      className="text-sm text-gray-600 hover:text-[hsl(var(--medical-primary))] py-1"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {checkup.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Institucional Accordion */}
            <div className="border-b border-gray-100 py-3">
              <button
                onClick={() => toggleMobileAccordion('institucional')}
                className="flex items-center justify-between w-full text-left font-medium text-gray-700"
              >
                Institucional
                <ChevronDown
                  className={`w-5 h-5 transition-transform ${
                    activeMobileAccordion === 'institucional' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {activeMobileAccordion === 'institucional' && (
                <div className="mt-3 flex flex-col gap-2">
                  {institutional.map((item) => (
                    <Link
                      key={item.label}
                      to={item.href}
                      className="text-sm text-gray-600 hover:text-[#00A3C8] transition-colors py-1"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Blog Link */}
            <Link
              to={blog.href}
              className="block py-3 font-medium text-gray-700 hover:text-[hsl(var(--medical-primary))] transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              {blog.label}
            </Link>

            {/* Mobile Action Buttons */}
            <div className="pt-4 pb-2 flex flex-col gap-3">
              <a
                href="https://api.feegow.com.br/patient-interface/QP9J/login"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#00A3C8] text-white px-5 py-3 rounded-lg hover:bg-[#004861] transition-colors font-medium text-center"
                onClick={() => setMobileMenuOpen(false)}
              >
                Área do Paciente
              </a>
              {/* ✅ Agendamento Online mobile com tracking */}
              <a
                href={AGENDAMENTO_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => {
                  setMobileMenuOpen(false);
                  handleAgendamentoClick(e);
                }}
                className="bg-[#004861] text-white px-5 py-3 rounded-lg hover:bg-[#FF6B35] transition-colors font-medium text-center"
              >
                Agendamento Online
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
