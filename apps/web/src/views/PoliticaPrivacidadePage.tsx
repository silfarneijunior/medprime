"use client";

import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from '@/lib/router-shim';
import { ChevronRight } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function PoliticaPrivacidadePage() {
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
        <title>Política de Privacidade | MedPrime</title>
        <meta name="description" content="Política de Privacidade da Clínica MedPrime - Como coletamos, utilizamos e protegemos seus dados pessoais." />
        <link rel="canonical" href="https://www.medprime.com.br/politica-de-privacidade" />
      </Helmet>

      <Header />

      {/* Breadcrumb */}
      <div className="bg-gray-50 border-b border-gray-200">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Link to="/" className="hover:text-[#00A3C8]">Início</Link>
            <span>/</span>
            <span className="text-gray-900">Política de Privacidade</span>
          </div>
        </div>
      </div>

      {/* Hero */}
      <div className="relative bg-gradient-to-r from-[#004861] to-[#00A3C8] py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Política de Privacidade
          </h1>
          <p className="text-xl text-white/90">
            Transparência no tratamento dos seus dados pessoais
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="bg-blue-50 border-l-4 border-[#00A3C8] p-6 mb-8">
            <p className="text-gray-700">
              <strong>Última atualização:</strong> Janeiro de 2024
            </p>
            <p className="text-gray-700 mt-2">
              A MedPrime está comprometida com a proteção da sua privacidade e dos seus dados pessoais. 
              Esta Política de Privacidade descreve como coletamos, usamos, armazenamos e protegemos suas informações.
            </p>
          </div>

          <div className="prose prose-lg max-w-none space-y-8">
            {/* Section 1 */}
            <section>
              <h2 className="text-2xl font-bold text-[#004861] mb-4">1. Informações que Coletamos</h2>
              
              <h3 className="text-xl font-semibold text-gray-900 mb-3">1.1 Dados Pessoais</h3>
              <p className="text-gray-700 mb-4">
                Coletamos informações pessoais quando você:
              </p>
              <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-4">
                <li>Agenda uma consulta ou exame</li>
                <li>Preenche formulários em nosso site</li>
                <li>Entra em contato conosco por telefone, e-mail ou WhatsApp</li>
                <li>Cadastra-se em nossa área do paciente</li>
                <li>Participa de pesquisas de satisfação</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-900 mb-3">1.2 Tipos de Dados Coletados</h3>
              <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-4">
                <li><strong>Dados de identificação:</strong> nome completo, CPF, RG, data de nascimento</li>
                <li><strong>Dados de contato:</strong> endereço, telefone, e-mail</li>
                <li><strong>Dados de saúde:</strong> histórico médico, exames, prontuários, prescrições</li>
                <li><strong>Dados financeiros:</strong> informações de convênios, formas de pagamento</li>
                <li><strong>Dados de navegação:</strong> endereço IP, cookies, páginas visitadas</li>
              </ul>
            </section>

            {/* Section 2 */}
            <section>
              <h2 className="text-2xl font-bold text-[#004861] mb-4">2. Como Utilizamos Seus Dados</h2>
              
              <p className="text-gray-700 mb-4">
                Utilizamos suas informações pessoais para:
              </p>
              <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-4">
                <li>Prestar atendimento médico e realizar procedimentos</li>
                <li>Agendar consultas, exames e procedimentos</li>
                <li>Enviar lembretes de consultas e resultados de exames</li>
                <li>Processar pagamentos e questões relacionadas a convênios</li>
                <li>Manter registros médicos e prontuários</li>
                <li>Comunicar informações importantes sobre nossos serviços</li>
                <li>Enviar newsletters e materiais informativos (com seu consentimento)</li>
                <li>Melhorar nossos serviços e experiência do paciente</li>
                <li>Cumprir obrigações legais e regulatórias</li>
              </ul>
            </section>

            {/* Section 3 */}
            <section>
              <h2 className="text-2xl font-bold text-[#004861] mb-4">3. Base Legal para o Tratamento</h2>
              
              <p className="text-gray-700 mb-4">
                Tratamos seus dados pessoais com base nas seguintes hipóteses legais previstas na LGPD:
              </p>
              <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-4">
                <li><strong>Execução de contrato:</strong> para prestação de serviços médicos contratados</li>
                <li><strong>Consentimento:</strong> para envio de comunicações de marketing e newsletters</li>
                <li><strong>Obrigação legal:</strong> para cumprimento de regulamentações de saúde e fiscais</li>
                <li><strong>Tutela da saúde:</strong> para procedimentos médicos e cuidados de saúde</li>
                <li><strong>Legítimo interesse:</strong> para melhoria dos serviços e prevenção de fraudes</li>
              </ul>
            </section>

            {/* Section 4 */}
            <section>
              <h2 className="text-2xl font-bold text-[#004861] mb-4">4. Compartilhamento de Dados</h2>
              
              <p className="text-gray-700 mb-4">
                Seus dados pessoais podem ser compartilhados com:
              </p>
              <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-4">
                <li><strong>Profissionais de saúde:</strong> médicos, enfermeiros e outros profissionais envolvidos no seu atendimento</li>
                <li><strong>Convênios médicos:</strong> para autorização e faturamento de procedimentos</li>
                <li><strong>Laboratórios e clínicas parceiras:</strong> para realização de exames e procedimentos</li>
                <li><strong>Prestadores de serviços:</strong> empresas de tecnologia, armazenamento de dados e comunicação</li>
                <li><strong>Autoridades governamentais:</strong> quando exigido por lei ou ordem judicial</li>
              </ul>
              
              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 my-4">
                <p className="text-gray-700">
                  <strong>Importante:</strong> Todos os parceiros e prestadores de serviços são obrigados contratualmente 
                  a manter a confidencialidade e segurança dos seus dados, utilizando-os apenas para as finalidades autorizadas.
                </p>
              </div>
            </section>

            {/* Section 5 */}
            <section>
              <h2 className="text-2xl font-bold text-[#004861] mb-4">5. Segurança dos Dados</h2>
              
              <p className="text-gray-700 mb-4">
                A MedPrime adota medidas técnicas e organizacionais para proteger seus dados pessoais:
              </p>
              <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-4">
                <li>Criptografia de dados sensíveis durante transmissão e armazenamento</li>
                <li>Controles de acesso restrito às informações</li>
                <li>Servidores seguros e backups regulares</li>
                <li>Treinamento regular da equipe sobre privacidade e proteção de dados</li>
                <li>Monitoramento contínuo de sistemas e processos</li>
                <li>Atualização constante de medidas de segurança</li>
              </ul>
            </section>

            {/* Section 6 */}
            <section>
              <h2 className="text-2xl font-bold text-[#004861] mb-4">6. Retenção de Dados</h2>
              
              <p className="text-gray-700 mb-4">
                Mantemos seus dados pessoais pelo tempo necessário para:
              </p>
              <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-4">
                <li><strong>Prontuários médicos:</strong> no mínimo 20 anos, conforme exigido pelo Conselho Federal de Medicina</li>
                <li><strong>Dados financeiros:</strong> 5 anos, conforme legislação tributária</li>
                <li><strong>Dados de marketing:</strong> até a revogação do consentimento</li>
                <li><strong>Outros dados:</strong> pelo tempo necessário às finalidades para as quais foram coletados ou conforme exigido por lei</li>
              </ul>
            </section>

            {/* Section 7 */}
            <section>
              <h2 className="text-2xl font-bold text-[#004861] mb-4">7. Seus Direitos</h2>
              
              <p className="text-gray-700 mb-4">
                De acordo com a LGPD, você tem direito a:
              </p>
              <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-4">
                <li><strong>Confirmar</strong> se tratamos seus dados pessoais</li>
                <li><strong>Acessar</strong> seus dados pessoais</li>
                <li><strong>Corrigir</strong> dados incompletos, inexatos ou desatualizados</li>
                <li><strong>Anonimizar, bloquear ou eliminar</strong> dados desnecessários ou excessivos</li>
                <li><strong>Solicitar portabilidade</strong> dos dados a outro fornecedor</li>
                <li><strong>Eliminar</strong> dados tratados com consentimento (exceto quando houver obrigação legal de manutenção)</li>
                <li><strong>Obter informações</strong> sobre compartilhamento de dados</li>
                <li><strong>Revogar consentimento</strong> a qualquer momento</li>
                <li><strong>Opor-se</strong> ao tratamento de dados</li>
              </ul>

              <p className="text-gray-700 mt-4">
                Para exercer seus direitos, entre em contato através do e-mail:{' '}
                <a href="mailto:privacidade@medprime.com.br" className="text-[#00A3C8] hover:underline font-medium">
                  privacidade@medprime.com.br
                </a>
              </p>
            </section>

            {/* Section 8 */}
            <section>
              <h2 className="text-2xl font-bold text-[#004861] mb-4">8. Cookies e Tecnologias Similares</h2>
              
              <p className="text-gray-700 mb-4">
                Nosso site utiliza cookies e tecnologias similares para:
              </p>
              <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-4">
                <li>Melhorar a experiência de navegação</li>
                <li>Analisar o tráfego do site</li>
                <li>Personalizar conteúdo</li>
                <li>Lembrar suas preferências</li>
              </ul>

              <p className="text-gray-700 mt-4">
                Você pode gerenciar ou desabilitar cookies através das configurações do seu navegador. 
                No entanto, isso pode afetar algumas funcionalidades do site.
              </p>
            </section>

            {/* Section 9 */}
            <section>
              <h2 className="text-2xl font-bold text-[#004861] mb-4">9. Menores de Idade</h2>
              
              <p className="text-gray-700 mb-4">
                O tratamento de dados de crianças e adolescentes é realizado no melhor interesse do menor, 
                com o consentimento de pelo menos um dos pais ou responsável legal, conforme exigido pela LGPD.
              </p>
            </section>

            {/* Section 10 */}
            <section>
              <h2 className="text-2xl font-bold text-[#004861] mb-4">10. Alterações nesta Política</h2>
              
              <p className="text-gray-700 mb-4">
                Esta Política de Privacidade pode ser atualizada periodicamente. Sempre que houver alterações significativas, 
                você será notificado através do site ou por e-mail. A data da última atualização está indicada no início desta página.
              </p>
            </section>

            {/* Section 11 */}
            <section>
              <h2 className="text-2xl font-bold text-[#004861] mb-4">11. Encarregado de Proteção de Dados (DPO)</h2>
              
              <p className="text-gray-700 mb-4">
                Para questões relacionadas à proteção de dados pessoais, entre em contato com nosso Encarregado:
              </p>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-gray-700">
                  <strong>E-mail:</strong>{' '}
                  <a href="mailto:privacidade@medprime.com.br" className="text-[#00A3C8] hover:underline">
                    privacidade@medprime.com.br
                  </a>
                </p>
                <p className="text-gray-700 mt-2">
                  <strong>Endereço:</strong> Av. T-9, 2392 - Jardim América, Goiânia - GO
                </p>
              </div>
            </section>

            {/* Section 12 */}
            <section>
              <h2 className="text-2xl font-bold text-[#004861] mb-4">12. Legislação e Foro</h2>
              
              <p className="text-gray-700 mb-4">
                Esta Política de Privacidade é regida pela Lei Geral de Proteção de Dados (Lei nº 13.709/2018), 
                pelo Marco Civil da Internet (Lei nº 12.965/2014) e demais normas aplicáveis.
              </p>
              <p className="text-gray-700">
                Quaisquer disputas decorrentes desta política serão submetidas ao foro da Comarca de Goiânia - GO.
              </p>
            </section>
          </div>

          {/* Contact CTA */}
          <div className="mt-12 bg-gradient-to-r from-[#004861] to-[#00A3C8] rounded-lg p-8 text-center text-white">
            <h3 className="text-2xl font-bold mb-4">Dúvidas sobre nossa Política de Privacidade?</h3>
            <p className="text-lg mb-6">
              Nossa equipe está pronta para esclarecer todas as suas questões
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contato"
                className="bg-white text-[#004861] px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-block"
              >
                Fale Conosco
              </Link>
              <a
                href="mailto:privacidade@medprime.com.br"
                className="bg-[#00A3C8] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#004861] transition-colors border-2 border-white"
              >
                privacidade@medprime.com.br
              </a>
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
