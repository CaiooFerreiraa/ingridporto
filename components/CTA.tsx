"use client";

import { motion } from "framer-motion";
import { Mail, MessageSquare, Send } from "lucide-react";

export default function CTA() {
  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-brand-green z-0" />
      
      {/* Abstract circles */}
      <div className="absolute -top-24 -right-24 w-96 h-96 border-4 border-brand-gold/20 rounded-full" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 border-4 border-brand-gold/10 rounded-full" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2 
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-display font-bold text-brand-champagne mb-8"
          >
            Pronto para garantir a <span className="text-brand-gold italic">saúde financeira</span> do seu negócio?
          </motion.h2>
          
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-brand-champagne/70 text-lg md:text-xl font-body mb-12 max-w-2xl mx-auto"
          >
            Nossa equipe de especialistas está pronta para oferecer a consultoria 
            que sua empresa merece. Agende uma reunião estratégica agora.
          </motion.p>

          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-6 justify-center"
          >
            <a 
              href="mailto:ip.contabilidade.premium@gmail.com"
              className="bg-brand-gold text-brand-green px-10 py-5 rounded-2xl font-bold text-lg hover:bg-brand-gold/90 transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-3 cursor-pointer shadow-2xl shadow-black/20"
            >
              <Mail className="w-6 h-6" />
              Enviar E-mail
            </a>
            <a 
              href="https://wa.me/5577981572871"
              target="_blank"
              className="bg-brand-champagne/10 backdrop-blur-md text-brand-champagne border border-brand-champagne/20 px-10 py-5 rounded-2xl font-bold text-lg hover:bg-brand-champagne/20 transition-all cursor-pointer flex items-center justify-center gap-3"
            >
              <MessageSquare className="w-6 h-6" />
              Falar no WhatsApp
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
