import React, { useState } from 'react';

const serviceData = [
  {
    category: "Bot Automation",
    description: "Otomatisasi interaksi & kelola komunitas.",
    items: [
      {
        id: '01',
        name: 'WhatsApp Bot',
        desc: 'Balas otomatis, RPG, broadcast & otomasi CS.',
        price: 'Mulai 50rb',
        image: '/'
      },
      {
        id: '02',
        name: 'Telegram Bot',
        desc: 'Manajemen grup, Freelance, integrasi sistem & utilitas.',
        price: 'Mulai 100rb',
        image: '/'
      },
      {
        id: '03',
        name: 'Discord Bot',
        desc: 'Moderasi server, sistem musik & role custom.',
        price: 'Mulai 100rb',
        image: ''
      }
    ]
  },
  {
    category: "Web Development",
    description: "Website performa tinggi untuk Anda.",
    items: [
      {
        id: '04',
        name: 'Portfolio',
        desc: 'Personal branding showcase untuk profesional.',
        price: 'Mulai 100rb',
        image: ''
      },
      {
        id: '05',
        name: 'Online Store',
        desc: 'E-commerce lengkap dengan gateway pembayaran.',
        price: 'Mulai 150rb',
        image: ''
      },
      {
        id: '06',
        name: 'Landing Page',
        desc: 'Halaman satu muka dengan konversi tinggi.',
        price: 'Mulai 100rb',
        image: '/'
      },
      {
        id: '07',
        name: 'Entertainment',
        desc: 'Portal streaming, database film, atau situs fan.',
        price: 'Hubungi Kami',
        image: '/'
      },
      {
        id: '08',
        name: 'Custom Script',
        desc: 'Testing keamanan, cloning & logika khusus.',
        price: 'Hubungi Kami',
        image: '/'
      }
    ]
  }
];

const Products: React.FC = () => {
  const [activeImage, setActiveImage] = useState<string>(serviceData[0].items[0].image);
  const [activeName, setActiveName] = useState<string>(serviceData[0].items[0].name);

  return (
    <section id="products" className="py-40 bg-[#050505] relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-24 max-w-2xl">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">Layanan Pilihan</h2>
          <p className="text-zinc-500 text-lg leading-relaxed">
            Spesialisasi kami terbagi menjadi dua fokus utama: Otomasi Bot untuk efisiensi komunitas, dan Pengembangan Web untuk eksistensi digital yang solid.
          </p>
        </div>
        
        <div className="flex flex-col lg:flex-row gap-20">
            {/* Left Column: Service Lists */}
            <div className="w-full lg:w-7/12 flex flex-col gap-20">
            {serviceData.map((cat, catIndex) => (
                <div key={catIndex}>
                    <div className="flex items-baseline gap-4 mb-10 border-b border-zinc-800 pb-4">
                        <span className="text-accent text-sm font-bold uppercase tracking-widest">0{catIndex + 1}</span>
                        <h3 className="text-2xl font-bold text-zinc-200">{cat.category}</h3>
                    </div>

                    <div className="space-y-2">
                        {cat.items.map((service) => (
                            <div 
                                key={service.id} 
                                className="group relative pl-4 md:pl-0"
                                onMouseEnter={() => {
                                    setActiveImage(service.image);
                                    setActiveName(service.name);
                                }}
                            >
                                <div className="flex flex-col md:flex-row md:items-center justify-between py-6 border-b border-zinc-900 group-hover:border-zinc-700 transition-all duration-300 cursor-pointer">
                                    <div className="z-10">
                                        <h4 className="text-xl md:text-2xl font-medium text-zinc-400 group-hover:text-white transition-colors duration-300">
                                            {service.name}
                                        </h4>
                                        <p className="text-sm text-zinc-600 mt-2 max-w-md group-hover:text-zinc-500 transition-colors">
                                            {service.desc}
                                        </p>
                                    </div>
                                    <div className="mt-4 md:mt-0 flex items-center gap-4 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-all duration-300 transform md:translate-x-4 md:group-hover:translate-x-0">
                                        <span className="text-xs font-bold text-zinc-500 uppercase tracking-wider">{service.price}</span>
                                        <i className="fas fa-arrow-right text-accent"></i>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            ))}
            </div>

            {/* Right Column: Sticky Preview */}
            <div className="hidden lg:block w-5/12 relative">
                <div className="sticky top-32 w-full aspect-[3/4] rounded-sm overflow-hidden bg-zinc-900/50">
                     <div className="absolute inset-0 bg-black/20 z-10"></div>
                     
                     {/* Dynamic Image */}
                     <img 
                        key={activeImage}
                        src={activeImage} 
                        alt={activeName} 
                        className="w-full h-full object-cover animate-fade-in opacity-90 transition-transform duration-[1.5s] ease-out scale-100 hover:scale-105"
                     />
                     
                     {/* Overlay Info */}
                     <div className="absolute bottom-0 left-0 w-full p-8 z-20 bg-gradient-to-t from-black via-black/50 to-transparent">
                        <p className="text-zinc-400 text-xs tracking-widest uppercase mb-1">Pratinjau</p>
                        <h3 className="text-white text-2xl font-bold">{activeName}</h3>
                     </div>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Products;