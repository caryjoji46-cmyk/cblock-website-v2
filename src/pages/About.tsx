import { motion } from "motion/react";
import { ArrowUpRight, Compass, Shield, Target, Award, Users, Heart } from "lucide-react";
import BlurText from "../components/BlurText";

export default function About() {
  const skills = [
    { name: "SEO Services", percentage: 95 },
    { name: "Generative Engine Optimization (GEO)", percentage: 93 },
    { name: "Top Branding Agency Solutions", percentage: 93 },
    { name: "Conversion Rate Optimization", percentage: 90 },
    { name: "Web Analytics & GA4 Strategy", percentage: 89 },
    { name: "Content Writing Services", percentage: 85 },
    { name: "Internet Marketing Services", percentage: 80 },
    { name: "Email Marketing Automation", percentage: 80 },
    { name: "Market Research & Competitors Strategy", percentage: 80 },
  ];

  const milestones = [
    {
      icon: Compass,
      title: "Our Direction",
      desc: "Some people wait for directions. Others step forward and build their own road. At Cblock, we choose the second path—every single day.",
    },
    {
      icon: Target,
      title: "Our True Mission",
      desc: "We focus heavily on addressable business outcomes. We do not just launch campaigns—we tell customer stories that drive value, growth, and trust.",
    },
    {
      icon: Shield,
      title: "No Compromise Quality",
      desc: "We provide extreme premium digital value and absolute design/code transparency, keeping our packages structured, unique, and accessible.",
    },
  ];

  return (
    <div className="relative w-full min-h-screen bg-bg-base overflow-hidden pt-[calc(var(--navbar-height,112px)+24px)] md:pt-[calc(var(--navbar-height,112px)+48px)] pb-[clamp(3rem,8vw,6rem)]">
      {/* Background visual atmospheric glow */}
      <div className="absolute top-[-10%] right-[10%] w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(124,255,77,0.04),transparent_70%)] pointer-events-none" />
      <div className="absolute bottom-[20%] left-[-10%] w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(255,255,255,0.01),transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 flex flex-col gap-12 sm:gap-16 md:gap-24">
        {/* Section 1: Hero Intro */}
        <div className="flex flex-col gap-4 sm:gap-6 max-w-4xl">
          <span className="text-accent text-xs font-semibold tracking-widest uppercase font-sora">
            // WHO WE ARE
          </span>
          <h1 className="text-[clamp(2.25rem,5.5vw,5rem)] font-heading italic text-white leading-[1.05] sm:leading-none tracking-[-1px] sm:tracking-[-2px] max-w-3xl">
            <BlurText text="Building High-Impact Roads For Brands Ready To Dominate" />
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-white/80 font-light font-body mt-2 sm:mt-4 leading-relaxed max-w-2xl">
            C-Block is an elite digital strategy and marketing agency headquartered in Mysore and Bangalore. We merge imaginative ideas with practical techniques.
          </p>
        </div>

        {/* Section 2: Core Philosophy & Mission */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {milestones.map((m, idx) => (
            <div
              key={idx}
              className="liquid-glass rounded-[24px] p-6 sm:p-8 border border-white/5 flex flex-col gap-6 hover:border-accent/20 transition-all duration-500 hover:-translate-y-1"
            >
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 text-accent shrink-0">
                <m.icon className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div className="flex flex-col gap-3">
                <h3 className="font-sora font-semibold text-base sm:text-lg text-white">
                  {m.title}
                </h3>
                <p className="text-xs sm:text-sm text-white/60 font-light leading-relaxed">
                  {m.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Section 3: Deep Narrative Info */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-start bg-[#080808] p-6 sm:p-8 md:p-12 rounded-[24px] sm:rounded-[32px] border border-white/5">
          <div className="lg:col-span-5 flex flex-col gap-4 sm:gap-6">
            <span className="text-xs font-semibold tracking-widest text-accent uppercase font-sora">
              // Premium Partner
            </span>
            <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-heading italic text-white leading-tight">
              Headquartered in Mysore and Bangalore, Built for the World
            </h2>
            <p className="text-xs sm:text-sm text-white/60 leading-relaxed font-light font-body">
              Here at C-Block, we understand that being done with the service is not the end of the journey; to us, it is the beginning of the journey, starting with focusing on the needs to be addressed and the results that need to be achieved.
            </p>
            <p className="text-xs sm:text-sm text-white/60 leading-relaxed font-light font-body">
              Ultimately, it is our goal to help businesses establish a strong presence in the marketplace, and help businesses add real value to their customer’s brand and tell stories that matter.
            </p>
          </div>
          <div className="lg:col-span-7 flex flex-col gap-4 sm:gap-6 w-full">
            <h3 className="font-sora font-semibold text-white uppercase text-xs tracking-wider">
              Core Capabilities Index
            </h3>
            <div className="flex flex-col gap-4">
              {skills.map((skill, index) => (
                <div key={index} className="flex flex-col gap-1.5">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-white/80 font-medium text-[11px] sm:text-xs">{skill.name}</span>
                    <span className="text-accent font-semibold text-[11px] sm:text-xs">{skill.percentage}%</span>
                  </div>
                  {/* Outer Bar */}
                  <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                    {/* Inner Progress Bar animated */}
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.percentage}%` }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.05, duration: 1, ease: "easeOut" }}
                      className="h-full bg-accent"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Section 4: Brand stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 text-center select-none">
          <div className="p-4 sm:p-6 rounded-2xl liquid-glass border border-white/5">
            <span className="font-heading italic text-white text-[clamp(2rem,4vw,3.5rem)] tracking-tight leading-none block">100%</span>
            <span className="text-[10px] sm:text-xs text-white/50 uppercase mt-2 block tracking-wider font-sora">Work Quality</span>
          </div>
          <div className="p-4 sm:p-6 rounded-2xl liquid-glass border border-white/5">
            <span className="font-heading italic text-white text-[clamp(2rem,4vw,3.5rem)] tracking-tight leading-none block">160+</span>
            <span className="text-[10px] sm:text-xs text-white/50 uppercase mt-2 block tracking-wider font-sora">Satisfied Clients</span>
          </div>
          <div className="p-4 sm:p-6 rounded-2xl liquid-glass border border-white/5">
            <span className="font-heading italic text-white text-[clamp(2rem,4vw,3.5rem)] tracking-tight leading-none block">100+</span>
            <span className="text-[10px] sm:text-xs text-white/50 uppercase mt-2 block tracking-wider font-sora">Complete Projects</span>
          </div>
          <div className="p-4 sm:p-6 rounded-2xl liquid-glass border border-white/5">
            <span className="font-heading italic text-white text-[clamp(2rem,4vw,3.5rem)] tracking-tight leading-none block">25+</span>
            <span className="text-[10px] sm:text-xs text-white/50 uppercase mt-2 block tracking-wider font-sora">Award Winnings</span>
          </div>
        </div>
      </div>
    </div>
  );
}
