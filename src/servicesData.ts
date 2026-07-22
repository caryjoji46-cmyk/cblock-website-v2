import { 
  Search, CheckCircle2, Mail, LineChart, ShieldAlert,
  Eye, Video, Linkedin, ShoppingCart, Paintbrush, 
  Layers, ShieldCheck 
} from "lucide-react";

export interface ServiceItem {
  title: string;
  desc: string;
  icon: any;
  extended: string;
  delivers: string;
  benefits: string;
  outcomes: string;
}

export const internetMarketingServices: ServiceItem[] = [
  {
    title: "SEO Services",
    desc: "Get found online and attract customers who are ready to buy. Complete keyword research, content indexing, and mapping.",
    icon: Search,
    extended: "Search Engine Optimization (SEO) is the cornerstone of sustainable organic growth. At CBLOCK.IN, we construct bespoke organic search campaigns targeting high-value commercial keywords to put your brand directly in front of ready-to-buy searchers.",
    delivers: "We execute exhaustive technical audits, on-page optimization, content cluster creation, and build premium white-hat backlinks to rank your business.",
    benefits: "Enjoy continuous passive lead generation, high search authority, and permanent brand credibility without recurring advertising spend.",
    outcomes: "Clients typically see a 150% rise in organic search traffic and top 3 rankings for key target terms within 6 months."
  },
  {
    title: "Conversion Rate Optimization (CRO)",
    desc: "Turn more visitors into customers. We improve your website experience so people take action, not just browse.",
    icon: CheckCircle2,
    extended: "Conversion Rate Optimization (CRO) is a scientific process designed to turn passive website visitors into paying customers. We analyze user friction points to systematically increase your signup and purchase rates.",
    delivers: "We implement heatmap mapping, video screen recordings of user sessions, user flow simplification, and rigorous A/B headline and form testing.",
    benefits: "Increases the profitability of your existing traffic, decreases your blended customer acquisition costs, and boosts bottom-line ROI.",
    outcomes: "Our campaigns typically deliver a 30% to 50% increase in checkout conversions and lead capture rates within 90 days."
  },
  {
    title: "Email Marketing Automation",
    desc: "Stay top-of-mind. We create automated email campaigns that drive repeat sales and build stronger customer relationships.",
    icon: Mail,
    extended: "Email Marketing Automation creates a direct, highly profitable communication channel to maximize customer lifetime value. We develop personalized workflows that nurture leads and trigger sales automatically.",
    delivers: "We construct and integrate segmented automated workflows including welcome paths, abandoned cart flows, post-purchase retention sequences, and win-back strategies.",
    benefits: "Enables highly targeted customer touchpoints at scale, improves brand retention, and recaptures lost revenue with zero ongoing labor.",
    outcomes: "Consistently recovers 15% to 25% of abandoned carts and delivers a stable, predictable channel contributing 20%+ of overall e-commerce sales."
  },
  {
    title: "Website Analytics & GA4",
    desc: "Make decisions with confidence. We track user behavior and performance data to show what's working and what to improve.",
    icon: LineChart,
    extended: "Website Analytics & GA4 delivers absolute transparency into your marketing performance. We build enterprise-grade tracking systems that map exact customer touchpoints and advertising attribution pathways.",
    delivers: "We deploy Google Analytics 4, custom Google Tag Manager configurations, scroll-depth tracking, and real-time visual client dashboards.",
    benefits: "Provides hard data to eliminate wasteful marketing spend, confirms exact ROI, and highlights conversion bottlenecks instantly.",
    outcomes: "Achieve 100% accurate attribution tracking, allowing for data-backed scaling of successful acquisition campaigns."
  },
  {
    title: "SEO Website Audits",
    desc: "Find what's holding you back. We uncover technical issues and SEO gaps, then give you a clear roadmap to better results.",
    icon: ShieldAlert,
    extended: "An SEO Website Audit is a deep diagnostic dissection of your site's search index eligibility. We identify critical issues blocking your pages from crawling, indexing, and ranking at their maximum potential.",
    delivers: "We perform full-scale site crawls inspecting crawl budgets, XML sitemaps, indexing issues, structured schema data, and mobile performance benchmarks.",
    benefits: "Uncovers hidden coding bugs, prevents search penalty risks, and provides a prioritized technical roadmap to secure immediate ranking boosts.",
    outcomes: "Eliminates all high-priority crawling errors and indexes previously invisible service pages to trigger search traffic recovery."
  },
];

