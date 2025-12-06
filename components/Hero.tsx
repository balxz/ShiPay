import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-12 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-b from-accent/5 to-transparent opacity-30 pointer-events-none blur-3xl"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="max-w-5xl">
          <div className="flex items-center gap-4 mb-8 animate-fade-up" style={{ animationDelay: '0.1s' }}>
             <div className="h-[1px] w-12 bg-accent"></div>
             <p className="text-zinc-400 font-medium tracking-[0.2em] text-xs uppercase">
               ngoding with ShiPay
             </p>
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white tracking-tight leading-[1.1] mb-10 animate-fade-up" style={{ animationDelay: '0.2s' }}>
            Simple Bot<br/>
            <span className="text-zinc-600">&</span> Simple Website.
          </h1>
          
          <div className="flex flex-col md:flex-row items-start md:items-center gap-10 animate-fade-up" style={{ animationDelay: '0.4s' }}>
            <p className="text-xl text-zinc-400 max-w-lg leading-relaxed font-light">
              Solusi coding praktis untuk projek Anda. Otomasi chat WhatsApp & pembuatan website yang bersih, cepat, dan anti ribet.
            </p>
            
            <a href="#products" className="group flex items-center gap-4 text-white">
              <span className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-500">
                <i className="fas fa-arrow-down transform -rotate-45 group-hover:rotate-0 transition-transform duration-500"></i>
              </span>
              <span className="font-medium tracking-wide text-sm group-hover:translate-x-2 transition-transform duration-300">Lihat Paket</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;