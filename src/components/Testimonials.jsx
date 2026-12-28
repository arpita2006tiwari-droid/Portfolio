import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    name: "Benji Weiser",
    role: "Product Manager // Pugpig",
    text: "Arpita's design and engineering skills are exceptional. It's super helpful to get reliable opinions about what we should do to address problems in a way that's best for our users.",
    metric: "Design & Logic Excellence"
  },
  {
    name: "Charles Dairo",
    role: "CEO // CKDIGITAL",
    text: "Arpita seamlessly combines technical talent with all-round professionalism. It was a pleasure working with her, and I highly recommend her for high-stakes digital products.",
    metric: "High-Stakes Delivery"
  },
  {
    name: "Sponge Fairhurst",
    role: "Head of Engineering // Pugpig",
    text: "Arpita's work always makes me happy! I love that I can provide an idea or complex data task and she works her magic to deliver something functional and beautiful.",
    metric: "Creative Engineering"
  },
  {
    name: "Christian Nwamba",
    role: "Senior Advocacy // Amazon",
    text: "Arpita is a highly talented developer and designer, known for her remarkable creativity and ease of collaboration on complex technical challenges.",
    metric: "Technical Collaboration"
  }
];

const brands = [
  "Pugpig",
  "CKDIGITAL",
  "Modus",
  "BusinessMantra",
  "Hi5 Youth Foundation",
  "Khelomore"
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-24 md:py-36 relative overflow-hidden bg-[#0A0A0E]">
      {/* Volumetric ambient glows */}
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] glow-violet rounded-full blur-[180px] pointer-events-none opacity-20" />
      <div className="absolute bottom-0 left-10 w-[450px] h-[450px] glow-cyan rounded-full blur-[170px] pointer-events-none opacity-15" />

      <div className="container mx-auto px-4 sm:px-6 md:px-12 max-w-7xl relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-24 gap-6 pb-8 border-b border-white/10">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#00F0FF] shadow-[0_0_8px_#00F0FF]" />
              <span className="text-[10px] md:text-xs uppercase font-mono tracking-[0.3em] text-[#00F0FF] font-semibold">
                [ 06 // REPUTATION ]
              </span>
            </div>
            <h2 className="font-['Syne'] text-5xl sm:text-7xl md:text-8xl font-black tracking-tight uppercase text-white">
              CLIENT & PEER <span className="text-violet-gradient">ENDORSEMENTS.</span>
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#9494A8] max-w-md leading-relaxed font-light">
            Reflections from product managers, founders, and engineering leaders who have partnered with me on mission-critical products.
          </p>
        </div>

        {/* 2x2 Grid of Futuristic Chrome Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((t, index) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="chrome-card rounded-[32px] p-8 sm:p-12 flex flex-col justify-between gap-8 group transition-all duration-500"
            >
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-full bg-white/5 border border-white/15 flex items-center justify-center text-[#00F0FF] group-hover:border-[#00F0FF]/50 transition-colors">
                    <Quote size={18} />
                  </div>
                  <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-[#E6E0F0]/80">
                    {t.metric}
                  </span>
                </div>

                <p className="font-['Cormorant_Garamond',serif] text-2xl sm:text-3xl font-light text-[#F5F5F7] leading-relaxed italic">
                  &ldquo;{t.text}&rdquo;
                </p>
              </div>

              <div className="pt-6 border-t border-white/10 flex items-center gap-4">
                <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#FFFFFF] via-[#E5E4E2] to-[#A855F7] text-[#070709] flex items-center justify-center font-bold text-sm font-mono shadow-[0_0_18px_rgba(0,240,255,0.25)]">
                  {t.name[0]}
                </div>
                <div>
                  <h4 className="font-['Syne'] text-lg font-bold text-white">
                    {t.name}
                  </h4>
                  <p className="text-[10px] font-mono uppercase tracking-wider text-[#9494A8]">
                    {t.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trusted By Brands Minimal Strip */}
        <div className="mt-20 pt-12 border-t border-white/10">
          <span className="text-[9px] font-mono uppercase tracking-[0.3em] text-[#00F0FF]/80 block text-center mb-8">
            [ TRUSTED ACROSS ORGANIZATIONS & COMMUNITIES ]
          </span>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 opacity-50 hover:opacity-90 transition-opacity duration-500">
            {brands.map((brand, i) => (
              <span 
                key={i} 
                className="font-['Syne'] text-lg sm:text-xl font-bold text-[#E5E4E2] tracking-[0.15em] uppercase"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Testimonials;
