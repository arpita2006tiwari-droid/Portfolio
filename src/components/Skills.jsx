import { motion } from 'framer-motion';
import { 
  FaReact, FaNodeJs, FaPython, FaChartBar, FaFigma, FaDatabase, FaDocker, FaGitAlt 
} from 'react-icons/fa';
import { 
  SiTailwindcss, SiPostgresql, SiMongodb, SiPandas, SiNextdotjs, SiFramer, SiThreedotjs,
  SiTypescript, SiJavascript, SiFastapi, SiScikitlearn
} from 'react-icons/si';
import { Sparkles, Terminal, Cpu, Database, Layout, Wrench, ClipboardList } from 'lucide-react';

const skillCategories = [
  {
    title: "Frontend Development",
    code: "01 // UI-ENGINE",
    icon: Layout,
    accent: "#00F0FF",
    skills: [
      { name: "React 19", icon: FaReact, spec: "Component Architecture" },
      { name: "TypeScript", icon: SiTypescript, spec: "Type-Safe Systems" },
      { name: "JavaScript (ES6+)", icon: SiJavascript, spec: "Modern Runtime" },
      { name: "Next.js", icon: SiNextdotjs, spec: "Server-Side Rendering" },
      { name: "Three.js / WebGL", icon: SiThreedotjs, spec: "3D Shaders & Canvas" },
      { name: "Framer Motion", icon: SiFramer, spec: "Physics Animation" },
      { name: "Tailwind CSS", icon: SiTailwindcss, spec: "Design Tokens" }
    ]
  },
  {
    title: "Backend Development",
    code: "02 // SYS-ARCH",
    icon: Terminal,
    accent: "#38BDF8",
    skills: [
      { name: "FastAPI", icon: SiFastapi, spec: "Async High-Throughput" },
      { name: "Node.js", icon: FaNodeJs, spec: "RESTful Services" },
      { name: "PostgreSQL", icon: SiPostgresql, spec: "Relational Schemas" },
      { name: "MongoDB", icon: SiMongodb, spec: "Document Store" },
      { name: "REST APIs", icon: Terminal, spec: "Standard Endpoints" }
    ]
  },
  {
    title: "Data Analytics",
    code: "03 // DATA-INTEL",
    icon: Database,
    accent: "#F59E0B",
    skills: [
      { name: "Python", icon: FaPython, spec: "Algorithmic Pipelines" },
      { name: "SQL & Querying", icon: FaDatabase, spec: "Complex Aggregations" },
      { name: "Power BI", icon: FaChartBar, spec: "Executive Dashboards" },
      { name: "Pandas & NumPy", icon: SiPandas, spec: "Matrix Computation" },
      { name: "Statistical Modeling", icon: Sparkles, spec: "Trend Forecasting" }
    ]
  },
  {
    title: "AI / Machine Learning",
    code: "04 // NEURAL-SYS",
    icon: Cpu,
    accent: "#00F0FF",
    skills: [
      { name: "Clinical NLP", icon: Sparkles, spec: "Diagnostic Triage" },
      { name: "Scikit-Learn", icon: SiScikitlearn, spec: "Predictive Models" },
      { name: "Symptom Classification", icon: Cpu, spec: "Risk Tiers" },
      { name: "Inference APIs", icon: SiFastapi, spec: "Sub-350ms Serving" }
    ]
  },
  {
    title: "Tools & Technologies",
    code: "05 // TOOLING",
    icon: Wrench,
    accent: "#A855F7",
    skills: [
      { name: "Git & GitHub", icon: FaGitAlt, spec: "Version Orchestration" },
      { name: "Docker", icon: FaDocker, spec: "Containerization" },
      { name: "Figma UI/UX", icon: FaFigma, spec: "Design Systems & Wireframes" },
      { name: "Vite", icon: Sparkles, spec: "Modern Bundler" },
      { name: "Project Management", icon: ClipboardList, spec: "Planning, Roadmaps & Delivery" }
    ]
  }
];

