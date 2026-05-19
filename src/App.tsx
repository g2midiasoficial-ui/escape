/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { 
  Building2, 
  ChevronRight, 
  Clock, 
  FileText, 
  MessageSquare, 
  ShieldCheck, 
  Users, 
  Zap,
  Menu,
  X,
  Instagram,
  ArrowRight,
  UserCheck,
  Calculator,
  Trash2,
  Wallet,
  Briefcase,
  Search,
  CheckCircle2,
  Users2,
  Receipt
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const SERVICE_CATEGORIES = [
  {
    title: 'Pessoa Física & Regularização',
    services: [
      {
        title: 'Regularização de CPF',
        description: 'Regularização de pendências na Receita Federal para pessoa física.',
        icon: UserCheck,
      },
      {
        title: 'Imposto de Renda (IRPF)',
        description: 'Execução e correção de declarações de Imposto de Renda Pessoa Física.',
        icon: Calculator,
      },
      {
        title: 'Parcelamento de Dívidas',
        description: 'Parcelamento de dívidas federais vinculadas ao seu CPF.',
        icon: Receipt,
      },
    ]
  },
  {
    title: 'Soluções para Empresas (CNPJ)',
    services: [
      {
        title: 'Abertura & Consultoria',
        description: 'Consultoria estratégica para a abertura do seu novo CNPJ.',
        icon: Building2,
      },
      {
        title: 'Regularização de CNPJ',
        description: 'Saneamento de pendências na Receita Federal para empresas.',
        icon: ShieldCheck,
      },
      {
        title: 'Baixa & Encerramento',
        description: 'Baixa de CNPJs e parcelamento de dívidas em todas as esferas.',
        icon: Trash2,
      },
    ]
  },
  {
    title: 'Gestão Financeira (BPO)',
    services: [
      {
        title: 'Gestão de Pagamentos',
        description: 'Administração completa dos pagamentos e recebimentos empresariais.',
        icon: Wallet,
      },
      {
        title: 'Assessoria Financeira',
        description: 'Apoio estratégico na gestão financeira do seu negócio digital.',
        icon: Users,
      },
      {
        title: 'Consultoria Tributária',
        description: 'Análise profunda e estratégia para redução da carga tributária.',
        icon: Search,
      },
    ]
  }
];

const GENERAL_ACCOUNTING_POINTS = [
  'Escrituração Contábil e Fiscal completa',
  'Interpretação das normas e princípios contábeis vigentes',
  'Emissão de Balancetes e Demonstrativos de Resultado (DRE)',
  'Gestão de EFDs e Escrituração Fiscal Digital',
  'Controle de aplicação dos dispositivos legais (Fed/Est/Mun)',
  'Escrituração de registros fiscais e livros obrigatórios',
  'Registro Fiscal de ISSQN e IPI',
  'Departamento Pessoal (Folha, FGTS, INSS, Admissão/Demissão)',
  'Emissão de Guias de Impostos Federais e Declarações',
  'Atendimento a Lucro Real, Presumido e Simples Nacional'
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-brand-primary selection:text-white">
      {/* Navigation */}
      <nav 
        id="navbar"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-white/80 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'
        }`}
      >
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="font-display text-2xl font-bold tracking-tight">
              Escape <span className="text-brand-primary">contábil</span>
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8 font-medium">
            <a href="#servicos" className="hover:text-brand-primary transition-colors">Serviços</a>
            <a href="#quem-somos" className="hover:text-brand-primary transition-colors">Quem Somos</a>
            <a 
              href="https://wa.me/5562982202553" 
              className="bg-brand-dark text-white px-6 py-2.5 rounded-full hover:bg-brand-primary transition-all active:scale-95"
            >
              Falar com Especialista
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 text-slate-700" 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-6 text-xl font-semibold">
              <a href="#servicos" onClick={() => setIsMenuOpen(false)}>Serviços</a>
              <a href="#quem-somos" onClick={() => setIsMenuOpen(false)}>Quem Somos</a>
              <a 
                href="https://wa.me/5562982202553" 
                className="bg-brand-primary text-white py-4 rounded-xl text-center"
              >
                Falar com Especialista
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
          <div className="absolute top-0 right-0 -z-10 w-1/2 h-full opacity-10 blur-3xl bg-brand-primary rounded-full translate-x-1/2 -translate-y-1/2" />
          
          <div className="container mx-auto px-6">
            <div className="max-w-3xl">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-100 text-blue-900 rounded-full text-xs font-bold uppercase tracking-wider mb-6">
                  <Zap size={14} /> Escape Contábil
                </div>
                <h1 className="font-display text-5xl md:text-7xl font-bold leading-[1.1] mb-8">
                  Fuja da burocracia. <br />
                  <span className="text-brand-primary">Foque no seu lucro.</span>
                </h1>
                <p className="text-xl text-slate-600 mb-10 leading-relaxed max-w-2xl">
                  Sua empresa merece uma contabilidade próxima, estratégica e sem complicação. Cuidamos da burocracia para você focar no crescimento.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <a 
                    href="https://wa.me/5562982202553" 
                    className="flex items-center justify-center gap-2 bg-brand-dark text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-brand-primary transition-all group active:scale-95 shadow-xl shadow-slate-200"
                  >
                    Quero Abrir minha Empresa <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                  </a>
                  <a 
                    href="#servicos" 
                    className="flex items-center justify-center gap-2 border-2 border-slate-200 px-8 py-4 rounded-xl font-bold text-lg hover:bg-white hover:border-brand-primary transition-all active:scale-95"
                  >
                    Nossos Serviços
                  </a>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-12 bg-white border-y border-slate-100">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { label: 'Empresas Abertas', value: '+500' },
                { label: 'Economia em Impostos', value: '35%' },
                { label: 'Processo Digital', value: '100%' },
                { label: 'Atendimento', value: 'Humanizado' },
              ].map((stat, idx) => (
                <div key={idx} className="text-center md:text-left">
                  <div className="text-3xl font-bold font-display text-brand-primary mb-1">{stat.value}</div>
                  <div className="text-sm font-medium text-slate-500 uppercase tracking-wide">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="servicos" className="py-24">
          <div className="container mx-auto px-6">
            <div className="text-center max-w-2xl mx-auto mb-20">
              <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">Serviços Contábeis Especializados</h2>
              <p className="text-slate-600 text-lg">Soluções completas e digitais para você e sua empresa fugirem da burocracia focarem no que importa.</p>
            </div>

            {SERVICE_CATEGORIES.map((category, catIdx) => (
              <div key={catIdx} className="mb-20 last:mb-0">
                <h3 className="font-display text-2xl font-bold mb-8 text-brand-primary border-l-4 border-brand-primary pl-4">
                  {category.title}
                </h3>
                <div className="grid md:grid-cols-3 gap-8">
                  {category.services.map((service, idx) => (
                    <motion.div 
                      key={idx}
                      whileHover={{ y: -5 }}
                      className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:border-blue-100 transition-all group"
                    >
                      <div className="w-12 h-12 bg-blue-50 text-brand-primary rounded-xl flex items-center justify-center mb-6 group-hover:bg-brand-primary group-hover:text-white transition-colors">
                        <service.icon size={24} />
                      </div>
                      <h4 className="text-xl font-bold mb-3">{service.title}</h4>
                      <p className="text-slate-600 text-sm leading-relaxed">{service.description}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}

            {/* General Accounting Detailed Section */}
            <div className="mt-24 p-8 md:p-16 bg-blue-50/50 rounded-[3rem] border border-blue-100">
               <div className="grid lg:grid-cols-2 gap-16 items-center">
                 <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-white text-brand-primary rounded-full text-xs font-bold uppercase mb-6 shadow-sm">
                      <Briefcase size={14} /> Contabilidade Geral
                    </div>
                    <h3 className="font-display text-3xl md:text-4xl font-bold mb-6">
                      Gestão completa para todos os regimes tributários
                    </h3>
                    <p className="text-slate-600 mb-8 leading-relaxed">
                      Atuamos com empresas no Lucro Real, Lucro Presumido e Simples Nacional, com ou sem funcionários, garantindo conformidade total com as normas vigentes.
                    </p>
                    <div className="flex flex-col gap-4">
                       <a 
                        href="https://wa.me/5562982202553" 
                        className="inline-flex items-center justify-center gap-2 bg-brand-primary text-white px-8 py-4 rounded-xl font-bold hover:opacity-90 transition-all active:scale-95 shadow-lg w-fit"
                       >
                         Solicitar Proposta <ArrowRight size={18} />
                       </a>
                    </div>
                 </div>
                 <div className="grid sm:grid-cols-1 gap-4">
                    {GENERAL_ACCOUNTING_POINTS.map((point, idx) => (
                      <div key={idx} className="flex items-start gap-3 p-4 bg-white rounded-xl shadow-sm border border-slate-50">
                        <CheckCircle2 className="text-brand-primary shrink-0 mt-0.5" size={18} />
                        <span className="text-sm font-medium text-slate-700 leading-tight">{point}</span>
                      </div>
                    ))}
                 </div>
               </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24">
          <div className="container mx-auto px-6">
            <div className="bg-brand-primary p-12 md:p-20 rounded-[3rem] text-white text-center relative overflow-hidden">
               <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
               <h2 className="font-display text-4xl md:text-6xl font-bold mb-8 relative z-10">
                 Pronto para dar o próximo passo?
               </h2>
               <p className="text-xl text-blue-50 mb-12 max-w-2xl mx-auto relative z-10">
                 Fale agora com nosso time e descubra como podemos ajudar o seu negócio a decolar sem travas contábeis.
               </p>
               <div className="flex justify-center relative z-10">
                 <a 
                  href="https://wa.me/5562982202553" 
                  className="bg-brand-dark text-white px-12 py-5 rounded-2xl font-bold text-xl hover:bg-black transition-all shadow-2xl active:scale-95"
                 >
                   WhatsApp agora
                 </a>
               </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 pt-20 pb-10 text-slate-400">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-20">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <span className="font-display text-2xl font-bold tracking-tight text-white">
                  Escape <span className="text-white">contábil</span>
                </span>
              </div>
              <p className="max-w-md text-slate-500 leading-relaxed">
                Sua empresa merece uma contabilidade próxima, estratégica e sem complicação. Cuidamos da burocracia para você focar no crescimento.
              </p>
              <div className="flex gap-4 mt-8">
                <a href="https://instagram.com/escape.contabil" className="w-10 h-10 border border-slate-700 rounded-lg flex items-center justify-center hover:bg-brand-primary hover:text-white hover:border-brand-primary transition-all">
                  <Instagram size={20} />
                </a>
                <a href="#" className="w-10 h-10 border border-slate-700 rounded-lg flex items-center justify-center hover:bg-brand-primary hover:text-white hover:border-brand-primary transition-all">
                  <MessageSquare size={20} />
                </a>
              </div>
            </div>
            <div>
              <h4 className="text-white font-bold mb-6">Menu</h4>
              <ul className="space-y-4 text-sm">
                <li><a href="#servicos" className="hover:text-brand-primary transition-colors">Serviços</a></li>
                <li><a href="#quem-somos" className="hover:text-brand-primary transition-colors">Quem Somos</a></li>
                <li><a href="#" className="hover:text-brand-primary transition-colors">Termos e Privacidade</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-6">Contato</h4>
              <ul className="space-y-4 text-sm">
                <li className="flex items-center gap-3"><Clock size={16} /> Seg - Sex: 09h às 18h</li>
                <li className="flex items-center gap-3"><MessageSquare size={16} /> (62) 98220-2553</li>
                <li className="flex items-center gap-3"><Users size={16} /> Matriz: São Paulo / SP</li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-800 text-center text-xs text-slate-600">
            © {new Date().getFullYear()} Escape Contábil. Todos os direitos reservados. 
            <p className="mt-2">Desenvolvido com foco em resultados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
