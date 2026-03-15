"use client";

import { motion } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden bg-brand-green">
      {/* Texture Layer */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none" 
           style={{ backgroundImage: `url("https://www.transparenttextures.com/patterns/dark-matter.png")` }} />
      
      {/* Background Glows */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute top-1/4 -left-20 w-[500px] h-[500px] bg-brand-gold/10 rounded-full blur-[150px]" />
        <div className="absolute bottom-1/4 -right-20 w-[500px] h-[500px] bg-brand-gold/5 rounded-full blur-[150px]" />
      </div>

      <div className="container mx-auto px-10 md:px-6 z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="flex flex-col gap-8"
        >
          <div className="inline-flex items-center gap-3 px-4 py-2 bg-brand-gold/10 border border-brand-gold/20 rounded-full w-fit">
            <Star className="w-4 h-4 text-brand-gold fill-brand-gold" />
            <span className="text-sm font-bold text-brand-gold uppercase tracking-[0.2em]">
              IP Contabilidade Premium
            </span>
          </div>

          <h1 className="text-5xl md:text-8xl font-display font-extrabold text-white leading-[1.05]">
            Estratégia <br />
            <span className="text-brand-gold underline decoration-brand-gold/30 underline-offset-8">Patrimonial</span> <br />
            de Elite
          </h1>

          <p className="text-lg md:text-2xl text-white/70 max-w-lg leading-relaxed font-body">
            Transparência e segurança jurídica para o crescimento do seu patrimônio com assessoria de alto nível.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 mt-4">
            <a 
              href="https://wa.me/5577981572871"
              target="_blank"
              className="bg-brand-gold text-brand-green px-10 py-5 rounded-2xl font-bold text-lg transition-all hover:scale-105 active:scale-95 shadow-2xl shadow-brand-gold/20 flex items-center justify-center gap-3 cursor-pointer group"
            >
              Falar no WhatsApp
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="https://instagram.com/ip.contabilidade_"
              target="_blank"
              className="border-2 border-brand-gold/30 text-brand-gold px-10 py-5 rounded-2xl font-bold text-lg transition-all hover:bg-brand-gold/10 cursor-pointer flex items-center justify-center gap-2"
            >
              Siga no Instagram
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-12 mt-8 pt-8 border-t border-brand-gold/10">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center">
                <Star className="w-6 h-6 text-brand-gold" />
              </div>
              <p className="text-white/80 font-bold uppercase tracking-widest text-sm">Altíssima<br/>Performance</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center">
                <Star className="w-6 h-6 text-brand-gold" />
              </div>
              <p className="text-white/80 font-bold uppercase tracking-widest text-sm">Segurança<br/>Jurídica</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease: "circOut" }}
          className="relative group"
        >
          <div className="absolute -inset-4 bg-brand-gold/20 rounded-[48px] blur-2xl group-hover:bg-brand-gold/30 transition-all duration-700" />
          <div className="relative aspect-square md:aspect-[4/5] rounded-[40px] overflow-hidden border-[12px] border-brand-green shadow-2xl">
            <Image
              src="/hero-img.png"
              alt="IP Contabilidade Background"
              fill
              className="object-cover scale-110 group-hover:scale-100 transition-transform duration-1000"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-green to-transparent opacity-60" />
            
            <div className="absolute bottom-6 left-6 right-6 md:bottom-10 md:left-10 md:right-10 p-6 md:p-8 bg-brand-green/80 backdrop-blur-md border border-brand-gold/20 rounded-3xl">
              <p className="text-brand-gold font-bold uppercase tracking-widest text-[10px] md:text-xs mb-2">Contato Direto</p>
              <p className="text-white text-lg md:text-xl font-bold">(77) 98157-2871</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
