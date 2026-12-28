import { motion } from 'framer-motion';

const experiences = [
  {
    year: "2026",
    code: "PHASE 05",
    title: "AI-Driven Solutions Architect & Creative Technologist",
    organization: "Future Innovations // Studio Research",
    description: "Pioneering the integration of Clinical AI, modern web architectures, and advanced data visualization into scalable enterprise ecosystems. Bridging human creative direction with autonomous execution.",
    focus: ["Clinical AI Systems", "Interactive WebGL", "Full-Stack Scale"]
  },
  {
    year: "2025",
    code: "PHASE 04",
    title: "Lead Creative Developer",
    organization: "Independent Studio Practice",
    description: "Leading high-end digital transformations for creative agencies, brands, and startups. Specializing in interactive storytelling, fluid micro-interactions, and conversion-focused architectures.",
    focus: ["Bespoke Web Systems", "Conversion Strategy", "Design Systems"]
  },
  {
    year: "2024",
    code: "PHASE 03",
    title: "Full-Stack Web Developer",
    organization: "Sportify & Hi5 Youth Foundation",
    description: "Architected and delivered the Sportify venue operating ecosystem and Hi5 Foundation's large-scale student tracking portal. Integrated complex real-time database models and analytics pipelines.",
    focus: ["React 19", "Firebase", "PostgreSQL", "Node.js"]
  },
  {
    year: "2023",
    code: "PHASE 02",
    title: "Data Analyst & UI Designer",
    organization: "Learning & Development Lab",
    description: "Mastered the intersection of data science, predictive modeling, and user experience design. Focused on translating multi-dimensional analytics into intuitive, aesthetic dashboards.",
    focus: ["Python", "Power BI", "Pandas", "Figma UI/UX"]
  },
  {
    year: "2022",
    code: "PHASE 01",
    title: "Foundations of Computer Engineering",
    organization: "Academic Journey // B.Sc. IT (9.77 CGPA)",
    description: "Commenced deep exploration of core programming, computer science principles, algorithms, and modern full-stack web architecture at Vidyalankar School of Information Technology.",
    focus: ["Algorithms", "JavaScript / Python", "Data Structures"]
  }
];

const Experience = () => {
  return (
    <section id="experience" className="py-24 md:py-36 relative overflow-hidden bg-[#070709]">
      {/* Volumetric background glows */}
      <div className="absolute top-1/3 left-0 w-[550px] h-[550px] glow-cyan rounded-full blur-[180px] pointer-events-none opacity-20" />
      <div className="absolute bottom-10 right-0 w-[550px] h-[550px] glow-violet rounded-full blur-[180px] pointer-events-none opacity-20" />

      <div className="container mx-auto px-4 sm:px-6 md:px-12 max-w-7xl relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-24 gap-6 pb-8 border-b border-white/10">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#00F0FF] shadow-[0_0_8px_#00F0FF]" />
              <span className="text-[10px] md:text-xs uppercase font-mono tracking-[0.3em] text-[#00F0FF] font-semibold">
                [ 05 // CHRONOLOGY ]
              </span>
            </div>
            <h2 className="font-['Syne'] text-5xl sm:text-7xl md:text-8xl font-black tracking-tight uppercase text-white">
              MILESTONES & <span className="text-cyan-gradient">EVOLUTION.</span>
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#9494A8] max-w-md leading-relaxed font-light">
            A chronological timeline detailing the progression of technical mastery, client impact, and architectural leadership.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="relative pl-6 sm:pl-10 border-l border-white/15 space-y-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.year}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="relative group"
            >
              {/* Liquid Chrome Node Point */}
              <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-4 h-4 rounded-full bg-[#070709] border-2 border-[#00F0FF] flex items-center justify-center group-hover:scale-125 transition-transform shadow-[0_0_12px_rgba(0,240,255,0.6)]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00F0FF]" />
              </div>

              {/* Content Card */}
              <div className="chrome-card rounded-[28px] p-6 sm:p-10 transition-all duration-500">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-4 border-b border-white/10">
                  <div className="flex items-center gap-3">
                    <span className="font-['Anton'] text-3xl sm:text-4xl text-[#00F0FF] tracking-wider font-normal">
                      {exp.year}
                    </span>
                    <span className="text-xs font-mono uppercase tracking-widest text-white/50">
                      // {exp.code}
                    </span>
                  </div>
                  <span className="text-xs font-mono text-white/80 font-medium">
                    {exp.organization}
                  </span>
                </div>

                <div className="space-y-4">
                  <h3 className="font-['Syne'] text-xl sm:text-2xl font-bold text-white group-hover:text-[#00F0FF] transition-colors">
                    {exp.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#9494A8] leading-relaxed max-w-3xl font-light">
                    {exp.description}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-2">
                    {exp.focus.map((item, i) => (
                      <span 
                        key={i} 
                        className="text-[9px] font-mono uppercase tracking-wider px-2.5 py-1 rounded bg-white/5 border border-white/10 text-white/85"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Experience;
