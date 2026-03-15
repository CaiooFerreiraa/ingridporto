"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ShieldCheck, 
  TrendingUp, 
  Users, 
  Gavel, 
  Search, 
  Globe2, 
  X, 
  CheckCircle2, 
  ArrowUpRight 
} from "lucide-react";

const services = [
  {
    icon: <ShieldCheck className="w-10 h-10" />,
    title: "Planejamento Tributário",
    tag: "Eficiência Fiscal",
    description: "Engenharia fiscal avançada para reduzir legalmente a carga tributária e maximizar o lucro líquido.",
    details: [
      "Diagnóstico completo da carga tributária atual.",
      "Identificação de créditos extemporâneos não aproveitados.",
      "Simulação de cenários em diferentes regimes (Lucro Real vs Presumido).",
      "Blindagem fiscal contra autuações e multas desnecessárias."
    ]
  },
  {
    icon: <TrendingUp className="w-10 h-10" />,
    title: "Contabilidade Consultiva",
    tag: "Inteligência de Dados",
    description: "Transformamos balancetes em dashboards estratégicos para apoiar suas decisões de investimento.",
    details: [
      "Relatórios mensais de performance com indicadores (KPIs).",
      "Análise de fluxo de caixa projetado e capital de giro.",
      "Apoio em processos de M&A e Valuation.",
      "Reuniões trimestrais de diretoria para alinhamento estratégico."
    ]
  },
  {
    icon: <Users className="w-10 h-10" />,
    title: "Gestão de Folha e RH",
    tag: "Segurança Jurídica",
    description: "Gestão completa do capital humano com foco em conformidade total e mitigação de riscos trabalhistas.",
    details: [
      "Processamento de folha via tecnologia em nuvem.",
      "Compliance rigoroso com o eSocial e normas do MTE.",
      "Consultoria especializada em benefícios e retenção de talentos.",
      "Auditoria preventiva de verbas rescisórias e encargos."
    ]
  },
  {
    icon: <Gavel className="w-10 h-10" />,
    title: "Estruturação de Holdings",
    tag: "Blindagem Patrimonial",
    description: "Proteção de ativos familiares e empresariais através de estruturas societárias inteligentes.",
    details: [
      "Criação de Holdings Patrimoniais e Imobiliárias.",
      "Planejamento sucessório (redução drástica de custos de inventário).",
      "Isolamento de riscos operacionais dos ativos da família.",
      "Eficiência tributária na gestão de aluguéis e dividendos."
    ]
  },
  {
    icon: <Search className="w-10 h-10" />,
    title: "BPO Financeiro",
    tag: "Foco no Core Business",
    description: "Terceirização da retaguarda financeira para que você foque apenas no que faz sua empresa crescer.",
    details: [
      "Gestão de contas a pagar e a receber.",
      "Conciliação bancária diária automatizada.",
      "Emissão de notas fiscais e boletos.",
      "Fluxo de caixa em tempo real disponível via app."
    ]
  },
  {
    icon: <Globe2 className="w-10 h-10" />,
    title: "Contabilidade Digital",
    tag: "Tecnologia e Agilidade",
    description: "Integração total entre seus sistemas e nossa contabilidade, eliminando burocracia e papel.",
    details: [
      "Acesso a documentos e guias em portal exclusivo.",
      "Chat direto com especialistas via plataforma própria.",
      "Integração de dados financeira/contábil sem redigitação.",
      "Assinatura digital em todos os documentos e contratos."
    ]
  }
];

