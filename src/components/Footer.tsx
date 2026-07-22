import { Link } from "react-router-dom";
import { Instagram, Linkedin, ArrowRight } from "lucide-react";
import Logo from "./Logo";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { label: "Instagram", href: "https://www.instagram.com/cblock.in?igsh=MWt5NmxuMG9ra3czeQ==", icon: Instagram },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/c-block-in/", icon: Linkedin },
  ];

  return (
    <footer className="w-full bg-[#030303] border-t border-white/5 relative z-10 pt-20 pb-10 px-6 md:px-12">
      {/* Soft background light */}
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-[radial-gradient(circle_at_bottom_right,rgba(124,255,77,0.04),transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto flex flex-col gap-16">
        {/* Top Segment */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-6 items-start">
          {/* Brand Col */}
          <div className="md:col-span-5 flex flex-col gap-6">
            <Link to="/" className="flex items-center gap-3 group focus:outline-none w-fit">
              <Logo className="w-11 shrink-0" />
              <div className="flex flex-col">
                <span className="font-sora font-semibold text-lg tracking-[-1px] text-white leading-none">
                  CBLOCK
                </span>
                <span className="text-[9px] font-body text-white/40 tracking-widest mt-0.5">
                  DIGITAL STRATEGY
                </span>
              </div>
            </Link>
            <p className="text-sm text-white/60 font-light max-w-sm leading-relaxed">
              Combining strategy, creativity, and technology to build modern digital experiences that drive exponential client results.
            </p>
            <div className="flex items-center gap-3.5">
              {socialLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full liquid-glass flex items-center justify-center text-white/50 hover:text-accent hover:border-accent/30 transition-all border border-white/10"
                  aria-label={item.label}
                >
                  <item.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Directory Links Col */}
          <div className="md:col-span-3 flex flex-col gap-4">
            <h4 className="text-xs font-semibold tracking-widest text-white/40 uppercase">
              Directory
            </h4>
            <div className="flex flex-col gap-3 text-sm">
              <Link to="/" className="text-white/70 hover:text-accent transition-colors">Home</Link>
              <Link to="/about" className="text-white/70 hover:text-accent transition-colors">About Us</Link>
              <Link to="/services" className="text-white/70 hover:text-accent transition-colors">Services</Link>
              <Link to="/contact" className="text-white/70 hover:text-accent transition-colors">Contact</Link>
            </div>
          </div>

          {/* Quick Contact Info Col */}
          <div className="md:col-span-4 flex flex-col gap-4">
            <h4 className="text-xs font-semibold tracking-widest text-white/40 uppercase">
              Start a Conversation
            </h4>
            <div className="flex flex-col gap-3.5">
              <a
                href="mailto:cblock.collective@gmail.com"
                className="text-white/80 hover:text-accent transition-colors text-sm break-all"
              >
                cblock.collective@gmail.com
              </a>
              <div className="flex flex-col gap-1.5">
                <a
                  href="tel:+9186609565901"
                  className="text-white/80 hover:text-accent transition-colors text-sm"
                >
                  +91 86609 565901
                </a>
                <a
                  href="tel:+919738605159"
                  className="text-white/80 hover:text-accent transition-colors text-sm"
                >
                  +91 97386 05159
                </a>
              </div>
              <span className="text-xs text-white/40 font-light leading-relaxed">
                Headquarters in Mysore & Bangalore,<br />Karnataka, India. Serving Globally.
              </span>
              
              <Link
                to="/contact"
                className="flex items-center gap-2 group text-accent font-semibold text-xs uppercase tracking-wider mt-2 w-fit"
              >
                Book a consultation
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>

        {/* Separator */}
        <div className="w-full h-px bg-white/5" />

        {/* Bottom copyright segment */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs text-white/40 font-light select-none text-center md:text-left">
            Copyright © {currentYear} C-Block Digital Strategy and Marketing Solutions. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-xs text-white/40 font-light">
            <Link to="/privacy" className="hover:text-accent transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-accent transition-colors">Terms of Service</Link>
            <span className="text-white/20">|</span>
            <span className="text-white/45">Crafted with Excellence</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
