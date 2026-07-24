"use client";

import { BrowserRouter as Router, Routes, Route, Navigate } from '@/lib/router-shim';
import ScrollToTop from './components/ScrollToTop';
import HomePage from '@/views/HomePage';
import AlergiaImunologiaPage from '@/views/AlergiaImunologiaPage';
import CardiologiaPage from '@/views/CardiologiaPage';
import ClinicaGeralPage from '@/views/ClinicaGeralPage';
import DermatologiaPage from '@/views/DermatologiaPage';
import EndocrinologiaPage from '@/views/EndocrinologiaPage';
import GastroenterologiaPage from '@/views/GastroenterologiaPage';
import GastropediatriaPage from '@/views/GastropediatriaPage';
import GeriatriaPage from '@/views/GeriatriaPage';
import GinecologiaPage from '@/views/GinecologiaPage';
import InfectologiaPage from '@/views/InfectologiaPage';
import NeurologiaPage from '@/views/NeurologiaPage';
import NeuropediatriaPage from '@/views/NeuropediatriaPage';
import EndocrinopediatriaPage from '@/views/EndocrinopediatriaPage';
import ObstetriciaPage from '@/views/ObstetriciaPage';
import OftalmologiaPage from '@/views/OftalmologiaPage';
import OrtopediaPage from '@/views/OrtopediaPage';
import OtorrinolaringologiaPage from '@/views/OtorrinolaringologiaPage';
import PediatriaPage from '@/views/PediatriaPage';
import PneumologiaPage from '@/views/PneumologiaPage';
import PneumopediatriaPage from '@/views/PneumopediatriaPage';
import PsicologiaPage from '@/views/PsicologiaPage';
import PsiquiatriaPage from '@/views/PsiquiatriaPage';
import ReumatologiaPage from '@/views/ReumatologiaPage';
import UrologiaPage from '@/views/UrologiaPage';
import ProctologiaPage from '@/views/ProctologiaPage';
import CorpoClinicoPage from '@/views/CorpoClinicoPage';
import ExamesImagemPage from '@/views/ExamesImagemPage';
import ExamesLaboratorioPage from '@/views/ExamesLaboratorioPage';
import ExamesNeurologicosPage from '@/views/ExamesNeurologicosPage';
import ExamesCardiologicosPage from '@/views/ExamesCardiologicosPage';
import ExamesMulherPage from '@/views/ExamesMulherPage';
import EndoscopiaColonoscopiaPage from '@/views/EndoscopiaColonoscopiaPage';
import EspirometriaPage from '@/views/EspirometriaPage';
import ExamesToxicologicosPage from '@/views/ExamesToxicologicosPage';
import TestesAlergicosPage from '@/views/TestesAlergicosPage';
import AvaliacaoNeuropsicologicaPage from '@/views/AvaliacaoNeuropsicologicaPage';
import UltrassonografiaPage from '@/views/UltrassonografiaPage';
import SobreClinicaPage from '@/views/SobreClinicaPage';
import MissaoVisaoValoresPage from '@/views/MissaoVisaoValoresPage';
import ContatoPage from '@/views/ContatoPage';
import OndeEstamos from '@/views/OndeEstamos';
import TrabalheConoscoPage from '@/views/TrabalheConoscoPage';
import BlogPage from '@/views/BlogPage';
import BlogPostPage from '@/views/BlogPostPage';
import PoliticaPrivacidadePage from '@/views/PoliticaPrivacidadePage';
import EspecialidadesPage from '@/views/EspecialidadesPage';
import ExamesPage from '@/views/ExamesPage';
import CheckupsPage from '@/views/CheckupsPage';
import CheckupFemininoPreventivoPage from '@/views/CheckupFemininoPreventivoPage';
import CheckupFemininoBasicoPage from '@/views/CheckupFemininoBasicoPage';
import CheckupFemininoPremiumPage from '@/views/CheckupFemininoPremiumPage';
import CheckupCardiologicoPage from '@/views/CheckupCardiologicoPage';
import CheckupClinicoBasicoPage from '@/views/CheckupClinicoBasicoPage';
import CheckupMasculinoPage from '@/views/CheckupMasculinoPage';
import InstitucionalPage from '@/views/InstitucionalPage';
import DraRaymaraAlvesPage from '@/views/DraRaymaraAlvesPage';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/portal" element={<Navigate to="/" replace />} />
        <Route path="/especialidades" element={<EspecialidadesPage />} />
        <Route path="/exames" element={<ExamesPage />} />
        <Route path="/checkups" element={<CheckupsPage />} />
        <Route path="/institucional" element={<InstitucionalPage />} />
        <Route path="/especialidades/alergia-imunologia" element={<AlergiaImunologiaPage />} />
        <Route path="/especialidades/cardiologia" element={<CardiologiaPage />} />
        <Route path="/especialidades/clinica-geral" element={<ClinicaGeralPage />} />
        <Route path="/especialidades/dermatologia" element={<DermatologiaPage />} />
        <Route path="/especialidades/endocrinologia" element={<EndocrinologiaPage />} />
        <Route path="/especialidades/gastroenterologia" element={<GastroenterologiaPage />} />
        <Route path="/especialidades/gastropediatria" element={<GastropediatriaPage />} />
        <Route path="/especialidades/geriatria" element={<GeriatriaPage />} />
        <Route path="/especialidades/ginecologia" element={<GinecologiaPage />} />
        <Route path="/especialidades/infectologia" element={<InfectologiaPage />} />
        <Route path="/especialidades/neurologia" element={<NeurologiaPage />} />
        <Route path="/especialidades/neuropediatria" element={<NeuropediatriaPage />} />
        <Route path="/especialidades/endocrinopediatria" element={<EndocrinopediatriaPage />} />
        <Route path="/especialidades/obstetricia" element={<ObstetriciaPage />} />
        <Route path="/especialidades/oftalmologia" element={<OftalmologiaPage />} />
        <Route path="/especialidades/ortopedia" element={<OrtopediaPage />} />
        <Route path="/especialidades/otorrinolaringologia" element={<OtorrinolaringologiaPage />} />
        <Route path="/especialidades/pediatria" element={<PediatriaPage />} />
        <Route path="/especialidades/pneumologia" element={<PneumologiaPage />} />
        <Route path="/especialidades/pneumopediatria" element={<PneumopediatriaPage />} />
        <Route path="/especialidades/psicologia" element={<PsicologiaPage />} />
        <Route path="/especialidades/psiquiatria" element={<PsiquiatriaPage />} />
        <Route path="/especialidades/reumatologia" element={<ReumatologiaPage />} />
        <Route path="/especialidades/urologia" element={<UrologiaPage />} />
        <Route path="/especialidades/proctologia" element={<ProctologiaPage />} />
        <Route path="/corpo-clinico" element={<CorpoClinicoPage />} />
        <Route path="/corpo-clinico/dra-raymara-alves" element={<DraRaymaraAlvesPage />} />
        <Route path="/exames/exames-de-imagem" element={<ExamesImagemPage />} />
        <Route path="/exames/exames-de-laboratorio" element={<ExamesLaboratorioPage />} />
        <Route path="/exames/exames-neurologicos" element={<ExamesNeurologicosPage />} />
        <Route path="/exames/exames-cardiologicos" element={<ExamesCardiologicosPage />} />
        <Route path="/exames/exames-da-mulher" element={<ExamesMulherPage />} />
        <Route path="/exames/endoscopia-colonoscopia" element={<EndoscopiaColonoscopiaPage />} />
        <Route path="/exames/espirometria" element={<EspirometriaPage />} />
        <Route path="/exames/exames-toxicologicos" element={<ExamesToxicologicosPage />} />
        <Route path="/exames/testes-alergicos" element={<TestesAlergicosPage />} />
        <Route path="/exames/avaliacao-neuropsicologica" element={<AvaliacaoNeuropsicologicaPage />} />
        <Route path="/exames/ultrassonografia" element={<UltrassonografiaPage />} />
        <Route path="/sobre-a-clinica" element={<SobreClinicaPage />} />
        <Route path="/missao-visao-valores" element={<MissaoVisaoValoresPage />} />
        <Route path="/contato" element={<ContatoPage />} />
        <Route path="/trabalhe-conosco" element={<TrabalheConoscoPage />} />
        <Route path="/onde-estamos" element={<OndeEstamos />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:slug" element={<BlogPostPage />} />
        <Route path="/politica-de-privacidade" element={<PoliticaPrivacidadePage />} />
        <Route path="/checkup/feminino-preventivo" element={<CheckupFemininoPreventivoPage />} />
        <Route path="/checkup/feminino-basico" element={<CheckupFemininoBasicoPage />} />
        <Route path="/checkup/feminino-premium" element={<CheckupFemininoPremiumPage />} />
        <Route path="/checkup/cardiologico" element={<CheckupCardiologicoPage />} />
        <Route path="/checkup/clinico-basico" element={<CheckupClinicoBasicoPage />} />
        <Route path="/checkup/masculino" element={<CheckupMasculinoPage />} />
      </Routes>
    </Router>
  );
}

export default App;