export default function Services() {
  const [selectedService, setSelectedService] = useState<typeof services[0] | null>(null);

  return (
    <section className="py-32 bg-[#FDF9F3] relative overflow-hidden" id="servicos">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-brand-gold/5 blur-[120px] rounded-full -mr-20 -mt-20" />
      <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-brand-green/5 blur-[120px] rounded-full -ml-20 -mb-20" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 bg-brand-green border border-brand-gold/30 rounded-full mb-6 shadow-lg shadow-brand-green/10"
          >
            <span className="text-[10px] font-bold text-brand-gold uppercase tracking-[0.3em]">Exclusividade IP</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-display font-bold text-brand-green mb-8"
          >
            Soluções sob medida para o seu <span className="text-brand-gold italic">êxito financeiro</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-brand-green/70 font-body leading-relaxed"
          >
            Combinamos tradição contábil com inovação digital para oferecer segurança absoluta 
            e resultados que superam expectativas.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              onClick={() => setSelectedService(service)}
              className="group relative p-1 leading-none rounded-[40px] bg-gradient-to-br from-brand-gold/20 via-transparent to-brand-green/5 hover:from-brand-gold hover:to-brand-gold transition-all duration-500 cursor-pointer shadow-sm hover:shadow-2xl hover:shadow-brand-gold/20"
            >
              <div className="bg-white rounded-[39px] p-10 h-full flex flex-col group-hover:bg-brand-green transition-colors duration-500">
                <div className="w-16 h-16 rounded-2xl bg-brand-champagne flex items-center justify-center text-brand-gold mb-8 group-hover:bg-white/10 group-hover:text-brand-gold transition-all">
                  {service.icon}
                </div>
                
                <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-brand-gold mb-3 opacity-80 group-hover:text-brand-gold/90">
                  {service.tag}
                </span>
                
                <h3 className="text-2xl font-bold text-brand-green mb-4 group-hover:text-white transition-colors">
                  {service.title}
                </h3>
                
                <p className="text-text-muted font-body leading-relaxed mb-8 group-hover:text-white/70 transition-colors">
                  {service.description}
                </p>

                <div className="mt-auto pt-6 flex items-center justify-between border-t border-brand-green/5 group-hover:border-white/10">
                  <span className="text-sm font-bold text-brand-green group-hover:text-white transition-colors">Saiba mais</span>
                  <div className="w-10 h-10 rounded-full bg-brand-green text-brand-gold flex items-center justify-center group-hover:bg-brand-gold group-hover:text-brand-green transition-all shadow-lg">
                    <ArrowUpRight className="w-5 h-5" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Luxury Modal */}
      <AnimatePresence>
        {selectedService && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedService(null)}
              className="absolute inset-0 bg-brand-green/95 backdrop-blur-md"
            />
            
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 40 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 40 }}
              className="relative w-full max-w-4xl bg-white rounded-[40px] shadow-2xl overflow-hidden flex flex-col md:flex-row"
            >
              {/* Left Side: Visual/Context */}
              <div className="md:w-1/3 bg-brand-green p-12 flex flex-col justify-between relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-brand-gold/10 rounded-full blur-[60px] -mr-32 -mt-32" />
                
                <div className="relative z-10">
                  <div className="w-20 h-20 bg-white/10 rounded-3xl flex items-center justify-center text-brand-gold mb-6 backdrop-blur-sm border border-white/10">
                    {selectedService.icon}
                  </div>
                  <h4 className="text-sm font-bold text-brand-gold uppercase tracking-[0.2em] mb-2">{selectedService.tag}</h4>
                  <h3 className="text-3xl font-display font-bold text-white leading-tight">{selectedService.title}</h3>
                </div>

                <div className="relative z-10 mt-12 bg-white/5 p-6 rounded-2xl border border-white/10">
                  <p className="text-white/60 text-xs uppercase font-bold tracking-widest mb-4">Diferencial IP</p>
                  <p className="text-white/80 text-sm leading-relaxed">Assessoria exclusiva focado na maximização de resultados reais.</p>
                </div>
              </div>

              {/* Right Side: Content */}
              <div className="md:w-2/3 p-12 md:p-16 relative">
                <button 
                  onClick={() => setSelectedService(null)}
                  className="absolute top-8 right-8 p-3 hover:bg-brand-green/5 rounded-full transition-colors group cursor-pointer"
                >
                  <X className="w-6 h-6 text-brand-green group-hover:scale-110 transition-transform" />
                </button>

                <div className="max-w-lg">
                  <p className="text-xl text-brand-green/80 font-body leading-relaxed mb-10">
                    {selectedService.description}
                  </p>

                  <h5 className="text-sm font-bold text-brand-green uppercase tracking-widest mb-6">O que está incluído:</h5>
                  
                  <ul className="space-y-4 mb-12">
                    {selectedService.details.map((detail, i) => (
                      <motion.li 
                        key={i} 
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="flex items-start gap-4 p-4 rounded-2xl border border-brand-green/5 hover:border-brand-gold/30 hover:bg-brand-gold/5 transition-all group"
                      >
                        <CheckCircle2 className="w-5 h-5 text-brand-gold shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                        <span className="text-brand-green/80 text-base leading-snug">{detail}</span>
                      </motion.li>
                    ))}
                  </ul>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <a 
                      href={`https://wa.me/5577981572871?text=Olá, gostaria de saber mais sobre ${selectedService.title}`}
                      target="_blank"
                      className="flex-1 bg-brand-green text-brand-gold py-5 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-[#0A2F1A] transition-all hover:scale-[1.02] shadow-xl shadow-brand-green/10"
                    >
                      Solicitar Proposta
                      <ArrowUpRight className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
