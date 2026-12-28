import { motion } from 'framer-motion';
import { Database, TrendingUp, BarChart3, ArrowUpRight, Activity } from 'lucide-react';
import chromeTorusImg from '/chrome_torus_accent.jpg';

const analyticsProjects = [
  {
    number: "01",
    title: "Supply Chain Optimization",
    category: "Logistics Intelligence",
    description: "End-to-end performance modeling using Python & SQL. Automated multi-depot routing algorithms and inventory forecasts for high-throughput enterprise retail datasets.",
    tools: ["Python", "SQL", "Pandas", "NumPy"],
    metric: "+15% Logistics Gain",
    icon: Database,
    highlight: "Route Efficiency"
  },
  {
    number: "02",
    title: "Fuel Price Predictive Engine",
    category: "Quantitative Forecasting",
    description: "Advanced time-series forecasting model synthesizing global macro indicators, crude oil trends, and regional supply shocks to generate predictive price bands.",
    tools: ["Power BI", "Scikit-Learn", "Statsmodels"],
    metric: "92.4% Accuracy",
    icon: TrendingUp,
    highlight: "Macro Trend Prediction"
  },
  {
    number: "03",
    title: "Real-Time Operational Monitor",
    category: "Live Telemetry",
    description: "Interactive real-time monitoring suite capturing data streaming pipelines. Facilitates instant anomaly detection and visual decision intelligence for stakeholders.",
    tools: ["Streamlit", "Plotly", "WebSockets"],
    metric: "<250ms Latency",
    icon: BarChart3,
    highlight: "Live Visual Telemetry"
  }
];

const Analytics = () => {
  return (
    <section id="analytics" className="py-24 md:py-36 relative overflow-hidden bg-[#070709]">
      {/* Decorative ambient blur */}
      <div className="absolute top-1/2 left-0 w-[550px] h-[550px] glow-cyan rounded-full blur-[170px] pointer-events-none opacity-20" />
      <div className="absolute bottom-0 right-10 w-[500px] h-[500px] glow-violet rounded-full blur-[160px] pointer-events-none opacity-20" />

      <div className="container mx-auto px-4 sm:px-6 md:px-12 max-w-7xl relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-24 gap-6 pb-8 border-b border-white/10">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#00F0FF] shadow-[0_0_8px_#00F0FF]" />
              <span className="text-[10px] md:text-xs uppercase font-mono tracking-[0.3em] text-[#00F0FF] font-semibold">
                [ 03 // DATA INTELLIGENCE ]
              </span>
            </div>
            <h2 className="font-['Syne'] text-5xl sm:text-7xl md:text-8xl font-black tracking-tight uppercase text-white">
              ANALYTICAL <span className="text-cyan-gradient">PRECISION.</span>
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#9494A8] max-w-md leading-relaxed font-light">
            Bridging raw algorithmic computation with high-aesthetic visual dashboards. Transforming data streams into decisive strategic intelligence.
          </p>
        </div>

        {/* 3 Analytics Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {analyticsProjects.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: index * 0.15 }}
              className="chrome-card rounded-[28px] md:rounded-[36px] p-8 flex flex-col justify-between group transition-all duration-500 hover:-translate-y-1.5"
            >
              <div>
                {/* Card Top Label & Icon */}
                <div className="flex items-center justify-between pb-6 mb-6 border-b border-white/10">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/15 flex items-center justify-center text-[#00F0FF] group-hover:scale-110 group-hover:border-[#00F0FF]/40 transition-all shadow-[0_4px_15px_rgba(0,0,0,0.5)]">
                    <item.icon size={22} />
                  </div>
                  <span className="text-xs font-mono font-bold text-[#00F0FF]">
                    [ {item.number} ]
                  </span>
                </div>

                <div className="space-y-3">
                  <span className="text-[9px] uppercase font-mono tracking-[0.25em] text-[#00F0FF] block font-semibold">
                    {item.category}
                  </span>
                  <h3 className="font-['Syne'] text-2xl sm:text-3xl font-bold text-white group-hover:text-[#00F0FF] transition-colors leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#9494A8] leading-relaxed pt-2 font-light">
                    {item.description}
                  </p>
                </div>
              </div>

              {/* Bottom Metrics & Tech */}
              <div className="pt-8 mt-8 border-t border-white/10 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] uppercase font-mono tracking-wider text-white/50">
                    Impact Result
                  </span>
                  <span className="font-['Anton'] text-2xl font-normal text-[#00F0FF]">
                    {item.metric}
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {item.tools.map((tool, i) => (
                    <span 
                      key={i} 
                      className="text-[9px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-white/5 border border-white/10 text-white/80"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Feature Dashboard Showcase Banner */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-14 rounded-[32px] md:rounded-[44px] chrome-card p-8 md:p-14 relative overflow-hidden group"
        >
          {/* Subtle liquid metal graphic accent */}
          <div className="absolute -right-16 -top-16 w-64 h-64 opacity-25 group-hover:opacity-45 transition-opacity duration-700 pointer-events-none rounded-full overflow-hidden">
            <img src={chromeTorusImg} alt="" className="w-full h-full object-cover" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#00F0FF]/10 border border-[#00F0FF]/30 text-[10px] uppercase font-mono tracking-wider text-[#00F0FF]">
                <Activity size={12} className="text-[#00F0FF] animate-pulse" />
                <span>Interactive BI & Decision Lab</span>
              </div>
              
              <h3 className="font-['Syne'] text-3xl sm:text-5xl font-black text-white leading-tight">
                Explore The Live Telemetry & Forecasting Portal
              </h3>

              <p className="text-sm text-[#9494A8] max-w-2xl leading-relaxed font-light">
                Experience full-scale supply chain simulation engines, demand forecasting models, and interactive KPI scorecards built in Python, Streamlit, and Power BI.
              </p>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              <a 
                href="https://share.streamlit.io/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="cyan-pill px-8 py-4 rounded-full text-xs uppercase tracking-[0.22em] font-bold text-white flex items-center gap-2 group/btn shadow-[0_10px_30px_rgba(0,240,255,0.25)]"
                data-cursor="DASH"
              >
                <span>Launch Environment</span>
                <ArrowUpRight size={16} className="text-[#00F0FF] group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
              </a>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Analytics;
