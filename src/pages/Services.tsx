import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  TrendingUp, Award, Laptop, Globe, CheckCircle2, ArrowRight, 
  MapPin, Clock, Search, Mail, LineChart, ShieldAlert,
  Megaphone, Video, Linkedin, ShoppingCart, Paintbrush, 
  Layers, ShieldCheck, HeartHandshake, Eye
} from "lucide-react";
import BlurText from "../components/BlurText";
import { 
  internetMarketingServices, 
  advertisingServices, 
  webDesignServices 
} from "../servicesData";

export default function Services() {
  const [activeTab, setActiveTab] = useState<"marketing" | "ads" | "web">("marketing");
  const [expandedService, setExpandedService] = useState<string | null>(null);

  const categories = [
    { id: "marketing", label: "Internet Marketing", icon: TrendingUp },
    { id: "ads", label: "Advertising Agency", icon: Megaphone },
    { id: "web", label: "Website Designer", icon: Laptop },
  ];

  const handleTabChange = (tabId: "marketing" | "ads" | "web") => {
    setActiveTab(tabId);
    setExpandedService(null);
  };

  const currentServices = 
    activeTab === "marketing" ? internetMarketingServices :
    activeTab === "ads" ? advertisingServices :
    webDesignServices;

  const timelineSteps = [
    {
      week: "I Week",
      phase: "First Ideas",
      title: "Project Planning",
      desc: "We begin by understanding your business, your goals, and your audience. Our team studies your market, competitors, and brand needs to create a clear project direction. This stage helps us set the right strategy before we start building anything.",
    },
    {
      week: "II Week",
      phase: "Final Sketches",
      title: "Product Branding",
      desc: "We plan your brand style and prepare early sketches for your website or product. This includes layout ideas, color choices, and visual themes. You get a clear preview of how your brand will look before moving deeper into design.",
    },
    {
      week: "III Week",
      phase: "Design Process",
      title: "UI/UX Design",
      desc: "Our designers craft clean, modern, and user-friendly screens. We focus on smooth navigation, clear structure, and an engaging look. Every page is designed to deliver the best experience to your customers.",
    },
    {
      week: "IV Week",
      phase: "Final Touches",
      title: "Marketing & Management",
      desc: "We polish your project, add the final improvements, and prepare for launch. Our team sets up marketing tools, SEO basics, and performance checks. Once everything is ready, we hand over a complete, high-quality final product.",
    },
  ];

  const globalLocations = [
    "India", "USA", "Canada", "London", "UK", "Australia", "New Zealand", "Singapore", 
    "South Africa", "UAE", "Saudi Arabia", "Sri Lanka", "Malaysia", "Qatar", "Oman", 
    "Kuwait", "Nigeria", "Philippines", "Thailand", "Germany", "Portugal", "Italy", 
    "Belgium", "Jordan", "Lebanon", "Ethiopia"
  ];

  return (
    <div className="relative w-full min-h-screen bg-bg-base overflow-hidden pt-[calc(var(--navbar-height,112px)+24px)] md:pt-[calc(var(--navbar-height,112px)+48px)] pb-[clamp(3rem,8vw,6rem)]">
      {/* Background radial highlight */}
      <div className="absolute top-[5%] left-[5%] w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(124,255,77,0.03),transparent_70%)] pointer-events-none" />
      <div className="absolute bottom-[15%] right-[-5%] w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(255,255,255,0.01),transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 flex flex-col gap-12 sm:gap-16 md:gap-24">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:gap-6 max-w-4xl">
          <span className="text-accent text-xs font-semibold tracking-widest uppercase font-sora">
            // SERVICES CATALOG
          </span>
          <h1 className="text-[clamp(2.25rem,5.5vw,5rem)] font-heading italic text-white leading-[1.05] sm:leading-none tracking-[-1px] sm:tracking-[-2px] max-w-3xl">
            <BlurText text="Top Digital Marketing & Design Services To Scale Your Brand" />
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-white/60 font-light mt-2 sm:mt-4 leading-relaxed max-w-2xl">
            We offer a comprehensive suite of digital strategy capabilities. From initial blueprinting to high-conversion ads, search presence, and customized web engineering.
          </p>
        </div>

        {/* Tab Controls */}
        <div className="flex flex-wrap gap-2.5 sm:gap-3 border-b border-white/10 pb-4">
          {categories.map((cat) => {
            const isSelected = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => handleTabChange(cat.id as any)}
                className={`flex items-center gap-2 px-4 py-2.5 sm:px-6 sm:py-3.5 rounded-full font-sora text-[10px] sm:text-xs uppercase font-semibold tracking-wider transition-all focus:outline-none shrink-0 ${
                  isSelected 
                    ? "bg-white text-black font-bold shadow-[0_0_15px_rgba(255,255,255,0.15)]" 
                    : "liquid-glass border border-white/10 text-white hover:border-white/25"
                }`}
              >
                <cat.icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Dynamic Services Tab Content */}
        <div>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start"
            >
              {currentServices.map((service) => {
                const isExpanded = expandedService === service.title;
                return (
                  <motion.div 
                    layout="position"
                    key={service.title} 
                    className={`liquid-glass rounded-[20px] p-6 sm:p-8 border border-white/5 flex flex-col gap-6 group hover:border-accent/25 transition-all duration-500 h-fit ${
                      isExpanded ? "border-accent/20 shadow-[0_0_25px_rgba(124,255,77,0.04)]" : ""
                    }`}
                  >
                    <div className="w-11 h-11 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 text-accent group-hover:bg-accent group-hover:text-black transition-all shrink-0">
                      <service.icon className="w-4 h-4" />
                    </div>
                    
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="font-sora font-semibold text-base sm:text-lg text-white group-hover:text-accent transition-colors duration-300">
                          {service.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-white/60 font-light mt-2 sm:mt-3 leading-relaxed">
                          {service.desc}
                        </p>
                      </div>

                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                            className="overflow-hidden mt-4 pt-4 border-t border-white/10 flex flex-col gap-4 text-left"
                          >
                            <div className="flex flex-col gap-1.5">
                              <h4 className="text-[10px] uppercase tracking-widest text-accent font-semibold font-sora">// WHAT IT IS</h4>
                              <p className="text-xs text-white/80 font-light leading-relaxed">{service.extended}</p>
                            </div>
                            <div className="flex flex-col gap-1.5">
                              <h4 className="text-[10px] uppercase tracking-widest text-accent font-semibold font-sora">// HOW WE DELIVER IT</h4>
                              <p className="text-xs text-white/80 font-light leading-relaxed">{service.delivers}</p>
                            </div>
                            <div className="flex flex-col gap-1.5">
                              <h4 className="text-[10px] uppercase tracking-widest text-accent font-semibold font-sora">// KEY BENEFITS</h4>
                              <p className="text-xs text-white/80 font-light leading-relaxed">{service.benefits}</p>
                            </div>
                            <div className="flex flex-col gap-1.5">
                              <h4 className="text-[10px] uppercase tracking-widest text-accent font-semibold font-sora">// EXPECTED OUTCOMES</h4>
                              <p className="text-xs text-white/80 font-light leading-relaxed">{service.outcomes}</p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      <div className="mt-5 pt-4 border-t border-white/5 flex items-center justify-between">
                        <button 
                          onClick={() => setExpandedService(isExpanded ? null : service.title)}
                          className="text-accent hover:text-accent/80 font-sora font-semibold text-[10px] sm:text-[11px] uppercase tracking-wider flex items-center gap-1.5 cursor-pointer focus:outline-none transition-colors py-1 animate-pulse hover:animate-none"
                        >
                          {isExpanded ? "Show Less" : "Learn More"}
                          <ArrowRight className={`w-3 h-3 transition-transform duration-300 ${isExpanded ? "rotate-90 text-accent/70" : "group-hover:translate-x-0.5"}`} />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* SECTION: OUR WORK TIMELINE / PROCESS */}
        <div className="flex flex-col gap-8 sm:gap-12 mt-4 sm:mt-12">
          <div className="max-w-xl">
            <span className="text-accent text-xs font-semibold tracking-widest uppercase font-sora">
              // TIMELINE & ROADMAP
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-heading italic text-white mt-3 leading-tight">
              Our Collaborative Launch Lifecycle
            </h2>
            <p className="text-xs sm:text-sm text-white/50 mt-3 leading-relaxed">
              We operate in structured sprint timelines, removing standard agency lag and shipping high-converting digital products inside a month.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
            {/* Horizontal Timeline Connector (Desktop Only) */}
            <div className="hidden md:block absolute top-[28px] left-[10%] right-[10%] h-[1px] bg-white/10 z-0 pointer-events-none" />

            {timelineSteps.map((step, idx) => (
              <div
                key={idx}
                className="liquid-glass rounded-[24px] p-6 border border-white/5 flex flex-col gap-4 sm:gap-5 relative z-10 hover:border-accent/15 transition-all duration-300 hover:-translate-y-1"
              >
                {/* Header Bubble */}
                <div className="flex justify-between items-center">
                  <span className="bg-white/5 border border-white/10 text-white font-sora font-semibold text-[10px] sm:text-xs px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full select-none">
                    {step.week}
                  </span>
                  <span className="text-[9px] sm:text-[10px] tracking-wider text-accent uppercase font-bold">
                    {step.phase}
                  </span>
                </div>
                
                <div className="flex flex-col gap-2 mt-2">
                  <h3 className="font-heading italic text-white text-xl sm:text-2xl tracking-tight">
                    {step.title}
                  </h3>
                  <p className="text-xs text-white/60 font-light leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* SECTION: GLOBAL SUPPORT LOCATIONS */}
        <div className="liquid-glass rounded-[24px] sm:rounded-[32px] p-6 sm:p-8 md:p-12 border border-white/5 bg-[#080808]/50 flex flex-col gap-6 sm:gap-8">
          <div className="flex flex-col gap-3 max-w-xl">
            <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 text-accent shrink-0">
              <Globe className="w-4 h-4" />
            </div>
            <h3 className="font-heading italic text-white text-2xl sm:text-3xl md:text-4xl leading-tight">
              Expanding Markets. Global Execution Support.
            </h3>
            <p className="text-xs sm:text-sm text-white/50 leading-relaxed max-w-md font-light">
              We run globally distributed support connections to assist with localized ad regulations, target currencies, and performance nodes in top digital markets.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 pt-2 select-none">
            {globalLocations.map((loc) => (
              <div
                key={loc}
                className="flex items-center gap-1.5 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full liquid-glass border border-white/5 text-[10px] sm:text-xs text-white/70 hover:border-accent/25 hover:text-accent transition-all cursor-default"
              >
                <MapPin className="w-3 h-3 text-accent/50 shrink-0" />
                {loc}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
