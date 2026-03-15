"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  Instagram,
  MessageCircle,
  Send
} from "lucide-react";

export default function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setSubmitted(true);
    setFormState({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <section className="py-24 bg-brand-champagne/20" id="contato">
      <div className="container mx-auto px-6 md:px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          {/* Info Section */}
          <motion.div 
            initial={{ x: -30, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="w-full lg:w-5/12 space-y-10"
          >
            <div>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-brand-green mb-6 leading-tight">
                Vamos falar sobre o seu <span className="text-brand-gold italic">Crescimento?</span>
              </h2>
              <p className="text-text-muted text-lg leading-relaxed font-body">
                Nossa assessoria começa com uma boa conversa. Estamos prontos para entender seus desafios 
                financeiros e desenhar o caminho para o seu sucesso.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4">
              <a 
                href="mailto:ip.contabilidade.premium@gmail.com"
                className="flex gap-5 md:gap-6 items-center p-5 md:p-6 bg-white rounded-3xl shadow-sm border border-brand-green/5 hover:border-brand-gold/40 hover:bg-brand-gold/5 transition-all group"
              >
                <div className="w-14 h-14 bg-brand-gold rounded-2xl flex items-center justify-center text-brand-green shadow-lg shadow-brand-gold/20 group-hover:scale-110 transition-transform flex-shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[10px] font-bold text-brand-gold uppercase tracking-widest mb-1">E-mail</p>
                  <p className="text-brand-green font-bold text-sm md:text-base truncate">ip.contabilidade.premium@gmail.com</p>
                </div>
              </a>

              <a 
                href="https://wa.me/5577981572871"
                target="_blank"
                className="flex gap-5 md:gap-6 items-center p-5 md:p-6 bg-white rounded-3xl shadow-sm border border-brand-green/5 hover:border-brand-gold/40 hover:bg-brand-gold/5 transition-all group"
              >
                <div className="w-14 h-14 bg-brand-gold rounded-2xl flex items-center justify-center text-brand-green shadow-lg shadow-brand-gold/20 group-hover:scale-110 transition-transform flex-shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[10px] font-bold text-brand-gold uppercase tracking-widest mb-1">WhatsApp</p>
                  <p className="text-brand-green font-bold text-sm md:text-base">(77) 98157-2871</p>
                </div>
              </a>

              <a 
                href="https://instagram.com/ip.contabilidade_"
                target="_blank"
                className="flex gap-5 md:gap-6 items-center p-5 md:p-6 bg-white rounded-3xl shadow-sm border border-brand-green/5 hover:border-brand-gold/40 hover:bg-brand-gold/5 transition-all group"
              >
                <div className="w-14 h-14 bg-brand-gold rounded-2xl flex items-center justify-center text-brand-green shadow-lg shadow-brand-gold/20 group-hover:scale-110 transition-transform flex-shrink-0">
                  <Instagram className="w-6 h-6" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[10px] font-bold text-brand-gold uppercase tracking-widest mb-1">Instagram</p>
                  <p className="text-brand-green font-bold text-sm md:text-base">@ip.contabilidade_</p>
                </div>
              </a>
            </div>

            <div className="pt-4">
              <a 
                href="https://wa.me/5577981572871"
                target="_blank"
                className="inline-flex items-center gap-4 bg-brand-green text-brand-gold px-8 py-4 rounded-2xl font-bold hover:scale-105 active:scale-95 transition-all shadow-xl shadow-brand-green/20"
              >
                <div className="w-10 h-10 bg-brand-gold/10 rounded-xl flex items-center justify-center">
                  <MessageCircle className="w-5 h-5 flex-shrink-0" />
                </div>
                Conversar pelo WhatsApp
              </a>
            </div>
          </motion.div>

          {/* Form Section */}
          <motion.div 
            initial={{ x: 30, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="w-full lg:w-7/12 bg-white rounded-[32px] md:rounded-[48px] p-6 md:p-16 shadow-2xl shadow-brand-green/5 border border-brand-green/5"
          >
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center py-12 text-center animate-in fade-in zoom-in duration-500">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-6">
                  <Send className="w-10 h-10" />
                </div>
                <h3 className="text-3xl font-display font-bold text-brand-green mb-4">Mensagem Recebida!</h3>
                <p className="text-text-muted max-w-sm mx-auto mb-8">
                  Obrigado por seu interesse. Nossa equipe retornará seu contato em até 24 horas úteis.
                </p>
                <button 
                  onClick={() => setSubmitted(false)}
                  className="bg-brand-green text-white px-8 py-3 rounded-xl font-bold hover:scale-105 active:scale-95 transition-all cursor-pointer"
                >
                  Enviar Nova Mensagem
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-xs font-bold text-brand-green/60 uppercase tracking-widest ml-1">Nome Completo</label>
                    <input 
                      type="text" 
                      required
                      className="w-full px-6 py-5 bg-brand-champagne/10 border border-brand-green/5 rounded-2xl focus:outline-none focus:border-brand-gold focus:ring-4 focus:ring-brand-gold/10 transition-all font-body cursor-text text-brand-green placeholder:text-brand-green/30"
                      placeholder="Ex: Carlos Alberto"
                      value={formState.name}
                      onChange={(e) => setFormState({...formState, name: e.target.value})}
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-xs font-bold text-brand-green/60 uppercase tracking-widest ml-1">E-mail Corporativo</label>
                    <input 
                      type="email" 
                      required
                      className="w-full px-6 py-5 bg-brand-champagne/10 border border-brand-green/5 rounded-2xl focus:outline-none focus:border-brand-gold focus:ring-4 focus:ring-brand-gold/10 transition-all font-body cursor-text text-brand-green placeholder:text-brand-green/30"
                      placeholder="Ex: nome@empresa.com"
                      value={formState.email}
                      onChange={(e) => setFormState({...formState, email: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-xs font-bold text-brand-green/60 uppercase tracking-widest ml-1">Assunto do Contato</label>
                  <div className="relative">
                    <select 
                      required
                      className="w-full px-6 py-5 bg-brand-champagne/10 border border-brand-green/5 rounded-2xl focus:outline-none focus:border-brand-gold focus:ring-4 focus:ring-brand-gold/10 transition-all font-body cursor-pointer appearance-none text-brand-green"
                      value={formState.subject}
                      onChange={(e) => setFormState({...formState, subject: e.target.value})}
                    >
                      <option value="" disabled>Selecione uma opção</option>
                      <option value="planejamento">Planejamento Tributário</option>
                      <option value="contabilidade">Contabilidade Consultiva</option>
                      <option value="abertura">Abertura de Empresa</option>
                      <option value="outro">Outros Assuntos</option>
                    </select>
                    <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-brand-gold">
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 4L6 8L10 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-xs font-bold text-brand-green/60 uppercase tracking-widest ml-1">Mensagem ou Dúvida</label>
                  <textarea 
                    rows={4}
                    required
                    className="w-full px-6 py-5 bg-brand-champagne/10 border border-brand-green/5 rounded-2xl focus:outline-none focus:border-brand-gold focus:ring-4 focus:ring-brand-gold/10 transition-all font-body resize-none cursor-text text-brand-green placeholder:text-brand-green/30"
                    placeholder="Como podemos ajudar o seu negócio hoje?"
                    value={formState.message}
                    onChange={(e) => setFormState({...formState, message: e.target.value})}
                  />
                </div>

                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full bg-brand-green text-brand-gold py-4 md:py-5 rounded-xl md:rounded-2xl font-bold text-sm md:text-lg hover:bg-brand-green/95 hover:scale-[1.01] active:scale-[0.99] transition-all shadow-xl shadow-brand-green/20 flex items-center justify-center gap-2 md:gap-4 disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer group"
                >
                  {isSubmitting ? (
                    <div className="w-5 h-5 border-3 border-brand-gold/30 border-t-brand-gold rounded-full animate-spin" />
                  ) : (
                    <>
                      <span className="truncate">Solicitar Atendimento Estratégico</span>
                      <ArrowRight className="w-4 h-4 md:w-5 md:h-5 flex-shrink-0 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ArrowRight({ className }: { className?: string }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>
    </svg>
  );
}
