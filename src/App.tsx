import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'motion/react';
import { Phone, MapPin, Star, Shield, Sun, Wrench, ArrowRight, Menu, X, Quote } from 'lucide-react';
import { useState, useRef } from 'react';
import React from 'react';

function TiltCard({ children, className }: { children: React.ReactNode, className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateY,
        rotateX,
        transformStyle: "preserve-3d",
      }}
      className={className}
    >
      <div style={{ transform: "translateZ(50px)", transformStyle: "preserve-3d" }} className="w-full h-full">
        {children}
      </div>
    </motion.div>
  );
}

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full bg-white/80 backdrop-blur-xl z-50 border-b border-slate-200/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-24">
          <div className="flex-shrink-0 flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-amber-600 rounded-xl flex items-center justify-center shadow-lg shadow-amber-500/20">
              <Sun className="text-white w-7 h-7" />
            </div>
            <span className="font-bold text-2xl text-slate-900 tracking-tight">GN Roof & Solar</span>
          </div>
          
          <div className="hidden md:flex items-center space-x-10">
            <a href="#services" className="text-slate-600 hover:text-amber-500 font-semibold transition-colors">Services</a>
            <a href="#reviews" className="text-slate-600 hover:text-amber-500 font-semibold transition-colors">Reviews</a>
            <a href="#about" className="text-slate-600 hover:text-amber-500 font-semibold transition-colors">About</a>
            <a href="#contact" className="bg-slate-900 hover:bg-slate-800 text-white px-8 py-3.5 rounded-full font-bold transition-all shadow-xl shadow-slate-900/20 hover:-translate-y-0.5">
              Get a Free Quote
            </a>
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-600 p-2">
              {isOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white/95 backdrop-blur-xl border-b border-slate-100 absolute w-full"
        >
          <div className="px-4 pt-2 pb-6 space-y-2">
            <a href="#services" className="block px-4 py-3 text-slate-600 font-semibold rounded-xl hover:bg-slate-50">Services</a>
            <a href="#reviews" className="block px-4 py-3 text-slate-600 font-semibold rounded-xl hover:bg-slate-50">Reviews</a>
            <a href="#contact" className="block px-4 py-3 text-amber-600 font-bold rounded-xl bg-amber-50 mt-4 text-center">Get a Free Quote</a>
          </div>
        </motion.div>
      )}
    </nav>
  );
}

