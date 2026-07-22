import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Logo from "./Logo";

export default function Navbar() {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    const updateHeight = () => {
      const rect = header.getBoundingClientRect();
      document.documentElement.style.setProperty("--navbar-height", `${rect.height}px`);
    };

    updateHeight();

    const observer = new ResizeObserver(() => {
      updateHeight();
    });
    observer.observe(header);

    window.addEventListener("scroll", updateHeight);
    window.addEventListener("resize", updateHeight);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateHeight);
      window.removeEventListener("resize", updateHeight);
    };
  }, []);

  // Close mobile menu on navigate
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const navItems = [
    { label: "Home", path: "/" },
    { label: "About", path: "/about" },
    { label: "Services", path: "/services" },
    { label: "Contact", path: "/contact" },
  ];

  return (
    <>
      <header
        ref={headerRef}
        className={`fixed top-0 left-0 w-full z-50 px-4 sm:px-6 md:px-12 transition-all duration-500 flex justify-center pt-3 sm:pt-4 md:pt-6`}
      >
        <div
          id="main-navbar"
          className={`w-full max-w-7xl h-[68px] md:h-[88px] rounded-[16px] md:rounded-[24px] px-4 sm:px-6 md:px-10 flex items-center justify-between transition-all duration-500 ${
            scrolled
              ? "liquid-glass bg-black/40 backdrop-blur-md shadow-[0_15px_40px_rgba(0,0,0,0.5)] border-white/10"
              : "liquid-glass bg-black/10 backdrop-blur-xs border-white/5"
          }`}
        >
          {/* 1. Left Section: Logo & Brand */}
          <div className="flex items-center gap-3 md:gap-4">
            <Link
              to="/"
              className="flex items-center gap-2.5 md:gap-3 group focus:outline-none"
            >
              <Logo className="w-10 md:w-[48px] shrink-0" />
              <div className="flex flex-col select-none min-w-0">
                <span className="font-sora font-semibold text-[15px] md:text-[17px] tracking-[-0.5px] md:tracking-[-1px] text-white group-hover:text-accent transition-colors duration-300 leading-none">
                  CBLOCK.IN
                </span>
                <span className="text-[8px] md:text-[9px] font-body text-white/50 tracking-widest mt-0.5 truncate">
                  DIGITAL STRATEGY
                </span>
              </div>
            </Link>
          </div>

          {/* 2. Center Section: Navigation Links (Desktop Only) */}
          <nav className="hidden md:flex items-center justify-center flex-1">
            <div className="flex items-center gap-[36px] lg:gap-[44px] relative">
              {navItems.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`relative text-xs lg:text-sm font-medium tracking-wide uppercase transition-colors duration-300 focus:outline-none py-2 hover:text-accent/90 ${
                      isActive ? "text-accent font-semibold" : "text-white/80"
                    }`}
                  >
                    <span className="relative z-10">{item.label}</span>
                    
                    {/* Active Route Smooth Underline */}
                    {isActive && (
                      <motion.div
                        layoutId="activeUnderline"
                        className="absolute bottom-0 left-0 w-full h-[2px] bg-accent"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </Link>
                );
              })}
            </div>
          </nav>

          {/* 3. Right Section: CTA Button (Desktop) / Hamburger (Mobile) */}
          <div className="flex items-center gap-3 md:gap-4 shrink-0">
            <Link
              to="/contact"
              className="hidden md:flex items-center gap-1.5 px-5 py-2.5 lg:px-6 lg:py-3 rounded-full bg-white text-black font-semibold text-xs uppercase tracking-wider shadow-lg transition-all duration-300 hover:-translate-y-[2px] hover:shadow-[0_0_15px_rgba(124,255,77,0.4)] hover:bg-accent focus:outline-none whitespace-nowrap active:scale-95"
            >
              Get A Quote
              <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
            </Link>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 sm:p-2.5 rounded-full liquid-glass border border-white/10 md:hidden text-white hover:text-accent hover:border-accent/30 focus:outline-none transition-colors"
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* 4. Mobile Navigation Drawer Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black/95 z-40 backdrop-blur-xl md:hidden flex flex-col justify-between pt-[140px] px-8 pb-12"
          >
            {/* Background looping elements visual */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(124,255,77,0.08),transparent_50%)] pointer-events-none" />

            <nav className="flex flex-col gap-6 relative z-10">
              <span className="text-[10px] tracking-widest text-white/30 uppercase font-semibold">
                Menu Directory
              </span>
              <div className="flex flex-col gap-5">
                {navItems.map((item, index) => {
                  const isActive = location.pathname === item.path;
                  return (
                    <motion.div
                      key={item.path}
                      initial={{ opacity: 0, x: -30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05, duration: 0.4 }}
                    >
                      <Link
                        to={item.path}
                        className={`text-3xl font-heading italic tracking-tight block ${
                          isActive ? "text-accent" : "text-white hover:text-accent/80"
                        }`}
                      >
                        {item.label}
                      </Link>
                    </motion.div>
                  );
                })}
              </div>
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.4 }}
              className="flex flex-col gap-6 relative z-10"
            >
              <Link
                to="/contact"
                className="w-full flex items-center justify-center gap-2 py-4 rounded-full bg-accent text-black font-bold uppercase tracking-widest shadow-lg text-sm"
              >
                Get A Quote
                <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
              </Link>

              <div className="flex flex-col text-xs text-white/40 gap-1.5 font-light">
                <a href="mailto:cblock.collective@gmail.com" className="hover:text-accent transition-colors">cblock.collective@gmail.com</a>
                <a href="tel:+9186609565901" className="hover:text-accent transition-colors">+91 86609 565901</a>
                <a href="tel:+919738605159" className="hover:text-accent transition-colors">+91 97386 05159</a>
                <span className="mt-2 text-[10px] tracking-wider uppercase text-white/20">
                  Mysore · Bangalore, India
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
