import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-8 border-t border-zinc-900 bg-[#050505]">
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-zinc-600 text-xs tracking-widest uppercase">
          &copy;2025 Shipay.
        </p>

        <p className="text-zinc-600 text-xs tracking-widest uppercase">
          SH TEAM
        </p>

        <div className="flex gap-6">
          <a
            href="https://instagram.com/iqstore78"
            className="text-zinc-600 hover:text-white text-xs uppercase tracking-widest transition-colors"
          >
            Instagram
          </a>

          <a
            href="https://linkedin.com/in/balxzzy"
            className="text-zinc-600 hover:text-white text-xs uppercase tracking-widest transition-colors"
          >
            LinkedIn
          </a>

          <a
            href="https://twitter.com/iqstore78"
            className="text-zinc-600 hover:text-white text-xs uppercase tracking-widest transition-colors"
          >
            Twitter
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;