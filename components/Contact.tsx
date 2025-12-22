import React from 'react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-40 bg-[#050505]">
      <div className="container mx-auto px-6 md:px-12">
        <div className="max-w-4xl">
            <p className="text-accent font-bold tracking-widest uppercase text-sm mb-6">Tertarik Untuk Jasa Ini?</p>
            <h2 className="text-4xl md:text-6xl lg:text-8xl font-bold text-white mb-12 tracking-tight leading-none">
                Siap wujudkan ide<br/>anda selanjutnya?
            </h2>
            
            <div className="flex flex-col md:flex-row gap-12 md:gap-24 mt-20 border-t border-zinc-900 pt-12">
                <div>
                    <h3 className="text-zinc-500 text-sm uppercase tracking-widest mb-4">Kontak</h3>
                    <div className="flex flex-col gap-2">
                        <a href="mailto:shipay@zohomail.com" className="text-2xl text-white hover:text-accent transition-colors font-medium">shipay@zohomail.com</a>
                        <a href="https://wa.me/6281276400345?text=hY" className="text-2xl text-white hover:text-accent transition-colors font-medium">+62 812-7640-0345</a>
                    </div>
                </div>

                <div>
                    <h3 className="text-zinc-500 text-sm uppercase tracking-widest mb-4">Sosial Media</h3>
                    <div className="flex gap-6">
                        <a href="https://www.instagram.com/iqstore78?igsh=Z2Z6bWcxY3Z6cmdy" className="text-zinc-400 hover:text-white transition-colors text-lg"><i className="fab fa-instagram"></i></a>
                        <a href="https://t.me/@balxzzy" className="text-zinc-400 hover:text-white transition-colors text-lg"><i className="fab fa-telegram"></i></a>
                        <a href="https://github.com/balxz" className="text-zinc-400 hover:text-white transition-colors text-lg"><i className="fab fa-github"></i></a>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
