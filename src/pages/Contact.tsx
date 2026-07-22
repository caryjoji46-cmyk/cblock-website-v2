import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Mail, Phone, MapPin, Send, MessageSquare, ChevronDown, 
  HelpCircle, Sparkles, Check, Instagram, Linkedin, ArrowUpRight 
} from "lucide-react";
import BlurText from "../components/BlurText";
import { allServiceTitles } from "../servicesData";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    subject: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [serviceDropdownOpen, setServiceDropdownOpen] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServiceDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const servicesList = allServiceTitles;

  const [faqOpenIdx, setFaqOpenIdx] = useState<number | null>(null);

  const faqs = [
    {
      q: "What digital marketing services does CBLOCK offer?",
      a: "CBLOCK offers full-scale digital solutions including advanced SEO, Conversion Rate Optimization (CRO), Google & Social Media Advertising, automated email marketing, analytics setup, custom website design, web development, and other custom digital strategy solutions.",
    },
    {
      q: "How can CBLOCK help my business grow?",
      a: "We combine high-end design, clean code engineering, and metric-focused marketing campaigns. By analyzing your customers and industry coordinates, we create custom funnels that turn search inquiries into consistent revenue pipelines.",
    },
    {
      q: "How long does it take to see results from digital marketing?",
      a: "Paid ad campaigns (Google/Social) deliver direct clicks and leads immediately upon launching. Organic SEO strategies and structural indexing typically yield compound traffic results inside 4 to 12 weeks of technical optimization.",
    },
    {
      q: "Do you build mobile-friendly and SEO-ready websites?",
      a: "Yes. Every website we design is custom-engineered from the ground up to be fully mobile-responsive, lightning-fast, secure, and pre-indexed with modern technical SEO schemas.",
    },
    {
      q: "How do I get started with CBLOCK?",
      a: "Simply submit the form below or reach out directly at cblock.collective@gmail.com. Our growth strategists will analyze your online presence and set up a personalized digital execution blueprint.",
    },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");
    setPhoneError("");

    if (!formData.name || !formData.email || !formData.phone || !formData.service || !formData.subject) {
      setErrorMessage("Please fill in all required fields marked with *.");
      return;
    }

    // Validate phone number format (only digits, spaces, hyphens, parentheses, and + are accepted)
    const phoneTrimmed = formData.phone.trim();
    const phoneRegex = /^[+\d\s\-()]+$/;
    if (!phoneRegex.test(phoneTrimmed)) {
      setPhoneError("Please enter a valid phone number (digits, spaces, hyphens and + only).");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setSubmitSuccess(true);
        setFormData({ name: "", email: "", phone: "", service: "", subject: "", message: "" });
      } else {
        setErrorMessage(data.error || "Failed to process message. Please check input parameters.");
      }
    } catch (err) {
      setErrorMessage("Network connection error. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const socialLinks = [
    { label: "Instagram", href: "https://www.instagram.com/cblock.in?igsh=MWt5NmxuMG9ra3czeQ==", icon: Instagram },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/c-block-in/", icon: Linkedin },
  ];

  const handleMapClick = () => {
    window.open(
      "https://www.google.com/maps/place/Mysuru,+Karnataka,+India/@12.2958104,76.6393805,12z/data=!4m15!1m8!3m7!1s0x3baf70381d572ef9:0x2b89ece8c0f8396d!2sMysuru,+Karnataka,+India!3b1!8m2!3d12.2958104!4d76.6393805!16zL20vMGo2MDM!3m5!1s0x3baf70381d572ef9:0x2b89ece8c0f8396d!8m2!3d12.2958104!4d76.6393805!16zL20vMGo2MDM?hl=en-US&entry=ttu&g_ep=EgoyMDI2MDcxNS4wIKXMDSoASAFQAw%3D%3D",
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div className="relative w-full min-h-screen bg-bg-base overflow-hidden pt-[calc(var(--navbar-height,112px)+24px)] md:pt-[calc(var(--navbar-height,112px)+48px)] pb-[clamp(3rem,8vw,6rem)]">
      {/* Background glow visual nodes */}
      <div className="absolute top-[-5%] right-[15%] w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(124,255,77,0.03),transparent_70%)] pointer-events-none" />
      <div className="absolute bottom-[20%] left-[-5%] w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(255,255,255,0.01),transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 flex flex-col gap-12 sm:gap-16 md:gap-24">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:gap-6 max-w-4xl">
          <span className="text-accent text-xs font-semibold tracking-widest uppercase font-sora">
            // CONTACT US
          </span>
          <h1 className="text-[clamp(2.25rem,5.5vw,5rem)] font-heading italic text-white leading-[1.05] sm:leading-none tracking-[-1px] sm:tracking-[-2px] max-w-3xl">
            <BlurText text="Let's Strategize Your Exponential Leap Today" />
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-white/60 font-light mt-2 sm:mt-4 leading-relaxed max-w-2xl">
            Don't worry, your data is completely secure. Reach out to our Mysore & Bangalore digital consults to receive a personalized strategy blueprint.
          </p>
        </div>

        {/* Section 2: Contact Form & Info Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-start">
          {/* Left Column: Premium Contact Form */}
          <div className="lg:col-span-7 bg-[#080808] border border-white/5 p-6 sm:p-8 md:p-12 rounded-[24px] sm:rounded-[32px] relative overflow-hidden w-full">
            {/* Form Glass Light overlay */}
            <div className="absolute top-0 right-0 w-[150px] h-[150px] bg-[radial-gradient(circle_at_top_right,rgba(124,255,77,0.03),transparent_50%)] pointer-events-none" />

            <h2 className="font-heading italic text-white text-2xl sm:text-3xl mb-6 sm:mb-8 tracking-tight">
              Start Your Project with CBLOCK
            </h2>

            <AnimatePresence mode="wait">
              {!submitSuccess ? (
                <motion.form
                  key="contact-form"
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-5 sm:gap-6"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                    {/* Name */}
                    <div className="flex flex-col gap-2">
                      <label className="text-[9px] sm:text-[10px] uppercase tracking-widest text-white/40 font-semibold font-sora">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="John Doe"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 sm:py-3.5 text-xs sm:text-sm text-white placeholder-white/20 focus:outline-none focus:border-accent/40 focus:bg-white/[0.07] transition-all"
                      />
                    </div>

                    {/* Email */}
                    <div className="flex flex-col gap-2">
                      <label className="text-[9px] sm:text-[10px] uppercase tracking-widest text-white/40 font-semibold font-sora">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="john@example.com"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 sm:py-3.5 text-xs sm:text-sm text-white placeholder-white/20 focus:outline-none focus:border-accent/40 focus:bg-white/[0.07] transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                    {/* Phone */}
                    <div className="flex flex-col gap-2">
                      <label className="text-[9px] sm:text-[10px] uppercase tracking-widest text-white/40 font-semibold font-sora">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => {
                          const val = e.target.value;
                          setFormData({ ...formData, phone: val });
                          if (phoneError) {
                            const phoneRegex = /^[+\d\s\-()]+$/;
                            if (phoneRegex.test(val) || val === "") {
                              setPhoneError("");
                            }
                          }
                        }}
                        placeholder="e.g. +91 98765 43210"
                        className={`w-full bg-white/5 border ${phoneError ? "border-red-500/50 focus:border-red-500" : "border-white/10 focus:border-accent/40"} rounded-xl px-4 py-3 sm:py-3.5 text-xs sm:text-sm text-white placeholder-white/20 focus:outline-none focus:bg-white/[0.07] transition-all`}
                      />
                      {phoneError && (
                        <span className="text-[10px] text-red-400 font-sora tracking-wide mt-1">
                          ⚠️ {phoneError}
                        </span>
                      )}
                    </div>

                    {/* Service */}
                    <div className="flex flex-col gap-2">
                      <label className="text-[9px] sm:text-[10px] uppercase tracking-widest text-white/40 font-semibold font-sora">
                        Selected Service *
                      </label>
                      <div className="relative w-full" ref={dropdownRef}>
                        <button
                          type="button"
                          onClick={() => setServiceDropdownOpen(!serviceDropdownOpen)}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 sm:py-3.5 text-xs sm:text-sm text-left focus:outline-none focus:border-accent/40 focus:bg-white/[0.07] transition-all cursor-pointer flex items-center justify-between"
                          aria-haspopup="listbox"
                          aria-expanded={serviceDropdownOpen}
                        >
                          <span className={formData.service ? "text-white" : "text-[#9CA3AF]"}>
                            {formData.service || "Select a Service"}
                          </span>
                          <ChevronDown className={`w-4 h-4 text-white/40 transition-transform duration-200 ${serviceDropdownOpen ? "rotate-180" : ""}`} />
                        </button>

                        {serviceDropdownOpen && (
                          <div 
                            className="absolute left-0 right-0 mt-2 z-50 bg-[#111111] border border-[#2A2A2A] rounded-xl overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.8)] py-1.5 max-h-[280px] overflow-y-auto"
                            role="listbox"
                          >
                            {servicesList.map((serviceName) => {
                              const isSelected = formData.service === serviceName;
                              return (
                                <div
                                  key={serviceName}
                                  role="option"
                                  aria-selected={isSelected}
                                  onClick={() => {
                                    setFormData({ ...formData, service: serviceName });
                                    setServiceDropdownOpen(false);
                                  }}
                                  className={`px-4 py-3 text-xs sm:text-sm cursor-pointer transition-colors font-sora ${
                                    isSelected 
                                      ? "bg-[#222222] text-[#7CFF4D] font-medium" 
                                      : "text-white hover:bg-[#1E1E1E] hover:text-white"
                                  }`}
                                >
                                  {serviceName}
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="flex flex-col gap-2">
                    <label className="text-[9px] sm:text-[10px] uppercase tracking-widest text-white/40 font-semibold font-sora">
                      Subject *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="SEO Strategy / Brand Design"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 sm:py-3.5 text-xs sm:text-sm text-white placeholder-white/20 focus:outline-none focus:border-accent/40 focus:bg-white/[0.07] transition-all"
                    />
                  </div>

                  {/* Message */}
                  <div className="flex flex-col gap-2">
                    <label className="text-[9px] sm:text-[10px] uppercase tracking-widest text-white/40 font-semibold font-sora">
                      Your message (optional)
                    </label>
                    <textarea
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell us about your brand goals..."
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 sm:py-3.5 text-xs sm:text-sm text-white placeholder-white/20 focus:outline-none focus:border-accent/40 focus:bg-white/[0.07] transition-all resize-none"
                    />
                  </div>

                  {errorMessage && (
                    <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4 text-red-400 text-xs sm:text-sm font-sora tracking-wide mt-2 flex flex-col gap-1 items-start">
                      <span className="font-semibold text-sm">❌</span>
                      <span className="font-semibold text-white/95">Unable to send your enquiry.</span>
                      <span>Please try again later.</span>
                      {errorMessage && errorMessage !== "Network connection error. Please try again later." && (
                        <span className="text-[10px] text-red-300/80 mt-1">Details: {errorMessage}</span>
                      )}
                    </div>
                  )}

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex items-center justify-center gap-2 px-6 py-3.5 sm:px-8 sm:py-4 rounded-full bg-accent text-black font-semibold text-xs uppercase tracking-widest shadow-lg transition-all duration-300 hover:shadow-[0_0_15px_rgba(124,255,77,0.3)] active:scale-95 disabled:opacity-50 disabled:pointer-events-none mt-2 w-full sm:w-fit self-end shrink-0"
                  >
                    {isSubmitting ? (
                      <span className="animate-pulse">Sending...</span>
                    ) : (
                      <>
                        Send Message
                        <Send className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="success-screen"
                  className="flex flex-col items-center justify-center py-12 text-center"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                >
                  <div className="w-16 h-16 rounded-full bg-accent/10 border border-accent flex items-center justify-center text-accent mb-6 shrink-0">
                    <Check className="w-6 h-6 stroke-[3]" />
                  </div>
                  <h3 className="text-2xl font-heading italic text-white mb-2">
                    ✓ Thank you!
                  </h3>
                  <p className="text-sm text-white/60 font-light max-w-sm leading-relaxed mb-6">
                    Your enquiry has been sent successfully.
                    <br />
                    Our team will contact you shortly.
                  </p>
                  <button
                    onClick={() => setSubmitSuccess(false)}
                    className="px-6 py-2.5 rounded-full liquid-glass border border-white/10 text-white hover:border-white/20 text-xs uppercase tracking-wider font-semibold transition-all"
                  >
                    Send another message
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Column: Contact info & Mock visual Map */}
          <div className="lg:col-span-5 flex flex-col gap-6 self-stretch w-full">
            {/* Contact Info Card */}
            <div className="liquid-glass rounded-[24px] p-6 sm:p-8 border border-white/5 flex flex-col gap-6">
              <h3 className="font-heading italic text-white text-2xl tracking-tight">
                Direct Coordinates
              </h3>
              
              <div className="flex flex-col gap-5 text-xs sm:text-sm font-light">
                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/5 flex items-center justify-center border border-white/10 text-accent shrink-0">
                    <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="text-[9px] sm:text-[10px] uppercase tracking-widest text-white/40 font-semibold font-sora">
                      Email
                    </span>
                    <a href="mailto:cblock.collective@gmail.com" className="text-white hover:text-accent transition-colors mt-0.5 break-all sm:break-normal">
                      cblock.collective@gmail.com
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/5 flex items-center justify-center border border-white/10 text-accent shrink-0">
                    <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <span className="text-[9px] sm:text-[10px] uppercase tracking-widest text-white/40 font-semibold font-sora">
                      Phone / Whatsapp
                    </span>
                    <a href="tel:+9186609565901" className="text-white hover:text-accent transition-colors mt-0.5 text-xs sm:text-sm">
                      +91 86609 565901
                    </a>
                    <a href="tel:+919738605159" className="text-white hover:text-accent transition-colors text-xs sm:text-sm">
                      +91 97386 05159
                    </a>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/5 flex items-center justify-center border border-white/10 text-accent shrink-0">
                    <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[9px] sm:text-[10px] uppercase tracking-widest text-white/40 font-semibold font-sora">
                      Headquarters
                    </span>
                    <span className="text-white/80 mt-0.5">
                      Mysore · Bangalore, Karnataka, India
                    </span>
                  </div>
                </div>
              </div>

              {/* Social links block */}
              <div className="border-t border-white/5 pt-6 mt-2">
                <span className="text-[9px] sm:text-[10px] uppercase tracking-widest text-white/40 font-semibold font-sora block mb-4 text-center">
                  Social Channels
                </span>
                <div className="flex justify-center gap-3 w-full">
                  {socialLinks.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-2 sm:px-6 sm:py-2.5 rounded-full liquid-glass border border-white/10 text-xs text-white/70 hover:text-accent hover:border-accent/35 hover:-translate-y-0.5 hover:shadow-[0_0_15px_rgba(124,255,77,0.15)] transition-all duration-300 flex items-center gap-2 shrink-0 select-none"
                    >
                      <item.icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 text-accent" />
                      {item.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Visual Digital Map representation */}
            <div
              onClick={handleMapClick}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleMapClick();
                }
              }}
              role="button"
              tabIndex={0}
              aria-label="View CBLOCK Bangalore & Mysore Headquarters on Google Maps"
              className="liquid-glass rounded-[24px] p-6 border border-white/5 flex-1 min-h-[220px] flex flex-col justify-between relative overflow-hidden group hover:border-accent/30 hover:scale-[1.02] hover:shadow-[0_0_25px_rgba(124,255,77,0.15)] transition-all duration-300 cursor-pointer w-full focus:outline-none focus:ring-2 focus:ring-accent/50 select-none"
            >
              <div className="absolute inset-0 bg-cover bg-center opacity-10 mix-blend-luminosity filter pointer-events-none bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=600&q=80')]" />
              
              <div className="flex justify-between items-start relative z-10 w-full">
                <div className="flex flex-col gap-1 min-w-0 pr-2">
                  <span className="text-accent text-[9px] sm:text-[10px] font-semibold tracking-wider uppercase font-sora">
                    Office Nodes
                  </span>
                  <span className="text-xs sm:text-sm font-medium text-white truncate">Karnataka Regional Coordination</span>
                </div>
                <div className="w-7 h-7 rounded-full bg-accent/10 flex items-center justify-center border border-accent/25 text-accent animate-pulse shrink-0">
                  <MapPin className="w-3.5 h-3.5" />
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 relative z-10 pt-12 sm:pt-16 w-full mt-auto">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2 text-xs text-white/80">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent animate-ping shrink-0" />
                    <span className="truncate">Mysore Headquarters Node</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-white/50">
                    <div className="w-1.5 h-1.5 rounded-full bg-white/30 shrink-0" />
                    <span className="truncate">Bangalore Extension Hub</span>
                  </div>
                </div>

                {/* Premium CTA Button */}
                <div className="shrink-0 self-start sm:self-auto">
                  <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-accent text-black font-semibold text-[10px] sm:text-xs uppercase tracking-wider shadow-lg hover:shadow-[0_0_15px_rgba(124,255,77,0.3)] transition-all duration-300">
                    📍 Open in Google Maps
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section 3: Premium FAQ Accordion Board */}
        <div className="flex flex-col gap-8 sm:gap-10 mt-4 sm:mt-12">
          <div className="max-w-xl">
            <span className="text-accent text-xs font-semibold tracking-widest uppercase font-sora">
              // FAQ
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-heading italic text-white mt-3 leading-tight">
              Pre-consultation Queries
            </h2>
          </div>

          <div className="flex flex-col gap-4 max-w-4xl w-full">
            {faqs.map((faq, idx) => {
              const isOpen = faqOpenIdx === idx;
              return (
                <div
                  key={idx}
                  className="liquid-glass rounded-[20px] border border-white/5 overflow-hidden transition-all duration-300 w-full"
                >
                  {/* Title Trigger */}
                  <button
                    onClick={() => setFaqOpenIdx(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between p-5 sm:p-6 text-left focus:outline-none focus:bg-white/[0.01]"
                  >
                    <span className="font-sora font-medium text-white text-xs sm:text-sm md:text-base pr-4 group-hover:text-accent transition-colors">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 sm:w-4 sm:h-4 text-white/50 transition-transform duration-300 shrink-0 ${
                        isOpen ? "rotate-180 text-accent" : ""
                      }`}
                    />
                  </button>

                  {/* Expandable answer */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: "auto" }}
                        exit={{ height: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="p-5 sm:p-6 pt-0 border-t border-white/5 text-[11px] sm:text-xs md:text-sm text-white/60 font-light leading-relaxed font-body">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
