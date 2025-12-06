import React from 'react';

const features = [
  {
    title: 'Performa Utama',
    desc: 'Optimasi kecepatan loading hingga milidetik terakhir. Core Web Vitals hijau.'
  },
  {
    title: 'Arsitektur Skalabel',
    desc: 'Kode yang modular dan siap berkembang seiring pertumbuhan bisnis Anda.'
  },
  {
    title: 'Presisi Desain',
    desc: 'Implementasi desain dengan presisi tinggi. Apa yang didesain, itu yang dirender.'
  },
  {
    title: 'Ramah SEO',
    desc: 'Struktur HTML semantik yang disukai mesin pencari sejak baris pertama.'
  },
  {
    title: 'Akses Langsung',
    desc: 'Komunikasi langsung dengan engineer, memotong birokrasi yang tidak perlu.'
  },
  {
    title: 'Keamanan Terjamin',
    desc: 'Praktik keamanan standar industri untuk melindungi aset digital Anda.'
  }
];

const Features: React.FC = () => {
  return (
    <section className="py-32 bg-[#080808]">
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-20">
          <span className="text-accent text-sm font-bold tracking-widest uppercase mb-4 block">Filosofi</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white">Standar Teknis</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16">
          {features.map((feature, index) => (
            <div key={index} className="group">
              <div className="flex items-baseline gap-4 mb-4">
                <span className="text-zinc-700 font-mono text-sm">0{index + 1}</span>
                <h3 className="text-xl font-bold text-white group-hover:text-accent transition-colors">{feature.title}</h3>
              </div>
              <p className="text-zinc-500 leading-relaxed pl-8 border-l border-zinc-900 group-hover:border-accent/50 transition-colors">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;