const Skills = () => {
  return (
    <section id="skills" className="py-24 md:py-36 relative overflow-hidden bg-[#0A0A0E]">
      {/* Ambient background glows */}
      <div className="absolute top-1/4 left-10 w-[550px] h-[550px] glow-cyan rounded-full blur-[180px] pointer-events-none opacity-20" />
      <div className="absolute bottom-10 right-10 w-[550px] h-[550px] glow-violet rounded-full blur-[180px] pointer-events-none opacity-20" />

      <div className="container mx-auto px-4 sm:px-6 md:px-12 max-w-7xl relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-24 gap-6 pb-8 border-b border-white/10">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#00F0FF] shadow-[0_0_8px_#00F0FF]" />
              <span className="text-[10px] md:text-xs uppercase font-mono tracking-[0.3em] text-[#00F0FF] font-semibold">
                [ 04 // CAPABILITIES ]
              </span>
            </div>
            <h2 className="font-['Syne'] text-5xl sm:text-7xl md:text-8xl font-black tracking-tight uppercase text-white">
              TECHNICAL <span className="text-cyan-gradient">STACKS.</span>
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#9494A8] max-w-md leading-relaxed font-light">
            A comprehensive matrix of modern programming languages, interactive creative libraries, and data engineering frameworks.
          </p>
        </div>

        {/* 5 Categorized Columns / Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: catIndex * 0.08 }}
              className="chrome-card rounded-[28px] p-6 flex flex-col justify-between group transition-all duration-500"
            >
              <div>
                {/* Card Top Label */}
                <div className="flex items-center justify-between pb-4 mb-5 border-b border-white/10">
                  <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-[#00F0FF] font-bold">
                    {category.code}
                  </span>
                  <div className="w-2 h-2 rounded-full bg-white/40 group-hover:bg-[#00F0FF] group-hover:shadow-[0_0_8px_#00F0FF] transition-all" />
                </div>

                <h3 className="font-['Syne'] text-xl font-bold text-white mb-6 flex items-center gap-2">
                  <category.icon size={18} className="text-[#00F0FF]" />
                  <span>{category.title}</span>
                </h3>

                <div className="space-y-2.5">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5 hover:border-[#00F0FF]/40 hover:bg-[#00F0FF]/[0.04] transition-all duration-300"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className="text-white/80 group-hover:text-[#00F0FF] text-base shrink-0">
                            <skill.icon />
                          </div>
                          <span className="text-xs font-semibold text-white truncate">
                            {skill.name}
                          </span>
                        </div>
                      </div>
                      <span className="text-[9px] font-mono text-[#9494A8] block pt-1 truncate">
                        {skill.spec}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-5 mt-6 border-t border-white/5 text-[9px] font-mono text-white/40 uppercase tracking-widest text-right">
                VERIFIED ARCHIVE
              </div>
            </motion.div>
          ))}
        </div>

        {/* Marquee Banner in Liquid Chrome */}
        <div className="mt-20 py-8 border-y border-white/10 overflow-hidden relative">
          <motion.div
            animate={{ x: [0, -1200] }}
            transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
            className="flex gap-12 whitespace-nowrap items-center font-['Syne'] text-2xl sm:text-4xl text-white/20 uppercase tracking-wider"
          >
            {[...Array(3)].map((_, idx) => (
              <div key={idx} className="flex gap-12 items-center">
                <span className="hover:text-white transition-colors">Frontend Architecture</span>
                <span className="w-2 h-2 rounded-full bg-[#00F0FF] shadow-[0_0_8px_#00F0FF]" />
                <span className="text-[#00F0FF]/40">Clinical AI Diagnostics</span>
                <span className="w-2 h-2 rounded-full bg-white/40" />
                <span className="hover:text-white transition-colors">Predictive Data Analytics</span>
                <span className="w-2 h-2 rounded-full bg-[#A855F7] shadow-[0_0_8px_#A855F7]" />
                <span className="text-[#A855F7]/40">Liquid Chrome Aesthetics</span>
                <span className="w-2 h-2 rounded-full bg-white/40" />
              </div>
            ))}
          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default Skills;
