/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronRight, Dumbbell, Sparkles, Trophy, ArrowLeft, Clock, 
  Target, Zap, BookOpen, Layout, FileText, Info, Menu, X,
  ChevronLeft, Download, Eye, ChevronDown, ChevronUp
} from 'lucide-react';
import { Program, Screen, ModuleScreen, ModuleSection } from './types';

const PROGRAMS: Program[] = [
  {
    id: 'piramide-rotativa',
    title: 'Método Pirâmide Rotativa',
    description: 'Periodização de 4 semanas com progressão piramidal, rotação de ênfase muscular e semana final de hipertrofia clássica.',
    status: 'active',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1000&auto=format&fit=crop',
    accentColor: '#C5A059'
  },
  {
    id: 'gluteo-3d',
    title: 'Glúteo 3D',
    description: 'Programa com foco especial em desenvolvimento de glúteos femininos.',
    status: 'coming-soon',
    image: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: 'futuro',
    title: 'Novos Lançamentos',
    description: 'Novos programas de alta performance serão adicionados mensalmente.',
    status: 'coming-soon',
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1000&auto=format&fit=crop',
  }
];

// --- Shared Components ---

const Badge = ({ children, variant = 'default' }: { children: React.ReactNode, variant?: 'default' | 'heavy' | 'moderate' | 'gold' }) => {
  const variants = {
    default: 'bg-white/10 text-white/60',
    heavy: 'bg-heavy/20 text-heavy border border-heavy/30',
    moderate: 'bg-moderate/20 text-moderate border border-moderate/30',
    gold: 'bg-premium-accent/20 text-premium-accent border border-premium-accent/30',
  };
  return (
    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-widest ${variants[variant]}`}>
      {children}
    </span>
  );
};

const MainNavbar = ({ onNavigate, currentScreen }: { onNavigate: (s: Screen) => void, currentScreen: Screen }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'catalog', label: 'Início' },
    { id: 'catalog', label: 'Programas' },
    { id: 'materials', label: 'Materiais' },
    { id: 'about', label: 'Sobre' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-premium-black/80 backdrop-blur-xl border-b border-white/5">
      <div className="max-w-full mx-auto px-6 md:px-12 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer group" onClick={() => onNavigate('catalog')}>
          <motion.div 
            whileHover={{ rotate: 15, scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="w-8 h-8 bg-premium-accent rounded-lg flex items-center justify-center transition-shadow group-hover:shadow-[0_0_15px_rgba(197,160,89,0.4)]"
          >
            <Dumbbell size={18} className="text-premium-black" />
          </motion.div>
          <span className="font-display font-black text-xl tracking-tighter group-hover:text-premium-accent transition-colors">ELITE</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item, idx) => (
            <motion.button
              key={`${item.label}-${idx}`}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onNavigate(item.id as Screen)}
              className={`text-sm font-bold uppercase tracking-widest transition-colors ${
                currentScreen === item.id ? 'text-premium-accent' : 'text-white/40 hover:text-white'
              }`}
            >
              {item.label}
            </motion.button>
          ))}
        </div>

        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden text-white p-2 hover:bg-white/5 rounded-lg transition-colors"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-premium-black border-b border-white/5 overflow-hidden"
          >
            <div className="px-6 py-8 flex flex-col gap-6">
              {navItems.map((item, idx) => (
                <motion.button
                  key={`mobile-${item.label}-${idx}`}
                  whileTap={{ x: 10 }}
                  onClick={() => {
                    onNavigate(item.id as Screen);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`text-left text-lg font-bold uppercase tracking-widest transition-colors ${
                    currentScreen === item.id ? 'text-premium-accent' : 'text-white/40'
                  }`}
                >
                  {item.label}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

interface ProgramCardProps {
  program: Program;
  onSelect: (p: Program) => void;
  key?: string;
}

const ProgramCard = ({ program, onSelect }: ProgramCardProps) => {
  const isActive = program.status === 'active';

  return (
    <motion.div
      whileHover={isActive ? { y: -10, scale: 1.02 } : {}}
      whileTap={isActive ? { scale: 0.98 } : {}}
      onClick={() => isActive && onSelect(program)}
      className={`group relative overflow-hidden rounded-3xl glass-card aspect-[4/5] md:aspect-[3/4] flex flex-col justify-end p-6 md:p-8 transition-all duration-500 ${
        isActive ? 'cursor-pointer hover:border-premium-accent/40 shadow-2xl shadow-black/40' : 'opacity-80 grayscale-[0.5]'
      }`}
    >
      <div className="absolute inset-0 z-0">
        <img 
          src={program.image} 
          alt={program.title}
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-40 group-hover:opacity-60"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-premium-black via-premium-black/60 to-transparent" />
      </div>

      <div className="relative z-10 space-y-4">
        <div className="space-y-2">
          <h3 className="text-xl md:text-2xl font-display font-bold leading-tight group-hover:text-premium-accent transition-colors">
            {program.title}
          </h3>
          <p className="text-sm md:text-base text-white/60 line-clamp-3 font-light">
            {program.description}
          </p>
        </div>

        <button 
          onClick={() => isActive && onSelect(program)}
          className={`w-full py-4 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all duration-300 ${
            isActive 
              ? 'bg-white text-premium-black group-hover:bg-premium-accent group-hover:text-white group-active:scale-95' 
              : 'bg-white/10 text-white/40 cursor-not-allowed'
          }`}
        >
          {isActive ? (
            <>
              Acessar programa
              <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </>
          ) : (
            'Em breve'
          )}
        </button>
      </div>
    </motion.div>
  );
};

// --- Module Screens ---

const Screen1_Overview = ({ program }: { program: Program }) => (
  <div className="max-w-5xl space-y-16 pb-24">
    {/* Hero Section */}
    <div className="relative h-[40vh] md:h-[50vh] rounded-[40px] overflow-hidden group mb-12">
      <img 
        src={program.image} 
        className="w-full h-full object-cover opacity-40 transition-transform duration-1000 group-hover:scale-105" 
        alt="Hero" 
        referrerPolicy="no-referrer" 
      />
      <div className="absolute inset-0 bg-gradient-to-t from-premium-black via-premium-black/20 to-transparent" />
      <div className="absolute bottom-12 left-12 right-12">
        <Badge variant="gold">Apresentação Oficial</Badge>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-black tracking-tighter mt-4 mb-4 leading-none uppercase">
          {program.title}
        </h1>
        <p className="text-lg md:text-xl text-white/60 max-w-2xl font-light leading-relaxed">
          Protocolo de elite para quebra de platôs e hipertrofia máxima.
        </p>
      </div>
    </div>

    <header className="space-y-6">
      <h2 className="text-3xl md:text-5xl font-display font-black tracking-tighter leading-none uppercase">
        O Conceito <br /><span className="text-white/20">do Programa</span>
      </h2>
      <p className="text-lg md:text-xl text-white/50 max-w-4xl font-light leading-relaxed">
        O Método Pirâmide Rotativa é uma metodologia avançada baseada em periodização ondulatória. Diferente de treinos lineares, ele flutua volume e intensidade para chocar o sistema neuromuscular e otimizar a resposta anabólica.
      </p>
    </header>

    <div className="grid gap-16">
      {/* Objetivo */}
      <section className="space-y-8">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-premium-accent/10 flex items-center justify-center text-premium-accent">
            <Target size={20} />
          </div>
          <h3 className="text-2xl font-display font-bold uppercase tracking-tight">Objetivo Estratégico</h3>
        </div>
        <div className="p-10 rounded-[40px] glass-card border-white/5 bg-white/[0.01]">
          <p className="text-lg text-white/70 font-light leading-relaxed">
            O objetivo central é a <span className="text-white font-bold">Progressão de Carga Submáxima</span> aliada à <span className="text-white font-bold">Densidade Metabólica</span>. Buscamos o equilíbrio perfeito entre força absoluta e volume de hipertrofia, garantindo que o corpo nunca se adapte a um estímulo constante.
          </p>
        </div>
      </section>

      {/* Estrutura do Programa */}
      <section className="space-y-8">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-premium-accent/10 flex items-center justify-center text-premium-accent">
            <Layout size={20} />
          </div>
          <h3 className="text-2xl font-display font-bold uppercase tracking-tight">Estrutura de 4 Semanas</h3>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-8 rounded-[32px] glass-card border-premium-accent/10">
            <div className="flex items-center gap-3 mb-4">
              <div className="px-3 py-1 rounded-full bg-premium-accent/20 text-premium-accent text-[10px] font-black uppercase tracking-widest">Fase 01</div>
              <h4 className="text-lg font-bold text-premium-accent">Semanas 1 a 3: Pirâmide</h4>
            </div>
            <p className="text-white/50 font-light text-sm leading-relaxed">
              Foco em progressão de carga. As repetições caem enquanto a intensidade sobe. Cada semana rotaciona a ênfase entre <span className="text-white font-medium">Peitoral, Dorsal e Perna</span>.
            </p>
          </div>
          <div className="p-8 rounded-[32px] glass-card border-white/10">
            <div className="flex items-center gap-3 mb-4">
              <div className="px-3 py-1 rounded-full bg-white/10 text-white/60 text-[10px] font-black uppercase tracking-widest">Fase 02</div>
              <h4 className="text-lg font-bold text-white">Semana 4: Hipertrofia Clássica</h4>
            </div>
            <p className="text-white/50 font-light text-sm leading-relaxed">
              Fase de consolidação. Retorno ao modelo clássico de <span className="text-white font-medium">10-12 repetições</span>, permitindo recuperação articular e foco total no pump muscular.
            </p>
          </div>
        </div>
      </section>

      {/* Dinâmica de Estímulo */}
      <section className="space-y-8">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-premium-accent/10 flex items-center justify-center text-premium-accent">
            <Zap size={20} />
          </div>
          <h3 className="text-2xl font-display font-bold uppercase tracking-tight">Dinâmica de Estímulo</h3>
        </div>
        <div className="p-10 rounded-[40px] glass-card border-white/5 bg-white/[0.01] space-y-10">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-4">
              <h4 className="text-lg font-bold flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-heavy shadow-[0_0_10px_rgba(255,68,68,0.4)]" /> Treino Pesado
              </h4>
              <p className="text-white/50 font-light text-sm leading-relaxed">
                <span className="text-white font-medium">Primeiro estímulo da semana.</span> Foco em força absoluta e progressão real de carga através da estrutura piramidal.
              </p>
            </div>
            <div className="space-y-4">
              <h4 className="text-lg font-bold flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-moderate shadow-[0_0_10px_rgba(74,222,128,0.4)]" /> Treino Moderado
              </h4>
              <p className="text-white/50 font-light text-sm leading-relaxed">
                <span className="text-white font-medium">Segundo estímulo da semana.</span> Foco em densidade, técnica e contração máxima. Cargas controladas e repetições constantes.
              </p>
            </div>
          </div>
          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/40 font-light text-xs italic">
              * A rotação estratégica garante que nenhum grupamento seja negligenciado ou sobrecarregado.
            </p>
            <div className="flex gap-2">
              <div className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[9px] font-bold text-white/40 uppercase tracking-widest">Peitoral</div>
              <div className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[9px] font-bold text-white/40 uppercase tracking-widest">Dorsal</div>
              <div className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[9px] font-bold text-white/40 uppercase tracking-widest">Pernas</div>
            </div>
          </div>
        </div>
      </section>

      {/* Indicação e Observações */}
      <div className="grid md:grid-cols-2 gap-8">
        <section className="space-y-6">
          <h3 className="text-sm font-black uppercase tracking-[0.2em] text-premium-accent">Para quem é indicado</h3>
          <div className="p-8 rounded-[32px] bg-premium-accent/5 border border-premium-accent/10">
            <ul className="space-y-4">
              {[
                'Praticantes intermediários e avançados',
                'Busca por quebra de platôs de força',
                'Foco em estética e densidade muscular',
                'Necessidade de treino organizado e técnico'
              ].map((text, i) => (
                <li key={i} className="flex gap-3 items-center text-white/70 text-sm font-light">
                  <ChevronRight size={12} className="text-premium-accent" /> {text}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="space-y-6">
          <h3 className="text-sm font-black uppercase tracking-[0.2em] text-white/40">Observações Técnicas</h3>
          <div className="p-8 rounded-[32px] bg-white/5 border border-white/10">
            <ul className="space-y-4">
              {[
                'Exige técnica de execução impecável',
                'Progressões submáximas e controladas',
                'Treino moderado deve ser REALMENTE moderado',
                'Respeite os tempos de descanso sugeridos'
              ].map((text, i) => (
                <li key={i} className="flex gap-3 items-center text-white/50 text-sm font-light">
                  <div className="w-1 h-1 rounded-full bg-white/30" /> {text}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </div>
  </div>
);

const Screen7_Library = () => (
  <div className="max-w-5xl space-y-12 md:space-y-16 pb-20">
    <header className="space-y-4 md:space-y-6">
      <Badge variant="gold">Biblioteca Digital</Badge>
      <h2 className="text-4xl md:text-7xl font-display font-black tracking-tighter leading-none">MATERIAIS <br /><span className="text-white/20 uppercase">DO MÉTODO</span></h2>
      <p className="text-lg md:text-xl text-white/50 max-w-2xl font-light leading-relaxed">Recursos exclusivos para otimizar seu treinamento e acompanhar sua evolução offline.</p>
    </header>

    <div className="grid md:grid-cols-2 gap-6 md:gap-8">
      <div className="p-8 md:p-10 rounded-[32px] md:rounded-[40px] glass-card flex flex-col justify-between gap-8 md:gap-12 group hover:border-premium-accent/30 transition-all relative overflow-hidden">
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-premium-accent/5 rounded-full blur-3xl" />
        <div className="space-y-6 md:space-y-8 relative z-10">
          <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-premium-accent/10 flex items-center justify-center text-premium-accent group-hover:scale-110 transition-transform">
            <FileText size={32} />
          </div>
          <div className="space-y-2 md:space-y-3">
            <h3 className="text-2xl md:text-3xl font-display font-bold leading-tight">Periodização <br />Completa (PDF)</h3>
            <p className="text-white/40 font-light leading-relaxed text-base md:text-lg">Tabelas de carga, cronograma de 4 semanas e guia de execução para impressão.</p>
          </div>
        </div>
        <button className="w-full py-5 md:py-6 rounded-xl md:rounded-2xl bg-white/5 hover:bg-premium-accent hover:text-premium-black transition-all font-black uppercase text-[10px] md:text-xs tracking-[0.3em] flex items-center justify-center gap-3 group/btn">
          <Download size={20} className="group-hover/btn:translate-y-0.5 transition-transform" /> Baixar Material
        </button>
      </div>

      <div className="p-8 md:p-10 rounded-[32px] md:rounded-[40px] glass-card flex flex-col justify-between gap-8 md:gap-12 group hover:border-premium-accent/30 transition-all relative overflow-hidden">
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/5 rounded-full blur-3xl" />
        <div className="space-y-6 md:space-y-8 relative z-10">
          <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-white/5 flex items-center justify-center text-white/40 group-hover:scale-110 transition-transform">
            <Eye size={32} />
          </div>
          <div className="space-y-2 md:space-y-3">
            <h3 className="text-2xl md:text-3xl font-display font-bold leading-tight">Versão Visual <br />Premium</h3>
            <p className="text-white/40 font-light leading-relaxed text-base md:text-lg">Infográficos de alta resolução com a lógica biomecânica do método pirâmide rotativa.</p>
          </div>
        </div>
        <motion.button 
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full py-5 md:py-6 rounded-xl md:rounded-2xl bg-white/5 hover:bg-premium-accent hover:text-premium-black transition-all font-black uppercase text-[10px] md:text-xs tracking-[0.3em] flex items-center justify-center gap-3"
        >
          <Eye size={20} /> Visualizar Guia
        </motion.button>
      </div>

      <div className="md:col-span-2 p-8 md:p-10 rounded-[32px] md:rounded-[40px] border border-dashed border-white/10 bg-white/[0.01] flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8 opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all">
        <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8 text-center md:text-left">
          <div className="w-16 h-16 md:w-20 md:h-20 rounded-3xl bg-white/5 flex items-center justify-center text-white/20">
            <Sparkles size={40} />
          </div>
          <div className="space-y-1">
            <h3 className="text-xl md:text-2xl font-display font-bold">Materiais Futuros</h3>
            <p className="text-white/30 font-light text-sm md:text-base">Novos guias de nutrição e suplementação em desenvolvimento.</p>
          </div>
        </div>
        <div className="px-6 md:px-8 py-2 md:py-3 rounded-full border border-white/10 text-[9px] md:text-[10px] font-black uppercase tracking-widest text-white/30">
          Em Breve
        </div>
      </div>
    </div>
  </div>
);

const Screen8_About = () => (
  <div className="max-w-4xl space-y-12 md:space-y-16 pb-20">
    <header className="space-y-4 md:space-y-6">
      <Badge variant="gold">O Método</Badge>
      <h2 className="text-4xl md:text-7xl font-display font-black tracking-tighter leading-none">SOBRE O <br /><span className="text-white/20 uppercase">PROGRAMA</span></h2>
      <p className="text-lg md:text-xl text-white/50 max-w-2xl font-light leading-relaxed">Conheça a filosofia e os pilares que sustentam o Método Pirâmide Rotativa.</p>
    </header>

    <div className="grid gap-6 md:gap-8">
      <div className="p-8 md:p-12 rounded-[32px] md:rounded-[40px] glass-card space-y-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-12 opacity-5">
          <Info size={160} />
        </div>
        <div className="relative z-10 space-y-6">
          <h3 className="text-2xl md:text-3xl font-display font-bold text-premium-accent">Ciência da Progressão</h3>
          <p className="text-white/60 font-light leading-relaxed text-base md:text-lg">
            O Método Pirâmide Rotativa não é apenas um conjunto de exercícios, mas uma estratégia de periodização ondulatória. Ao rotacionar a ênfase muscular semanalmente, permitimos que cada grupamento receba um estímulo de choque seguido de uma fase de recuperação ativa e consolidação.
          </p>
          <div className="grid md:grid-cols-3 gap-6 pt-6">
            <div className="space-y-2">
              <p className="text-[10px] font-black text-premium-accent uppercase tracking-widest">Pilar 01</p>
              <p className="font-bold">Progressão de Carga</p>
            </div>
            <div className="space-y-2">
              <p className="text-[10px] font-black text-premium-accent uppercase tracking-widest">Pilar 02</p>
              <p className="font-bold">Recuperação Estratégica</p>
            </div>
            <div className="space-y-2">
              <p className="text-[10px] font-black text-premium-accent uppercase tracking-widest">Pilar 03</p>
              <p className="font-bold">Densidade Metabólica</p>
            </div>
          </div>
        </div>
      </div>

      <div className="p-8 md:p-12 rounded-[32px] md:rounded-[40px] bg-white/5 border border-white/10">
        <h3 className="text-xl md:text-2xl font-display font-bold mb-6">Suporte ao Aluno</h3>
        <p className="text-white/50 font-light leading-relaxed mb-8">
          Dúvidas sobre execução ou ajustes na periodização? Entre em contato com nosso suporte técnico exclusivo para membros da plataforma Elite.
        </p>
        <motion.button 
          whileHover={{ scale: 1.05, backgroundColor: '#C5A059', color: '#FFFFFF' }}
          whileTap={{ scale: 0.95 }}
          className="px-8 py-4 rounded-xl bg-white text-premium-black font-black uppercase text-[10px] tracking-[0.2em] transition-all"
        >
          Falar com Suporte
        </motion.button>
      </div>
    </div>
  </div>
);

const MaterialsScreen = () => (
  <div className="min-h-screen premium-gradient pt-32 pb-24 px-6">
    <div className="max-w-7xl mx-auto space-y-20">
      <header className="space-y-6 text-center">
        <Badge variant="gold">Biblioteca Geral</Badge>
        <h2 className="text-6xl md:text-8xl font-display font-black tracking-tighter leading-[0.9]">MATERIAIS <br /><span className="text-premium-accent">DA PLATAFORMA</span></h2>
        <p className="text-xl text-white/50 max-w-2xl mx-auto font-light leading-relaxed">Acesse guias, planilhas e recursos exclusivos da Elite Training para potencializar seus resultados.</p>
      </header>

      <div className="grid md:grid-cols-3 gap-8">
        {[
          { title: 'Guia de Nutrição', desc: 'Protocolos alimentares para ganho de massa e definição.', icon: BookOpen, status: 'Disponível' },
          { title: 'Planilha de Cargas', desc: 'Controle sua evolução de força semanalmente.', icon: Layout, status: 'Disponível' },
          { title: 'Checklist de Sono', desc: 'Otimize sua recuperação hormonal noturna.', icon: Clock, status: 'Em Breve' },
        ].map((item, i) => (
          <div key={i} className="p-10 rounded-[40px] glass-card flex flex-col justify-between gap-10 group hover:border-premium-accent/30 transition-all">
            <div className="space-y-6">
              <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center text-white/20 group-hover:text-premium-accent group-hover:bg-premium-accent/10 transition-all">
                <item.icon size={28} />
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-display font-bold">{item.title}</h3>
                <p className="text-white/40 font-light text-sm leading-relaxed">{item.desc}</p>
              </div>
            </div>
            {item.status === 'Disponível' ? (
              <motion.button 
                whileHover={{ scale: 1.02, backgroundColor: '#C5A059', color: '#0A0A0A' }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 rounded-xl bg-white/5 transition-all font-black uppercase text-[10px] tracking-widest flex items-center justify-center gap-2"
              >
                <Download size={14} /> Download
              </motion.button>
            ) : (
              <div className="w-full py-4 rounded-xl border border-white/5 text-center text-[10px] font-black uppercase tracking-widest text-white/20">
                Em Breve
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  </div>
);

const AboutScreen = () => (
  <div className="min-h-screen premium-gradient pt-32 pb-24 px-6">
    <div className="max-w-4xl mx-auto space-y-20">
      <header className="space-y-6 text-center">
        <Badge variant="gold">Elite Training</Badge>
        <h2 className="text-6xl md:text-8xl font-display font-black tracking-tighter leading-[0.9]">SOBRE A <br /><span className="text-premium-accent">PLATAFORMA</span></h2>
        <p className="text-xl text-white/50 max-w-2xl mx-auto font-light leading-relaxed">Nossa missão é fornecer as ferramentas mais avançadas para a transformação física de alto nível.</p>
      </header>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="p-10 rounded-[40px] glass-card space-y-6">
          <h3 className="text-2xl font-display font-bold text-premium-accent">Nossa Visão</h3>
          <p className="text-white/60 font-light leading-relaxed">Acreditamos que o treinamento de força é uma ciência que deve ser aplicada com precisão e arte. Cada protocolo em nossa plataforma é testado e validado para entregar resultados máximos com eficiência.</p>
        </div>
        <div className="p-10 rounded-[40px] glass-card space-y-6">
          <h3 className="text-2xl font-display font-bold text-premium-accent">Suporte de Elite</h3>
          <p className="text-white/60 font-light leading-relaxed">Nossos membros têm acesso a uma curadoria de conhecimento que vai além do treino, abrangendo biomecânica, fisiologia do exercício e estratégias mentais para performance.</p>
        </div>
      </div>
    </div>
  </div>
);

// --- Main Module Container ---

const ProgramModule = ({ program, onBack }: { program: Program; onBack: () => void }) => {
  const [activeScreen, setActiveScreen] = useState<ModuleScreen>({ section: 'overview' });
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const menuItems: { id: ModuleSection; label: string; icon: any }[] = [
    { id: 'overview', label: 'Visão Geral', icon: BookOpen },
    { id: 'semanas', label: 'Semanas', icon: Clock },
    { id: 'biblioteca', label: 'Biblioteca de Exercícios', icon: Dumbbell },
    { id: 'materiais', label: 'Materiais', icon: FileText },
    { id: 'sobre', label: 'Sobre', icon: Info },
  ];

  const weeks = [
    { 
      title: "Semana 1 — Ênfase em Peitoral", 
      focus: 'Peitoral',
      days: [
        { label: 'Dia 1: Peito', type: 'Pesado', exercises: [
          { name: 'Supino reto com barra', detail: 'Pirâmide: 10, 10, 8, 8, 6, 6' },
          { name: 'Supino inclinado com halteres', detail: '4x10' },
          { name: 'Crossover', detail: '4x10 a 12' },
          { name: 'Elevação lateral com halteres', detail: '4x12' },
          { name: 'Elevação lateral unilateral na polia', detail: '3x10 a 12' },
          { name: 'Elevação frontal', detail: '3x10 a 12' },
        ]},
        { label: 'Dia 2: Perna', type: 'Pesado', exercises: [
          { name: 'Agachamento', detail: 'Pirâmide: 10, 10, 8, 8, 6, 6' },
          { name: 'Terra sumô', detail: '4x10' },
          { name: 'Mesa flexora', detail: '4x10' },
          { name: 'Cadeira extensora', detail: '4x10' },
        ]},
        { label: 'Dia 3: Dorsal', type: 'Pesado', exercises: [
          { name: 'Puxada aberta', detail: 'Pirâmide: 10, 10, 8, 8, 6, 6' },
          { name: 'Remada baixa unilateral', detail: '4x10' },
          { name: 'Pull-down', detail: '4x10 a 12' },
          { name: 'Rosca direta com halter sentado', detail: '4x10 a 12' },
          { name: 'Rosca na polia baixa com corda', detail: '4x10 a 12' },
          { name: 'Trapézio no Smith', detail: '3x12' },
        ]},
        { label: 'Dia 4: Peito', type: 'Moderado', exercises: [
          { name: 'Supino inclinado com halteres', detail: '4x10' },
          { name: 'Crossover', detail: '4x10 a 12' },
          { name: 'Elevação lateral com halteres', detail: '3x12' },
          { name: 'Elevação lateral unilateral na polia', detail: '3x10 a 12' },
          { name: 'Elevação frontal', detail: '3x10 a 12' },
        ]}
      ],
      pyramid: { warmup: '10, 10', work: '10, 10, 8, 8, 6, 6' }
    },
    { 
      title: "Semana 2 — Ênfase em Dorsal", 
      focus: 'Dorsal',
      days: [
        { label: 'Dia 1: Dorsal', type: 'Pesado', exercises: [
          { name: 'Puxada aberta', detail: 'Pirâmide: 8, 8, 6, 6, 4, 4' },
          { name: 'Remada baixa unilateral', detail: '4x10' },
          { name: 'Pull-down', detail: '4x10 a 12' },
          { name: 'Rosca direta com halter sentado', detail: '4x10 a 12' },
          { name: 'Rosca na polia baixa com corda', detail: '4x10 a 12' },
          { name: 'Trapézio no Smith', detail: '3x12' },
        ]},
        { label: 'Dia 2: Perna', type: 'Pesado', exercises: [
          { name: 'Agachamento', detail: 'Pirâmide: 8, 8, 6, 6, 4, 4' },
          { name: 'Terra sumô', detail: '4x10' },
          { name: 'Mesa flexora', detail: '4x10' },
          { name: 'Cadeira extensora', detail: '4x10' },
        ]},
        { label: 'Dia 3: Peito', type: 'Pesado', exercises: [
          { name: 'Supino reto com barra', detail: 'Pirâmide: 8, 8, 6, 6, 4, 4' },
          { name: 'Supino inclinado com halteres', detail: '4x10' },
          { name: 'Crossover', detail: '4x10 a 12' },
          { name: 'Elevação lateral com halteres', detail: '4x12' },
          { name: 'Elevação lateral unilateral na polia', detail: '3x10 a 12' },
          { name: 'Elevação frontal', detail: '3x10 a 12' },
        ]},
        { label: 'Dia 4: Dorsal', type: 'Moderado', exercises: [
          { name: 'Puxada aberta', detail: '4x10' },
          { name: 'Remada baixa unilateral', detail: '4x10' },
          { name: 'Pull-down', detail: '4x10 a 12' },
          { name: 'Rosca direta com halter sentado', detail: '4x10 a 12' },
          { name: 'Rosca na polia baixa com corda', detail: '4x10 a 12' },
          { name: 'Trapézio no Smith', detail: '3x12' },
        ]}
      ],
      pyramid: { warmup: '8, 8', work: '8, 8, 6, 6, 4, 4' }
    },
    { 
      title: "Semana 3 — Ênfase em Perna", 
      focus: 'Perna',
      days: [
        { label: 'Dia 1: Perna', type: 'Pesado', exercises: [
          { name: 'Agachamento', detail: 'Pirâmide: 6, 6, 4, 4, 2, 2' },
          { name: 'Terra sumô', detail: '4x10' },
          { name: 'Mesa flexora', detail: '4x10' },
          { name: 'Cadeira extensora', detail: '4x10' },
        ]},
        { label: 'Dia 2: Peito', type: 'Pesado', exercises: [
          { name: 'Supino reto com barra', detail: 'Pirâmide: 6, 6, 4, 4, 2, 2' },
          { name: 'Supino inclinado com halteres', detail: '4x10' },
          { name: 'Crossover', detail: '4x10 a 12' },
          { name: 'Elevação lateral com halteres', detail: '4x12' },
          { name: 'Elevação lateral unilateral na polia', detail: '3x10 a 12' },
          { name: 'Elevação frontal', detail: '3x10 a 12' },
        ]},
        { label: 'Dia 3: Dorsal', type: 'Pesado', exercises: [
          { name: 'Puxada aberta', detail: 'Pirâmide: 6, 6, 4, 4, 2, 2' },
          { name: 'Remada baixa unilateral', detail: '4x10' },
          { name: 'Pull-down', detail: '4x10 a 12' },
          { name: 'Rosca direta com halter sentado', detail: '4x10 a 12' },
          { name: 'Rosca na polia baixa com corda', detail: '4x10 a 12' },
          { name: 'Trapézio no Smith', detail: '3x12' },
        ]},
        { label: 'Dia 4: Perna', type: 'Moderado', exercises: [
          { name: 'Agachamento', detail: '4x10' },
          { name: 'Terra sumô', detail: '4x10' },
          { name: 'Mesa flexora', detail: '4x10' },
          { name: 'Cadeira extensora', detail: '4x10' },
        ]}
      ],
      pyramid: { warmup: '6, 6', work: '6, 6, 4, 4, 2, 2' }
    },
    { 
      title: "Semana 4 — Hipertrofia Clássica", 
      focus: 'Recuperação Ativa',
      isClassic: true,
      desc: 'Nesta semana o método sai da pirâmide pesada e entra em uma estrutura de hipertrofia clássica com cargas moderadas.',
      model: { exercises: '4 exercícios', sets: '4 séries', reps: '10 a 12 repetições' },
      days: [
        { label: 'Treino A: Peito e Tríceps', type: 'Moderado', exercises: [
          { name: 'Supino reto', detail: '4x10 a 12' },
          { name: 'Supino inclinado', detail: '4x10 a 12' },
          { name: 'Crossover', detail: '4x10 a 12' },
          { name: 'Tríceps corda', detail: '4x10 a 12' },
        ]},
        { label: 'Treino B: Dorsal e Bíceps', type: 'Moderado', exercises: [
          { name: 'Puxada aberta', detail: '4x10 a 12' },
          { name: 'Remada baixa', detail: '4x10 a 12' },
          { name: 'Pull-down', detail: '4x10 a 12' },
          { name: 'Rosca direta', detail: '4x10 a 12' },
        ]},
        { label: 'Treino C: Pernas Completo', type: 'Moderado', exercises: [
          { name: 'Agachamento', detail: '4x10 a 12' },
          { name: 'Leg Press', detail: '4x10 a 12' },
          { name: 'Mesa flexora', detail: '4x10 a 12' },
          { name: 'Cadeira extensora', detail: '4x10 a 12' },
        ]},
        { label: 'Treino D: Ombros e Trapézio', type: 'Moderado', exercises: [
          { name: 'Desenvolvimento', detail: '4x10 a 12' },
          { name: 'Elevação lateral', detail: '4x10 a 12' },
          { name: 'Elevação frontal', detail: '4x10 a 12' },
          { name: 'Trapézio Smith', detail: '4x10 a 12' },
        ]}
      ]
    }
  ];

  const [expandedDay, setExpandedDay] = useState<number | null>(null);

  const navigateNext = () => {
    if (activeScreen.section === 'overview') setActiveScreen({ section: 'semanas', weekIndex: 0 });
    else if (activeScreen.section === 'semanas') setActiveScreen({ section: 'biblioteca' });
    else if (activeScreen.section === 'biblioteca') setActiveScreen({ section: 'materiais' });
    else if (activeScreen.section === 'materiais') setActiveScreen({ section: 'sobre' });
  };

  const navigatePrev = () => {
    if (activeScreen.section === 'sobre') setActiveScreen({ section: 'materiais' });
    else if (activeScreen.section === 'materiais') setActiveScreen({ section: 'biblioteca' });
    else if (activeScreen.section === 'biblioteca') setActiveScreen({ section: 'semanas', weekIndex: 0 });
    else if (activeScreen.section === 'semanas') setActiveScreen({ section: 'overview' });
  };

  const renderScreen = () => {
    switch (activeScreen.section) {
      case 'overview': return <Screen1_Overview program={program} />;
      case 'semanas': {
        const weekIndex = activeScreen.weekIndex ?? 0;
        const week = weeks[weekIndex];
        return (
          <div className="max-w-5xl space-y-12">
            <header className="space-y-8">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
                <div className="space-y-2">
                  <Badge variant="gold">Periodização Prática</Badge>
                  <h2 className="text-2xl md:text-4xl font-display font-black tracking-tighter uppercase">Semanas</h2>
                </div>
                
                <div className="flex flex-wrap bg-white/5 p-1 rounded-2xl border border-white/10 gap-1 w-full lg:w-auto">
                  {[0, 1, 2, 3].map((idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setActiveScreen({ section: 'semanas', weekIndex: idx });
                        setExpandedDay(null);
                      }}
                      className={`flex-1 lg:flex-none lg:px-8 py-3 rounded-xl text-[9px] md:text-[10px] font-black uppercase tracking-widest transition-all ${
                        weekIndex === idx 
                          ? 'bg-premium-accent text-premium-black shadow-lg shadow-premium-accent/20' 
                          : 'text-white/40 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      Semana {idx + 1}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-8 rounded-[32px] glass-card border-premium-accent/20 bg-premium-accent/[0.02] flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-1">
                  <p className="text-[10px] font-black text-premium-accent uppercase tracking-[0.3em]">Foco Atual</p>
                  <h3 className="text-2xl font-display font-bold">{week.title}</h3>
                </div>
                {!week.isClassic && (
                  <div className="bg-premium-accent/10 text-premium-accent px-4 py-2 rounded-lg text-sm font-bold uppercase tracking-wider">
                    Ênfase: {week.focus}
                  </div>
                )}
              </div>
            </header>

            <div className="grid lg:grid-cols-12 gap-8">
              <div className="lg:col-span-7 space-y-6">
                <h3 className="text-sm font-black uppercase tracking-[0.2em] text-white/30 flex items-center gap-2">
                  <Clock size={16} /> Cronograma de Treinos
                </h3>
                <div className="space-y-4">
                  {week.days?.map((day, i) => (
                    <div key={i} className="space-y-2">
                      <motion.button 
                        whileHover={{ x: 5 }}
                        whileTap={{ scale: 0.99 }}
                        onClick={() => setExpandedDay(expandedDay === i ? null : i)}
                        className={`w-full p-6 rounded-2xl glass-card flex justify-between items-center group transition-all ${
                          expandedDay === i ? 'border-premium-accent/40 bg-white/[0.03]' : 'hover:bg-white/[0.03]'
                        }`}
                      >
                        <div className="flex items-center gap-4">
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                            expandedDay === i ? 'bg-premium-accent text-premium-black' : 'bg-white/5 text-white/20 group-hover:text-white'
                          }`}>
                            <Dumbbell size={20} />
                          </div>
                          <span className={`font-bold text-lg transition-colors ${expandedDay === i ? 'text-premium-accent' : 'group-hover:text-premium-accent'}`}>
                            {day.label}
                          </span>
                        </div>
                        <div className="flex items-center gap-4">
                          <Badge variant={day.type === 'Pesado' ? 'heavy' : 'moderate'}>{day.type}</Badge>
                          {expandedDay === i ? <ChevronUp size={20} className="text-white/20" /> : <ChevronDown size={20} className="text-white/20" />}
                        </div>
                      </motion.button>

                      <AnimatePresence>
                        {expandedDay === i && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden"
                          >
                            <div className="p-8 rounded-2xl bg-white/[0.02] border border-white/5 space-y-6 mx-2">
                              <div className="grid gap-4">
                                {day.exercises?.map((ex, idx) => (
                                  <div key={idx} className="flex justify-between items-center p-4 rounded-xl bg-white/[0.02] border border-white/[0.03] hover:bg-white/[0.04] transition-colors">
                                    <div className="space-y-1">
                                      <p className="font-bold text-white/90">{ex.name}</p>
                                      <p className="text-[10px] font-black text-premium-accent uppercase tracking-widest opacity-60">Exercício {idx + 1}</p>
                                    </div>
                                    <div className="px-4 py-2 rounded-lg bg-white/5 text-xs font-bold text-white/50">
                                      {ex.detail}
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 space-y-6">
                <h3 className="text-sm font-black uppercase tracking-[0.2em] text-white/30 flex items-center gap-2">
                  <Zap size={16} /> {week.isClassic ? 'Estrutura de Hipertrofia' : 'Estrutura de Pirâmide'}
                </h3>
                
                {week.isClassic ? (
                  <div className="p-10 rounded-[32px] glass-card space-y-8 border-premium-accent/20">
                    <div className="space-y-4">
                      <h3 className="text-xl font-bold text-premium-accent">Consolidação Metabólica</h3>
                      <p className="text-white/60 font-light leading-relaxed">{week.desc}</p>
                    </div>
                    <div className="space-y-6 pt-6 border-t border-white/5">
                      {Object.entries(week.model ?? {}).map(([key, val]) => (
                        <div key={key} className="flex justify-between items-center">
                          <span className="text-white/40 uppercase text-[10px] font-black tracking-widest">{key === 'exercises' ? 'Volume' : key === 'sets' ? 'Séries' : 'Reps'}</span>
                          <span className="text-2xl font-display font-bold">{val}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="p-8 rounded-[32px] bg-white/[0.01] border border-white/5 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-6 opacity-[0.03]">
                      <Target size={100} />
                    </div>
                    <div className="space-y-8 relative z-10">
                      <div className="space-y-4">
                        <div className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-premium-accent" />
                          <p className="text-[10px] font-black text-premium-accent uppercase tracking-[0.2em]">Aquecimento</p>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {week.pyramid?.warmup.split(',').map((num, i) => (
                            <div key={i} className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xl font-display font-black text-white/90">
                              {num.trim()}
                            </div>
                          ))}
                        </div>
                        <p className="text-white/30 text-[11px] font-light leading-relaxed">Ativação neuromuscular com cargas progressivas.</p>
                      </div>
                      
                      <div className="h-px bg-white/5" />
                      
                      <div className="space-y-4">
                        <div className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-premium-accent" />
                          <p className="text-[10px] font-black text-premium-accent uppercase tracking-[0.2em]">Trabalho de Força</p>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {week.pyramid?.work.split(',').map((num, i) => (
                            <div key={i} className="px-4 py-2 rounded-xl bg-premium-accent/10 border border-premium-accent/20 text-xl font-display font-black text-premium-accent">
                              {num.trim()}
                            </div>
                          ))}
                        </div>
                        <p className="text-white/30 text-[11px] font-light leading-relaxed">Foco em progressão de carga submáxima e técnica.</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      }
      case 'biblioteca': return (
        <div className="max-w-4xl space-y-12">
          <header className="space-y-4">
            <Badge variant="gold">Em Desenvolvimento</Badge>
            <h2 className="text-4xl md:text-6xl font-display font-black tracking-tighter uppercase">Biblioteca de <br /><span className="text-premium-accent">Exercícios</span></h2>
            <p className="text-xl text-white/50 max-w-2xl font-light leading-relaxed">Acesso técnico à execução perfeita do método.</p>
          </header>
          
          <div className="p-12 rounded-[40px] border border-dashed border-white/10 bg-white/[0.01] flex flex-col items-center justify-center text-center gap-8 py-24">
            <div className="w-24 h-24 rounded-3xl bg-white/5 flex items-center justify-center text-white/10">
              <Dumbbell size={48} />
            </div>
            <div className="space-y-4 max-w-md">
              <h3 className="text-2xl font-display font-bold">Área em Construção</h3>
              <p className="text-white/30 font-light leading-relaxed">
                Biblioteca de exercícios em desenvolvimento. Esta área será usada para orientar a execução correta dos exercícios do método.
              </p>
            </div>
          </div>
        </div>
      );
      case 'materiais': return <Screen7_Library />;
      case 'sobre': return <Screen8_About />;
      default: return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-premium-black text-white pt-20">
      {/* Sidebar Desktop */}
      <aside className="hidden md:flex w-72 flex-col border-r border-white/5 bg-premium-black/50 backdrop-blur-3xl sticky top-20 h-[calc(100vh-80px)]">
        <div className="p-10 flex flex-col h-full">
          <motion.button 
            whileHover={{ x: -10 }}
            whileTap={{ scale: 0.9 }}
            onClick={onBack} 
            className="flex items-center gap-3 text-white/30 hover:text-white transition-all mb-16 group"
          >
            <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center group-hover:border-premium-accent group-hover:text-premium-accent transition-colors">
              <ChevronLeft size={16} />
            </div>
            <span className="text-xs font-black uppercase tracking-widest">Catálogo</span>
          </motion.button>
          
          <div className="flex-1 space-y-1">
            <p className="text-[10px] font-black text-premium-accent uppercase tracking-[0.3em] mb-6 opacity-50">Navegação do Método</p>
            {menuItems.map((item) => (
              <motion.button
                key={item.id}
                whileHover={{ x: 5 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveScreen({ section: item.id, weekIndex: item.id === 'semanas' ? 0 : undefined })}
                className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-300 ${
                  activeScreen.section === item.id 
                    ? 'bg-premium-accent text-premium-black font-bold shadow-lg shadow-premium-accent/20' 
                    : 'text-white/40 hover:bg-white/5 hover:text-white'
                }`}
              >
                <item.icon size={20} />
                <span className="text-sm font-bold">{item.label}</span>
              </motion.button>
            ))}
          </div>

          <div className="mt-auto pt-10 border-t border-white/5">
            <div className="flex items-center gap-3 p-4 rounded-2xl bg-white/5">
              <div className="w-10 h-10 rounded-full bg-premium-accent/20 flex items-center justify-center text-premium-accent">
                <Trophy size={20} />
              </div>
              <div>
                <p className="text-[10px] font-black text-white/40 uppercase tracking-widest">Status</p>
                <p className="text-xs font-bold">Em Progresso</p>
              </div>
            </div>
          </div>
        </div>
      </aside>

      <header className="md:hidden flex items-center justify-between p-6 border-b border-white/5 fixed top-20 left-0 right-0 z-40 bg-premium-black/90 backdrop-blur-xl">
        <button onClick={onBack} className="text-white/40"><ChevronLeft size={24} /></button>
        <span className="font-display font-black text-xs uppercase tracking-[0.2em]">{program.title}</span>
        <button onClick={() => setIsSidebarOpen(true)} className="text-white"><Menu size={24} /></button>
      </header>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {isSidebarOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setIsSidebarOpen(false)}
              className="fixed inset-0 bg-black/90 backdrop-blur-md z-[60] md:hidden"
            />
            <motion.aside
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
              className="fixed right-0 top-0 bottom-0 w-80 bg-premium-black z-[70] p-10 md:hidden"
            >
              <div className="flex justify-between items-center mb-16">
                <p className="text-[10px] font-black text-premium-accent uppercase tracking-[0.3em]">Menu</p>
                <button onClick={() => setIsSidebarOpen(false)} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center"><X size={24} /></button>
              </div>
              <div className="space-y-3">
                {menuItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => { setActiveScreen({ section: item.id, weekIndex: item.id === 'semanas' ? 0 : undefined }); setIsSidebarOpen(false); }}
                    className={`w-full flex items-center gap-5 px-6 py-5 rounded-2xl transition-all ${
                      activeScreen.section === item.id 
                        ? 'bg-premium-accent text-premium-black font-bold' 
                        : 'text-white/40 hover:bg-white/5'
                    }`}
                  >
                    <item.icon size={24} />
                    <span className="text-lg font-bold">{item.label}</span>
                  </button>
                ))}
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <main className="flex-1 p-6 md:p-12 lg:p-16 overflow-y-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeScreen.section}-${activeScreen.weekIndex}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
          >
            {renderScreen()}
          </motion.div>
        </AnimatePresence>

        {/* Navigation Buttons */}
        <div className="mt-24 pt-12 border-t border-white/5 flex justify-between items-center">
          <motion.button 
            whileHover={{ x: -5 }}
            whileTap={{ scale: 0.95 }}
            disabled={activeScreen.section === 'overview'}
            onClick={navigatePrev}
            className={`flex items-center gap-3 font-black text-xs uppercase tracking-widest transition-all ${activeScreen.section === 'overview' ? 'opacity-0 pointer-events-none' : 'text-white/30 hover:text-white'}`}
          >
            <ChevronLeft size={18} /> Tela Anterior
          </motion.button>
          <motion.button 
            whileHover={{ x: 5 }}
            whileTap={{ scale: 0.95 }}
            disabled={activeScreen.section === 'sobre'}
            onClick={navigateNext}
            className={`flex items-center gap-3 font-black text-xs uppercase tracking-widest transition-all ${activeScreen.section === 'sobre' ? 'opacity-0 pointer-events-none' : 'text-premium-accent hover:text-premium-accent-light'}`}
          >
            Próxima Tela <ChevronRight size={18} />
          </motion.button>
        </div>
      </main>
    </div>
  );
};

