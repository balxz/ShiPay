import React from 'react';
import { Testimonial } from '../types';

const testimonialData: Testimonial[] = [
  {
    id: 1,
    name: "Andi Saputra",
    role: "CEO StartUp Digital",
    content: "Shipay benar-benar mengubah cara kami bekerja. Website selesai lebih cepat dari deadline dengan kualitas kode yang sangat rapi.",
    avatar: "https://picsum.photos/100/100?random=20"
  },
  {
    id: 2,
    name: "Budi Santoso",
    role: "Pemilik Toko Online",
    content: "Sangat puas dengan layanan pembuatan toko onlinenya. Omzet saya naik 200% karena website yang cepat dan user friendly.",
    avatar: "https://picsum.photos/100/100?random=21"
  },
  {
    id: 3,
    name: "Siti Aminah",
    role: "Blogger Profesional",
    content: "Desain yang diberikan sangat modern dan sesuai dengan personal branding saya. Fitur-fiturnya juga sangat membantu.",
    avatar: "https://picsum.photos/100/100?random=22"
  }
];

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-20 bg-slate-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-purple-500 font-semibold tracking-wider uppercase text-sm">Kata Mereka</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mt-2">Testimoni Klien</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonialData.map((item) => (
            <div key={item.id} className="bg-slate-800 p-8 rounded-2xl relative border border-slate-700">
              <i className="fas fa-quote-right absolute top-6 right-6 text-slate-700 text-4xl"></i>
              <p className="text-slate-300 italic mb-6 relative z-10">"{item.content}"</p>
              <div className="flex items-center gap-4">
                <img src={item.avatar} alt={item.name} className="w-12 h-12 rounded-full border-2 border-purple-500" />
                <div>
                    <h4 className="text-white font-bold text-sm">{item.name}</h4>
                    <span className="text-slate-500 text-xs block">{item.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;