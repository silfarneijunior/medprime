"use client";

import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from '@/lib/router-shim';
import { ChevronRight, Phone, Mail, MapPin, Clock, Send, Instagram, Facebook, MessageCircle } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { trackWhatsAppClick } from '@/utils/tracking';

export default function ContatoPage() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    telefone: '',
    assunto: '',
    mensagem: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  const handleTelefoneClick = () => {
    if (typeof window !== 'undefined' && window.trackTelefoneConversion) {
      window.trackTelefoneConversion();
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

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length <= 11) {
      if (value.length > 10) {
        value = value.replace(/^(\d{2})(\d{5})(\d{4}).*/, '($1) $2-$3');
      } else if (value.length > 6) {
        value = value.replace(/^(\d{2})(\d{4})(\d{0,4}).*/, '($1) $2-$3');
      } else if (value.length > 2) {
        value = value.replace(/^(\d{2})(\d{0,5})/, '($1) $2');
      } else {
        value = value.replace(/^(\d*)/, '($1');
      }
    }
    setFormData(prev => ({ ...prev, telefone: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitMessage(null);
    
    try {
      const response = await fetch('/api/contato', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setSubmitMessage({ type: 'success', text: data.message });
        setFormData({
          nome: '',
          email: '',
          telefone: '',
          assunto: '',
          mensagem: '',
        });
      } else {
        setSubmitMessage({ type: 'error', text: data.error || 'Erro ao enviar mensagem. Por favor, tente novamente.' });
      }
    } catch (error) {
      console.error('Error submitting contact form:', error);
      setSubmitMessage({ type: 'error', text: 'Erro ao enviar mensagem. Por favor, tente novamente.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const assuntoOptions = [
    'Informações Gerais',
    'Agendamento de Consulta',
    'Exames e Procedimentos',
    'Convênios',
    'Sugestões',
    'Reclamações',
    'Outro',
  ];

  return (
    <>
      <Helmet>
        <title>Contato - MedPrime</title>
        <meta name="description" content="Entre em contato com a MedPrime. Telefone (62) 3996-0508, WhatsApp, email contato@medprime.com.br. Estamos localizados na Av. T-9, 2392, Goiânia - GO." />
        <meta name="keywords" content="contato medprime, telefone, WhatsApp, endereço, localização, Goiânia" />
        <link rel="canonical" href="https://medprime.com.br/contato" />
      </Helmet>

      <Header />

      {/* Hero Section */}
      <div className="relative h-[300px] bg-gradient-to-r from-[#004861]/90 to-[#00A3C8]/90 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: 'url(https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/34bfa825-cac9-471f-a9a5-4e2eeaea6c94.jpg)' }}
        />
        <div className="relative container mx-auto px-4 h-full flex flex-col justify-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Contato
          </h1>
          <p className="text-xl text-white/90 max-w-2xl">
            Estamos prontos para cuidar de você e sua família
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
            <span className="text-gray-900 font-medium">Contato</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            
            <div className="grid lg:grid-cols-2 gap-12 mb-16">
              {/* Formulário de Contato */}
              <div>
                <h2 className="text-3xl font-bold text-[#004861] mb-6">Envie sua Mensagem</h2>
                <p className="text-gray-600 mb-8">
                  Preencha o formulário abaixo e entraremos em contato o mais breve possível.
                </p>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Nome Completo */}
                  <div>
                    <label htmlFor="nome" className="block text-sm font-medium text-gray-700 mb-2">
                      Nome Completo <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="nome"
                      name="nome"
                      required
                      value={formData.nome}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00A3C8] focus:border-transparent outline-none transition-all"
                      placeholder="Digite seu nome completo"
                    />
                  </div>

                  {/* E-mail */}
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      E-mail <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00A3C8] focus:border-transparent outline-none transition-all"
                      placeholder="seu@email.com"
                    />
                  </div>

                  {/* Telefone */}
                  <div>
                    <label htmlFor="telefone" className="block text-sm font-medium text-gray-700 mb-2">
                      Telefone <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      id="telefone"
                      name="telefone"
                      required
                      value={formData.telefone}
                      onChange={handlePhoneChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00A3C8] focus:border-transparent outline-none transition-all"
                      placeholder="(62) 99999-9999"
                      maxLength={15}
                    />
                  </div>

                  {/* Assunto */}
                  <div>
                    <label htmlFor="assunto" className="block text-sm font-medium text-gray-700 mb-2">
                      Assunto <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="assunto"
                      name="assunto"
                      required
                      value={formData.assunto}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00A3C8] focus:border-transparent outline-none transition-all bg-white"
                    >
                      <option value="">Selecione um assunto</option>
                      {assuntoOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Mensagem */}
                  <div>
                    <label htmlFor="mensagem" className="block text-sm font-medium text-gray-700 mb-2">
                      Mensagem <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="mensagem"
                      name="mensagem"
                      required
                      rows={5}
                      value={formData.mensagem}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00A3C8] focus:border-transparent outline-none transition-all resize-none"
                      placeholder="Digite sua mensagem aqui..."
                    />
                  </div>

                  {/* Botão de Envio ou Mensagem de Sucesso */}
                  {submitMessage && submitMessage.type === 'success' ? (
                    <div className="w-full p-4 rounded-lg bg-green-50 border-2 border-green-500 text-green-800">
                      <p className="text-center font-semibold flex items-center justify-center gap-2">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {submitMessage.text}
                      </p>
                    </div>
                  ) : (
                    <>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-[#00A3C8] hover:bg-[#004861] text-white font-semibold px-8 py-4 rounded-lg transition-all transform hover:scale-105 shadow-lg flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                      >
                        <Send className="w-5 h-5" />
                        {isSubmitting ? 'Enviando...' : 'Enviar Mensagem'}
                      </button>
                      
                      {/* Error Message - aparece abaixo do botão */}
                      {submitMessage && submitMessage.type === 'error' && (
                        <div className="p-4 rounded-lg bg-red-50 border border-red-200 text-red-800">
                          <p className="text-sm font-medium text-center">{submitMessage.text}</p>
                        </div>
                      )}
                    </>
                  )}
                </form>
              </div>

              {/* Informações de Contato */}
              <div>
                <h2 className="text-3xl font-bold text-[#004861] mb-6">Outras Formas de Contato</h2>
                <p className="text-gray-600 mb-8">
                  Escolha a forma mais conveniente para falar conosco.
                </p>

                <div className="space-y-6">
                  {/* Telefone */}
                  <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                    <div className="w-12 h-12 bg-[#00A3C8] rounded-full flex items-center justify-center flex-shrink-0">
                      <Phone className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">Telefone</h3>
                      <a 
                        href="tel:+556239960508" 
                        onClick={handleTelefoneClick}
                        className="text-[#00A3C8] hover:text-[#004861] transition-colors"
                      >
                        (62) 3996-0508
                      </a>
                    </div>
                  </div>

                  {/* WhatsApp */}
                  <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                    <div className="w-12 h-12 bg-[#25D366] rounded-full flex items-center justify-center flex-shrink-0">
                      <MessageCircle className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">WhatsApp</h3>
                      <a 
                        href="https://wa.me/556239960508?text=Olá,%20vi%20no%20site.%20Gostaria%20de%20agendar%20uma%20consulta."
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={trackWhatsAppClick}
                        className="text-[#00A3C8] hover:text-[#004861] transition-colors"
                      >
                        (62) 3996-0508
                      </a>
                    </div>
                  </div>

                  {/* E-mail */}
                  <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                    <div className="w-12 h-12 bg-[#00A3C8] rounded-full flex items-center justify-center flex-shrink-0">
                      <Mail className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">E-mail</h3>
                      <a 
                        href="mailto:contato@medprime.com.br" 
                        className="text-[#00A3C8] hover:text-[#004861] transition-colors break-all"
                      >
                        contato@medprime.com.br
                      </a>
                    </div>
                  </div>

                  {/* Endereço */}
                  <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg">
                    <div className="w-12 h-12 bg-[#00A3C8] rounded-full flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">Endereço</h3>
                      <p className="text-gray-600">
                        Av. T-9, nº 2392<br />
                        Jardim América, Goiânia - GO<br />
                        CEP: 74.255-220
                      </p>
                    </div>
                  </div>

                  {/* Horário de Atendimento */}
                  <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg">
                    <div className="w-12 h-12 bg-[#00A3C8] rounded-full flex items-center justify-center flex-shrink-0">
                      <Clock className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">Horário de Atendimento</h3>
                      <p className="text-gray-600">
                        Segunda a Sexta: 7h às 18h<br />
                        Sábado: 7h às 12h
                      </p>
                    </div>
                  </div>

                  {/* Redes Sociais */}
                  <div className="pt-6 border-t">
                    <h3 className="font-semibold text-gray-900 mb-4">Redes Sociais</h3>
                    <div className="flex gap-4">
                      <a
                        href="https://instagram.com/medprimecmi"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-12 h-12 bg-gradient-to-br from-[#E4405F] to-[#F77737] rounded-full flex items-center justify-center hover:scale-110 transition-transform"
                      >
                        <Instagram className="w-6 h-6 text-white" />
                      </a>
                      <a
                        href="https://facebook.com/medprimego/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-12 h-12 bg-[#1877F2] rounded-full flex items-center justify-center hover:scale-110 transition-transform"
                      >
                        <Facebook className="w-6 h-6 text-white" />
                      </a>
                      <a
                        href="https://tiktok.com/@medprimecmi"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-12 h-12 bg-black rounded-full flex items-center justify-center hover:scale-110 transition-transform"
                      >
                        <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z"/>
                        </svg>
                      </a>
                      <a
                        href="https://youtube.com/@medprimecmi"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-12 h-12 bg-[#FF0000] rounded-full flex items-center justify-center hover:scale-110 transition-transform"
                      >
                        <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Mapa */}
            <div>
              <h2 className="text-3xl font-bold text-[#004861] mb-6">Nossa Localização</h2>
              <div className="rounded-xl overflow-hidden shadow-lg">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3821.3820821062104!2d-49.285955471772894!3d-16.70777693650822!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x935ef1e5d81453e5%3A0x270c3a172ee53bf7!2sMedPrime%20Cl%C3%ADnica%20M%C3%A9dica%20-%20Goi%C3%A2nia!5e0!3m2!1spt-BR!2sbr!4v1776115205543!5m2!1spt-BR!2sbr"
                  width="100%" 
                  height="400" 
                  style={{ border: 0 }}
                  allowFullScreen={true}
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Localização da MedPrime no Google Maps"
                  className="w-full"
                />
              </div>
            </div>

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
