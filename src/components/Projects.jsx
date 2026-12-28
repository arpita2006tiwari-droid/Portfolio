import { motion } from 'framer-motion';
import { ArrowUpRight, Activity } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

import sportifyImg from '/sportify.png';
import sportifyLogoImg from '/sportifylogo.png';
import firstMoveImg from '/firstmove.jpg';
import bsImg from '/bs.png';
import bsLogoImg from '/bslogo.png';
import ngoImg from '/ngo.png';
import attendanceImg from '/attendance.png';

const projects = [
  {
    number: "01",
    title: "FirstMove",
    year: "2026",
    role: "Web Developer & Designer",
    category: "Sports Coaching Platform // Live Web",
    description: "Premium sports coaching platform for schools, individuals, and communities — featuring structured coaching programs, end-to-end venue management, sporting events, and dedicated pathways for schools and private coaching.",
    metrics: {
      label: "Platform Status",
      value: "Live"
    },
    services: ["School Programs", "Private Coaching", "Venue Management", "Sporting Events"],
    tags: ["React", "Vite", "UI/UX Design", "Responsive Web"],
    link: "https://firstmove.co.in",
    github: "https://github.com/arpita2006tiwari-droid",
    image: firstMoveImg,
    accent: "from-[#00F0FF]/20 to-transparent",
    hasLiveBadge: true
  },
  {
    number: "02",
    title: "AI Medical Symptom Checker",
    year: "2025–2026",
    role: "ML & Full-Stack Developer",
    category: "Clinical AI Engine // Diagnostic Triage",
    description: "Intelligent diagnostic evaluation system using Machine Learning and Natural Language Processing to assess symptom severity, predict clinical urgency tiers, and supply structured triage recommendations.",
    metrics: {
      label: "Diagnostic Precision",
      value: "94.8%"
    },
    services: ["Clinical NLP", "Symptom Classification", "Urgency Triage", "REST Inference API"],
    tags: ["Python", "FastAPI", "Machine Learning", "NLP", "React", "Tailwind CSS"],
    link: "https://github.com/arpita2006tiwari-droid",
    github: "https://github.com/arpita2006tiwari-droid",
    isAiProject: true,
    accent: "from-[#00F0FF]/15 to-transparent",
    hasLiveBadge: false
  },
  {
    number: "03",
    title: "Sportify",
    year: "2025–2026",
    role: "Lead Full-Stack Developer",
    category: "Venue Ecosystem // Mumbai Sports Network",
    description: "The definitive athletic platform for Mumbai, delivering a high-performance ecosystem for basketball venue management, elite coach tracking, and real-time court scheduling across premier facilities.",
    metrics: {
      label: "Operational Velocity",
      value: "+45%"
    },
    services: ["Venue Management", "Coach Tracking", "Analytics Dashboard", "Real-Time Booking"],
    tags: ["React 19", "Firebase", "Framer Motion", "Tailwind CSS"],
    link: "https://arpita2006tiwari-droid.github.io/Sportify_main/#features",
    github: "https://github.com/arpita2006tiwari-droid",
    image: sportifyImg,
    logo: sportifyLogoImg,
    accent: "from-[#00F0FF]/15 to-transparent",
    hasLiveBadge: true
  },
  {
    number: "04",
    title: "Business Mantra",
    year: "2024–2025",
    role: "Creative Technologist",
    category: "Brand Ecosystem // 3D Interactive Web",
    description: "Modern digital agency website engineered for high conversion rates. Features smooth 3D scene transitions, bespoke typography, and streamlined business acquisition workflows.",
    metrics: {
      label: "Conversion Surge",
      value: "+120%"
    },
    services: ["3D Transitions", "Brand Identity", "Web Engineering", "Conversion Systems"],
    tags: ["Next.js", "Three.js", "GSAP", "Tailwind CSS"],
    link: "https://businessmantra.co/",
    github: "https://github.com/arpita2006tiwari-droid",
    image: bsImg,
    logo: bsLogoImg,
    accent: "from-[#A855F7]/15 to-transparent",
    hasLiveBadge: true
  },
  {
    number: "05",
    title: "Hi5 Youth Foundation",
    year: "2024",
    role: "Product Engineer",
    category: "Enterprise Portal // Social Impact",
    description: "Full-featured administrative portal engineered for the Hi5 Youth Foundation, facilitating student tracking, regional attendance telemetry, and secure records for 5,000+ youth athletes across Maharashtra.",
    metrics: {
      label: "Students Empowered",
      value: "5k+ Active"
    },
    services: ["Identity Tracking", "Document Management", "Insights Dashboard", "Data Security"],
    tags: ["React", "PostgreSQL", "Node.js", "REST APIs"],
    link: "https://github.com/arpita2006tiwari-droid",
    github: "https://github.com/arpita2006tiwari-droid",
    image: ngoImg,
    accent: "from-[#00F0FF]/15 to-transparent",
    hasLiveBadge: false
  },
  {
    number: "06",
    title: "Attendance Analytics App",
    year: "2023–2024",
    role: "Mobile App Developer",
    category: "Mobile Architecture // Analytics Engine",
    description: "Offline-first mobile application capturing real-time student attendance and athletic telemetry. Scaled across multiple sports centers with automated offline sync and multi-dimensional reporting.",
    metrics: {
      label: "Data Integrity",
      value: "99.9%"
    },
    services: ["Offline Sync", "Real-Time Tracking", "Analytics Engine", "Mobile Strategy"],
    tags: ["React Native", "Expo", "Redux Toolkit", "Data Analytics"],
    link: "https://github.com/arpita2006tiwari-droid",
    github: "https://github.com/arpita2006tiwari-droid",
    image: attendanceImg,
    accent: "from-[#A855F7]/15 to-transparent",
    hasLiveBadge: false
  }
];

