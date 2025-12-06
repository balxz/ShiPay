import React, { useState, useEffect } from 'react';
import { NavItem } from '../types';

const navItems: NavItem[] = [
  { label: 'Karya', href: '#gallery' },
  { label: 'Layanan', href: '#products' },
  { label: 'Tentang', href: '#about' },
];

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header 
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled 
            ? 'bg-[#050505]/80 backdrop-blur-lg py-4 border-b border-white/5' 
            : 'bg-transparent py-8'
        }`}
      >
        <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
          
          <a href="#" className="z-50 text-2xl font-bold tracking-tighter text-white hover:opacity-80 transition-opacity">
            Shi<span className="text-accent">Pay</span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-10">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm font-medium text-zinc-400 hover:text-white transition-colors tracking-wide"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:block">
             <a href="#contact" className="text-sm font-bold text-white border-b border-transparent hover:border-white transition-all pb-0.5">
                Konsultasi
             </a>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden relative z-50 p-2 text-white focus:outline-none"
          >
             <div className="space-y-1.5">
                <span className={`block w-6 h-0.5 bg-white transition-transform duration-300 ${isOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
                <span className={`block w-6 h-0.5 bg-white transition-opacity duration-300 ${isOpen ? 'opacity-0' : ''}`}></span>
                <span className={`block w-6 h-0.5 bg-white transition-transform duration-300 ${isOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
             </div>
          </button>
        </div>
      </header>

      {/* Full Screen Mobile Menu */}
      <div 
        className={`fixed inset-0 bg-[#050505] z-40 flex flex-col items-center justify-center transition-all duration-500 ${
          isOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
        }`}
      >
        <nav className="flex flex-col items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="text-4xl font-bold text-zinc-500 hover:text-white transition-colors tracking-tighter"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setIsOpen(false)}
            className="mt-8 text-xl font-medium text-zinc-400 hover:text-white transition-colors tracking-wide"
          >
            mulai proyek {"≈⟩"}
          </a>
        </nav>
      </div>
    </>
  );
};

export default Navbar;