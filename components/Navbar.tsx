"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Logo from "./Logo";

export default function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "circOut" }}
      className="fixed top-0 left-4 right-4 z-50 flex items-center justify-between px-4 md:px-8 py-3 mx-auto mt-4 max-w-7xl backdrop-blur-md bg-brand-green/90 rounded-2xl border border-brand-gold/20 shadow-2xl"
    >
      <div className="flex items-center gap-3">
        <Logo className="w-12 h-12" />
        <div className="flex flex-col -gap-1">
          <span className="text-xl font-display font-bold text-brand-gold tracking-tight leading-none">
            IP
          </span>
          <span className="text-[10px] font-body uppercase font-bold text-brand-gold/80 tracking-[0.2em]">
            Contabilidade
          </span>
        </div>
      </div>

      <div className="hidden md:flex items-center gap-8 font-body font-medium text-white">
        <Link href="#" className="hover:text-brand-gold transition-colors cursor-pointer">Início</Link>
        <Link href="#servicos" className="hover:text-brand-gold transition-colors cursor-pointer">Serviços</Link>
        <Link href="#contato" className="hover:text-brand-gold transition-colors cursor-pointer">Contato</Link>
      </div>

      <a href="#contato" className="bg-brand-gold text-brand-green px-5 py-2.5 rounded-xl font-body font-bold text-sm tracking-wide hover:bg-brand-gold/90 transition-all active:scale-95 cursor-pointer shadow-lg shadow-brand-gold/10">
        Fale Conosco
      </a>
    </motion.nav>
  );
}
