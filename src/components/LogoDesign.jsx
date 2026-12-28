import { motion } from 'framer-motion';

import sportifyLogoImg from '/sportifylogo.png';
import bsLogoImg from '/bslogo.png';
import serviceIconsImg from '/service-icons.png';

const identities = [
  {
    number: "01",
    title: "Sportify Identity",
    year: "2026",
    category: "Athletic Brand System",
    image: sportifyLogoImg,
    description: "Dynamic typographic and aerodynamic mark engineered for Mumbai's premier basketball and athletic facility management network.",
    spec: "Vector Geometry • Aerodynamic Weight • Responsive Monogram"
  },
  {
    number: "02",
    title: "Business Mantra",
    year: "2024",
    category: "Enterprise Wordmark",
    image: bsLogoImg,
    description: "Refined architectural logo combining geometric structure with modern business clarity for high-growth creative consultancies.",
    spec: "Precision Kerning • Chrome Scalability • Minimalist Grid"
  },
  {
    number: "03",
    title: "Service Ecosystem",
    year: "2024",
    category: "Iconography Language",
    image: serviceIconsImg,
    description: "A cohesive bespoke iconography set articulating complex cloud services, data points, and technical workflows with crystal clarity.",
    spec: "24px Base Grid • 2px Uniform Stroke • Multi-State Palette"
  }
];

const LogoDesign = () => {
  return (
    <section id="logo-design" className="py-24 md:py-36 relative overflow-hidden bg-[#0A0A0E]">
      <div className="container mx-auto px-4 sm:px-6 md:px-12 max-w-7xl relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-24 gap-6 pb-8 border-b border-white/10">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#00F0FF] shadow-[0_0_8px_#00F0FF]" />
              <span className="text-[10px] md:text-xs uppercase font-mono tracking-[0.3em] text-[#00F0FF] font-semibold">
                [ 04 // VISUAL MARKS ]
              </span>
            </div>
            <h2 className="font-['Syne'] text-5xl sm:text-7xl md:text-8xl font-black tracking-tight uppercase text-white">
              BRAND <span className="text-cyan-gradient">ARTIFACTS.</span>
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#9494A8] max-w-md leading-relaxed font-light">
            Sculpting timeless emblems and visual identities that capture the core ethos of forward-thinking digital platforms.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {identities.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.15 }}
              className="group flex flex-col justify-between chrome-card rounded-[32px] p-8 transition-all duration-700"
            >
              <div>
                {/* Plinth Image Frame */}
                <div className="relative aspect-square rounded-[24px] bg-[#070709] border border-white/15 overflow-hidden flex items-center justify-center p-8 group-hover:shadow-[0_20px_40px_rgba(0,0,0,0.8)] transition-all duration-700 mb-8">
                  <div className="absolute inset-0 bg-radial from-white/[0.04] to-transparent pointer-events-none" />
                  <motion.img 
                    src={item.image} 
                    alt={item.title}
                    whileHover={{ scale: 1.08 }}
                    transition={{ duration: 0.5 }}
                    className="max-h-36 sm:max-h-40 w-auto object-contain filter drop-shadow-[0_10px_20px_rgba(0,0,0,0.8)]"
                  />
                  <div className="absolute top-3 left-3 text-[9px] font-mono uppercase tracking-widest text-[#00F0FF]">
                    [ {item.number} ]
                  </div>
                  <div className="absolute bottom-3 right-3 text-[8px] font-mono uppercase tracking-wider text-white/40">
                    EDITION {item.year}
                  </div>
                </div>

                {/* Identity Info */}
                <div className="space-y-3">
                  <span className="text-[9px] uppercase font-mono tracking-[0.25em] text-[#00F0FF] font-semibold block">
                    {item.category}
                  </span>
                  <h3 className="font-['Syne'] text-2xl sm:text-3xl font-bold text-white group-hover:text-[#00F0FF] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#9494A8] leading-relaxed font-light">
                    {item.description}
                  </p>
                </div>
              </div>

              {/* Spec Line */}
              <div className="pt-6 mt-6 border-t border-white/10 text-[9px] font-mono uppercase tracking-wider text-white/50">
                {item.spec}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default LogoDesign;
