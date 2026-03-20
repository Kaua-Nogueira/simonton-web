"use client"

import { Navbar } from "@/components/navbar"
import { PremiumCard } from "@/components/premium-card"
import { FlowStep } from "@/components/flow-step"
import { DeviceMockup } from "@/components/device-mockup"
import Link from "next/link"
import { 
  Banknote, 
  Archive, 
  Users, 
  BookOpen, 
  ShieldCheck, 
  TrendingUp, 
  Receipt,
  ArrowRight,
  Zap,
  Globe,
  Database,
  Layout,
  Smartphone,
  CreditCard,
  Heart,
  Calendar,
  Radio,
  Download
} from "lucide-react"
import { motion } from "framer-motion"

export default function LandingPage() {
  return (
    <div className="relative overflow-hidden selection:bg-emerald-500/30">
      <Navbar />

      {/* ── Hero Section ── */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-40 overflow-hidden">
        {/* Background Glows */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full -z-10 bg-[radial-gradient(circle_at_50%_0%,rgba(16,185,129,0.1),transparent_50%)]" />
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-blue-500/10 blur-[120px] rounded-full -z-10" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-emerald-500/10 blur-[120px] rounded-full -z-10" />

        <div className="max-w-7xl mx-auto px-4 md:px-6 text-center space-y-10">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 px-4 py-2 rounded-full backdrop-blur-md"
          >
            <Zap className="h-4 w-4 text-emerald-400 fill-emerald-400/20" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-100">Ecossistema Digital Simonton 2026</span>
          </motion.div>

          <div className="space-y-4">
             <motion.h1 
               initial={{ opacity: 0, y: 30 }}
               animate={{ opacity: 1, y: 0 }}
               className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter leading-[0.85] text-white"
             >
               Site Oficial + <br /> 
               <span className="text-emerald-500 italic">Gestão Total.</span>
             </motion.h1>
             <motion.p 
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.2 }}
               className="text-lg md:text-2xl text-slate-400 font-medium max-w-4xl mx-auto leading-relaxed"
             >
               Não entregamos apenas um sistema. Entregamos a presença digital completa 
               da sua igreja, integrada ao backend de gestão mais avançado do mercado.
             </motion.p>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap items-center justify-center gap-6 pt-6"
          >
            <button className="bg-emerald-500 text-white px-12 py-5 rounded-3xl font-black text-sm uppercase tracking-wider flex items-center gap-3 hover:bg-emerald-600 transition-all shadow-2xl shadow-emerald-500/40 hover:scale-110 active:scale-95">
              Começar Agora
              <ArrowRight className="h-5 w-5" />
            </button>
            <button className="bg-white/5 border border-white/10 text-white px-12 py-5 rounded-3xl font-black text-sm uppercase tracking-wider hover:bg-white/10 transition-all backdrop-blur-md ring-1 ring-white/5">
              Assistir Demo
            </button>
          </motion.div>
        </div>
      </section>

      {/* ── Official Site Showcase Section ── */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
             <div className="space-y-12">
                <div className="space-y-4">
                  <h2 className="text-sm font-black uppercase tracking-[0.3em] text-emerald-500">O Rosto da Sua Igreja</h2>
                  <h3 className="text-5xl md:text-6xl font-black tracking-tighter text-white">Site Institucional <br /><span className="text-slate-500">Premium.</span></h3>
                </div>
                
                <p className="text-xl text-slate-400 font-medium leading-relaxed">
                   Seu site oficial é a porta de entrada para novos visitantes. Criamos layouts modernos, 
                   totalmente responsivos e focados na vivência da comunidade.
                </p>

                <div className="grid grid-cols-2 gap-8">
                   <div className="space-y-3">
                      <div className="h-12 w-12 rounded-2xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center border border-indigo-500/30">
                        <Radio className="h-6 w-6" />
                      </div>
                      <h4 className="font-black text-white uppercase tracking-tight">Sermões & Lives</h4>
                      <p className="text-sm text-slate-500">Transmissão integrada e repositório de áudios e vídeos.</p>
                   </div>
                   <div className="space-y-3">
                      <div className="h-12 w-12 rounded-2xl bg-rose-500/20 text-rose-400 flex items-center justify-center border border-rose-500/30">
                        <Heart className="h-6 w-6" />
                      </div>
                      <h4 className="font-black text-white uppercase tracking-tight">Dízimos Online</h4>
                      <p className="text-sm text-slate-500">Contribuições via PIX e cartão com baixa automática.</p>
                   </div>
                   <div className="space-y-3">
                      <div className="h-12 w-12 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center border border-emerald-500/30">
                        <Calendar className="h-6 w-6" />
                      </div>
                      <h4 className="font-black text-white uppercase tracking-tight">Agenda & Eventos</h4>
                      <p className="text-sm text-slate-500">Inscrições e check-in digital para membros e visitantes.</p>
                   </div>
                   <div className="space-y-3">
                      <div className="h-12 w-12 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center border border-amber-500/30">
                        <Smartphone className="h-6 w-6" />
                      </div>
                      <h4 className="font-black text-white uppercase tracking-tight">PWA / Web App</h4>
                      <p className="text-sm text-slate-500">Instalação direta no celular sem precisar de loja.</p>
                   </div>
                </div>
             </div>

             <div className="relative">
                <DeviceMockup type="laptop" className="z-10 relative">
                   <div className="h-full bg-slate-900/50 flex flex-col p-4 space-y-4">
                      <div className="h-8 w-1/3 bg-emerald-500/20 rounded-full animate-pulse" />
                      <div className="flex-1 rounded-2xl bg-slate-800/50 border border-white/5 flex items-center justify-center">
                         <Layout className="h-12 w-12 text-slate-700" />
                      </div>
                   </div>
                </DeviceMockup>
                <DeviceMockup type="mobile" className="absolute -bottom-12 -left-12 z-20 hidden md:block scale-75">
                   <div className="h-full bg-slate-900/50 flex flex-col p-6 space-y-4">
                      <div className="h-12 w-12 rounded-full bg-indigo-500/20 mx-auto" />
                      <div className="h-4 w-1/2 bg-white/5 rounded-full mx-auto" />
                      <div className="h-24 w-full bg-white/5 rounded-2xl" />
                      <div className="h-24 w-full bg-white/5 rounded-2xl" />
                   </div>
                </DeviceMockup>
             </div>
          </div>
        </div>
      </section>

      {/* ── Integration Section ── */}
      <section className="py-24 bg-zinc-950">
         <div className="max-w-7xl mx-auto px-4 md:px-6">
            <div className="glass rounded-[4rem] p-12 md:p-20 relative overflow-hidden border-emerald-500/10">
               <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-500/5 blur-[120px] rounded-full -z-10" />
               
               <div className="text-center max-w-4xl mx-auto space-y-6">
                  <h3 className="text-5xl md:text-6xl font-black tracking-tighter text-white">Integração <span className="text-emerald-500">Sem Fricção.</span></h3>
                  <p className="text-xl text-slate-400 font-medium leading-relaxed">
                     O que acontece no seu site público reflete instantaneamente no seu painel Simonton. 
                     Tecnologia que elimina o trabalho manual e evita erros.
                  </p>
               </div>

               <div className="mt-20 flex flex-col md:flex-row items-center justify-center gap-12 md:gap-24 relative">
                  <div className="flex flex-col items-center gap-4 text-center">
                     <div className="h-24 w-24 rounded-[2.5rem] bg-indigo-500 flex items-center justify-center shadow-2xl shadow-indigo-500/30 ring-8 ring-indigo-500/10">
                        <Globe className="h-10 w-10 text-white" />
                     </div>
                     <span className="font-black uppercase tracking-widest text-xs text-indigo-400">Site Oficial</span>
                  </div>

                  <div className="relative h-1 w-32 md:w-64 bg-slate-800 rounded-full overflow-hidden hidden md:block">
                     <motion.div 
                        animate={{ x: ["-100%", "100%"] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                        className="h-full w-1/3 bg-gradient-to-r from-transparent via-emerald-500 to-transparent"
                     />
                  </div>

                  <div className="flex flex-col items-center gap-4 text-center">
                     <div className="h-24 w-24 rounded-[2.5rem] bg-emerald-500 flex items-center justify-center shadow-2xl shadow-emerald-500/30 ring-8 ring-emerald-500/10">
                        <ShieldCheck className="h-10 w-10 text-white" />
                     </div>
                     <span className="font-black uppercase tracking-widest text-xs text-emerald-400">Simonton Backend</span>
                  </div>
               </div>
            </div>
         </div>
      </section>

      {/* ── Features Section ── */}
      <section id="features" className="py-24 max-w-7xl mx-auto px-4 md:px-6">
        <div className="space-y-4 mb-20 text-center">
          <h2 className="text-sm font-black uppercase tracking-[0.3em] text-emerald-500">Recursos do Ecossistema</h2>
          <h3 className="text-5xl md:text-7xl font-black tracking-tighter text-white">Pronto para a <br /><span className="text-slate-500">Excelência.</span></h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <PremiumCard 
            title="Tesouraria PRO"
            description="Conciliação bancária 2.0 via OFX, fluxo de obrigações e orçamentos aprovados. Tudo em um único lugar."
            icon={Banknote}
            color="emerald"
          />
          <PremiumCard 
            title="Patrimônio Total"
            description="Auditabilidade completa dos bens da igreja. Da catalogação fiscal à zeladoria diária."
            icon={Archive}
            color="blue"
          />
          <PremiumCard 
            title="Gestão de Membros"
            description="Fichas digitais, controle de batismo, membresia e geração automática de certificados e credenciais."
            icon={Users}
            color="indigo"
          />
          <PremiumCard 
            title="Educação e EBD"
            description="Otimize a gestão da escola dominical com controle de classes e crescimento espiritual dos alunos."
            icon={BookOpen}
            color="amber"
          />
          <PremiumCard 
            title="Métricas em Tempo Real"
            description="Gráficos financeiros dinâmicos e exportação de balancetes mensais em segundos."
            icon={TrendingUp}
            color="slate"
          />
          <PremiumCard 
            title="Backup & Segurança"
            description="Dados criptografados, redundância geográfica e conformidade total com a LGPD eclesiástica."
            icon={ShieldCheck}
            color="rose"
          />
        </div>
      </section>

      {/* ── Workflow Section ── */}
      <section id="workflow" className="py-32 relative overflow-hidden">
        <div className="absolute top-1/2 left-0 w-full h-px bg-slate-800 -z-10" />
        <div className="max-w-7xl mx-auto px-4 md:px-6">
           <div className="text-center mb-24 space-y-4">
              <h3 className="text-5xl md:text-6xl font-black tracking-tighter text-white">Ciclo de Gestão Simonton</h3>
              <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">A jornada do profissionalismo</p>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative">
              <FlowStep number={1} title="Coleta Digital" description="Site oficial recebe doações e solicitações" icon={Globe} />
              <FlowStep number={2} title="Backend Simonton" description="Processamento automático das informações" icon={Database} />
              <FlowStep number={3} title="Conformidade" description="Auditoria e classificação pelo tesoureiro" icon={Receipt} />
              <FlowStep number={4} title="Relatório Final" description="Balancete consolidado para o conselho" icon={TrendingUp} isLast />
           </div>
        </div>
      </section>

      {/* ── Pricing / CTA Section ── */}
      <section id="pricing" className="py-32">
         <div className="max-w-7xl mx-auto px-4 md:px-6">
            <div className="grid lg:grid-cols-2 gap-12 bg-white/5 rounded-[4rem] p-12 md:p-20 border border-white/10 glass shadow-3xl">
               <div className="space-y-8">
                  <h3 className="text-5xl md:text-6xl font-black tracking-tighter text-white italic">Simonton <br /> <span className="text-emerald-500">Experience.</span></h3>
                  <p className="text-xl text-slate-400 font-medium leading-relaxed max-w-sm">
                     Escolha o plano que melhor se adapta à realidade da sua comunidade.
                  </p>
                  <div className="flex flex-col gap-4">
                     <div className="flex items-center gap-3 text-white font-bold">
                        <ShieldCheck className="text-emerald-500 h-5 w-5" />
                        Implantação Personalizada
                     </div>
                     <div className="flex items-center gap-3 text-white font-bold">
                        <ShieldCheck className="text-emerald-500 h-5 w-5" />
                        Suporte via WhatsApp
                     </div>
                     <div className="flex items-center gap-3 text-white font-bold">
                        <ShieldCheck className="text-emerald-500 h-5 w-5" />
                        Treinamento para Equipes
                     </div>
                  </div>
               </div>

               <div className="bg-emerald-500 rounded-[3rem] p-12 text-zinc-950 space-y-8 relative overflow-hidden group">
                  <div className="absolute -top-12 -right-12 h-44 w-44 bg-white/20 rounded-full blur-[60px] group-hover:scale-150 transition-transform duration-700" />
                  <div className="space-y-2 relative z-10">
                     <span className="text-xs font-black uppercase tracking-widest opacity-60">Plano Integrado</span>
                     <h4 className="text-4xl font-black tracking-tighter uppercase">Site + Sistema</h4>
                  </div>
                  <div className="space-y-4 relative z-10">
                     <p className="text-5xl font-black tracking-tighter">Consultar <span className="text-2xl font-black uppercase opacity-60">Preço</span></p>
                     <p className="font-bold opacity-80 decoration-zinc-950/20 underline decoration-4 underline-offset-4">
                        A solução definitiva para o crescimento da sua igreja.
                     </p>
                  </div>
                  <button className="w-full bg-zinc-950 text-white py-6 rounded-3xl font-black text-sm uppercase tracking-wider flex items-center justify-center gap-3 hover:bg-zinc-900 transition-all shadow-xl relative z-10">
                     Falar com Consultor
                     <ArrowRight className="h-5 w-5" />
                  </button>
               </div>
            </div>
         </div>
      </section>

      {/* ── Footer ── */}
      <footer className="py-20 border-t border-white/5 bg-zinc-950/50">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-2">
              <ShieldCheck className="text-emerald-500 h-8 w-8" />
              <span className="text-2xl font-black tracking-tighter uppercase text-white">Simonton</span>
            </div>
            
            <p className="text-slate-500 text-sm font-medium">
              © 2026 Simonton Tecnologia Eclesiástica. Desenvolvido para a glória de Deus.
            </p>

            <div className="flex gap-8">
              <Link href="#" className="text-slate-400 hover:text-white transition-colors uppercase text-[10px] font-black tracking-[0.2em]">Manual</Link>
              <Link href="#" className="text-slate-400 hover:text-white transition-colors uppercase text-[10px] font-black tracking-[0.2em]">Políticas</Link>
              <Link href="#" className="text-slate-400 hover:text-white transition-colors uppercase text-[10px] font-black tracking-[0.2em]">Suporte</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