// --- Main App ---

const CatalogScreen = ({ onSelectProgram }: { onSelectProgram: (p: Program) => void }) => {
  return (
    <div className="min-h-screen premium-gradient pt-32 pb-24 px-6">
      <div className="max-w-7xl mx-auto">
        <header className="mb-20 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-premium-accent/10 border border-premium-accent/20 text-premium-accent text-[10px] font-black uppercase tracking-[0.2em]"
          >
            <Sparkles size={12} />
            Consultoria de Alta Performance
          </motion.div>
          
          <div className="space-y-2">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-7xl font-display font-black tracking-tighter leading-[0.9]"
            >
              ACADEMIA <br />
              <span className="text-premium-accent">ONLINE</span>
            </motion.h1>
          </div>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-white/50 max-w-2xl font-light leading-relaxed"
          >
            Selecione sua metodologia de treinamento. Protocolos exclusivos desenhados para resultados estéticos e funcionais de elite.
          </motion.p>
        </header>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {PROGRAMS.map((program) => (
            <ProgramCard 
              key={program.id} 
              program={program} 
              onSelect={onSelectProgram} 
            />
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('catalog');
  const [selectedProgram, setSelectedProgram] = useState<Program | null>(null);

  const handleSelectProgram = (program: Program) => {
    setSelectedProgram(program);
    setCurrentScreen('program-module');
  };

  const handleBackToCatalog = () => {
    setCurrentScreen('catalog');
    setSelectedProgram(null);
  };

  return (
    <div className="min-h-screen bg-premium-black">
      <MainNavbar onNavigate={setCurrentScreen} currentScreen={currentScreen} />
      
      <AnimatePresence mode="wait">
        {currentScreen === 'catalog' ? (
          <motion.div
            key="catalog"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <CatalogScreen onSelectProgram={handleSelectProgram} />
          </motion.div>
        ) : currentScreen === 'materials' ? (
          <motion.div
            key="materials-general"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <MaterialsScreen />
          </motion.div>
        ) : currentScreen === 'about' ? (
          <motion.div
            key="about-general"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <AboutScreen />
          </motion.div>
        ) : currentScreen === 'program-module' && selectedProgram ? (
          <motion.div
            key="program-module"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full h-full"
          >
            <ProgramModule 
              program={selectedProgram} 
              onBack={handleBackToCatalog} 
            />
          </motion.div>
        ) : (
          <motion.div
            key="placeholder"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="min-h-screen flex items-center justify-center pt-20"
          >
            <div className="text-center space-y-4">
              <h2 className="text-4xl font-display font-black uppercase tracking-tighter">Em Breve</h2>
              <p className="text-white/40 font-light">Esta seção está sendo preparada para você.</p>
              <button onClick={() => setCurrentScreen('catalog')} className="text-premium-accent font-bold uppercase text-xs tracking-widest">Voltar ao Início</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