function Hero() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, 400]);
  const y2 = useTransform(scrollY, [0, 1000], [0, -200]);
  const opacity = useTransform(scrollY, [0, 600], [1, 0]);

  return (
    <section className="relative min-h-screen flex items-center pt-24 overflow-hidden bg-slate-900 [perspective:1000px]">
      <motion.div style={{ y: y1, opacity }} className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1508514177221-188b1c77eca2?q=80&w=2070&auto=format&fit=crop" 
          alt="Modern home with solar panels" 
          className="w-full h-full object-cover scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-slate-900/80 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/80 to-transparent"></div>
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 max-w-3xl">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white mb-8 shadow-2xl"
            >
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />)}
              </div>
              <span className="text-sm font-semibold tracking-wide">5.0 Rating from 153+ Reviews in Sydney</span>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
              className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.1] mb-8 tracking-tight"
            >
              Power Your Home with <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-600">Premium Solar</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="text-xl sm:text-2xl text-slate-300 mb-12 max-w-2xl leading-relaxed font-light"
            >
              Sydney's trusted experts in residential solar panel installation and complete roof restoration. We prepare your roof and install high-efficiency solar systems.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
              className="flex flex-col sm:flex-row gap-5"
            >
              <a href="#contact" className="inline-flex justify-center items-center gap-3 bg-amber-500 hover:bg-amber-600 text-slate-900 px-8 py-4 rounded-full font-bold text-lg transition-all shadow-xl shadow-amber-500/30 hover:-translate-y-1">
                Get Your Free Quote <ArrowRight className="w-6 h-6" />
              </a>
              <a href="tel:+61458820620" className="inline-flex justify-center items-center gap-3 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-full font-bold text-lg transition-all hover:-translate-y-1">
                <Phone className="w-6 h-6" /> 0458 820 620
              </a>
            </motion.div>
          </div>
          
          <motion.div 
            style={{ y: y2 }} 
            className="hidden lg:block lg:col-span-5"
          >
            <TiltCard className="w-full aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl border border-white/10 relative group">
              <img 
                src="https://images.unsplash.com/photo-1613665813446-82a78c468a1d?q=80&w=2058&auto=format&fit=crop" 
                alt="Solar panel installation" 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-slate-900/80 via-transparent to-amber-500/20"></div>
              
              {/* Floating elements for 3D depth */}
              <div className="absolute bottom-8 left-8 right-8 bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl transform translate-z-10 shadow-2xl">
                <div className="flex items-center gap-4 mb-2">
                  <div className="w-12 h-12 bg-amber-500 rounded-full flex items-center justify-center">
                    <Shield className="w-6 h-6 text-slate-900" />
                  </div>
                  <div>
                    <div className="text-white font-bold text-lg">25-Year Warranty</div>
                    <div className="text-slate-300 text-sm">On performance & product</div>
                  </div>
                </div>
              </div>
            </TiltCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Features() {
  const features = [
    {
      icon: <Sun className="w-8 h-8 text-amber-500" />,
      title: "Solar Installation",
      description: "High-efficiency residential solar panels designed to slash your energy bills and increase home value.",
      image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=2072&auto=format&fit=crop"
    },
    {
      icon: <Wrench className="w-8 h-8 text-amber-500" />,
      title: "Roof Restoration",
      description: "Complete roof preparation, repairing, and repointing before solar installation for maximum durability.",
      image: "https://images.unsplash.com/photo-1632759145351-1d592919f522?q=80&w=2070&auto=format&fit=crop"
    },
    {
      icon: <Shield className="w-8 h-8 text-amber-500" />,
      title: "Quality Guaranteed",
      description: "Compatible prices with excellent quality. Fully licensed and insured team with years of experience.",
      image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=2070&auto=format&fit=crop"
    }
  ];

  return (
    <section id="services" className="py-32 bg-slate-50 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -right-[10%] w-[50%] h-[50%] rounded-full bg-amber-500/5 blur-[120px]"></div>
        <div className="absolute top-[40%] -left-[10%] w-[40%] h-[40%] rounded-full bg-blue-500/5 blur-[120px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-100 text-amber-700 font-bold text-sm mb-6 uppercase tracking-wider"
          >
            Our Services
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6 tracking-tight"
          >
            Everything You Need for a <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-amber-600">Solar-Ready</span> Home
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl text-slate-600 leading-relaxed"
          >
            We don't just install solar panels; we ensure your roof is in perfect condition to support them for decades to come.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-3 gap-10">
          {features.map((feature, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: index * 0.2, ease: "easeOut" }}
              className="group [perspective:1000px]"
            >
              <div className="bg-white rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden transition-all duration-500 hover:-translate-y-4 hover:shadow-2xl hover:shadow-amber-500/10 h-full flex flex-col">
                <div className="h-64 overflow-hidden relative shrink-0">
                  <img 
                    src={feature.image} 
                    alt={feature.title} 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent"></div>
                  <div className="absolute bottom-6 left-6 w-16 h-16 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/30 shadow-lg transform transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6">
                    {feature.icon}
                  </div>
                </div>
                <div className="p-10 flex-grow flex flex-col">
                  <h3 className="text-2xl font-bold text-slate-900 mb-4">{feature.title}</h3>
                  <p className="text-slate-600 text-lg leading-relaxed flex-grow">{feature.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Reviews() {
  const reviews = [
    {
      name: "Miguel Valero",
      time: "2 months ago",
      text: "I chose Jassie and his team for a full roof restoration of my father's home in preparation for solar installation. They were very clear in terms of communication and sent us information and video of what they intended to do."
    },
    {
      name: "Simrjeet Singh",
      time: "4 months ago",
      text: "I recently engaged GN Roof Restoration for a full roof restoration. 5/5 stars. Excellent service and highly recommended for anyone looking to upgrade their home."
    },
    {
      name: "Jasse",
      time: "5 months ago",
      text: "I received a few quotes from different companies, but GN Roof Restoration gave me the best price with excellent quality. Jassi and his team were very friendly and professional. They did a fantastic job."
    }
  ];

  return (
    <section id="reviews" className="py-32 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-20 gap-10">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 text-slate-700 font-bold text-sm mb-6 uppercase tracking-wider"
            >
              Testimonials
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6 tracking-tight"
            >
              Trusted by Sydney Homeowners
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-xl text-slate-600 leading-relaxed"
            >
              Don't just take our word for it. See what our satisfied customers have to say about our solar and roofing services.
            </motion.p>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="flex items-center gap-6 bg-slate-50 p-8 rounded-[2rem] border border-slate-100 shadow-xl shadow-slate-200/50"
          >
            <div className="text-6xl font-black text-slate-900 tracking-tighter">5.0</div>
            <div>
              <div className="flex text-amber-400 mb-2 gap-1">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-6 h-6 fill-current" />)}
              </div>
              <div className="text-slate-600 font-medium">Based on 153 reviews</div>
              <div className="text-sm font-bold text-slate-900 mt-1">Google Reviews</div>
            </div>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="bg-slate-50 p-10 rounded-[2rem] border border-slate-100 relative group hover:bg-white hover:shadow-2xl hover:shadow-slate-200/50 transition-all duration-300"
            >
              <Quote className="absolute top-10 right-10 w-12 h-12 text-slate-200 group-hover:text-amber-100 transition-colors duration-300" />
              <div className="flex text-amber-400 mb-6 gap-1 relative z-10">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
              </div>
              <p className="text-slate-700 text-lg mb-8 leading-relaxed relative z-10">"{review.text}"</p>
              <div className="flex items-center gap-4 relative z-10">
                <div className="w-12 h-12 bg-gradient-to-br from-slate-200 to-slate-300 rounded-full flex items-center justify-center font-bold text-slate-600 text-xl shadow-inner">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <div className="font-bold text-slate-900 text-lg">{review.name}</div>
                  <div className="text-slate-500">{review.time}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ImageGallery() {
  const images = [
    "https://images.unsplash.com/photo-1508514177221-188b1c77eca2?q=80&w=2070&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1613665813446-82a78c468a1d?q=80&w=2058&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=2072&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1632759145351-1d592919f522?q=80&w=2070&auto=format&fit=crop"
  ];

  return (
    <section className="py-20 bg-slate-900 overflow-hidden">
      <div className="flex gap-6 px-6 animate-scroll">
        {[...images, ...images].map((img, i) => (
          <div key={i} className="w-[400px] h-[300px] shrink-0 rounded-3xl overflow-hidden relative group">
            <img src={img} alt="Gallery" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" referrerPolicy="no-referrer" />
            <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-transparent transition-colors duration-500"></div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="py-32 bg-slate-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute -top-40 -right-40 w-[800px] h-[800px] bg-amber-500 rounded-full blur-[150px]"></div>
        <div className="absolute -bottom-40 -left-40 w-[800px] h-[800px] bg-blue-600 rounded-full blur-[150px]"></div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white font-bold text-sm mb-6 uppercase tracking-wider"
            >
              Get Started
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 tracking-tight leading-tight"
            >
              Ready to Switch to <span className="text-amber-400">Solar?</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-xl text-slate-300 mb-12 leading-relaxed"
            >
              Get a free, no-obligation quote for your roof restoration and solar panel installation. Our experts will assess your home and provide the best solution.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="space-y-8"
            >
              <div className="flex items-center gap-6 bg-white/5 p-6 rounded-3xl border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors">
                <div className="w-16 h-16 bg-amber-500 rounded-2xl flex items-center justify-center shrink-0 shadow-lg shadow-amber-500/20">
                  <Phone className="w-8 h-8 text-slate-900" />
                </div>
                <div>
                  <div className="text-slate-400 font-medium mb-1 text-lg">Call Us 24/7</div>
                  <a href="tel:+61458820620" className="text-3xl font-bold text-white hover:text-amber-400 transition-colors">0458 820 620</a>
                </div>
              </div>
              
              <div className="flex items-center gap-6 bg-white/5 p-6 rounded-3xl border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors">
                <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center shrink-0">
                  <MapPin className="w-8 h-8 text-amber-400" />
                </div>
                <div>
                  <div className="text-slate-400 font-medium mb-1 text-lg">Location</div>
                  <div className="text-xl font-medium text-slate-200">12 Bedford Rd, Blacktown<br/>NSW 2148, Australia</div>
                </div>
              </div>
            </motion.div>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-white rounded-[2.5rem] p-10 shadow-2xl relative"
          >
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-amber-400 rounded-full blur-2xl opacity-50"></div>
            <h3 className="text-3xl font-bold text-slate-900 mb-8 relative z-10">Request a Free Quote</h3>
            <form className="space-y-6 relative z-10" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">First Name</label>
                  <input type="text" className="w-full px-5 py-4 rounded-2xl border-2 border-slate-100 focus:ring-0 focus:border-amber-500 outline-none transition-all text-slate-900 bg-slate-50 focus:bg-white text-lg" placeholder="John" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Last Name</label>
                  <input type="text" className="w-full px-5 py-4 rounded-2xl border-2 border-slate-100 focus:ring-0 focus:border-amber-500 outline-none transition-all text-slate-900 bg-slate-50 focus:bg-white text-lg" placeholder="Doe" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Phone Number</label>
                <input type="tel" className="w-full px-5 py-4 rounded-2xl border-2 border-slate-100 focus:ring-0 focus:border-amber-500 outline-none transition-all text-slate-900 bg-slate-50 focus:bg-white text-lg" placeholder="0400 000 000" />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Service Required</label>
                <select className="w-full px-5 py-4 rounded-2xl border-2 border-slate-100 focus:ring-0 focus:border-amber-500 outline-none transition-all text-slate-900 bg-slate-50 focus:bg-white text-lg appearance-none">
                  <option>Solar Panel Installation</option>
                  <option>Roof Restoration + Solar</option>
                  <option>Roof Restoration Only</option>
                  <option>Other</option>
                </select>
              </div>
              <button className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-lg py-5 rounded-2xl transition-all mt-4 shadow-xl shadow-slate-900/20 hover:-translate-y-1">
                Get My Free Quote
              </button>
              <p className="text-sm text-slate-500 text-center mt-6 font-medium">
                By submitting this form, you agree to our privacy policy.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 py-16 border-t border-slate-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-amber-500/20 rounded-lg flex items-center justify-center">
              <Sun className="text-amber-500 w-6 h-6" />
            </div>
            <span className="font-bold text-2xl text-white tracking-tight">GN Roof & Solar</span>
          </div>
          <div className="text-slate-500 font-medium text-center md:text-left">
            &copy; {new Date().getFullYear()} GN Roof Restoration Sydney Pty LTD. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans selection:bg-amber-500/30">
      <Navbar />
      <main>
        <Hero />
        <ImageGallery />
        <Features />
        <Reviews />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
