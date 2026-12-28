import { useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, Check, ArrowUpRight, Sparkles, MessageSquare, Globe, Clock } from 'lucide-react';
import { FaLinkedin, FaGithub, FaInstagram } from 'react-icons/fa';
import chromeSculptureImg from '/chrome_hero_sculpture.jpg';

const Contact = () => {
  const [copied, setCopied] = useState(false);
  const email = "arpita2006tiwari@gmail.com";

  const handleCopy = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const socials = [
    { name: "LinkedIn", href: "https://www.linkedin.com/in/arpitatiwari16", icon: FaLinkedin },
    { name: "GitHub", href: "https://github.com/arpita2006tiwari-droid", icon: FaGithub },
    { name: "Instagram", href: "https://instagram.com", icon: FaInstagram }
  ];

  return (
    <section id="contact" className="py-24 md:py-36 relative overflow-hidden bg-[#070709]">
      {/* Volumetric ambient liquid chrome glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[750px] h-[520px] glow-cyan rounded-full blur-[190px] pointer-events-none opacity-25" />
      <div className="absolute bottom-0 right-0 w-[550px] h-[450px] glow-violet rounded-full blur-[170px] pointer-events-none opacity-25" />

      <div className="container mx-auto px-4 sm:px-6 md:px-12 max-w-7xl relative z-10">
        
        {/* Main Futuristic Contact Container */}
        <div className="rounded-[36px] md:rounded-[56px] chrome-card-elevated p-8 sm:p-14 md:p-20 relative overflow-hidden">
          
          {/* Subtle Corner Liquid Chrome Accent */}
          <div className="absolute -top-24 -right-24 w-80 h-80 opacity-20 pointer-events-none rounded-full overflow-hidden mix-blend-screen">
            <img src={chromeSculptureImg} alt="" className="w-full h-full object-cover" />
          </div>
          <div className="absolute -bottom-24 -left-24 w-72 h-72 opacity-15 pointer-events-none rounded-full overflow-hidden mix-blend-screen">
            <img src={chromeSculptureImg} alt="" className="w-full h-full object-cover rotate-180" />
          </div>

          <div className="max-w-4xl mx-auto text-center space-y-10 relative z-10">
            
            {/* Tag Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#00F0FF]/10 border border-[#00F0FF]/30 text-[10px] uppercase font-mono tracking-[0.28em] text-[#00F0FF]">
              <Sparkles size={12} className="text-[#00F0FF]" />
              <span>Available For Select Engagements</span>
            </div>

            {/* Oversized Editorial CONTACT Typography */}
            <div className="space-y-4">
              <div className="font-['Anton'] text-[16vw] sm:text-[11vw] md:text-[7.5rem] lg:text-[9rem] leading-[0.85] tracking-[-0.02em] uppercase text-chrome-gradient select-none">
                CONTACT
              </div>
              <h2 className="font-['Syne'] text-2xl sm:text-4xl md:text-5xl font-black tracking-tight uppercase text-white">
                Start A <span className="text-cyan-gradient">Conversation.</span>
              </h2>
              <p className="text-sm sm:text-base md:text-lg text-[#9494A8] max-w-xl mx-auto leading-relaxed font-light pt-2">
                Available for internships, high-impact freelance projects, design systems, and creative engineering collaborations.
              </p>
            </div>

            {/* Interactive Email Action Container */}
            <div className="py-6 flex flex-col items-center gap-4">
              <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#00F0FF]">
                DIRECT CORRESPONDENCE
              </span>

              {/* Direct Mail Link with Copy Button */}
              <div className="flex flex-col sm:flex-row items-center gap-3">
                <a 
                  href={`mailto:${email}`}
                  className="font-['Syne'] text-xl sm:text-2xl md:text-3xl font-bold text-white hover:text-[#00F0FF] transition-colors underline underline-offset-8 decoration-white/20 hover:decoration-[#00F0FF]/70 break-all"
                  data-cursor="WRITE"
                >
                  {email}
                </a>

                <button 
                  onClick={handleCopy}
                  className="px-4 py-2 rounded-full bg-white/5 border border-white/20 hover:border-[#00F0FF] text-xs font-mono uppercase tracking-wider text-white flex items-center gap-1.5 transition-all hover:scale-105 active:scale-95 cursor-pointer"
                  title="Copy email address"
                  aria-label="Copy email address"
                >
                  {copied ? (
                    <>
                      <Check size={14} className="text-emerald-400" />
                      <span className="text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={14} className="text-[#00F0FF]" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {copied && (
                <motion.span 
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest"
                >
                  [ ADDRESS COPIED TO CLIPBOARD // READY TO PASTE ]
                </motion.span>
              )}
            </div>

            {/* Primary Hire Me Action Button */}
            <div className="pt-2">
              <a 
                href={`mailto:${email}?subject=Project%20Inquiry%20//%20Arpita%20Tiwari`}
                className="cyan-pill inline-flex items-center gap-3 px-10 py-4 rounded-full text-xs font-mono uppercase tracking-[0.25em] font-bold text-white shadow-[0_15px_40px_rgba(0,240,255,0.2)] group"
                data-cursor="HIRE"
              >
                <span>Initiate Inquiry // Hire Me</span>
                <ArrowUpRight size={16} className="text-[#00F0FF] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>

            {/* Availability Specifications */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-10 border-t border-white/10 text-center sm:text-left text-xs font-mono text-[#9494A8]">
              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-1">
                <span className="text-[9px] uppercase tracking-wider text-[#00F0FF] flex items-center justify-center sm:justify-start gap-1.5">
                  <Clock size={12} className="text-[#00F0FF]" /> Response Protocol
                </span>
                <p className="text-white font-medium">&lt; 24 Hours Guaranteed</p>
              </div>

              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-1">
                <span className="text-[9px] uppercase tracking-wider text-[#00F0FF] flex items-center justify-center sm:justify-start gap-1.5">
                  <Globe size={12} className="text-[#00F0FF]" /> Geography
                </span>
                <p className="text-white font-medium">Mumbai, India (Global Remote)</p>
              </div>

              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-1">
                <span className="text-[9px] uppercase tracking-wider text-[#00F0FF] flex items-center justify-center sm:justify-start gap-1.5">
                  <MessageSquare size={12} className="text-[#00F0FF]" /> Current Capacity
                </span>
                <p className="text-[#E6E0F0] font-medium flex items-center justify-center sm:justify-start gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  Open For Collaborations
                </p>
              </div>
            </div>

            {/* Social Links Row */}
            <div className="pt-6 flex flex-wrap items-center justify-center gap-4">
              {socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-full bg-white/[0.03] border border-white/15 hover:border-[#00F0FF] text-xs font-mono uppercase tracking-wider text-[#E5E4E2] hover:text-white flex items-center gap-2 transition-all hover:-translate-y-0.5 hover:shadow-[0_0_20px_rgba(0,240,255,0.2)]"
                  data-cursor={social.name.toUpperCase()}
                >
                  <social.icon size={14} className="text-[#00F0FF]" />
                  <span>{social.name}</span>
                </a>
              ))}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default Contact;
