import React, { useState, useEffect } from 'react';
import { 
  Building2, 
  TrendingUp, 
  Users, 
  BarChart3, 
  Megaphone, 
  Smartphone, 
  Layout, 
  FileText, 
  CheckCircle2, 
  MapPin, 
  ArrowRight, 
  Menu, 
  X, 
  Phone, 
  Mail, 
  Instagram, 
  Facebook, 
  Linkedin,
  ChevronDown
} from 'lucide-react';

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'Process', href: '#process' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-lg py-3' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <a href="#" className={`text-2xl font-bold tracking-tighter ${scrolled ? 'text-slate-900' : 'text-slate-900 md:text-white'}`}>
          VISION<span className="text-amber-500">MEDIA</span>HOUSE
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className={`text-sm font-medium hover:text-amber-500 transition-colors ${scrolled ? 'text-slate-700' : 'text-slate-200'}`}
            >
              {link.name}
            </a>
          ))}
          <a href="#contact" className="bg-amber-500 hover:bg-amber-600 text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-all shadow-lg hover:shadow-amber-500/30">
            Book Strategy Call
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden text-slate-800 focus:outline-none" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} className={scrolled ? 'text-slate-900' : 'text-slate-900 md:text-white'} />}
        </button>
      </div>

      {/* Mobile Nav Overlay */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-white shadow-xl border-t border-slate-100 py-6 px-6 flex flex-col space-y-4 md:hidden animate-in slide-in-from-top-5">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              onClick={() => setIsOpen(false)}
              className="text-lg font-medium text-slate-800 border-b border-slate-100 pb-2"
            >
              {link.name}
            </a>
          ))}
          <a href="#contact" onClick={() => setIsOpen(false)} className="bg-slate-900 text-white text-center py-3 rounded-lg font-semibold mt-4">
            Book Strategy Call
          </a>
        </div>
      )}
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
      {/* Abstract Background */}
      <div className="absolute inset-0 bg-slate-900 z-0">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-amber-500/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-600/20 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center md:text-left">
        <div className="max-w-4xl">
          <div className="inline-block px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 font-semibold text-xs tracking-wider uppercase mb-6 animate-fade-in-up">
            Goa's Premier Real Estate Marketing
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6 animate-fade-in-up delay-100">
            Specialized Digital Marketing for <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-amber-500">Real Estate Growth</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl leading-relaxed animate-fade-in-up delay-200">
            We help developers, brokers, and consultants in Goa generate qualified leads and close properties faster using data-driven digital strategies.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up delay-300">
            <a href="#contact" className="px-8 py-4 bg-amber-500 hover:bg-amber-600 text-white rounded-full font-bold text-lg transition-all shadow-lg hover:shadow-amber-500/40 flex items-center justify-center gap-2 group">
              Book a Free Strategy Call
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#portfolio" className="px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/20 text-white backdrop-blur-sm rounded-full font-bold text-lg transition-all flex items-center justify-center">
              View Our Work
            </a>
          </div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 animate-bounce hidden md:block">
        <ChevronDown size={32} />
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          <div className="lg:w-1/2 relative">
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-amber-100 rounded-tl-3xl -z-10"></div>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-blue-50 rounded-br-3xl -z-10"></div>
            <div className="bg-slate-900 rounded-2xl p-8 md:p-12 text-white shadow-2xl relative overflow-hidden">
               <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
               <h3 className="text-2xl font-bold mb-6">Niche Focus</h3>
               <p className="text-slate-300 text-lg leading-relaxed mb-6">
                 Vision Media House is a specialized consultancy for the real estate industry. We don't do e-commerce. We don't do restaurants.
               </p>
               <div className="space-y-4">
                 <div className="flex items-center gap-4">
                   <div className="p-2 bg-amber-500 rounded-lg">
                     <Building2 size={24} className="text-white" />
                   </div>
                   <span className="font-medium">Exclusively for Developers & Brokers</span>
                 </div>
                 <div className="flex items-center gap-4">
                   <div className="p-2 bg-amber-500 rounded-lg">
                     <TrendingUp size={24} className="text-white" />
                   </div>
                   <span className="font-medium">Predictable, Scalable Lead Gen</span>
                 </div>
               </div>
            </div>
          </div>
          
          <div className="lg:w-1/2">
            <h4 className="text-amber-500 font-bold uppercase tracking-wider mb-2">Who We Are</h4>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">A Niche Agency Built Only for Real Estate</h2>
            <p className="text-slate-600 text-lg leading-relaxed mb-8">
              We work exclusively with developers, channel partners, and consultancy firms who manage multiple properties. Our approach blends creative storytelling with data-driven performance marketing.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               {['Real Estate Developers', 'Channel Partners', 'Marketing Mandates', 'Brokerage Firms'].map((item, i) => (
                 <div key={i} className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl border border-slate-100">
                   <CheckCircle2 className="text-amber-500 flex-shrink-0" size={20} />
                   <span className="font-semibold text-slate-800">{item}</span>
                 </div>
               ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    { icon: <BarChart3 size={28} />, title: "Performance Marketing", desc: "Meta & Google Ads focused on lead generation, site visits, and scaling." },
    { icon: <Megaphone size={28} />, title: "Project Launch Campaigns", desc: "End-to-end launch strategy, naming, positioning, and creative execution." },
    { icon: <Smartphone size={28} />, title: "Social Media Marketing", desc: "Instagram & Facebook content strategies integrated with ad funnels." },
    { icon: <Users size={28} />, title: "Lead Management (CRM)", desc: "Automated follow-ups, tracking, and reporting to ensure no lead is lost." },
    { icon: <FileText size={28} />, title: "Collateral Design", desc: "Premium brochures, property decks, and high-converting ad creatives." },
    { icon: <Layout size={28} />, title: "Landing Pages", desc: "High-conversion property websites and funnels designed to capture data." },
  ];

  return (
    <section id="services" className="py-20 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Our Real Estate Marketing Services</h2>
          <p className="text-slate-600">Comprehensive digital solutions tailored for the Goa property market.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="group bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 hover:border-amber-100 hover:-translate-y-1">
              <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-6 group-hover:bg-amber-500 group-hover:text-white transition-colors">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
              <p className="text-slate-600 leading-relaxed">{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const WhyUs = () => {
  return (
    <section className="py-20 bg-slate-900 text-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-12">
          <div className="lg:w-1/3">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Why Developers Choose Us</h2>
            <p className="text-slate-400 text-lg mb-8">We don't just run ads; we build sales systems tailored to the nuances of the Goa market.</p>
            <div className="p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10">
              <MapPin className="text-amber-500 mb-4" size={32} />
              <h3 className="text-xl font-bold mb-2">Goa Market Authority</h3>
              <p className="text-slate-400 text-sm">Deeply rooted in the local landscape. We understand NRI investor patterns, seasonal tourism, and luxury buyer behavior.</p>
            </div>
          </div>
          
          <div className="lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              { title: "100% Real Estate Focus", desc: "We speak your language. No learning curve required." },
              { title: "Quality Over Quantity", desc: "We prioritize site-visit qualified leads over junk inquiries." },
              { title: "Sales-Focused Creative", desc: "Designs that don't just look good, but actually convert." },
              { title: "Transparent Reporting", desc: "Know exactly where every rupee of your budget is going." },
            ].map((item, idx) => (
              <div key={idx} className="bg-white/5 hover:bg-white/10 p-8 rounded-2xl border border-white/10 transition-colors">
                <div className="h-1 w-12 bg-amber-500 mb-6"></div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-slate-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Process = () => {
  const steps = [
    { num: "01", title: "Analyze", desc: "Market, Location, Pricing & Competition" },
    { num: "02", title: "Strategy", desc: "Funnel Planning & Audience Targeting" },
    { num: "03", title: "Setup", desc: "Creatives, Landing Pages & CRM Integration" },
    { num: "04", title: "Launch", desc: "Go Live & Daily Optimization" },
    { num: "05", title: "Scale", desc: "Growth & ROI Reporting" }
  ];

  return (
    <section id="process" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Our Proven 5-Step Process</h2>
        </div>
        
        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-slate-100 -translate-y-1/2 z-0"></div>
          
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 relative z-10">
            {steps.map((step, i) => (
              <div key={i} className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm hover:shadow-lg transition-all text-center lg:text-left group">
                <span className="text-5xl font-black text-slate-100 group-hover:text-amber-500/20 transition-colors block mb-4">{step.num}</span>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{step.title}</h3>
                <p className="text-sm text-slate-500">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Portfolio = () => {
  return (
    <section id="portfolio" className="py-20 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">Project Experience</h2>
            <p className="text-slate-600">A snapshot of our impact in the Goa market.</p>
          </div>
          <button className="hidden md:flex items-center gap-2 text-amber-600 font-semibold hover:text-amber-700 mt-4 md:mt-0">
            View All Projects <ArrowRight size={18} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { cat: "Luxury Villas", loc: "North Goa", color: "bg-emerald-900" },
            { cat: "Gated Community", loc: "South Goa", color: "bg-blue-900" },
            { cat: "Investment Apts", loc: "Panjim", color: "bg-slate-800" },
          ].map((item, i) => (
            <div key={i} className="group relative overflow-hidden rounded-2xl aspect-[4/3] cursor-pointer">
              <div className={`absolute inset-0 ${item.color} transition-transform duration-500 group-hover:scale-110`}></div>
              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              
              <div className="absolute bottom-0 left-0 p-6 w-full">
                <p className="text-amber-400 text-xs font-bold uppercase tracking-wider mb-1">{item.loc}</p>
                <h3 className="text-2xl font-bold text-white group-hover:translate-x-2 transition-transform">{item.cat}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-slate-900 mb-12">What Our Clients Say</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { quote: "Vision Media House helped us generate consistent site visit leads within the first 30 days. Exceptional understanding of Goa.", author: "Developer, North Goa" },
            { quote: "Their digital campaigns significantly improved our enquiry quality and conversions.", author: "Real Estate Consultant, Panjim" },
            { quote: "Brought structure and transparency. Within weeks, we saw clear improvement in quality.", author: "Real Estate Developer, Goa" },
          ].map((t, i) => (
            <div key={i} className="bg-slate-50 p-8 rounded-2xl border border-slate-100 relative">
              <div className="text-amber-500 mb-4">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor"><path d="M14.017 21L14.017 18C14.017 16.054 15.331 15.186 16.269 14.545C17.162 13.935 17.848 13.475 17.848 12.355C17.848 11.235 16.818 11.235 16.068 11.235C13.818 11.235 12.13 13.064 12.13 15.355L12.13 21H6.13V15.355C6.13 11.08 9.38 7 14.773 7L15.38 8.892C11.583 9.421 10.13 11.516 10.13 12.755C10.755 12.755 11.555 12.755 12.43 12.755C15.805 12.755 20.848 14.355 20.848 18C20.848 19.657 19.505 21 17.848 21L14.017 21ZM14.017 21L14.017 18C14.017 16.054 15.331 15.186 16.269 14.545C17.162 13.935 17.848 13.475 17.848 12.355C17.848 11.235 16.818 11.235 16.068 11.235C13.818 11.235 12.13 13.064 12.13 15.355L12.13 21H6.13V15.355C6.13 11.08 9.38 7 14.773 7L15.38 8.892C11.583 9.421 10.13 11.516 10.13 12.755C10.755 12.755 11.555 12.755 12.43 12.755C15.805 12.755 20.848 14.355 20.848 18C20.848 19.657 19.505 21 17.848 21L14.017 21Z"/></svg>
              </div>
              <p className="text-slate-700 mb-6 italic">"{t.quote}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-500 text-xs font-bold">
                  {t.author[0]}
                </div>
                <div>
                  <h4 className="font-bold text-sm text-slate-900">{t.author}</h4>
                  <div className="flex text-amber-400 text-xs">
                    {'★★★★★'}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-slate-900 relative">
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row">
          
          <div className="md:w-5/12 bg-amber-500 p-10 text-slate-900 flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-bold mb-4">Let's Build Your Property Sales System</h3>
              <p className="mb-8 font-medium opacity-90">Whether launching a new project or scaling an existing one, we'll create a conversion roadmap for you.</p>
              
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Mail size={20} />
                  <span>hello@visionmedia.com</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone size={20} />
                  <span>+91 98765 43210</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin size={20} />
                  <span>Panjim, Goa</span>
                </div>
              </div>
            </div>

            <div className="flex gap-4 mt-8 md:mt-0">
               <div className="p-2 bg-black/10 rounded-full hover:bg-black/20 cursor-pointer transition"><Instagram size={20} /></div>
               <div className="p-2 bg-black/10 rounded-full hover:bg-black/20 cursor-pointer transition"><Facebook size={20} /></div>
               <div className="p-2 bg-black/10 rounded-full hover:bg-black/20 cursor-pointer transition"><Linkedin size={20} /></div>
            </div>
          </div>

          <div className="md:w-7/12 p-10">
            <form className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase">Name</label>
                  <input type="text" className="w-full border-b-2 border-slate-200 focus:border-amber-500 outline-none py-2 transition-colors" placeholder="John Doe" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase">Phone</label>
                  <input type="tel" className="w-full border-b-2 border-slate-200 focus:border-amber-500 outline-none py-2 transition-colors" placeholder="+91 999..." />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">Email</label>
                <input type="email" className="w-full border-b-2 border-slate-200 focus:border-amber-500 outline-none py-2 transition-colors" placeholder="john@company.com" />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">I am a...</label>
                <select className="w-full border-b-2 border-slate-200 focus:border-amber-500 outline-none py-2 bg-transparent">
                  <option>Developer</option>
                  <option>Broker / Consultant</option>
                  <option>Channel Partner</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">Message</label>
                <textarea className="w-full border-b-2 border-slate-200 focus:border-amber-500 outline-none py-2 transition-colors resize-none" rows="3" placeholder="Tell us about your project..."></textarea>
              </div>

              <button type="button" className="w-full bg-slate-900 text-white font-bold py-4 rounded-lg hover:bg-slate-800 transition-colors shadow-lg mt-4">
                Book Free Consultation
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-slate-400 py-12 border-t border-slate-900">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-2xl font-bold text-white mb-6">VISION<span className="text-amber-500">MEDIA</span>HOUSE</h2>
        <p className="mb-6">Real Estate Marketing Experts, Goa</p>
        <div className="flex justify-center gap-6 mb-8 text-sm font-medium">
          <a href="#" className="hover:text-amber-500 transition-colors">Services</a>
          <a href="#" className="hover:text-amber-500 transition-colors">Portfolio</a>
          <a href="#" className="hover:text-amber-500 transition-colors">Privacy Policy</a>
        </div>
        <p className="text-xs opacity-50">© 2025 Vision Media House. All rights reserved.</p>
      </div>
    </footer>
  );
};

// --- Main App Component ---

const App = () => {
  return (
    <div className="font-sans text-slate-800 bg-white selection:bg-amber-500 selection:text-white">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <WhyUs />
      <Process />
      <Portfolio />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
};

export default App;