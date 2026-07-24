"use client";

import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from '@/lib/router-shim';
import { ChevronRight, Heart, TrendingUp, Building2, Upload, User, Mail, Phone, Briefcase, FileText } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function TrabalheConoscoPage() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    telefone: '',
    especialidade: '',
    mensagem: '',
  });
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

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

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const validTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
      
      if (validTypes.includes(file.type)) {
        setSelectedFile(file);
      } else {
        alert('Por favor, selecione um arquivo PDF, DOC ou DOCX');
        e.target.value = '';
      }
    }
  };

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedFile) {
      alert('Por favor, anexe seu currículo');
      return;
    }

    setIsSubmitting(true);
    setSubmitMessage(null);

    try {
      const formDataToSend = new FormData();
      formDataToSend.append('nome', formData.nome);
      formDataToSend.append('email', formData.email);
      formDataToSend.append('telefone', formData.telefone);
      formDataToSend.append('especialidade', formData.especialidade);
      formDataToSend.append('mensagem', formData.mensagem);
      formDataToSend.append('curriculo', selectedFile);

      const response = await fetch('/api/trabalhe-conosco', {
        method: 'POST',
        body: formDataToSend,
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setSubmitMessage({ 
          type: 'success', 
          text: 'Currículo enviado com sucesso! Entraremos em contato em breve.' 
        });
        
        // Reset form
        setFormData({
          nome: '',
          email: '',
          telefone: '',
          especialidade: '',
          mensagem: '',
        });
        setSelectedFile(null);
        
        // Reset file input
        const fileInput = document.getElementById('curriculo') as HTMLInputElement;
        if (fileInput) fileInput.value = '';
      } else {
        setSubmitMessage({ 
          type: 'error', 
          text: result.error || 'Erro ao enviar currículo. Por favor, tente novamente.' 
        });
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitMessage({ 
        type: 'error', 
        text: 'Erro ao enviar currículo. Por favor, tente novamente.' 
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const especialidadeOptions = [
    'Auxiliar Administrativo',
    'Auxiliar de Enfermagem',
    'Auxiliar de Serviços Gerais',
    'Enfermeiro(a)',
    'Médico(a)',
    'Operador de Telefonia',
    'Outro',
    'Psicólogo(a)',
    'Recepcionista',
    'Técnico(a) de Enfermagem',
  ];

  return (
    <>
      <Helmet>
        <title>Trabalhe Conosco - MedPrime</title>
        <meta name="description" content="Faça parte da equipe MedPrime. Envie seu currículo e junte-se a uma clínica referência em Goiânia com mais de 20 especialidades médicas." />
        <meta name="keywords" content="trabalhe conosco, vagas medprime, carreiras saúde, empregos Goiânia, vagas médicas" />
        <link rel="canonical" href="https://medprime.com.br/trabalhe-conosco" />
      </Helmet>

      <Header />

      {/* Hero Section */}
      <div className="relative h-[300px] bg-gradient-to-r from-[#004861]/90 to-[#00A3C8]/90 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: 'url(https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/74d55306-2e70-4f02-822e-84f6d8b7cc36.jpg)' }}
        />
        <div className="relative container mx-auto px-4 h-full flex flex-col justify-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Trabalhe Conosco
          </h1>
          <p className="text-xl text-white/90 max-w-2xl">
            Construa sua carreira em uma clínica referência em Goiânia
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
            <span className="text-gray-900 font-medium">Trabalhe Conosco</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            
            {/* Introdução */}
            <div className="mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-[#004861] mb-8 text-center">
                A Clínica MedPrime está sempre em busca de profissionais de saúde talentosos e dedicados
              </h2>
              
              <div className="grid lg:grid-cols-2 gap-8 items-center">
                <div>
                  <p className="text-lg text-gray-700 leading-relaxed mb-4">
                    Somos uma clínica referência em Goiânia, oferecendo mais de 20 especialidades médicas e um ambiente acolhedor tanto para pacientes quanto para colaboradores.
                  </p>
                  <p className="text-lg text-gray-700 leading-relaxed">
                    Acreditamos que nosso diferencial está nas pessoas. Por isso, valorizamos profissionais que compartilham nossos valores de <strong className="text-[#00A3C8]">excelência no atendimento</strong>, <strong className="text-[#00A3C8]">humanização</strong> e <strong className="text-[#00A3C8]">compromisso com a saúde</strong>.
                  </p>
                </div>
                
                <div className="relative rounded-xl overflow-hidden shadow-xl">
                  <img
                    src="https://dtvoeevhaseb5.cloudfront.net/uploads/mocha-import/4d4fa98d-a6d9-41d7-9015-4402a1bc93c5/e322f541-b610-4993-af0d-3b2864449958.jpg"
                    alt="Equipe MedPrime"
                    className="w-full h-auto object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Benefícios Cards */}
            <div className="grid md:grid-cols-3 gap-8 mb-16">
              {/* Card 1 */}
              <div className="group bg-gradient-to-br from-[#004861]/5 to-[#00A3C8]/5 p-8 rounded-xl border border-[#00A3C8]/20 hover:shadow-xl transition-all duration-300 hover:scale-105">
                <div className="w-16 h-16 bg-gradient-to-br from-[#004861] to-[#00A3C8] rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Heart className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-[#004861] mb-4">Ambiente Humanizado</h3>
                <p className="text-gray-700 leading-relaxed">
                  Trabalhamos com foco no cuidado humanizado, criando um ambiente acolhedor para pacientes e equipe.
                </p>
              </div>

              {/* Card 2 */}
              <div className="group bg-gradient-to-br from-[#00A3C8]/5 to-[#004861]/5 p-8 rounded-xl border border-[#00A3C8]/20 hover:shadow-xl transition-all duration-300 hover:scale-105">
                <div className="w-16 h-16 bg-gradient-to-br from-[#00A3C8] to-[#004861] rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <TrendingUp className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-[#004861] mb-4">Crescimento Profissional</h3>
                <p className="text-gray-700 leading-relaxed">
                  Oferecemos oportunidades de desenvolvimento e crescimento dentro da clínica com diversas especialidades.
                </p>
              </div>

              {/* Card 3 */}
              <div className="group bg-gradient-to-br from-[#004861]/5 to-[#00A3C8]/5 p-8 rounded-xl border border-[#00A3C8]/20 hover:shadow-xl transition-all duration-300 hover:scale-105">
                <div className="w-16 h-16 bg-gradient-to-br from-[#004861] to-[#00A3C8] rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Building2 className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-[#004861] mb-4">Infraestrutura Completa</h3>
                <p className="text-gray-700 leading-relaxed">
                  Clínica equipada com tecnologia moderna, laboratório próprio e parcerias com centros de exames de referência.
                </p>
              </div>
            </div>

            {/* Formulário */}
            <div className="bg-gradient-to-br from-gray-50 to-white p-8 md:p-12 rounded-xl border border-gray-200 shadow-lg">
              <div className="max-w-3xl mx-auto">
                <h2 className="text-3xl font-bold text-[#004861] mb-4 text-center">Envie seu Currículo</h2>
                <p className="text-gray-600 mb-8 text-center">
                  Preencha o formulário abaixo com suas informações. Entraremos em contato caso surjam oportunidades compatíveis com seu perfil.
                </p>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Nome Completo */}
                  <div>
                    <label htmlFor="nome" className="block text-sm font-medium text-gray-700 mb-2">
                      Nome Completo <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        id="nome"
                        name="nome"
                        required
                        value={formData.nome}
                        onChange={handleInputChange}
                        className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00A3C8] focus:border-transparent outline-none transition-all"
                        placeholder="Digite seu nome completo"
                      />
                    </div>
                  </div>

                  {/* E-mail */}
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      E-mail <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00A3C8] focus:border-transparent outline-none transition-all"
                        placeholder="seu.email@exemplo.com"
                      />
                    </div>
                  </div>

                  {/* Telefone */}
                  <div>
                    <label htmlFor="telefone" className="block text-sm font-medium text-gray-700 mb-2">
                      Telefone/Celular <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="tel"
                        id="telefone"
                        name="telefone"
                        required
                        value={formData.telefone}
                        onChange={handlePhoneChange}
                        className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00A3C8] focus:border-transparent outline-none transition-all"
                        placeholder="(62) 99999-9999"
                      />
                    </div>
                  </div>

                  {/* Especialidade/Área */}
                  <div>
                    <label htmlFor="especialidade" className="block text-sm font-medium text-gray-700 mb-2">
                      Especialidade/Área de Atuação <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <select
                        id="especialidade"
                        name="especialidade"
                        required
                        value={formData.especialidade}
                        onChange={handleInputChange}
                        className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00A3C8] focus:border-transparent outline-none transition-all bg-white"
                      >
                        <option value="">Selecione sua área</option>
                        {especialidadeOptions.map(option => (
                          <option key={option} value={option}>{option}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Mensagem */}
                  <div>
                    <label htmlFor="mensagem" className="block text-sm font-medium text-gray-700 mb-2">
                      Mensagem (opcional)
                    </label>
                    <div className="relative">
                      <FileText className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                      <textarea
                        id="mensagem"
                        name="mensagem"
                        rows={4}
                        value={formData.mensagem}
                        onChange={handleInputChange}
                        className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00A3C8] focus:border-transparent outline-none transition-all resize-none"
                        placeholder="Conte um pouco sobre sua experiência e motivação..."
                      />
                    </div>
                  </div>

                  {/* Upload de Currículo */}
                  <div>
                    <label htmlFor="curriculo" className="block text-sm font-medium text-gray-700 mb-2">
                      Anexar Currículo <span className="text-red-500">*</span>
                    </label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-[#00A3C8] transition-colors">
                      <Upload className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                      <label htmlFor="curriculo" className="cursor-pointer">
                        <span className="text-[#00A3C8] font-semibold hover:text-[#004861] transition-colors">
                          Clique para selecionar
                        </span>
                        <span className="text-gray-600"> ou arraste o arquivo aqui</span>
                        <input
                          type="file"
                          id="curriculo"
                          name="curriculo"
                          accept=".pdf,.doc,.docx"
                          onChange={handleFileChange}
                          className="hidden"
                          required
                        />
                      </label>
                      <p className="text-sm text-gray-500 mt-2">
                        Formatos aceitos: PDF, DOC, DOCX (máx. 5MB)
                      </p>
                      {selectedFile && (
                        <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg inline-flex items-center gap-2">
                          <FileText className="w-5 h-5 text-green-600" />
                          <span className="text-sm text-green-700 font-medium">{selectedFile.name}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Submit Message */}
                  {submitMessage && (
                    <div className={`p-4 rounded-lg ${
                      submitMessage.type === 'success' 
                        ? 'bg-green-50 border border-green-200 text-green-700' 
                        : 'bg-red-50 border border-red-200 text-red-700'
                    }`}>
                      <p className="text-sm font-medium">{submitMessage.text}</p>
                    </div>
                  )}

                  {/* Botão de Envio */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-gradient-to-r from-[#004861] to-[#00A3C8] text-white font-semibold py-4 rounded-lg hover:shadow-lg hover:scale-[1.02] transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                  >
                    <Upload className="w-5 h-5" />
                    {isSubmitting ? 'Enviando...' : 'Enviar Currículo'}
                  </button>
                </form>

                {/* Nota Importante */}
                <div className="mt-8 p-4 bg-blue-50 border-l-4 border-[#00A3C8] rounded">
                  <p className="text-sm text-gray-700">
                    <strong className="text-[#004861]">Importante:</strong> Analisamos todos os currículos recebidos e entramos em contato apenas com os candidatos selecionados para entrevista. Agradecemos seu interesse em fazer parte da MedPrime!
                  </p>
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
