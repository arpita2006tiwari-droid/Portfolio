import { ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 md:py-16 bg-[#050507] border-t border-white/10 text-xs font-mono text-[#9494A8]">
      <div className="container mx-auto px-4 sm:px-6 md:px-12 max-w-7xl">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 pb-10 border-b border-white/10">
          
          {/* Studio Brand */}
          <div className="flex items-center gap-4 text-center md:text-left">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#FFFFFF] via-[#E5E4E2] to-[#00F0FF] text-[#070709] flex items-center justify-center font-black text-sm tracking-wider shadow-[0_0_18px_rgba(0,240,255,0.3)]">
              AT
            </div>
            <div>
              <span className="font-['Syne'] text-lg font-black text-white block tracking-[0.2em]">
                ARPITA TIWARI
              </span>
              <span className="text-[9px] uppercase tracking-[0.25em] text-[#00F0FF]/80">
                CREATIVE DEVELOPER & DESIGNER // 2026
              </span>
            </div>
          </div>

          {/* Social Navigation Links */}
          <div className="flex items-center gap-6 text-[10px] uppercase tracking-[0.2em]">
            <a 
              href="https://www.linkedin.com/in/arpitatiwari16" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="hover:text-[#00F0FF] transition-colors"
            >
              LinkedIn
            </a>
            <a 
              href="https://github.com/arpita2006tiwari-droid" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="hover:text-[#00F0FF] transition-colors"
            >
              GitHub
            </a>
            <a 
              href="mailto:arpita2006tiwari@gmail.com" 
              className="hover:text-[#00F0FF] transition-colors"
            >
              Email
            </a>
          </div>

          {/* Back to Top */}
          <button 
            onClick={scrollToTop}
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/[0.04] border border-white/15 hover:border-[#00F0FF] text-white transition-all hover:-translate-y-0.5 text-[10px] uppercase tracking-widest cursor-pointer"
            data-cursor="UP"
            aria-label="Scroll back to top"
          >
            <span>BACK TO TOP</span>
            <ArrowUp size={12} className="text-[#00F0FF]" />
          </button>

        </div>

        {/* Bottom Credits & Colophon */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[9px] tracking-[0.2em] uppercase text-white/40 text-center sm:text-left">
          <span>
            © {new Date().getFullYear()} ARPITA TIWARI • ALL RIGHTS RESERVED
          </span>
          <span className="text-[#00F0FF]/70">
            REACT • VITE • TAILWIND • LIQUID CHROME AESTHETICS
          </span>
          <span>
            MUMBAI, INDIA // UTC+05:30
          </span>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
