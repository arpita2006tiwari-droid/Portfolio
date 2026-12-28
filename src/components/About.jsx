import { motion } from 'framer-motion';
import { ArrowUpRight, GraduationCap, MapPin, Globe } from 'lucide-react';
import arpitaPortrait from '/arpita_portrait.jpg';

const About = () => {
  const interests = [
    "AI Diagnostic Systems & Medical NLP",
    "Predictive Data Analytics & Python",
    "Interactive UI/UX & Creative Engineering",
    "Full-Stack Scale (React, FastAPI, Node.js)",
    "Relational Database Architecture & SQL",
    "Modern Brand Identity & Visual Systems"
  ];

  return (
    <section id="about" className="py-24 md:py-36 relative overflow-hidden bg-[#070709]">
      {/* Volumetric Atmospheric Lighting Glows */}
      <div className="absolute top-1/4 right-0 w-[600px] h-[600px] glow-cyan rounded-full blur-[180px] pointer-events-none opacity-20" />
      <div className="absolute bottom-10 left-10 w-[550px] h-[550px] glow-violet rounded-full blur-[170px] pointer-events-none opacity-20" />

      <div className="container mx-auto px-4 sm:px-6 md:px-12 max-w-7xl relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-24 gap-6 pb-8 border-b border-white/10">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#00F0FF] shadow-[0_0_8px_#00F0FF]" />
              <span className="text-[10px] md:text-xs uppercase font-mono tracking-[0.3em] text-[#00F0FF] font-semibold">
                [ 03 // IDENTITY & PHILOSOPHY ]
              </span>
            </div>
            <h2 className="font-['Syne'] text-5xl sm:text-7xl md:text-8xl font-black tracking-tight uppercase text-white">
              ABOUT <span className="text-cyan-gradient">ARPITA.</span>
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#9494A8] max-w-md leading-relaxed font-light">
            Creative engineer, data analyst, and designer dedicated to bridging computational rigor with high-impact visual design.
          </p>
        </div>

        {/* Editorial 2-Column Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Authentic Portrait Card */}
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-8"
          >
            {/* Real Portrait Frame in Liquid Chrome */}
            <div className="relative aspect-[4/5] rounded-[32px] overflow-hidden chrome-card group">
              <img 
                src={arpitaPortrait} 
                alt="Arpita Tiwari" 
                className="w-full h-full object-cover filter contrast-[1.08] group-hover:scale-105 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070709]/95 via-[#070709]/20 to-transparent" />
              
              {/* Electric Cyan Tag and Metadata */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-[9px] font-mono uppercase tracking-[0.2em] text-[#00F0FF]">
                <span>[ CREATIVE DEVELOPER ]</span>
                <span>ID: AT-2026</span>
              </div>

              {/* Bottom Card Identity */}
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
                <div>
                  <span className="text-[9px] uppercase font-mono tracking-[0.25em] text-[#00F0FF] block font-bold mb-1">
                    [ PRINCIPAL ENGINEER ]
                  </span>
                  <h3 className="font-['Syne'] text-2xl sm:text-3xl font-black text-white tracking-wide">
                    Arpita Tiwari
                  </h3>
                  <p className="text-xs text-[#9494A8] font-mono">
                    Developer & Designer • Mumbai, IN
                  </p>
                </div>

                <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-[#00F0FF] font-bold text-xs font-mono shadow-[0_0_15px_rgba(0,240,255,0.3)]">
                  AT
                </div>
              </div>
            </div>

            {/* Location & Status Card */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl chrome-card space-y-1">
                <span className="text-[9px] font-mono uppercase tracking-wider text-white/50 flex items-center gap-1.5">
                  <MapPin size={12} className="text-[#00F0FF]" /> Base Location
                </span>
                <p className="font-['Syne'] text-lg font-bold text-white">Mumbai, India</p>
                <p className="text-[10px] text-[#9494A8] font-mono">UTC +05:30 IST</p>
              </div>

              <div className="p-5 rounded-2xl chrome-card space-y-1">
                <span className="text-[9px] font-mono uppercase tracking-wider text-white/50 flex items-center gap-1.5">
                  <Globe size={12} className="text-[#00F0FF]" /> Availability
                </span>
                <p className="font-['Syne'] text-lg font-bold text-white">Open to Work</p>
                <p className="text-[10px] text-[#00F0FF] font-mono flex items-center gap-1.5 font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00F0FF] animate-pulse" />
                  Global & Remote
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Editorial Narrative & Background */}
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-10"
          >
            {/* The Visionary Manifesto */}
            <div className="space-y-6">
              <span className="text-[10px] uppercase font-mono tracking-[0.3em] text-[#00F0FF] font-bold block">
                [ PERSONAL MANIFESTO ]
              </span>

              <h3 className="font-['Syne'] text-3xl sm:text-4xl md:text-5xl font-black text-white leading-tight">
                Architecting digital platforms where <span className="text-cyan-gradient">analytical precision</span> powers <span className="text-violet-gradient">experiential craft</span>.
              </h3>

              <div className="space-y-5 text-sm sm:text-base text-[#9494A8] leading-relaxed font-light">
                <p>
                  I am <strong className="text-white font-medium">Arpita Tiwari</strong>, a developer operating at the confluence of modern software engineering, data science, and interactive digital design. I build applications that solve complex real-world operational problems while delivering refined, cinematic user experiences.
                </p>
                <p>
                  My engineering journey spans authoring intelligent diagnostic engines like the <strong className="text-white font-medium">AI Medical Symptom Checker</strong>, scaling enterprise venue management ecosystems with <strong className="text-white font-medium">Sportify</strong>, engineering student tracking portals for over 5,000 athletes with the <strong className="text-white font-medium">Hi5 Youth Foundation</strong>, and modeling predictive analytics using Python and SQL.
                </p>
                <p>
                  I believe software should not simply function—it should engage, inform, and endure. Every system I architect is built on clean modular code, responsive component systems, and purposeful motion.
                </p>
              </div>
            </div>

            {/* Academic & Engineering Foundations */}
            <div className="p-6 sm:p-8 rounded-[28px] chrome-card space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#00F0FF]">
                  <GraduationCap size={20} />
                </div>
                <div>
                  <span className="text-[9px] uppercase font-mono tracking-[0.2em] text-[#00F0FF] block font-bold">
                    ACADEMIC FOUNDATION // CGPA 9.77
                  </span>
                  <h4 className="font-['Syne'] text-xl sm:text-2xl font-bold text-white">
                    B.Sc. in Information Technology
                  </h4>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-[#9494A8] leading-relaxed font-light">
                Vidyalankar School of Information Technology, Mumbai. Training in core data structures, relational database architecture, distributed systems, machine learning fundamentals, and advanced full-stack software development.
              </p>
            </div>

            {/* Technical Interests Matrix Chips */}
            <div className="space-y-4">
              <span className="text-[10px] uppercase font-mono tracking-[0.25em] text-[#00F0FF] font-bold block">
                [ CURRENT RESEARCH & SPECIALIZATIONS ]
              </span>
              <div className="flex flex-wrap gap-2.5">
                {interests.map((interest, i) => (
                  <span 
                    key={i}
                    className="px-4 py-2 rounded-full bg-white/[0.03] border border-white/10 hover:border-[#00F0FF]/50 text-xs font-mono text-white/90 transition-all flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00F0FF]" />
                    {interest}
                  </span>
                ))}
              </div>
            </div>

            {/* Direct Bridge Button */}
            <div className="pt-2">
              <a 
                href="#projects" 
                className="cyan-pill inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full text-xs font-mono uppercase tracking-[0.22em] font-bold text-white hover:text-white"
              >
                <span>View Engineered Projects</span>
                <ArrowUpRight size={14} className="text-[#00F0FF]" />
              </a>
            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default About;
