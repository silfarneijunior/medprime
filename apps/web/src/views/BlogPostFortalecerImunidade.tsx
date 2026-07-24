"use client";

import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from '@/lib/router-shim';
import { ChevronRight, Calendar, Clock, Eye, Tag as TagIcon } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { blogPosts } from '../data/blog';

export default function BlogPostFortalecerImunidade() {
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

  const post = blogPosts.find(p => p.slug === 'fortalecer-imunidade-evitar-gripe');
  if (!post) return null;

  // Get related posts from same category
  const relatedPosts = blogPosts
    .filter(p => p.category === post.category && p.id !== post.id)
    .slice(0, 3);

  return (
    <>
      <Helmet>
        <title>{post.title} | Blog MedPrime</title>
        <meta name="description" content={post.excerpt} />
        <meta name="keywords" content={post.tags.join(', ')} />
        <link rel="canonical" href={`https://medprime.com.br/blog/${post.slug}`} />
      </Helmet>

      <Header />

      {/* Hero Section */}
      <div className="relative h-[400px] bg-gradient-to-r from-[#004861]/90 to-[#00A3C8]/90 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${post.image})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#004861]/90 to-[#00A3C8]/90" />
        <div className="relative container mx-auto px-4 h-full flex flex-col justify-end pb-12">
          <div className="mb-4">
            <span className="bg-[#00A3C8] text-white px-4 py-1 rounded-full text-sm font-medium">
              {post.category}
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 max-w-4xl">
            {post.title}
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-white/90 text-sm">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span>{new Date(post.date).toLocaleDateString('pt-BR')}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>{post.readTime} de leitura</span>
            </div>
            <div className="flex items-center gap-2">
              <Eye className="w-4 h-4" />
              <span>{post.views.toLocaleString()} visualizações</span>
            </div>
          </div>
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
            <Link to="/blog" className="hover:text-[#00A3C8] transition-colors">
              Blog
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900 font-medium">{post.title}</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Article Content */}
          <article className="prose prose-lg max-w-none">
            <p className="lead text-xl text-gray-700 mb-8">
              {post.subtitle}
            </p>

            <p className="text-gray-700 mb-6">
              <strong>Autor: Guilherme Silva</strong>
            </p>

            <h2 className="text-2xl font-bold text-[#004861] mt-8 mb-4">
              Coriza nasal é um dos principais sintomas da gripe
            </h2>

            <p className="text-gray-700 leading-relaxed mb-6">
              Febre alta, tosse e dor no corpo são sintomas comuns da gripe. Ela é uma infecção viral causada pelo vírus Influenza que acomete o sistema respiratório superior e inferior. E, com a proximidade do inverno, é preciso cuidado para evitar a doença.
            </p>

            <p className="text-gray-700 leading-relaxed mb-6">
              A infectologista Melissa Fonseca Andrade, da Rede Meridional/Kora Saúde, explica que a gripe é muito confundida com os resfriados e popularmente os quadros respiratórios são todos chamados de 'gripe'. "Existem várias diferenças entre essas duas doenças, porém as mais importantes são: a gripe é causada pelo vírus Influenza e o resfriado pelo vírus Rinovírus e algumas vezes o Parainfluenza. A gripe costuma ter febre e os sintomas são mais intensos e duram em média de sete a 10 dias. Enquanto isso, no resfriado os sintomas são mais leves, raramente tem febre, e a duração da doença é cerca de cinco dias".
            </p>

            <p className="text-gray-700 leading-relaxed mb-6">
              Essas doenças ocorrem mais no inverno porque o clima frio e seco propicia maior replicação de ambos vírus e também permanecem mais infecciosos neste período facilitando a transmissão. "Além do que no frio as pessoas tendem a ficar mais próximas, por vezes juntas em casa em ambientes fechados, aumentando a transmissão. Apesar da fala 'não saia de casa sem um casaco que irá pegar um resfriado', o uso do casaco não evitará essas doenças", diz a médica.
            </p>

            <p className="text-gray-700 leading-relaxed mb-6">
              A transmissão da doença se dá pelas gotículas expelidas pelo paciente doente ao falar, tossir, espirrar e podem ser inaladas diretamente pelo sistema respiratório ou contaminar ambientes próximos ao paciente que pode levar o vírus para os olhos, nariz ou boca. Assim a gripe é uma doença contagiosa e é transmitida de pessoa a pessoa.
            </p>

            <h2 className="text-2xl font-bold text-[#004861] mt-8 mb-4">
              TRATAMENTOS
            </h2>

            <p className="text-gray-700 leading-relaxed mb-6">
              A infectologista Anna Turdo, da Rede de Hospitais São Camilo de São Paulo, conta que, geralmente, o vírus está na secreção respiratória do paciente infectado. "Assim, através do espirro e da tosse, ele pode contaminar pessoas em um raio de 1 a 2 metros. Esse risco é minimizado se o doente optar por utilizar máscara desde o início do quadro até resolução dos sintomas", explica. Outra forma de contágio é o contato direto com a secreção ou com objeto contaminado indiretamente. "A lavagem das mãos ou uso de álcool em gel deve ser incentivado".
            </p>

            <p className="text-gray-700 leading-relaxed mb-6">
              Os principais sintomas da gripe são coriza nasal, dor de garganta, dores nos músculos, febre e dor de cabeça. O diagnóstico clínico se apoia nos sintomas do paciente e na circulação viral naquele momento, tornando provável o quadro ser decorrente do vírus Influenza que causa a gripe.
            </p>

            <div className="bg-[#E0F2F7] border-l-4 border-[#00A3C8] p-6 rounded-r my-8">
              <p className="text-gray-700 leading-relaxed italic">
                "Em pacientes que procuram o hospital, é feita testagem biomolecular de Swab Nasal e de Orofaringe, ou seja, o cotonete longo introduzido no nariz e na garganta para pesquisar os vírus que estão causando o quadro"
              </p>
            </div>

            <p className="text-gray-700 leading-relaxed mb-6">
              A infectologista explica que a gripe e o resfriado em pessoas saudáveis serão autolimitados, ou seja, de cinco a sete dias a doença melhora sozinha. "Pacientes grávidas ou com imunidade baixa, como pacientes com câncer, devem procurar o atendimento ainda no início dos sintomas. A maioria das infecções virais não tem tratamento específico. O Oseltamivir é uma medicação específica contra o vírus da Influenza, causadora da gripe. Mas nos estudos, vemos pouco benefício para pacientes sem fatores de risco e com quadro leve, já que a medicação pode ter efeitos colaterais e não ter a diminuição de sintomas leves com tempo muito menor do que a melhora natural do organismo teria. Assim, temos indicação específica da medicação em casos graves e pacientes de risco", diz Anna Turdo.
            </p>

            <p className="text-gray-700 leading-relaxed mb-6">
              Melissa Fonseca Andrade diz que a principal forma de prevenção é a vacina contra Influenza que é anual e compreende o vírus H1N1 e os vírus que mais circularam no ano anterior e por vezes o Influenza B. "É indicada para todas as pessoas do grupo de risco de complicações, profissionais da saúde, das forças armadas/segurança pública e do sistema penitenciário. As contra indicações são alergias a proteína do ovo e, caso esteja com febre, a vacina deve ser adiada. A vacina é produzida com vírus inativo portanto não causa doença".
            </p>

            <h2 className="text-2xl font-bold text-[#004861] mt-8 mb-4">
              Veja 5 dicas para evitar a gripe e aumentar a imunidade
            </h2>

            <h3 className="text-xl font-bold text-[#004861] mt-6 mb-3">
              1. Ter uma alimentação balanceada
            </h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              A alimentação balanceada permite que o corpo esteja nutrido, com boa quantidade de vitaminas e proteínas que são utilizadas em diversas etapas da resposta imunológica contra vírus e bactérias. Além disso, o excesso de peso está associado a pior evolução da gripe, podendo levar o paciente a internação e quadro grave.
            </p>

            <h3 className="text-xl font-bold text-[#004861] mt-6 mb-3">
              2. Mantenha o corpo hidratado
            </h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              Manter o corpo hidratado é fundamental para o bom funcionamento do organismo e ajuda na melhora dos sintomas gripais, fluidificando a secreção nasal para expelirmos todo muco produzido e não manter secreção retida que pode levar a complicações como sinusite e infecção de orelha. Além disso, mucosas (boca, nariz, olhos, garganta) mais hidratadas diminuem a vulnerabilidade para entrada dos vírus respiratórios no organismo.
            </p>

            <h3 className="text-xl font-bold text-[#004861] mt-6 mb-3">
              3. Boa noite de sono
            </h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              O sono de qualidade e de duração adequada é fundamental para manter a imunidade com boa resposta às infecções.
            </p>

            <h3 className="text-xl font-bold text-[#004861] mt-6 mb-3">
              4. Cuidados ao tossir e espirrar
            </h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              O recomendado é cobrir a boca e nariz ao tossir ou espirrar. E usar preferencialmente o cotovelo ou lenços para este fim, evitando o uso das mãos.
            </p>

            <h3 className="text-xl font-bold text-[#004861] mt-6 mb-3">
              5. Use máscaras
            </h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              O uso de máscaras por quem está com sintomas é recomendado quando precisar sair para ajudar a conter a transmissão para outros. O uso de máscaras por quem não está doente 'cria' uma barreira para a entrada do vírus no sistema respiratório.
            </p>
          </article>

          {/* Tags */}
          <div className="mt-12 pt-8 border-t">
            <div className="flex items-center gap-3 flex-wrap">
              <TagIcon className="w-5 h-5 text-[#00A3C8]" />
              <span className="text-sm font-semibold text-gray-700">Tags:</span>
              {post.tags.map(tag => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm hover:bg-[#00A3C8] hover:text-white transition-colors cursor-pointer"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Related Posts */}
          {relatedPosts.length > 0 && (
            <div className="mt-12 pt-8 border-t">
              <h2 className="text-2xl font-bold text-[#004861] mb-6">Artigos Relacionados</h2>
              <div className="grid md:grid-cols-3 gap-6">
                {relatedPosts.map(relatedPost => (
                  <Link
                    key={relatedPost.id}
                    to={`/blog/${relatedPost.slug}`}
                    className="group"
                  >
                    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow">
                      <div className="relative h-48 overflow-hidden">
                        <img
                          src={relatedPost.image}
                          alt={relatedPost.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                      </div>
                      <div className="p-4">
                        <h3 className="font-bold text-lg text-gray-900 group-hover:text-[#00A3C8] transition-colors mb-2 line-clamp-2">
                          {relatedPost.title}
                        </h3>
                        <p className="text-sm text-gray-600 line-clamp-2 mb-3">
                          {relatedPost.excerpt}
                        </p>
                        <div className="flex items-center gap-3 text-xs text-gray-500">
                          <div className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            <span>{relatedPost.readTime}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Eye className="w-3 h-3" />
                            <span>{relatedPost.views.toLocaleString()}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* CTA Section */}
          <div className="mt-12 bg-gradient-to-r from-[#004861] to-[#00A3C8] rounded-lg p-8 text-center text-white">
            <h2 className="text-2xl font-bold mb-4">Agende sua Consulta</h2>
            <p className="mb-6 text-white/90">
              Cuide da sua saúde com os especialistas da Clínica MedPrime
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://feegow.com/medprime"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-[#004861] px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                Agendamento Online
              </a>
              <a
                href="https://wa.me/5562399604508?text=Olá,%20vi%20no%20site.%20Gostaria%20de%20agendar%20uma%20consulta."
                target="_blank"
                rel="noopener noreferrer"
                className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-[#004861] transition-colors"
              >
                WhatsApp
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
