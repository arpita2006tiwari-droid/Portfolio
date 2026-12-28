import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Sparkles, Terminal, Activity, Database, Cpu, Layers } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

import letterA2Img from '/letter_a_violet_chrome.jpg';
import letterRImg from '/letter_r_chrome.jpg';
import chromeRibbonImg from '/chrome_fluid_ribbon.jpg';
import chromeSculptureImg from '/chrome_hero_sculpture.jpg';
import dataAnalyticsImg from '/data_analytics_preview.jpg';
import aiMedicalImg from '/ai_medical_preview.jpg';

const lettersData = [
  {
    letter: "A",
    id: "clip-A1",
    domain: "01 // 3D LIQUID CHROME",
    title: "CREATIVE WEBGL & SHADERS",
    description: "Interactive 3D geometry, custom GLSL shader reflections, and liquid-metal physics engineered for futuristic luxury web experiences.",
    image: chromeSculptureImg,
    tech: ["Three.js", "WebGL", "GLSL Shaders", "Framer Motion"],
    accent: "#E5E4E2",
    accentGlow: "rgba(229, 228, 226, 0.4)",
    x: 35,
    width: 235,
    icon: Layers
  },
  {
    letter: "R",
    id: "clip-R",
    domain: "02 // FULL-STACK PLATFORMS",
    title: "SPORTIFY VENUE ECOSYSTEM",
    description: "The definitive athletic operating system for Mumbai — high-throughput basketball venue scheduling, coach tracking, and court management.",
    image: letterRImg,
    tech: ["React 19", "Firebase", "Node.js", "Tailwind CSS"],
    accent: "#00F0FF",
    accentGlow: "rgba(0, 240, 255, 0.4)",
    x: 275,
    width: 225,
    icon: Terminal
  },
  {
    letter: "P",
    id: "clip-P",
    domain: "03 // DATA INTELLIGENCE",
    title: "PYTHON & PREDICTIVE ANALYTICS",
    description: "Multi-depot logistics route optimization algorithms, crude oil predictive forecasting models, and interactive real-time decision telemetry.",
    image: dataAnalyticsImg,
    tech: ["Python", "SQL", "Power BI", "Pandas", "Scikit-Learn"],
    accent: "#F59E0B",
    accentGlow: "rgba(245, 158, 11, 0.4)",
    x: 505,
    width: 220,
    icon: Database
  },
  {
    letter: "I",
    id: "clip-I",
    domain: "04 // CLINICAL AI DIAGNOSTICS",
    title: "AI MEDICAL SYMPTOM CHECKER",
    description: "Machine Learning and Natural Language Processing clinical triage engine that classifies symptom severity and generates structured medical guidance.",
    image: aiMedicalImg,
    tech: ["FastAPI", "Clinical NLP", "Machine Learning", "REST APIs"],
    accent: "#00F0FF",
    accentGlow: "rgba(0, 240, 255, 0.4)",
    x: 730,
    width: 120,
    icon: Activity
  },
  {
    letter: "T",
    id: "clip-T",
    domain: "05 // SYSTEM ARCHITECTURE",
    title: "DISTRIBUTED CLOUD APIS",
    description: "High-concurrency backend services, relational PostgreSQL schemas, student identity tracking for 5,000+ athletes, and robust authentication.",
    image: chromeRibbonImg,
    tech: ["FastAPI", "PostgreSQL", "Node.js", "REST APIs", "Docker"],
    accent: "#A855F7",
    accentGlow: "rgba(168, 85, 247, 0.4)",
    x: 855,
    width: 230,
    icon: Cpu
  },
  {
    letter: "A",
    id: "clip-A2",
    domain: "06 // CREATIVE DIRECTION",
    title: "INTERACTIVE LUXURY DESIGN",
    description: "Iridescent liquid-chrome aesthetics, high-contrast editorial typography, and fluid motion crafted for unforgettable digital identities.",
    image: letterA2Img,
    tech: ["Art Direction", "UI/UX Strategy", "Motion Design", "Brand Systems"],
    accent: "#E6E0F0",
    accentGlow: "rgba(230, 224, 240, 0.5)",
    x: 1090,
    width: 240,
    icon: Sparkles
  }
];

