import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 25);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: "PROJECTS", href: "#projects", num: "01" },
    { name: "ABOUT", href: "#about", num: "02" },
    { name: "EXPERIENCE", href: "#experience", num: "03" },
    { name: "CONTACT", href: "#contact", num: "04" }
  ];

  return (
    <>
      <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'py-3' : 'py-5 md:py-8'}`}>
        <div className="container mx-auto px-4 sm:px-6 md:px-12 max-w-7xl">
          <nav 
            className={`px-6 md:px-10 py-3.5 rounded-full flex items-center justify-between transition-all duration-500 ${
              isScrolled 
                ? 'bg-[#070709]/85 backdrop-blur-2xl border border-white/15 shadow-[0_25px_60px_rgba(0,0,0,0.95)]' 
                : 'bg-transparent border border-transparent'
            }`}
          >
            {/* Monumental ARPITA Brand Wordmark */}
            <a 
              href="#" 
              className="group flex items-center gap-2.5"
              data-cursor="TOP"
              aria-label="ARPITA Home"
            >
              <span className="font-['Syne'] font-black text-xl sm:text-2xl tracking-[0.3em] uppercase text-white group-hover:text-[#00F0FF] transition-colors leading-none">
                ARPITA
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#00F0FF] shadow-[0_0_8px_#00F0FF]" />
            </a>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center gap-8 lg:gap-12">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  className="group text-[11px] uppercase tracking-[0.22em] text-[#9494A8] hover:text-white transition-colors font-medium flex items-center gap-2 py-1"
                  data-cursor="GO"
                >
                  <span className="text-[9px] font-mono text-[#00F0FF]/60 group-hover:text-[#00F0FF] transition-colors">
                    {link.num}
                  </span>
                  <span>{link.name}</span>
                </a>
              ))}
            </div>

            {/* Right Side: Platinum Liquid Chrome Pill "+ HIRE ME" */}
            <div className="flex items-center gap-4">
              <a 
                href="#contact" 
                className="hidden sm:inline-flex items-center gap-2 rounded-full border border-white/20 hover:border-[#00F0FF] px-6 py-2.5 text-xs font-mono uppercase tracking-[0.22em] text-white bg-white/[0.03] hover:bg-[#00F0FF]/15 hover:shadow-[0_0_25px_rgba(0,240,255,0.35)] transition-all duration-300"
                data-cursor="HIRE"
              >
                <span className="text-[#00F0FF] font-bold">+</span>
                <span>HIRE ME</span>
                <span className="text-white/40 text-[10px]">&gt;</span>
              </a>

              {/* Mobile Menu Button */}
              <button 
                className="md:hidden w-10 h-10 rounded-full bg-white/5 border border-white/15 flex items-center justify-center text-white hover:text-[#00F0FF] transition-colors"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label="Toggle navigation menu"
              >
                {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Full-screen Futuristic Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 bg-[#070709]/98 backdrop-blur-3xl flex flex-col justify-between p-8 pt-28 md:hidden"
          >
            <div className="flex flex-col gap-6">
              <span className="text-[10px] uppercase font-mono tracking-[0.3em] text-[#00F0FF]">
                NAVIGATION // 2026
              </span>
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-3xl font-['Syne'] font-black uppercase tracking-[0.2em] text-white hover:text-[#00F0FF] transition-colors flex items-center justify-between py-2 border-b border-white/10"
                >
                  <span>{link.name}</span>
                  <span className="text-xs font-mono text-[#00F0FF]/60">{link.num}</span>
                </a>
              ))}
            </div>

            <div className="pt-6 border-t border-white/15 flex flex-col gap-4">
              <a 
                href="#contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full text-center py-4 rounded-full border border-[#00F0FF]/40 bg-[#00F0FF]/10 text-white font-mono text-xs uppercase tracking-[0.25em] flex items-center justify-center gap-2 hover:bg-[#00F0FF]/20 transition-colors"
              >
                <span>+ HIRE ME</span>
                <ArrowUpRight size={16} className="text-[#00F0FF]" />
              </a>
              <div className="text-center text-[10px] font-mono tracking-widest text-white/50">
                MUMBAI, INDIA // ARPITA TIWARI
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
