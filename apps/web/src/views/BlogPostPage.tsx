"use client";

import { useState, useEffect, useRef } from 'react';
import { useParams, Link, Navigate } from '@/lib/router-shim';
import { Helmet } from 'react-helmet-async';
import { Calendar, Clock, Eye, Tag, ArrowLeft, Share2, ChevronRight, Facebook, Twitter, Linkedin, Mail, Copy } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { blogPosts } from '../data/blog';

export default function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [showShareMenu, setShowShareMenu] = useState(false);
  const shareMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (shareMenuRef.current && !shareMenuRef.current.contains(event.target as Node)) {
        setShowShareMenu(false);
      }
    };

    if (showShareMenu) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showShareMenu]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  
  // Find the blog post
  const post = blogPosts.find(p => p.slug === slug);

  // If post not found, redirect to blog
  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  // Get related posts (same category, excluding current post)
  const relatedPosts = blogPosts
    .filter(p => p.category === post.category && p.id !== post.id)
    .slice(0, 3);

  const shareUrl = `https://medprime.com.br/blog/${post.slug}`;
  const shareText = post.title;

  const handleShare = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setShowShareMenu(prev => !prev);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(shareUrl).then(() => {
      alert('Link copiado para a área de transferência!');
      setShowShareMenu(false);
    });
  };

  // Enhanced SEO for MedPrime clinic
  const seoTitle = post.slug === 'fortalecer-imunidade-evitar-gripe' 
    ? `${post.title} | MedPrime Goiânia - Clínica Médica Jardim América`
    : `${post.title} | Blog MedPrime`;
  
  const seoDescription = post.slug === 'fortalecer-imunidade-evitar-gripe'
    ? `${post.excerpt} Consulte com especialistas da Clínica MedPrime em Goiânia, Goiás, no Jardim América. Infectologia e medicina preventiva.`
    : post.excerpt;

  const seoKeywords = post.slug === 'fortalecer-imunidade-evitar-gripe'
    ? `${post.tags.join(', ')}, MedPrime, Clínica Goiânia, Jardim América, Infectologia Goiás, Medicina Preventiva`
    : post.tags.join(', ');

  return (
    <>
      <Helmet>
        <title>{seoTitle}</title>
        <meta name="description" content={seoDescription} />
        <meta name="keywords" content={seoKeywords} />
        <link rel="canonical" href={shareUrl} />
        <meta property="og:title" content={seoTitle} />
        <meta property="og:description" content={seoDescription} />
        <meta property="og:image" content={post.image} />
        <meta property="og:url" content={shareUrl} />
        <meta property="og:type" content="article" />
        <meta property="og:site_name" content="MedPrime Goiânia" />
        {post.slug === 'fortalecer-imunidade-evitar-gripe' && (
          <>
            <meta name="geo.region" content="BR-GO" />
            <meta name="geo.placename" content="Goiânia" />
            <meta name="geo.position" content="-16.6869;-49.2648" />
            <meta property="article:published_time" content={post.date} />
            <meta property="article:author" content="MedPrime" />
            <meta property="article:section" content={post.category} />
            {post.tags.map(tag => (
              <meta key={tag} property="article:tag" content={tag} />
            ))}
          </>
        )}
      </Helmet>

      <Header />

      {/* Breadcrumb */}
      <div className="bg-gray-50 border-b border-gray-200">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Link to="/" className="hover:text-[#00A3C8]">Início</Link>
            <span>/</span>
            <Link to="/blog" className="hover:text-[#00A3C8]">Blog</Link>
            <span>/</span>
            <span className="text-gray-900">{post.title}</span>
          </div>
        </div>
      </div>

      {/* Hero Image */}
      <div className="relative h-[400px] bg-gray-900">
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <div className="container mx-auto">
            <span className="inline-block px-3 py-1 bg-[#00A3C8] text-white text-sm rounded-full mb-4">
              {post.category}
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
              {post.title}
            </h1>
            <p className="text-xl text-white/90 mb-4">{post.subtitle}</p>
          </div>
        </div>
      </div>

      {/* Article Meta */}
      <div className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-wrap items-center gap-4 md:gap-6 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span>{new Date(post.date).toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>{post.readTime} de leitura</span>
            </div>
            <div className="flex items-center gap-2">
              <Eye className="w-4 h-4" />
              <span>{post.views.toLocaleString()} visualizações</span>
            </div>
            <div className="ml-auto relative z-[100]" ref={shareMenuRef}>
              <button
                type="button"
                onClick={handleShare}
                className="flex items-center gap-2 text-[#00A3C8] hover:text-[#004861] transition-colors cursor-pointer select-none"
              >
                <Share2 className="w-4 h-4" />
                <span>Compartilhar</span>
              </button>
              
              {showShareMenu && (
                <div className="absolute right-0 top-full mt-2 bg-white rounded-lg shadow-2xl border border-gray-200 py-2 w-56 z-[100]">
                  <a
                    href={`https://wa.me/?text=${encodeURIComponent(shareText + ' - ' + shareUrl)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full px-4 py-2 hover:bg-gray-50 flex items-center gap-3 text-gray-700"
                  >
                    <div className="w-5 h-5 flex items-center justify-center">
                      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-[#25D366]">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                      </svg>
                    </div>
                    WhatsApp
                  </a>
                  
                  <a
                    href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full px-4 py-2 hover:bg-gray-50 flex items-center gap-3 text-gray-700"
                  >
                    <Facebook className="w-5 h-5 text-[#1877F2]" />
                    Facebook
                  </a>
                  
                  <a
                    href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full px-4 py-2 hover:bg-gray-50 flex items-center gap-3 text-gray-700"
                  >
                    <Twitter className="w-5 h-5 text-[#1DA1F2]" />
                    Twitter
                  </a>
                  
                  <a
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full px-4 py-2 hover:bg-gray-50 flex items-center gap-3 text-gray-700"
                  >
                    <Linkedin className="w-5 h-5 text-[#0A66C2]" />
                    LinkedIn
                  </a>
                  
                  <a
                    href={`mailto:?subject=${encodeURIComponent(shareText)}&body=${encodeURIComponent(shareText + '\n\n' + shareUrl)}`}
                    className="w-full px-4 py-2 hover:bg-gray-50 flex items-center gap-3 text-gray-700"
                  >
                    <Mail className="w-5 h-5 text-gray-600" />
                    E-mail
                  </a>
                  
                  <div className="border-t border-gray-200 my-1"></div>
                  
                  <button
                    type="button"
                    onClick={copyToClipboard}
                    className="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center gap-3 text-gray-700 cursor-pointer"
                  >
                    <Copy className="w-5 h-5 text-gray-600" />
                    Copiar link
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Back Button */}
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-[#00A3C8] hover:text-[#004861] mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Voltar ao Blog
          </Link>

          {/* Article Content */}
          <article className="prose prose-lg max-w-none">
            <p className="text-xl text-gray-700 leading-relaxed mb-8">
              {post.excerpt}
            </p>

            <div className="space-y-6 text-gray-700">
              {/* Content based on category */}
              {post.slug === 'fortalecer-imunidade-evitar-gripe' && (
                <>
                  <p className="mb-6">
                    <strong>Autor: Guilherme Silva</strong>
                  </p>

                  <h2 className="text-3xl font-bold text-[#004861] mt-8 mb-4">Coriza nasal é um dos principais sintomas da gripe</h2>
                  <p>
                    Febre alta, tosse e dor no corpo são sintomas comuns da gripe. Ela é uma infecção viral causada pelo vírus Influenza que acomete o sistema respiratório superior e inferior. E, com a proximidade do inverno, é preciso cuidado para evitar a doença.
                  </p>
                  
                  <p>
                    A infectologista Melissa Fonseca Andrade, da Rede Meridional/Kora Saúde, explica que a gripe é muito confundida com os resfriados e popularmente os quadros respiratórios são todos chamados de 'gripe'. "Existem várias diferenças entre essas duas doenças, porém as mais importantes são: a gripe é causada pelo vírus Influenza e o resfriado pelo vírus Rinovírus e algumas vezes o Parainfluenza. A gripe costuma ter febre e os sintomas são mais intensos e duram em média de sete a 10 dias. Enquanto isso, no resfriado os sintomas são mais leves, raramente tem febre, e a duração da doença é cerca de cinco dias".
                  </p>
                  
                  <p>
                    Essas doenças ocorrem mais no inverno porque o clima frio e seco propicia maior replicação de ambos vírus e também permanecem mais infecciosos neste período facilitando a transmissão. "Além do que no frio as pessoas tendem a ficar mais próximas, por vezes juntas em casa em ambientes fechados, aumentando a transmissão. Apesar da fala 'não saia de casa sem um casaco que irá pegar um resfriado', o uso do casaco não evitará essas doenças", diz a médica.
                  </p>

                  <p>
                    A transmissão da doença se dá pelas gotículas expelidas pelo paciente doente ao falar, tossir, espirrar e podem ser inaladas diretamente pelo sistema respiratório ou contaminar ambientes próximos ao paciente que pode levar o vírus para os olhos, nariz ou boca. Assim a gripe é uma doença contagiosa e é transmitida de pessoa a pessoa.
                  </p>

                  <h2 className="text-3xl font-bold text-[#004861] mt-8 mb-4">TRATAMENTOS</h2>
                  <p>
                    A infectologista Anna Turdo, da Rede de Hospitais São Camilo de São Paulo, conta que, geralmente, o vírus está na secreção respiratória do paciente infectado. "Assim, através do espirro e da tosse, ele pode contaminar pessoas em um raio de 1 a 2 metros. Esse risco é minimizado se o doente optar por utilizar máscara desde o início do quadro até resolução dos sintomas", explica. Outra forma de contágio é o contato direto com a secreção ou com objeto contaminado indiretamente. "A lavagem das mãos ou uso de álcool em gel deve ser incentivado".
                  </p>
                  
                  <p>
                    Os principais sintomas da gripe são coriza nasal, dor de garganta, dores nos músculos, febre e dor de cabeça. O diagnóstico clínico se apoia nos sintomas do paciente e na circulação viral naquele momento, tornando provável o quadro ser decorrente do vírus Influenza que causa a gripe.
                  </p>

                  <div className="bg-[#E0F2F7] border-l-4 border-[#00A3C8] p-6 rounded-r my-8">
                    <p className="italic">
                      "Em pacientes que procuram o hospital, é feita testagem biomolecular de Swab Nasal e de Orofaringe, ou seja, o cotonete longo introduzido no nariz e na garganta para pesquisar os vírus que estão causando o quadro"
                    </p>
                  </div>

                  <p>
                    A infectologista explica que a gripe e o resfriado em pessoas saudáveis serão autolimitados, ou seja, de cinco a sete dias a doença melhora sozinha. "Pacientes grávidas ou com imunidade baixa, como pacientes com câncer, devem procurar o atendimento ainda no início dos sintomas. A maioria das infecções virais não tem tratamento específico. O Oseltamivir é uma medicação específica contra o vírus da Influenza, causadora da gripe. Mas nos estudos, vemos pouco benefício para pacientes sem fatores de risco e com quadro leve, já que a medicação pode ter efeitos colaterais e não ter a diminuição de sintomas leves com tempo muito menor do que a melhora natural do organismo teria. Assim, temos indicação específica da medicação em casos graves e pacientes de risco", diz Anna Turdo.
                  </p>
                  
                  <p>
                    Melissa Fonseca Andrade diz que a principal forma de prevenção é a vacina contra Influenza que é anual e compreende o vírus H1N1 e os vírus que mais circularam no ano anterior e por vezes o Influenza B. "É indicada para todas as pessoas do grupo de risco de complicações, profissionais da saúde, das forças armadas/segurança pública e do sistema penitenciário. As contra indicações são alergias a proteína do ovo e, caso esteja com febre, a vacina deve ser adiada. A vacina é produzida com vírus inativo portanto não causa doença".
                  </p>

                  <h2 className="text-3xl font-bold text-[#004861] mt-8 mb-4"><strong>Veja 5 dicas para evitar a gripe e aumentar a imunidade</strong></h2>
                  
                  <h3 className="text-2xl font-bold text-[#004861] mt-6 mb-3">1. Ter uma alimentação balanceada</h3>
                  <p>
                    A alimentação balanceada permite que o corpo esteja nutrido, com boa quantidade de vitaminas e proteínas que são utilizadas em diversas etapas da resposta imunológica contra vírus e bactérias. Além disso, o excesso de peso está associado a pior evolução da gripe, podendo levar o paciente a internação e quadro grave.
                  </p>

                  <h3 className="text-2xl font-bold text-[#004861] mt-6 mb-3">2. Mantenha o corpo hidratado</h3>
                  <p>
                    Manter o corpo hidratado é fundamental para o bom funcionamento do organismo e ajuda na melhora dos sintomas gripais, fluidificando a secreção nasal para expelirmos todo muco produzido e não manter secreção retida que pode levar a complicações como sinusite e infecção de orelha. Além disso, mucosas (boca, nariz, olhos, garganta) mais hidratadas diminuem a vulnerabilidade para entrada dos vírus respiratórios no organismo.
                  </p>

                  <h3 className="text-2xl font-bold text-[#004861] mt-6 mb-3">3. Boa noite de sono</h3>
                  <p>
                    O sono de qualidade e de duração adequada é fundamental para manter a imunidade com boa resposta às infecções.
                  </p>

                  <h3 className="text-2xl font-bold text-[#004861] mt-6 mb-3">4. Cuidados ao tossir e espirrar</h3>
                  <p>
                    O recomendado é cobrir a boca e nariz ao tossir ou espirrar. E usar preferencialmente o cotovelo ou lenços para este fim, evitando o uso das mãos.
                  </p>

                  <h3 className="text-2xl font-bold text-[#004861] mt-6 mb-3">5. Use máscaras</h3>
                  <p>
                    O uso de máscaras por quem está com sintomas é recomendado quando precisar sair para ajudar a conter a transmissão para outros. O uso de máscaras por quem não está doente 'cria' uma barreira para a entrada do vírus no sistema respiratório.
                  </p>
                </>
              )}

              {post.slug !== 'fortalecer-imunidade-evitar-gripe' && post.category === 'Saúde Mental' && (
                <>
                  <h2>Entendendo a condição</h2>
                  <p>
                    A saúde mental é tão importante quanto a saúde física. Problemas emocionais e psicológicos podem afetar 
                    significativamente a qualidade de vida, relacionamentos e desempenho profissional.
                  </p>
                  
                  <h2>Principais sintomas</h2>
                  <p>
                    É fundamental estar atento aos sinais de alerta. Mudanças no humor, padrões de sono alterados, 
                    dificuldade de concentração e isolamento social podem indicar que algo não está bem.
                  </p>
                  
                  <h2>Quando buscar ajuda profissional</h2>
                  <p>
                    Não hesite em procurar um profissional de saúde mental se os sintomas persistirem por mais de duas semanas 
                    ou interferirem nas suas atividades diárias. O tratamento precoce é fundamental para uma recuperação mais rápida.
                  </p>
                  
                  <h2>Opções de tratamento</h2>
                  <p>
                    O tratamento pode incluir psicoterapia, medicação ou uma combinação de ambos. Cada caso é único e 
                    o plano de tratamento deve ser personalizado de acordo com as necessidades individuais.
                  </p>
                </>
              )}

              {post.category === 'Cardiologia' && (
                <>
                  <h2>Saúde do coração</h2>
                  <p>
                    As doenças cardiovasculares são a principal causa de morte no Brasil. A prevenção e o diagnóstico precoce 
                    são essenciais para manter a saúde do coração e evitar complicações graves.
                  </p>
                  
                  <h2>Fatores de risco</h2>
                  <p>
                    Hipertensão, diabetes, colesterol alto, sedentarismo, obesidade, tabagismo e histórico familiar são os 
                    principais fatores de risco. Muitos deles podem ser controlados com mudanças no estilo de vida.
                  </p>
                  
                  <h2>Exames preventivos</h2>
                  <p>
                    Realizar check-ups cardiológicos regulares é fundamental, especialmente após os 40 anos. Exames como 
                    eletrocardiograma, ecocardiograma e teste ergométrico ajudam a detectar problemas precocemente.
                  </p>
                  
                  <h2>Mudanças no estilo de vida</h2>
                  <p>
                    Alimentação saudável, atividade física regular, controle do estresse e sono adequado são pilares 
                    fundamentais para a saúde cardiovascular.
                  </p>
                </>
              )}

              {post.category === 'Endocrinologia' && (
                <>
                  <h2>Sistema endócrino</h2>
                  <p>
                    Os hormônios regulam praticamente todas as funções do corpo. Desequilíbrios hormonais podem causar 
                    diversos sintomas e afetar significativamente a qualidade de vida.
                  </p>
                  
                  <h2>Sinais de alerta</h2>
                  <p>
                    Cansaço excessivo, alterações de peso, mudanças de humor, problemas de pele e cabelo, e alterações 
                    menstruais podem indicar problemas endocrinológicos.
                  </p>
                  
                  <h2>Diagnóstico</h2>
                  <p>
                    Exames de sangue para avaliar os níveis hormonais são fundamentais para o diagnóstico preciso. 
                    Quanto mais cedo identificado, mais eficaz será o tratamento.
                  </p>
                  
                  <h2>Tratamento e acompanhamento</h2>
                  <p>
                    O tratamento pode incluir reposição hormonal, medicamentos específicos e mudanças no estilo de vida. 
                    O acompanhamento regular com endocrinologista é essencial.
                  </p>
                </>
              )}

              {(post.category === 'Ginecologia' || post.category === 'Medicina Preventiva') && (
                <>
                  <h2>A importância da prevenção</h2>
                  <p>
                    Exames preventivos regulares são fundamentais para detectar problemas de saúde em estágios iniciais, 
                    quando o tratamento é mais eficaz e as chances de cura são maiores.
                  </p>
                  
                  <h2>Quando realizar</h2>
                  <p>
                    A frequência dos exames varia de acordo com a idade, histórico familiar e fatores de risco individuais. 
                    Consulte seu médico para estabelecer um calendário adequado para você.
                  </p>
                  
                  <h2>Principais exames</h2>
                  <p>
                    Dependendo da idade e perfil de risco, diversos exames podem ser recomendados. É importante 
                    não negligenciar esses cuidados preventivos.
                  </p>
                  
                  <h2>Benefícios do acompanhamento regular</h2>
                  <p>
                    Além da detecção precoce de doenças, as consultas regulares permitem orientação sobre hábitos saudáveis, 
                    vacinação e esclarecimento de dúvidas sobre saúde.
                  </p>
                </>
              )}

              {post.category === 'Ortopedia' && (
                <>
                  <h2>Saúde musculoesquelética</h2>
                  <p>
                    Problemas ortopédicos afetam milhões de brasileiros e podem causar dor crônica, limitação de movimentos 
                    e redução significativa na qualidade de vida.
                  </p>
                  
                  <h2>Causas comuns</h2>
                  <p>
                    Má postura, movimentos repetitivos, sobrecarga, sedentarismo e lesões traumáticas são as principais 
                    causas de problemas ortopédicos. A prevenção é sempre o melhor caminho.
                  </p>
                  
                  <h2>Diagnóstico preciso</h2>
                  <p>
                    Exames de imagem como raio-X, ressonância magnética e ultrassonografia ajudam a identificar com precisão 
                    o problema e orientar o melhor tratamento.
                  </p>
                  
                  <h2>Opções de tratamento</h2>
                  <p>
                    O tratamento pode incluir fisioterapia, medicamentos, infiltrações e, em casos mais graves, cirurgia. 
                    Cada caso deve ser avaliado individualmente para determinar a melhor abordagem.
                  </p>
                </>
              )}

              {(post.category === 'Pneumologia' || post.category === 'Gastroenterologia' || post.category === 'Nutrologia') && (
                <>
                  <h2>Entendendo a condição</h2>
                  <p>
                    Esta condição afeta milhões de pessoas e pode impactar significativamente a qualidade de vida. 
                    O conhecimento sobre a doença é o primeiro passo para o controle efetivo.
                  </p>
                  
                  <h2>Fatores desencadeantes</h2>
                  <p>
                    Diversos fatores podem desencadear ou piorar os sintomas. Identificar esses gatilhos é fundamental 
                    para evitar crises e manter a condição sob controle.
                  </p>
                  
                  <h2>Tratamento adequado</h2>
                  <p>
                    O tratamento deve ser individualizado e pode incluir medicamentos, mudanças na dieta, 
                    ajustes no estilo de vida e acompanhamento médico regular.
                  </p>
                  
                  <h2>Qualidade de vida</h2>
                  <p>
                    Com o tratamento adequado e seguindo as orientações médicas, é possível ter uma vida normal e 
                    com qualidade, mesmo convivendo com a condição.
                  </p>
                </>
              )}

              <div className="bg-blue-50 border-l-4 border-[#00A3C8] p-6 my-8">
                <h3 className="text-lg font-bold text-[#004861] mb-2">Importante</h3>
                <p className="text-gray-700 mb-0">
                  Este artigo tem caráter informativo e não substitui a consulta médica. Se você apresenta sintomas ou 
                  tem dúvidas sobre sua saúde, agende uma consulta com um especialista da MedPrime.
                </p>
              </div>
            </div>

            {/* Tags */}
            <div className="mt-8 pt-8 border-t border-gray-200">
              <div className="flex items-center gap-2 flex-wrap">
                <Tag className="w-5 h-5 text-gray-400" />
                {post.tags.map(tag => (
                  <Link
                    key={tag}
                    to={`/blog?tag=${encodeURIComponent(tag)}`}
                    className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm hover:bg-[#00A3C8] hover:text-white transition-colors"
                  >
                    {tag}
                  </Link>
                ))}
              </div>
            </div>
          </article>

          {/* CTA */}
          <div className="mt-12 bg-gradient-to-r from-[#004861] to-[#00A3C8] rounded-lg p-8 text-center text-white">
            <h3 className="text-2xl font-bold mb-4">Precisa de orientação médica?</h3>
            <p className="text-lg mb-6">
              Agende uma consulta com nossos especialistas e cuide da sua saúde com quem entende
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://components-legacy.feegow.com/index.php/agendamento-online/client/5522466-AAAW"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-[#004861] px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                Agendar Consulta
              </a>
              <a
                href="https://wa.me/556239960508?text=Olá,%20vi%20no%20site.%20Gostaria%20de%20agendar%20uma%20consulta."
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#25D366] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#25D366]/90 transition-colors"
              >
                WhatsApp
              </a>
            </div>
          </div>

          {/* Related Posts */}
          {relatedPosts.length > 0 && (
            <div className="mt-16">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Artigos Relacionados</h2>
              <div className="grid md:grid-cols-3 gap-6">
                {relatedPosts.map(relatedPost => (
                  <Link
                    key={relatedPost.id}
                    to={`/blog/${relatedPost.slug}`}
                    className="group bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow"
                  >
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={relatedPost.image}
                        alt={relatedPost.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-4">
                      <span className="text-xs text-[#00A3C8] font-semibold">
                        {relatedPost.category}
                      </span>
                      <h3 className="text-lg font-bold text-gray-900 mt-2 mb-2 group-hover:text-[#00A3C8] transition-colors line-clamp-2">
                        {relatedPost.title}
                      </h3>
                      <p className="text-sm text-gray-600 line-clamp-2">
                        {relatedPost.excerpt}
                      </p>
                      <div className="flex items-center gap-2 mt-3 text-xs text-gray-500">
                        <Clock className="w-3 h-3" />
                        <span>{relatedPost.readTime}</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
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
