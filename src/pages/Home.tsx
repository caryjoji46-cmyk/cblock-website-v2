import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowUpRight, Play, Clock, Globe, Shield, Sparkles, TrendingUp, ChevronRight } from "lucide-react";
import FadingVideo from "../components/FadingVideo";
import BlurText from "../components/BlurText";

export default function Home() {
  const partners = ["Aeon", "Vela", "Apex", "Orbit", "Zeno"];

  const highlights = [
    {
      icon: TrendingUp,
      title: "Engineered For Organic Growth",
      desc: "Specialists in advanced SEO, Paid Ads, and Social Media growth that builds brand dominance and attracts ready-to-buy clients.",
    },
    {
      icon: Shield,
      title: "Transparent & Accountable",
      desc: "Honest contracts, detailed GA4 dashboard reporting, and transparent pricing with absolutely no hidden costs or surprises.",
    },
    {
      icon: Sparkles,
      title: "Creative-Tech Synergy",
      desc: "The only digital agency integrating strategy, high-fidelity design, custom code development, and automation for complete growth.",
    },
  ];

  return (
    <div className="relative w-full min-h-screen bg-bg-base overflow-hidden">
      {/* SECTION 1: HERO */}
      <section className="hero-section relative min-h-screen lg:h-screen lg:min-h-[750px] w-full flex flex-col justify-between items-center z-10 pt-[calc(var(--navbar-height,112px)+24px)] pb-8 px-4">
        {/* Background Fading Video (120% scale, top aligned, centered) */}
        <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
          <FadingVideo
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260418_080021_d598092b-c4c2-4e53-8e46-94cf9064cd50.mp4"
            className="absolute left-1/2 top-0 -translate-x-1/2 min-w-full min-h-full object-cover object-top opacity-55"
            style={{ width: "120%", height: "120%" }}
          />
          {/* Subtle vignette layer to keep the text highly legible */}
          <div className="absolute inset-0 bg-black/25 z-1" />
          {/* Top linear blend for navbar transition */}
          <div className="absolute top-0 left-0 right-0 h-48 bg-gradient-to-b from-[#050505] to-transparent z-1 pointer-events-none" />
          {/* Radial vignette to eliminate video block boundaries on ultra-wide / desktop screens */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(5,5,5,0)_15%,rgba(5,5,5,0.7)_55%,#050505_100%)] z-1 pointer-events-none" />
          {/* Bottom linear blend to seamlessly merge into Section 2 */}
          <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-[#050505] to-transparent z-1 pointer-events-none" />
        </div>

        {/* Hero Main Content Layer */}
        <div className="hero-content relative z-10 flex-1 flex flex-col items-center justify-center text-center max-w-4xl px-4 sm:px-6 py-6 sm:py-10">
          {/* Badge */}
          <Link to="/services" className="block w-fit mx-auto max-w-full focus:outline-none">
            <motion.div
              initial={{ filter: "blur(10px)", opacity: 0, y: 20 }}
              animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
              whileHover={{ scale: 1.02, borderColor: "rgba(124, 255, 77, 0.4)", boxShadow: "0 0 20px rgba(124, 255, 77, 0.1)" }}
              whileTap={{ scale: 0.98 }}
              transition={{
                filter: { delay: 0.4, duration: 0.8, ease: "easeOut" },
                opacity: { delay: 0.4, duration: 0.8, ease: "easeOut" },
                y: { delay: 0.4, duration: 0.8, ease: "easeOut" },
                scale: { type: "spring", stiffness: 400, damping: 15 },
                borderColor: { duration: 0.2 }
              }}
              className="hero-badge mb-4 sm:mb-6 rounded-full liquid-glass pl-1.5 pr-4 py-1.5 flex items-center gap-2.5 border border-white/10 w-fit cursor-pointer select-none mx-auto max-w-full transition-colors duration-300"
            >
              <span className="bg-white text-black font-semibold text-[9px] sm:text-[10px] tracking-wider uppercase px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full shrink-0">
                NEW
              </span>
              <span className="text-[9px] xs:text-[10px] sm:text-xs md:text-sm text-white/90 font-light font-body whitespace-nowrap truncate">
                Digital Strategy • Branding • AI • Web Experiences
              </span>
            </motion.div>
          </Link>

          {/* Headline (using custom BlurText) */}
          <h1 className="hero-headline text-[clamp(2.25rem,5.5vw,5.5rem)] font-heading italic text-white leading-[0.95] max-w-3xl tracking-[-1px] sm:tracking-[-2px] md:tracking-[-4px]">
            <BlurText text="Venture Past The Ordinary Into Exponential Digital Scale" delayOffset={0.2} />
          </h1>

          {/* Subheading */}
          <motion.p
            initial={{ filter: "blur(10px)", opacity: 0, y: 20 }}
            animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8, ease: "easeOut" }}
            className="hero-subheading mt-4 sm:mt-6 text-xs sm:text-sm md:text-base text-white/85 max-w-2xl font-body font-light leading-relaxed px-4"
          >
            Discover digital growth in ways once unimaginable. Our pioneering marketing methodologies and breakthrough web engineering bring deep market dominance within reach—secure, predictable, and extraordinary.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ filter: "blur(10px)", opacity: 0, y: 20 }}
            animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.8, ease: "easeOut" }}
            className="hero-ctas flex flex-row flex-wrap items-center justify-center gap-4 sm:gap-6 mt-6 sm:mt-8"
          >
            <Link
              to="/contact"
              className="liquid-glass-strong rounded-full px-5 py-2.5 sm:px-6 sm:py-3 text-xs sm:text-sm font-medium text-white border border-white/10 flex items-center gap-2 hover:-translate-y-0.5 hover:shadow-[0_0_15px_rgba(124,255,77,0.3)] transition-all duration-300 active:scale-95 group"
            >
              Start Your Journey
              <ArrowUpRight className="h-3.5 sm:h-4 sm:w-4 w-3.5 text-white group-hover:text-accent transition-colors" />
            </Link>
            
            <Link
              to="/services"
              className="flex items-center gap-2 text-white/80 hover:text-white font-medium text-xs sm:text-sm transition-colors group"
            >
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full liquid-glass border border-white/10 flex items-center justify-center group-hover:border-accent/40 group-hover:text-accent transition-all">
                <Play className="h-2.5 w-2.5 sm:h-3 sm:w-3 fill-current" />
              </div>
              Our Services
            </Link>
          </motion.div>

          {/* Stats Row */}
          <motion.div
            initial={{ filter: "blur(10px)", opacity: 0, y: 20 }}
            animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
            transition={{ delay: 1.3, duration: 0.8, ease: "easeOut" }}
            className="hero-stats-row flex flex-wrap justify-center gap-3 sm:gap-4 mt-8 sm:mt-12 w-full max-w-lg mx-auto"
          >
            {/* Stat 1 */}
            <div 
              className="hero-stat-card liquid-glass p-4 sm:p-5 w-[140px] sm:w-[210px] rounded-[1rem] sm:rounded-[1.25rem] text-left border border-white/5 flex flex-col justify-between h-[110px] sm:h-[150px] group hover:border-accent/30 hover:-translate-y-1 hover:shadow-[0_0_25px_rgba(124,255,77,0.06)] transition-all duration-300 select-none"
              style={{ willChange: "transform" }}
            >
              <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-white/5 flex items-center justify-center border border-white/10 text-white/80 group-hover:text-accent group-hover:border-accent/20 transition-all duration-300">
                <Clock className="w-3.5 sm:w-4 h-3.5 sm:h-4" />
              </div>
              <div className="mt-2 sm:mt-4">
                <span className="font-heading italic text-white text-2xl sm:text-4xl tracking-[-1px] leading-none block group-hover:text-accent transition-colors duration-300">
                  3.4x
                </span>
                <span className="text-[9px] sm:text-[11px] text-white/60 font-body font-light mt-0.5 sm:mt-1 block group-hover:text-white/80 transition-colors duration-300">
                  Average Conversion Leap
                </span>
              </div>
            </div>

            {/* Stat 2 */}
            <div 
              className="hero-stat-card liquid-glass p-4 sm:p-5 w-[140px] sm:w-[210px] rounded-[1rem] sm:rounded-[1.25rem] text-left border border-white/5 flex flex-col justify-between h-[110px] sm:h-[150px] group hover:border-accent/30 hover:-translate-y-1 hover:shadow-[0_0_25px_rgba(124,255,77,0.06)] transition-all duration-300 select-none"
              style={{ willChange: "transform" }}
            >
              <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-white/5 flex items-center justify-center border border-white/10 text-white/80 group-hover:text-accent group-hover:border-accent/20 transition-all duration-300">
                <Globe className="w-3.5 sm:w-4 h-3.5 sm:h-4" />
              </div>
              <div className="mt-2 sm:mt-4">
                <span className="font-heading italic text-white text-2xl sm:text-4xl tracking-[-1px] leading-none block group-hover:text-accent transition-colors duration-300">
                  160+
                </span>
                <span className="text-[9px] sm:text-[11px] text-white/60 font-body font-light mt-0.5 sm:mt-1 block group-hover:text-white/80 transition-colors duration-300">
                  Satisfied Global Clients
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Partners segment */}
        <motion.div
          initial={{ filter: "blur(10px)", opacity: 0, y: 15 }}
          animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.8, ease: "easeOut" }}
          className="hero-partners-segment w-full flex flex-col items-center gap-3 sm:gap-4 pt-6 sm:pt-10 pb-4 max-w-full"
        >
          <span className="hero-partners-text liquid-glass rounded-full px-4 py-1 text-[8px] sm:text-[10px] font-medium tracking-wider text-white/50 uppercase border border-white/5 max-w-full text-center truncate">
            Collaborating with high-growth pioneers globally
          </span>
          <div className="hero-partners-list flex flex-wrap items-center justify-center gap-6 sm:gap-10 md:gap-16 select-none opacity-60">
            {partners.map((p, idx) => (
              <span
                key={idx}
                className="font-heading italic text-white text-lg sm:text-2xl tracking-wide hover:text-accent hover:scale-105 transition-all duration-300"
              >
                {p}
              </span>
            ))}
          </div>
        </motion.div>
      </section>

      {/* SECTION 2: HIGHLIGHTS */}
      <section className="relative w-full py-[clamp(4rem,10vw,8rem)] px-4 sm:px-6 md:px-12 z-20 bg-bg-base">
        {/* Soft atmospheric radial gradient */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(124,255,77,0.03),transparent_75%)] pointer-events-none" />

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-7xl mx-auto flex flex-col gap-12 sm:gap-16 md:gap-24"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              <span className="text-accent text-xs font-semibold tracking-widest uppercase font-sora block">
                // About Us & Values
              </span>
              <h2 className="text-[clamp(2rem,4.5vw,3.75rem)] font-heading italic text-white mt-4 tracking-[-1px] leading-[1.05] sm:leading-tight max-w-2xl">
                Your Growth Partner for SEO, Social Media, and Integrated Digital Marketing
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-white/70 font-light text-sm sm:text-base leading-relaxed">
                Welcome to CBlock, Mysore and Bangalore's premier digital agency. We specialize in building exceptional search footprint, modern designs, conversion optimizations, and organic digital authority. We believe every brand is uniquely impactful; our mission is to scale yours.
              </p>
            </div>
          </div>

          {/* Highlights Grid with staggered slide-up effect */}
          <motion.div 
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.12 } }
            }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {highlights.map((item, idx) => (
              <motion.div
                key={idx}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } }
                }}
                className="liquid-glass rounded-[24px] p-6 sm:p-8 border border-white/5 flex flex-col gap-6 group hover:border-accent/25 hover:shadow-[0_0_30px_rgba(124,255,77,0.06)] hover:-translate-y-1 transition-all duration-300 select-none"
                style={{ willChange: "transform" }}
              >
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:bg-accent group-hover:border-accent/15 group-hover:text-black text-accent transition-all duration-500 shrink-0">
                  <item.icon className="w-5 h-5" />
                </div>
                <div className="flex flex-col gap-3">
                  <h3 className="font-sora font-semibold text-base sm:text-lg text-white group-hover:text-accent transition-colors duration-300">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/60 font-light leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* SECTION 3: EXPONENTIAL SOLUTIONS & CONVERSION */}
      <section className="relative w-full py-[clamp(4rem,10vw,8rem)] px-4 sm:px-6 md:px-12 z-20 bg-bg-base overflow-hidden">
        {/* Soft atmospheric divider & top glow to blend seamlessly with Section 2 */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[radial-gradient(circle_at_top,rgba(124,255,77,0.025),transparent_75%)] pointer-events-none" />

        <motion.div 
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl mx-auto text-center flex flex-col items-center gap-6 sm:gap-10"
        >
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full liquid-glass flex items-center justify-center border border-white/10 mb-2 shrink-0 group">
            <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 text-accent animate-pulse group-hover:scale-110 transition-transform duration-300" />
          </div>
          
          <div className="flex flex-col gap-3 sm:gap-4">
            <span className="text-accent text-xs font-semibold tracking-widest uppercase font-sora block">
              // Let's Collaborate
            </span>
            <h2 className="text-[clamp(2rem,5vw,4.5rem)] font-heading italic text-white tracking-[-1px] sm:tracking-[-2px] leading-[1.05] sm:leading-tight">
              Ready to Build Something Truly Extraordinary?
            </h2>
            <p className="text-xs sm:text-sm md:text-base text-white/65 font-light leading-relaxed max-w-xl mx-auto mt-2">
              Tell us about your brand goals. Our certified experts in Mysore & Bangalore are ready to architect a customized blueprint.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto">
            <Link
              to="/contact"
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 sm:px-8 sm:py-4 rounded-full bg-accent text-black font-semibold text-xs uppercase tracking-widest shadow-[0_0_20px_rgba(124,255,77,0.2)] hover:shadow-[0_0_30px_rgba(124,255,77,0.45)] transition-all duration-300 hover:-translate-y-1 active:scale-95 select-none"
            >
              Start Project
              <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.5]" />
            </Link>
            <Link
              to="/services"
              className="w-full sm:w-auto flex items-center justify-center gap-1.5 px-6 py-3.5 sm:px-8 sm:py-4 rounded-full liquid-glass border border-white/10 text-white font-medium text-xs uppercase tracking-widest hover:border-white/20 hover:bg-white/[0.02] transition-all duration-300 hover:-translate-y-0.5 active:scale-95 select-none"
            >
              Explore Services
              <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