export const advertisingServices: ServiceItem[] = [
  {
    title: "Google Ads (PPC)",
    desc: "Show up instantly when customers search for what you offer. We manage search, display, and shopping campaigns for maximum ROI.",
    icon: Search,
    extended: "Google Ads puts your brand at the absolute top of search engine results exactly when high-intent prospects are actively searching for your services.",
    delivers: "We structure tightly themed ad-groups, execute strategic keyword bidding, develop compelling search copy, and filter out waste using negative keyword lists.",
    benefits: "Delivers immediate, highly targeted sales opportunities with predictable lead costs and complete campaign control.",
    outcomes: "Creates an instant sales pipeline, reduces CPA by up to 35%, and consistently scales to a 4x+ Return on Ad Spend (ROAS)."
  },
  {
    title: "Display Advertising",
    desc: "Get your brand seen everywhere your audience browses. Eye-catching banner ads built to boost awareness and clicks.",
    icon: Eye,
    extended: "Display Advertising builds broad visual presence across millions of premium web properties, apps, and video networks where your target buyers browse.",
    delivers: "We design premium HTML5 visual ad creatives, curate custom placement lists, and deploy highly personalized behavioral retargeting campaigns.",
    benefits: "Elevates top-of-funnel brand awareness, builds strong visual brand recall, and recaptures lost window-shoppers cost-effectively.",
    outcomes: "Sustained increases in direct organic search volume for your brand and highly economical cost-per-click traffic acquisition."
  },
  {
    title: "Video Ads",
    desc: "Tell your story and stop the scroll. Engaging video ads for YouTube and short-form platforms that turn attention into action.",
    icon: Video,
    extended: "Video Ads combine emotion, storytelling, and call-to-actions to capture user attention on YouTube, Instagram, and short-form video platforms.",
    delivers: "We write high-impact video scripts, storyboard key frames, structure target placements, and configure interactive conversion cards.",
    benefits: "Stops the scroll instantly, fosters deeper emotional connections, and explains complex product values in simple, engaging formats.",
    outcomes: "Drives up to 2x higher engagement rates compared to static advertisements, directly lifting both brand search and immediate click-throughs."
  },
  {
    title: "LinkedIn Ads Strategy",
    desc: "Connect directly with decision-makers. We build targeted, premium B2B campaigns that generate highly qualified leads.",
    icon: Linkedin,
    extended: "LinkedIn Ads Strategy is engineered for precision B2B client acquisition. We bypass social noise to connect with enterprise executives, buyers, and founders.",
    delivers: "We configure hyper-granular targeting filters (company size, job title, industry, seniority) and run direct message ads and in-feed sponsored content.",
    benefits: "Secures high-value enterprise leads, shortens complex sales cycles, and prevents budget waste on unqualified prospects.",
    outcomes: "A continuous flow of booked executive calls and demo requests with premium lead-to-opportunity conversion metrics."
  },
  {
    title: "Google Shopping Ads",
    desc: "Put your products in front of ready-to-buy shoppers. Highly optimized Google Shopping campaigns designed to drive direct sales.",
    icon: ShoppingCart,
    extended: "Google Shopping Ads display your physical retail products directly in Google Search results, showing prices, product photos, and ratings to active buyers.",
    delivers: "We execute daily inventory feed optimization, design high-converting product listings, and deploy Smart Shopping campaigns using machine learning.",
    benefits: "Draws visual-focused shoppers directly to your product pages, increasing checkout rates and conversion efficiency.",
    outcomes: "Delivers direct retail sales volume growth, lowers overall cost-per-acquisition, and maximizes visual catalog transaction margins."
  },
];