const ProjectCard = ({ project, index }) => {
  return (
    <motion.article 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.85, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="relative rounded-[32px] md:rounded-[44px] p-6 sm:p-10 md:p-12 chrome-card group transition-all duration-700 overflow-hidden mb-12 last:mb-0"
    >
      {/* Top Ambient Shimmer */}
      <div className={`absolute top-0 left-0 right-0 h-44 bg-gradient-to-b ${project.accent} pointer-events-none opacity-40 group-hover:opacity-80 transition-opacity duration-700`} />
      
      {/* Card Header Info */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10 relative z-10">
        <div className="flex items-center gap-3">
          <span className="font-['Syne'] text-xl md:text-2xl text-[#00F0FF] tracking-wider font-bold">
            [ {project.number} ]
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
          <span className="text-xs uppercase font-mono tracking-[0.2em] text-[#9494A8]">
            {project.category}
          </span>
        </div>

        <div className="flex items-center gap-3">
          {project.hasLiveBadge && (
            <span className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#00F0FF]/10 border border-[#00F0FF]/30 text-[10px] uppercase font-mono tracking-wider text-[#00F0FF]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00F0FF] animate-pulse shadow-[0_0_8px_#00F0FF]" />
              LIVE DEPLOYMENT
            </span>
          )}
          <span className="text-xs font-mono uppercase tracking-widest text-white/50">
            {project.year}
          </span>
        </div>
      </div>

      {/* Main Grid: Description + Visual Artifact */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pt-8 relative z-10">
        
        {/* Left Column: Details */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-2">
            <span className="text-[10px] uppercase font-mono tracking-[0.25em] text-[#00F0FF] font-semibold block">
              ROLE: {project.role}
            </span>
            <h3 className="font-['Syne'] text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white group-hover:text-[#00F0FF] transition-colors duration-500 flex items-center gap-3 flex-wrap">
              {project.title}
              {project.logo && (
                <img 
                  src={project.logo} 
                  alt="" 
                  className="h-8 sm:h-9 w-auto object-contain filter drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]" 
                />
              )}
            </h3>
          </div>

          <p className="text-sm sm:text-base text-[#9494A8] leading-relaxed font-light">
            {project.description}
          </p>

          {/* Metric & Core Services Row */}
          <div className="grid grid-cols-2 gap-4 py-4 border-y border-white/10">
            <div>
              <span className="text-[9px] uppercase tracking-[0.2em] font-mono text-white/50 block mb-1">
                {project.metrics.label}
              </span>
              <span className="font-['Anton'] text-2xl sm:text-3xl font-normal text-[#00F0FF] tracking-wide">
                {project.metrics.value}
              </span>
            </div>
            <div>
              <span className="text-[9px] uppercase tracking-[0.2em] font-mono text-white/50 block mb-1">
                Key Modules
              </span>
              <div className="flex flex-wrap gap-1.5">
                {project.services.slice(0, 3).map((service, i) => (
                  <span key={i} className="text-[10px] text-white font-mono bg-white/5 px-2 py-0.5 rounded border border-white/10">
                    {service}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Technology Badges */}
          <div className="flex flex-wrap gap-2 pt-1">
            {project.tags.map((tag, i) => (
              <span 
                key={i} 
                className="text-[10px] font-mono uppercase tracking-wider px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-white/85 group-hover:border-[#00F0FF]/40 transition-colors"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Action Links */}
          <div className="flex items-center gap-4 pt-2">
            <a 
              href={project.link} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="cyan-pill px-6 py-3 rounded-full text-xs font-mono uppercase tracking-[0.2em] font-bold text-white flex items-center gap-2 group/btn"
              data-cursor="OPEN"
            >
              <span>{project.link.startsWith('http') && !project.link.includes('github') ? 'Launch Platform' : 'View System Repo'}</span>
              <ArrowUpRight size={14} className="text-[#00F0FF] group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
            </a>

            <a 
              href={project.github} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="w-11 h-11 rounded-full border border-white/20 hover:border-[#00F0FF] flex items-center justify-center text-white/70 hover:text-white transition-all bg-white/5 hover:bg-[#00F0FF]/15"
              aria-label="GitHub Repository"
              data-cursor="GIT"
            >
              <FaGithub size={18} />
            </a>
          </div>
        </div>

        {/* Right Column: Visual Artifact */}
        <div className="lg:col-span-6 relative">
          {project.image ? (
            <div className="relative aspect-[16/11] rounded-[24px] md:rounded-[32px] overflow-hidden border border-white/15 bg-[#0F0F14] group-hover:shadow-[0_20px_50px_rgba(0,0,0,0.9)] transition-shadow duration-700">
              <img 
                src={project.image} 
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 filter contrast-[1.05]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070709]/80 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-4 right-4 px-3.5 py-1.5 rounded-full bg-[#070709]/90 backdrop-blur-md border border-white/15 text-[9px] uppercase font-mono tracking-[0.2em] text-[#00F0FF]">
                [ ARCHIVED // 0{index + 1} ]
              </div>
            </div>
          ) : (
            /* AI Medical Symptom Checker Custom Diagnostic Artifact */
            <div className="relative aspect-[16/11] rounded-[24px] md:rounded-[32px] overflow-hidden border border-[#00F0FF]/25 bg-[#0C0F18] p-8 flex flex-col justify-between group-hover:shadow-[0_25px_60px_rgba(0,240,255,0.2)] transition-all duration-700">
              {/* Background ECG waveform */}
              <div className="absolute inset-0 opacity-25 pointer-events-none flex items-center justify-center">
                <svg viewBox="0 0 500 200" className="w-full h-full">
                  <path d="M 0 100 L 150 100 L 175 30 L 205 170 L 230 80 L 250 120 L 270 100 L 500 100" fill="none" stroke="#00F0FF" strokeWidth="2.5" />
                </svg>
              </div>

              <div className="flex items-center justify-between text-xs font-mono text-[#00F0FF] relative z-10">
                <span className="flex items-center gap-2">
                  <Activity size={14} className="animate-pulse text-[#00F0FF]" />
                  CLINICAL INFERENCE PIPELINE
                </span>
                <span className="px-2.5 py-1 rounded bg-[#00F0FF]/10 border border-[#00F0FF]/30 text-[10px]">
                  NLP CLASSIFICATION
                </span>
              </div>

              <div className="space-y-3 relative z-10 my-auto py-4">
                <div className="text-[10px] font-mono text-white/50 uppercase tracking-widest">
                  SYNTHESIZED DIAGNOSTIC PROTOCOL
                </div>
                <div className="font-['Syne'] text-2xl sm:text-3xl text-white font-black tracking-wide">
                  CLINICAL RISK CLASSIFICATION
                </div>
                <div className="grid grid-cols-3 gap-2.5 pt-2">
                  <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                    <span className="text-[9px] font-mono text-white/50 block">SYMPTOM NLP</span>
                    <span className="text-xs font-medium text-[#00F0FF]">Multi-Factor</span>
                  </div>
                  <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                    <span className="text-[9px] font-mono text-white/50 block">LATENCY</span>
                    <span className="text-xs font-medium text-white">&lt;350ms</span>
                  </div>
                  <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                    <span className="text-[9px] font-mono text-white/50 block">PRECISION</span>
                    <span className="text-xs font-medium text-emerald-400">94.8%</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between text-[10px] font-mono text-white/50 border-t border-white/10 pt-3 relative z-10">
                <span>MODEL: TRANSFORMER CLASSIFIER</span>
                <span className="text-[#00F0FF]">[ PRODUCTION READY ]</span>
              </div>
            </div>
          )}
        </div>

      </div>
    </motion.article>
  );
};

const Projects = () => {
  return (
    <section id="projects" className="py-24 md:py-36 relative overflow-hidden bg-[#0A0A0E]">
      {/* Ambient background glows */}
      <div className="absolute top-1/3 left-10 w-[550px] h-[550px] glow-cyan rounded-full blur-[170px] pointer-events-none opacity-25" />
      <div className="absolute bottom-1/4 right-10 w-[550px] h-[550px] glow-violet rounded-full blur-[180px] pointer-events-none opacity-20" />

      <div className="container mx-auto px-4 sm:px-6 md:px-12 max-w-7xl relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-24 gap-6 pb-8 border-b border-white/10">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#00F0FF] shadow-[0_0_8px_#00F0FF]" />
              <span className="text-[10px] md:text-xs uppercase font-mono tracking-[0.3em] text-[#00F0FF] font-semibold">
                [ 02 // SELECTED WORKS ]
              </span>
            </div>
            <h2 className="font-['Syne'] text-5xl sm:text-7xl md:text-8xl font-black tracking-tight uppercase text-white">
              CURATED <span className="text-cyan-gradient">WORKS.</span>
            </h2>
          </div>
          
          <p className="text-sm sm:text-base text-[#9494A8] max-w-md leading-relaxed font-light">
            A portfolio of production web applications, machine learning diagnostics, and operational platforms engineered for scale.
          </p>
        </div>

        {/* Project Cards List */}
        <div className="space-y-12">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>

        {/* Bottom GitHub Archive Callout */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 p-8 md:p-12 rounded-[32px] chrome-card flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left"
        >
          <div className="space-y-2">
            <span className="text-[10px] uppercase font-mono tracking-[0.25em] text-[#00F0FF] font-semibold block">
              [ CONTINUOUS EXPLORATION ]
            </span>
            <h4 className="font-['Syne'] text-2xl sm:text-3xl font-bold text-white">
              Explore Open Source & Experimental Code
            </h4>
            <p className="text-xs sm:text-sm text-[#9494A8] max-w-lg font-light">
              Additional frontend micro-interactions, Python data algorithms, and full-stack experiments are documented on GitHub.
            </p>
          </div>

          <a 
            href="https://github.com/arpita2006tiwari-droid" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="chrome-pill px-8 py-3.5 rounded-full text-xs font-mono uppercase tracking-[0.22em] font-bold text-white flex items-center gap-2 shrink-0"
            data-cursor="GIT"
          >
            <span>GitHub Repositories</span>
            <ArrowUpRight size={14} className="text-[#00F0FF]" />
          </a>
        </motion.div>

      </div>
    </section>
  );
};

export default Projects;