const Hero = () => {
  const containerRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(5); // Default to Arpita's letter
  const [isAutoCycling, setIsAutoCycling] = useState(true);

  // Mouse Parallax for subtle 3D floating feel
  const springX = useSpring(0, { stiffness: 40, damping: 25 });
  const springY = useSpring(0, { stiffness: 40, damping: 25 });

  // Scroll parallax
  const { scrollY } = useScroll();
  const opacityFade = useTransform(scrollY, [0, 600], [1, 0.2]);

  // Mouse parallax listener
  useEffect(() => {
    if (prefersReduced) return;

    const handleMouseMove = (e) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 2;
      const y = (e.clientY / innerHeight - 0.5) * 2;
      springX.set(x);
      springY.set(y);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [prefersReduced, springX, springY]);

  // Derived transforms for layered depth
  const bgShiftX = useTransform(springX, (val) => val * -15);
  const bgShiftY = useTransform(springY, (val) => val * -10);
  const fgShiftX = useTransform(springX, (val) => val * 12);
  const fgShiftY = useTransform(springY, (val) => val * 8);

  // Subtle auto-cycle when user has not hovered recently
  useEffect(() => {
    if (!isAutoCycling) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % lettersData.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [isAutoCycling]);

  const activeLetter = lettersData[activeIndex];

  const handleLetterSelect = (idx) => {
    setIsAutoCycling(false);
    setActiveIndex(idx);
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section 
      ref={containerRef}
      className="relative min-h-screen w-full flex flex-col justify-between overflow-hidden bg-[#070709] pt-24 md:pt-24 pb-8"
    >
      {/* ========================================================== */}
      {/* 1. CINEMATIC VOLUMETRIC LIGHTING & AMBIENT GLOWS           */}
      {/* ========================================================== */}
      <motion.div 
        style={{ x: bgShiftX, y: bgShiftY }}
        className="absolute inset-0 pointer-events-none z-0"
        aria-hidden="true"
      >
        <div className="absolute top-1/4 left-1/4 w-[650px] h-[500px] glow-cyan rounded-full blur-[170px] opacity-35" />
        <div className="absolute top-1/3 right-1/4 w-[600px] h-[500px] glow-violet rounded-full blur-[180px] opacity-30" />
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[750px] h-[350px] glow-amber rounded-full blur-[190px] opacity-25" />
        
        {/* Fine Architectural Grid Lines */}
        <div 
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px)`,
            backgroundSize: '90px 90px'
          }}
        />
      </motion.div>

      {/* ========================================================== */}
      {/* 2. MAIN CONTAINER & FOREGROUND CONTENT                     */}
      {/* ========================================================== */}
      <div className="container mx-auto px-4 sm:px-6 md:px-12 max-w-7xl relative z-10 flex-1 flex flex-col justify-between">
        
        {/* TOP STATUS BAR: MONOGRAPH & LIVE TELEMETRY */}
        <div className="flex flex-wrap lg:flex-nowrap items-center justify-between gap-2 sm:gap-4 pb-3 border-b border-white/10 text-[10px] font-mono uppercase tracking-[0.2em] text-[#E5E4E2]/70 whitespace-nowrap">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-[#00F0FF] shadow-[0_0_8px_#00F0FF] animate-pulse" />
            <span className="text-white font-bold">[ PORTFOLIO // 2026 ]</span>
            <span className="hidden sm:inline text-white/40">// DIGITAL MONOGRAPH</span>
          </div>

          <div className="hidden md:flex items-center gap-6">
            <span className="text-[#00F0FF]">COORD: 19.0760° N, 72.8777° E</span>
            <span className="text-white">MUMBAI, INDIA</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-white/50">STATUS:</span>
            <span className="text-[#00F0FF] font-semibold">AVAILABLE FOR SELECT WORK</span>
          </div>
        </div>

        {/* ========================================================== */}
        {/* 3. MONUMENTAL TYPOGRAPHY CENTERPIECE: A - R - P - I - T - A */}
        {/* ========================================================== */}
        <motion.div 
          style={{ opacity: opacityFade, x: fgShiftX, y: fgShiftY }}
          className="my-auto py-4 md:py-5"
        >
          {/* Subtitle / Role Descriptor */}
          <div className="flex items-center justify-between mb-3 sm:mb-4">
            <div className="flex items-center gap-2 text-xs md:text-sm font-mono uppercase tracking-[0.3em] text-[#00F0FF]">
              <Sparkles size={14} className="text-[#00F0FF]" />
              <span>CREATIVE DEVELOPER · DATA ANALYST · AI ENTHUSIAST</span>
            </div>

            <div className="hidden lg:flex items-center gap-2 text-[10px] font-mono text-white/50 uppercase tracking-widest">
              <span>HOVER LETTERS TO EXPLORE WORLDS</span>
            </div>
          </div>

          {/* COLOSSAL SVG TYPOGRAPHY CANVAS WITH INDIVIDUAL CLIPPED LETTER WORLDS */}
          <div className="relative w-full overflow-hidden rounded-[24px] sm:rounded-[32px] bg-[#0F0F16]/60 border border-white/10 p-2 sm:p-4 backdrop-blur-md shadow-[0_30px_90px_rgba(0,0,0,0.85)] group">
            
            <svg 
              viewBox="0 0 1360 440" 
              className="w-full h-auto max-h-[38vh] select-none block"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                {/* SVG CLIP PATHS FOR EACH LETTERFORM (weight 400 — Anton is already ultra-bold, avoiding faux-bold ghosting) */}
                <clipPath id="clip-A1">
                  <text x="45" y="385" fontFamily="'Anton', 'Bebas Neue', sans-serif" fontSize="420" fontWeight="400">A</text>
                </clipPath>
                <clipPath id="clip-R">
                  <text x="275" y="385" fontFamily="'Anton', 'Bebas Neue', sans-serif" fontSize="420" fontWeight="400">R</text>
                </clipPath>
                <clipPath id="clip-P">
                  <text x="505" y="385" fontFamily="'Anton', 'Bebas Neue', sans-serif" fontSize="420" fontWeight="400">P</text>
                </clipPath>
                <clipPath id="clip-I">
                  <text x="730" y="385" fontFamily="'Anton', 'Bebas Neue', sans-serif" fontSize="420" fontWeight="400">I</text>
                </clipPath>
                <clipPath id="clip-T">
                  <text x="855" y="385" fontFamily="'Anton', 'Bebas Neue', sans-serif" fontSize="420" fontWeight="400">T</text>
                </clipPath>
                <clipPath id="clip-A2">
                  <text x="1085" y="385" fontFamily="'Anton', 'Bebas Neue', sans-serif" fontSize="420" fontWeight="400">A</text>
                </clipPath>

                {/* Metallic Chrome Stroke Gradient */}
                <linearGradient id="chrome-stroke-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
                  <stop offset="35%" stopColor="#E5E4E2" stopOpacity="0.6" />
                  <stop offset="70%" stopColor="#00F0FF" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#A855F7" stopOpacity="0.8" />
                </linearGradient>

                <linearGradient id="active-stroke-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="50%" stopColor="#00F0FF" />
                  <stop offset="100%" stopColor="#A855F7" />
                </linearGradient>
              </defs>

              {/* RENDER EACH LETTER WITH ITS RICH CLIPPED ARTWORK */}
              {lettersData.map((item, idx) => {
                const isActive = activeIndex === idx;
                return (
                  <g key={item.id} className="transition-all duration-500">
                    {/* Clipped Image Container */}
                    <g clipPath={`url(#${item.id})`}>
                      <image
                        href={item.image}
                        x={item.x - 30}
                        y="0"
                        width={item.width + 80}
                        height="450"
                        preserveAspectRatio="xMidYMid slice"
                        className="transition-transform duration-700"
                        style={{
                          transform: isActive ? 'scale(1.06)' : 'scale(1)',
                          transformOrigin: `${item.x + item.width / 2}px 225px`,
                          filter: isActive 
                            ? 'contrast(1.12) brightness(1.08)' 
                            : 'contrast(1.04) brightness(0.95)'
                        }}
                      />

                      {/* Glossy Overlay Shading */}
                      <rect 
                        x={item.x - 10} 
                        y="0" 
                        width={item.width + 20} 
                        height="450" 
                        fill={isActive ? 'none' : 'rgba(10, 10, 14, 0.12)'} 
                      />

                      {/* Top Specular Shimmer */}
                      <rect 
                        x={item.x} 
                        y="0" 
                        width={item.width} 
                        height="120" 
                        fill="url(#chrome-stroke-grad)" 
                        opacity={isActive ? 0.18 : 0.1} 
                      />
                    </g>

                    {/* Precision Chrome Edge Strokes */}
                    <text
                      x={idx === 0 ? 45 : idx === 5 ? 1085 : item.x}
                      y="385"
                      fontFamily="'Anton', 'Bebas Neue', sans-serif"
                      fontSize="420"
                      fontWeight="400"
                      fill="none"
                      stroke={isActive ? "url(#active-stroke-grad)" : "url(#chrome-stroke-grad)"}
                      strokeWidth={isActive ? "3.5" : "1.5"}
                      opacity={isActive ? 1 : 0.7}
                      className="transition-all duration-300 pointer-events-none"
                    >
                      {item.letter}
                    </text>

                    {/* Invisible Interactive Hit-Test Box */}
                    <rect
                      x={item.x - 5}
                      y="10"
                      width={item.width + 10}
                      height="410"
                      fill="transparent"
                      className="cursor-pointer"
                      onMouseEnter={() => handleLetterSelect(idx)}
                      onClick={() => handleLetterSelect(idx)}
                    />
                  </g>
                );
              })}
            </svg>

            {/* Glowing Corner Accents */}
            <div className="absolute top-3 left-3 text-[9px] font-mono uppercase tracking-widest text-[#00F0FF]/60 pointer-events-none">
              + SPECTRAL MASK // 0{activeIndex + 1}
            </div>
            <div className="absolute bottom-3 right-3 text-[9px] font-mono uppercase tracking-widest text-white/40 pointer-events-none">
              [ HIGH-VOLTAGE ART DIRECTION ]
            </div>
          </div>

          {/* ========================================================== */}
          {/* 4. INTERACTIVE DOMAIN SPOTLIGHT HUD PANEL                  */}
          {/* ========================================================== */}
          <div className="mt-4 md:mt-5">
            <div className="rounded-[24px] md:rounded-[28px] grubo-hud p-5 sm:p-6 relative overflow-hidden transition-all duration-500">
              
              {/* Dynamic Accent Ambient Glow */}
              <div 
                className="absolute top-0 right-0 w-80 h-80 rounded-full blur-[100px] pointer-events-none opacity-20 transition-all duration-700"
                style={{ backgroundColor: activeLetter.accent }}
              />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center relative z-10">
                
                {/* Left Side: Domain Tag + Title */}
                <div className="lg:col-span-5 space-y-2">
                  <div className="flex items-center gap-3">
                    <span 
                      className="text-xs font-mono font-bold uppercase tracking-[0.25em] px-3 py-1 rounded-full border"
                      style={{ 
                        color: activeLetter.accent, 
                        borderColor: `${activeLetter.accent}40`,
                        backgroundColor: `${activeLetter.accent}12`
                      }}
                    >
                      {activeLetter.domain}
                    </span>
                    <span className="text-[11px] font-mono text-white/50">
                      [ LETTER: <strong className="text-white font-bold">{activeLetter.letter}</strong> ]
                    </span>
                  </div>

                  <h3 className="font-['Syne'] text-lg sm:text-xl md:text-2xl font-black uppercase text-white tracking-tight flex items-center gap-3">
                    {activeLetter.title}
                  </h3>
                </div>

                {/* Middle: Rich Discipline Description */}
                <div className="lg:col-span-4">
                  <p className="text-xs sm:text-sm text-[#E5E4E2]/85 leading-relaxed font-light">
                    {activeLetter.description}
                  </p>
                </div>

                {/* Right Side: Tech Stack Pills & Direct Quick Select */}
                <div className="lg:col-span-3 flex flex-col gap-3 lg:items-end">
                  <div className="flex flex-wrap gap-1.5 lg:justify-end">
                    {activeLetter.tech.map((t, i) => (
                      <span 
                        key={i} 
                        className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded bg-white/5 border border-white/10 text-white/80"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Letter Switcher Pills for Instant Navigation */}
                  <div className="flex items-center gap-1.5 pt-2">
                    {lettersData.map((item, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleLetterSelect(idx)}
                        className={`w-8 h-8 rounded-lg font-mono font-bold text-xs uppercase flex items-center justify-center transition-all cursor-pointer ${
                          activeIndex === idx 
                            ? 'bg-white text-black shadow-[0_0_15px_rgba(255,255,255,0.4)] scale-110' 
                            : 'bg-white/5 text-white/60 hover:text-white hover:bg-white/10 border border-white/10'
                        }`}
                        aria-label={`Select letter ${item.letter} - ${item.domain}`}
                      >
                        {item.letter}
                      </button>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          </div>
        </motion.div>

        {/* ========================================================== */}
        {/* 5. BOTTOM ACTIONS & CINEMATIC SCROLL INDICATOR             */}
        {/* ========================================================== */}
        <div className="flex flex-wrap items-center justify-between gap-6 pt-6 border-t border-white/10 text-xs font-mono uppercase tracking-widest text-[#E5E4E2]/70">
          
          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={() => scrollToSection('projects')}
              className="cyan-pill rounded-full px-7 py-3 text-xs font-mono uppercase tracking-[0.2em] inline-flex items-center gap-2.5 font-bold cursor-pointer"
            >
              <span>EXPLORE MY WORK</span>
              <ArrowDown size={14} className="text-[#00F0FF]" />
            </button>

            <a
              href="#contact"
              className="lavender-pill rounded-full px-6 py-3 text-xs font-mono uppercase tracking-[0.2em] inline-flex items-center gap-2 cursor-pointer"
            >
              <span>+ HIRE ME</span>
              <ArrowUpRight size={14} className="text-[#E6E0F0]" />
            </a>
          </div>

          {/* Center Coordinates & Location */}
          <div className="hidden xl:flex items-center gap-6 text-[11px] text-[#E5E4E2]/60">
            <span>DEVELOP // REACT 19</span>
            <span className="text-[#00F0FF]/40">✦</span>
            <span>ANALYZE // PYTHON & SQL</span>
            <span className="text-[#00F0FF]/40">✦</span>
            <span>INNOVATE // CLINICAL AI</span>
          </div>

          {/* Social Media Links */}
          <div className="flex items-center gap-4 text-white/70">
            <a 
              href="https://github.com/arpita2006tiwari-droid" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="hover:text-[#00F0FF] transition-colors p-1"
              aria-label="GitHub Profile"
            >
              <FaGithub size={18} />
            </a>
            <a 
              href="https://www.linkedin.com/in/arpitatiwari16" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="hover:text-[#00F0FF] transition-colors p-1"
              aria-label="LinkedIn Profile"
            >
              <FaLinkedin size={18} />
            </a>

            {/* Scroll Down Trigger */}
            <button
              onClick={() => scrollToSection('projects')}
              className="flex items-center gap-2 text-white/60 hover:text-[#00F0FF] transition-colors group cursor-pointer pl-4 border-l border-white/10"
              aria-label="Scroll down to projects"
            >
              <span className="text-[10px] hidden sm:inline">SCROLL DOWN</span>
              <div className="w-7 h-7 rounded-full border border-white/20 flex items-center justify-center group-hover:border-[#00F0FF] group-hover:shadow-[0_0_12px_rgba(0,240,255,0.4)] transition-all">
                <ArrowDown size={12} className="group-hover:translate-y-0.5 transition-transform" />
              </div>
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Hero;