export const webDesignServices: ServiceItem[] = [
  {
    title: "Website Design",
    desc: "Custom, responsive sites that look amazing on every device and make your brand shine. Perfect balance of beauty and utility.",
    icon: Paintbrush,
    extended: "Website Design is the digital storefront of your business. We craft custom, premium website designs that blend breathtaking aesthetics with fluid navigation.",
    delivers: "We deliver full responsive UX wireframes, high-fidelity custom brand designs, immersive interactions, and robust content structures.",
    benefits: "Establishes immediate industry leadership, communicates premium brand values, and ensures a seamless user journey on all screens.",
    outcomes: "An iconic digital flagship site that lowers visitor bounce rates, increases session duration, and serves as your highest-performing sales asset."
  },
  {
    title: "Landing Page Design",
    desc: "High-impact, performance-oriented single pages created to drive conversion — more leads, more calls, more sales.",
    icon: CheckCircle2,
    extended: "Landing Page Design is a conversion-focused service engineered to turn marketing clicks into active buyers and direct calls.",
    delivers: "We write highly persuasive sales copy, build streamlined clutter-free layouts, design direct CTAs, and integrate simple friction-free lead capture forms.",
    benefits: "Drastically lowers media campaign advertising waste, improves quality scores on ad networks, and simplifies customer decision-making.",
    outcomes: "Delivers landing page conversion rates up to 150% higher than directing cold ad traffic to standard websites."
  },
  {
    title: "UX/UI Design",
    desc: "A smooth, intuitive experience that keeps visitors engaged, reduces bounce rates, and guides them exactly where they need to go.",
    icon: Layers,
    extended: "UX/UI Design centers on crafting highly intuitive digital journeys for SaaS platforms, mobile applications, and advanced digital experiences.",
    delivers: "We build user journey maps, create interactive design mockups, execute clickable prototypes, and deploy complete custom style guides.",
    benefits: "Prevents user drop-offs, speeds up product learning times, and creates a deeply enjoyable, modern software interface.",
    outcomes: "Dramatically improved user retention, elevated customer happiness scores, and lower overall support ticket volumes."
  },
  {
    title: "Technical SEO Setup",
    desc: "Fast-loading, mobile-first performance with clean schema integrations so search engines find you instantly on launch.",
    icon: ShieldCheck,
    extended: "Technical SEO Setup optimizes the code, server, and architecture layers of your website to guarantee flawless search crawling and indexing.",
    delivers: "We implement advanced JSON-LD structured schema, resolve canonical paths, configure sitemaps, and optimize site loading speed.",
    benefits: "Future-proofs your brand against search algorithm changes and unlocks organic rankings for your new design.",
    outcomes: "Near-instant mobile and desktop load times, perfect core web vitals scores, and search indexation within hours of launch."
  },
  {
    title: "E-Commerce Website Design",
    desc: "Launch an online store that doesn't just look great — it sells. Fast checkout flows, secure architectures, and mobile-first responsive catalogs.",
    icon: ShoppingCart,
    extended: "E-Commerce Website Design builds high-performance online retail stores engineered to manage catalogs, checkouts, and secure payments.",
    delivers: "We design custom visual catalog filters, build fast single-step checkout flows, and integrate secure payment gateways.",
    benefits: "Supports massive product scaling, eliminates shopping friction, and provides a highly secure shopping experience for your clients.",
    outcomes: "Dramatically increased average order value, significantly lower checkout abandonment, and a highly reliable retail operation."
  },
];

// Helper to get all services as flat string list
export const allServiceTitles = [
  ...internetMarketingServices.map(s => s.title),
  ...advertisingServices.map(s => s.title),
  ...webDesignServices.map(s => s.title)
];
