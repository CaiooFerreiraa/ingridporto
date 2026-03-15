import Hero from "@/components/Hero";
import Services from "@/components/Services";
import CTA from "@/components/CTA";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="min-h-screen bg-brand-champagne selection:bg-brand-gold selection:text-brand-green">
      <Hero />
      <Services />
      
      {/* Mensagem de Transição */}
      <section className="py-32 container mx-auto px-6">
        <div className="flex flex-col items-center text-center gap-4">
          <h2 className="text-4xl md:text-5xl text-brand-green font-display font-bold">
            Excelência em cada detalhe.
          </h2>
          <p className="text-text-muted max-w-2xl text-lg font-body">
            Na <span className="text-brand-green font-bold">IP Contabilidade</span>, transformamos a complexidade contábil em clareza estratégica. 
            Cada processo e cada orientação é pensado para transmitir autoridade e valor real ao seu patrimônio.
          </p>
        </div>
      </section>

      <Contact />
      <CTA />
    </main>
  );
}
