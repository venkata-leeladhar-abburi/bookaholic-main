"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { 
  ArrowRight, Menu, X, Star, CloudLightning, Smartphone, Infinity as InfinityIcon, Shield, ShieldCheck, Lock,
  ChevronLeft, ChevronRight, Heart, CloudDownload, RefreshCcw, CheckCircle2,
  Brain, Rocket, CircleDollarSign, Activity, Users, BookOpen, User,
  ShoppingCart, CreditCard, Plus, CheckCircle, Mail, Zap, Tag, Globe, MessageSquare, Check, Gift
} from "lucide-react";
import Image from "next/image";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

const fadeInUp = {
  initial: { opacity: 0, transform: "translateY(24px)" },
  whileInView: { opacity: 1, transform: "translateY(0)" },
  viewport: { once: true, margin: "-40px" },
  transition: { duration: 0.6, ease: EASE_OUT }
};

const staggerContainer = {
  initial: {},
  whileInView: {
    transition: {
      staggerChildren: 0.1
    }
  },
  viewport: { once: true }
};

function VideoHero() {
  return (
    <div className="relative min-h-screen overflow-hidden flex flex-col font-sans">
      {/* Fullscreen Video Background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4"
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/55 z-[1]" />

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500&display=swap');
        @keyframes fade-rise {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-rise          { animation: fade-rise 0.8s ease-out both; }
        .animate-fade-rise-delay    { animation: fade-rise 0.8s ease-out 0.2s both; }
        .animate-fade-rise-delay-2  { animation: fade-rise 0.8s ease-out 0.4s both; }
        .animate-fade-rise-delay-3  { animation: fade-rise 0.8s ease-out 0.6s both; }
        .liquid-glass {
          background: rgba(255,255,255,0.01);
          background-blend-mode: luminosity;
          backdrop-filter: blur(4px);
          -webkit-backdrop-filter: blur(4px);
          border: none;
          box-shadow: inset 0 1px 1px rgba(255,255,255,0.1);
          position: relative;
          overflow: hidden;
        }
        .liquid-glass::before {
          content: '';
          position: absolute;
          inset: 0;
          border-radius: inherit;
          padding: 1.4px;
          background: linear-gradient(180deg,
            rgba(255,255,255,0.45) 0%, rgba(255,255,255,0.15) 20%,
            rgba(255,255,255,0)   40%, rgba(255,255,255,0)   60%,
            rgba(255,255,255,0.15) 80%, rgba(255,255,255,0.45) 100%);
          -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
          pointer-events: none;
        }
      `}</style>

      {/* Top Ticker Banner */}
      <div className="relative z-30 bg-[#11100D] text-[#D4CDAC] text-[10px] sm:text-[12px] font-bold tracking-widest py-2 px-4 overflow-hidden flex whitespace-nowrap border-b border-white/10">
        <motion.div
          animate={{ x: [0, -1000] }}
          transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
          className="flex items-center gap-8"
        >
          {Array(3).fill(0).map((_, i) => (
            <React.Fragment key={i}>
              <span>INSTANT DOWNLOAD</span> <Star className="w-3 h-3 text-[#E86A33]" />
              <span>50,000+ READERS</span>  <Star className="w-3 h-3 text-[#E86A33]" />
              <span>4.9 RATED</span>         <Star className="w-3 h-3 text-[#E86A33]" />
              <span>30-DAY REFUND</span>     <Star className="w-3 h-3 text-[#E86A33]" />
              <span>RAZORPAY SECURED</span>  <Star className="w-3 h-3 text-[#E86A33]" />
              <span>MOBILE-FRIENDLY PDF</span><Star className="w-3 h-3 text-[#E86A33]" />
              <span>LIFETIME ACCESS</span>   <Star className="w-3 h-3 text-[#E86A33]" />
            </React.Fragment>
          ))}
        </motion.div>
      </div>

      {/* Navigation */}
      <nav className="relative z-20 px-6 md:px-8 py-6">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <span className="text-2xl font-serif font-bold text-white tracking-tight" style={{ fontFamily: "'Instrument Serif', serif" }}>
            Book<span className="text-[#E86A33]">aholic</span>
          </span>

          <div className="hidden md:flex items-center gap-8">
            {['BOOKS', 'FEATURED', 'ABOUT', 'FAQ'].map((link) => (
              <a key={link} href="#"
                className="text-[#EDE4D6]/70 hover:text-white transition-colors text-[13px] font-[600] tracking-widest uppercase">
                {link}
              </a>
            ))}
          </div>

          <a href="#"
            className="liquid-glass rounded-full px-6 py-2.5 text-sm text-white font-semibold tracking-wide hover:scale-[1.03] transition-transform cursor-pointer">
            Browse Books
          </a>
        </div>
      </nav>

      {/* Hero Content — centered */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-6 pt-16 pb-32">
        {/* Eyebrow label */}
        <div className="animate-fade-rise inline-block px-4 py-1 mb-8">
          <span className="font-serif italic text-[#EDE4D6]/75 text-lg md:text-xl tracking-wide"
                style={{ fontFamily: "'Instrument Serif', serif" }}>
            India's finest e-book collection
          </span>
          <svg className="w-full h-2 mt-1 text-[#E86A33]" viewBox="0 0 100 10" preserveAspectRatio="none">
            <path d="M0,5 Q50,0 100,5" stroke="currentColor" strokeWidth="2" fill="none" />
          </svg>
        </div>

        {/* H1 */}
        <h1
          className="animate-fade-rise text-[3.2rem] sm:text-[5rem] md:text-[6.5rem] font-normal leading-[0.95] tracking-[-2px] max-w-5xl text-white mb-8"
          style={{ fontFamily: "'Instrument Serif', serif" }}
        >
          Books for every kind of{" "}
          <span className="relative inline-block text-[#E86A33]">
            you.
            <svg className="absolute -inset-2 w-[calc(100%+16px)] h-[calc(100%+16px)] text-[#E86A33] opacity-80" viewBox="0 0 100 40" preserveAspectRatio="none">
              <path d="M5,20 C10,5 90,5 95,20 C100,35 10,35 5,20 Z" stroke="currentColor" strokeWidth="2" fill="none" strokeDasharray="5,5"/>
            </svg>
          </span>
        </h1>

        {/* Subtext */}
        <p className="animate-fade-rise-delay text-[#EDE4D6]/75 text-base sm:text-lg max-w-2xl leading-relaxed mb-12">
          From mindset to money, habits to happiness — handpicked e-books that speak to your journey. Read. Reflect. Grow.
        </p>

        {/* CTA Buttons */}
        <div className="animate-fade-rise-delay-2 flex flex-col sm:flex-row items-center gap-4 mb-16">
          <button className="bg-[#E86A33] rounded flex items-center gap-2 px-8 py-4 text-white hover:bg-[#C94E1B] transition-colors text-[14px] font-[700] tracking-widest uppercase shadow-lg shadow-[#E86A33]/30">
            BROWSE ALL BOOKS <ArrowRight className="w-4 h-4" />
          </button>
          <button className="liquid-glass rounded-full px-8 py-4 text-white text-[14px] font-[600] tracking-widest uppercase hover:scale-[1.03] transition-transform">
            READ FREE PREVIEW
          </button>
        </div>

        {/* Stats */}
        <div className="animate-fade-rise-delay-3 flex items-center gap-10 md:gap-16 border-t border-white/20 pt-8">
          <div>
            <div className="text-3xl md:text-4xl font-bold text-white mb-1">50K+</div>
            <div className="text-[11px] font-bold text-[#EDE4D6]/60 tracking-widest uppercase">Readers</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-bold text-white mb-1">120+</div>
            <div className="text-[11px] font-bold text-[#EDE4D6]/60 tracking-widest uppercase">E-Books</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-bold text-white mb-1 flex items-center">4.9 <Star className="w-5 h-5 ml-1 text-[#E8A93A] fill-[#E8A93A]" /></div>
            <div className="text-[11px] font-bold text-[#EDE4D6]/60 tracking-widest uppercase">Avg Rating</div>
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="relative z-10 flex flex-col items-center gap-2 pb-8"
      >
        <div className="flex items-center gap-2 text-[#EDE4D6]/65 font-serif italic text-sm">
          <svg className="w-5 h-5 animate-bounce" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 5v14M19 12l-7 7-7-7"/>
          </svg>
          Scroll to explore
        </div>
      </motion.div>
    </div>
  );
}

export default function BookaholicClone() {
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);

  const fadeIn = {
    initial: { opacity: 0, y: 24, scale: 0.96 },
    whileInView: { opacity: 1, y: 0, scale: 1 },
    viewport: { once: true, margin: "-40px" },
    transition: { 
      duration: 0.45, 
      ease: [0.23, 1, 0.32, 1] as const // --ease-out
    }
  };

  const staggerContainer = {
    initial: { opacity: 0 },
    whileInView: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.1
      }
    },
    viewport: { once: true }
  };

  const staggerItem = {
    initial: { opacity: 0, y: 16, scale: 0.97 },
    whileInView: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: {
        duration: 0.4,
        ease: [0.23, 1, 0.32, 1] as const
      }
    }
  };

  if (!mounted) {
    return (
      <div className="min-h-screen bg-[#F6F1E8] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-[#E86A33] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F6F1E8] text-[#1E1A17] font-sans overflow-x-hidden selection:bg-[#E86A33]/20" suppressHydrationWarning>
      <VideoHero />

      <main className="pt-0">
        
        {/* Features Tape UI Section */}
        <section className="relative z-30 flex justify-center px-6 lg:px-10 py-8 bg-[#EFE7DA]">
          <div className="flex flex-row items-center justify-center relative w-full max-w-[1320px] gap-6">

            {/* Main Notebook Paper Strip */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative flex-1 bg-[#FBF7F1] shadow-lg flex flex-col py-7 px-8 md:px-12 border border-stone-200/60"
              style={{
                backgroundImage: "repeating-linear-gradient(transparent, transparent 29px, rgba(180,140,90,0.13) 30px)",
                backgroundPosition: "0 14px",
                clipPath: "polygon(0% 0%, 100% 0%, 100% 92%, 99% 96%, 97% 94%, 95% 97%, 93% 94%, 91% 97%, 89% 94%, 87% 97%, 85% 94%, 83% 97%, 81% 94%, 79% 97%, 77% 94%, 75% 97%, 73% 94%, 71% 97%, 69% 94%, 67% 97%, 65% 94%, 63% 97%, 61% 94%, 59% 97%, 57% 94%, 55% 97%, 53% 94%, 51% 97%, 49% 94%, 47% 97%, 45% 94%, 43% 97%, 41% 94%, 39% 97%, 37% 94%, 35% 97%, 33% 94%, 31% 97%, 29% 94%, 27% 97%, 25% 94%, 23% 97%, 21% 94%, 19% 97%, 17% 94%, 15% 97%, 13% 94%, 11% 97%, 9% 94%, 7% 97%, 5% 94%, 3% 97%, 1% 94%, 0% 92%)"
              }}
            >
              {/* Tape — top left */}
              <div className="absolute -top-4 left-8 w-20 h-7 bg-[#CFC19D]/80 transform -rotate-6 shadow-sm z-20 border border-black/5" />

              {/* Title */}
              <div className="relative inline-block mb-6 self-start">
                <h2 className="text-[1.8rem] md:text-[2.1rem] font-bold italic text-[#1E1A17] tracking-tight leading-tight" style={{ fontFamily: "var(--font-display)" }}>
                  Read more, worry less.
                </h2>
                {/* Yellow squiggle underline */}
                <svg className="absolute -bottom-1 left-0 w-[102%] h-3 text-[#E8A93A]" viewBox="0 0 100 8" preserveAspectRatio="none">
                  <path d="M0,4 Q25,1 50,4 T100,4" stroke="currentColor" strokeWidth="3.5" fill="none" strokeLinecap="round"/>
                </svg>
              </div>

              {/* 5 Feature Icons Row */}
                <div className="flex flex-wrap md:flex-nowrap justify-between items-start gap-y-6 w-full px-0 md:px-4 divide-y md:divide-y-0 md:divide-x divide-stone-200/70">
                {[
                  { icon: <CloudDownload className="w-9 h-9 text-[#29B6D6] stroke-[1.4]" />, label: "Instant", sub: "Download" },
                  { icon: <Smartphone   className="w-9 h-9 text-[#F4845F] stroke-[1.4]" />, label: "Mobile",  sub: "Friendly PDF" },
                  { icon: <InfinityIcon className="w-9 h-9 text-[#66BB6A] stroke-[1.4]" />, label: "Lifetime", sub: "Access" },
                  { icon: <ShieldCheck  className="w-9 h-9 text-[#90A4AE] stroke-[1.4]" />, label: "30-Day",  sub: "Refund" },
                  { icon: <Lock         className="w-9 h-9 text-[#CE93D8] stroke-[1.4]" />, label: "Secure",  sub: "Checkout" },
                ].map((f, i) => (
                  <motion.div 
                    key={i} 
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + i * 0.06, duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
                    viewport={{ once: true }}
                    className="flex-1 flex flex-col items-center text-center py-3 md:py-0 px-3 group min-w-[80px] cursor-pointer"
                  >
                    <div className="mb-3 group-hover:scale-110 group-active:scale-95 transition-transform duration-200">{f.icon}</div>
                    <span className="text-[16px] font-bold text-[#1E1A17] leading-tight block">{f.label}</span>
                    <span className="text-[16px] font-bold text-[#1E1A17] leading-tight block">{f.sub}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Curved Arrow + Pink Sticky Note */}
            <div className="hidden lg:flex items-center gap-4 shrink-0">
              {/* Curved Arrow pointing left toward paper */}
              <svg className="w-14 h-14 text-[#6A5F54] opacity-70 transform scaleX-[-1]" viewBox="0 0 60 60" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M50 10 Q 30 10, 20 30 Q 10 48, 15 52" strokeLinecap="round" />
                <path d="M10 47 L 15 52 L 20 46" strokeLinecap="round" strokeLinejoin="round" />
              </svg>

              {/* Pink Sticky Note */}
              <div className="w-[155px] h-[155px] bg-[#F6C7D7] shadow-lg transform -rotate-3 p-5 flex flex-col justify-center text-left relative border border-black/5">
                {/* Tape strip at top */}
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-14 h-5 bg-[#E2A6BB]/70 transform rotate-1 z-20 shadow-sm border border-black/5" />

                {/* Crown doodle */}
                <svg className="absolute top-2 right-3 w-6 h-6 text-[#1E1A17] opacity-70 transform rotate-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 17l3-8 3.5 5L12 6l2.5 8L18 9l3 8H3z" />
                </svg>

                <span className="font-serif italic text-[#C2185B] text-[26px] font-bold leading-tight z-10">
                  Buy once,<br/>yours<br/>forever!
                </span>

                {/* Smiley */}
                <svg className="absolute bottom-3 right-4 w-6 h-6 text-[#1E1A17] opacity-70" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M9 9h.01M15 9h.01" strokeLinecap="round" />
                  <path d="M9 14s1 2 3 2 3-2 3-2" strokeLinecap="round" />
                </svg>

                {/* Small star doodle */}
                <svg className="absolute top-5 right-4 w-3 h-3 text-[#1E1A17] opacity-60" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z"/>
                </svg>
              </div>
            </div>

          </div>
        </section>

        {/* Popular Picks Section */}
        <section className="py-14 px-6 lg:px-10 bg-[#F6F1E8]">
          <div className="max-w-[1320px] mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6 relative">
              <div className="relative">
                <h2 className="text-[2.4rem] md:text-[3rem] font-bold text-[#1E1A17] mb-2 relative inline-block" style={{ fontFamily: "var(--font-display)" }}>
                  Popular Picks
                  {/* Scribble line under heading */}
                  <svg className="absolute -bottom-2 left-0 w-full h-3 text-[#E8A93A] opacity-60" viewBox="0 0 100 10" preserveAspectRatio="none">
                    <path d="M0,5 Q50,0 100,5" stroke="currentColor" strokeWidth="2" fill="none" />
                  </svg>
                </h2>
                <p className="text-[#1E1A17] text-[18px] font-medium leading-relaxed mt-4">Reader favourites<br/>you'll love.</p>
                
                {/* Arrow doodle to books */}
                <svg className="absolute -right-16 top-6 w-16 h-16 text-[#6A5F54] hidden md:block opacity-60 transform rotate-[15deg]" fill="none" viewBox="0 0 50 50" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 10 Q40 10, 40 40 M40 40 L35 30 M40 40 L45 35" />
                </svg>
              </div>
              <a href="#" className="text-[#E86A33] font-bold text-[13px] tracking-widest uppercase hover:underline flex items-center">
                VIEW ALL BOOKS <ArrowRight className="w-4 h-4 ml-1" />
              </a>
            </div>

            <div className="relative">
              <button className="absolute left-0 md:-left-12 top-1/2 -translate-y-1/2 w-10 h-10 bg-[#FFFDF8] shadow-md paper-texture rounded-full flex items-center justify-center z-20 hover:bg-stone-50 border border-stone-100 transition-all hover:scale-110">
                <ChevronLeft className="w-6 h-6 text-[#6A5F54]" />
              </button>
              
            <motion.div 
              variants={staggerContainer}
              initial="initial"
              whileInView="whileInView"
              viewport={{ once: true, margin: "-60px" }}
              className="flex overflow-x-auto gap-8 pb-12 snap-x snap-mandatory hide-scrollbar pt-8 px-4"
            >
                {[
                  { title: "IKIGAI", author: "Héctor García", price: "149", oldPrice: "399", rating: "4.8", tag: "BESTSELLER", tagColor: "bg-[#8BC34A]", cover: "bg-[#FFE082]" },
                  { title: "DO EPIC SHIT", author: "Ankur Warikoo", price: "129", oldPrice: "249", rating: "4.9", tag: "MUST READ", tagColor: "bg-[#FF5252]", cover: "bg-[#263238]", text: "text-white" },
                  { title: "The Courage to be Disliked", author: "Ichiro Kishimi", price: "139", oldPrice: "269", rating: "4.8", tag: "TOP RATED", tagColor: "bg-[#42A5F5]", cover: "bg-[#FFF8E1]" },
                  { title: "WHO MOVED MY CHEESE?", author: "Dr. Spencer Johnson", price: "99", oldPrice: "299", rating: "4.7", tag: "TRENDING", tagColor: "bg-[#E8A93A]", cover: "bg-[#00897B]", text: "text-white" },
                  { title: "THE 4-HOUR WORK WEEK", author: "Timothy Ferriss", price: "99", oldPrice: "399", rating: "4.8", tag: "HIDDEN GEM", tagColor: "bg-[#AB47BC]", cover: "bg-[#FF9800]" },
                ].map((book, i) => (
                  <motion.div 
                    key={i} 
                    variants={staggerItem}
                    whileHover={{ rotate: 0, scale: 1.04, zIndex: 20, boxShadow: '0 20px 40px rgba(0,0,0,0.15)' }}
                    whileTap={{ scale: 0.98 }}
                    className="min-w-[240px] w-[240px] snap-center relative bg-[#FFFDF8] shadow-md paper-texture rounded-sm p-5 pt-8 border border-stone-100 transition-all cursor-pointer"
                    style={{ rotate: `${[2.5, -2, 1.5, -2.5, 2][i % 5]}deg` }}
                  >
                    <div className={`absolute -top-3 left-4 px-2 py-1 text-[11px] font-bold text-white tracking-widest ${book.tagColor} shadow-md z-20`}>
                      {book.tag}
                    </div>
                    {/* Book Cover Mockup */}
                    <div className={`w-full h-64 ${book.cover} mb-5 flex flex-col items-center justify-center p-5 text-center shadow-inner rounded-sm ${book.text || 'text-[#1E1A17]'} relative overflow-hidden group`}>
                      {/* Spine shading */}
                      <div className="absolute left-0 top-0 bottom-0 w-3 bg-black/10 z-10" />
                      {/* Page edges effect */}
                      <div className="absolute right-0 top-0 bottom-0 w-1 bg-[#FFFDF8]/20 z-10" />
                      
                      <h3 className="font-bold text-[22px] leading-tight mb-3 uppercase tracking-tight group-hover:scale-105 transition-transform">{book.title}</h3>
                      <p className="text-[12px] font-bold opacity-80 tracking-widest uppercase">{book.author}</p>
                      
                      {/* Gloss effect */}
                      <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent opacity-50" />
                    </div>
                    
                    <h4 className="font-bold text-[17px] mb-2 line-clamp-1 text-[#1E1A17]">{book.title}</h4>
                    <div className="flex items-center gap-2 mb-3">
                      <div className="flex">
                        {[...Array(5)].map((_, j) => (
                          <Star key={j} className={`w-3.5 h-3.5 ${j < Math.floor(parseFloat(book.rating)) ? 'text-[#E8A93A] fill-[#E8A93A]' : 'text-stone-200'}`} />
                        ))}
                      </div>
                      <span className="text-[16px] font-bold text-[#6A5F54]">{book.rating}</span>
                    </div>
                    <div className="flex items-baseline gap-2">
                      <span className="font-bold text-3xl text-[#1E1A17] tracking-tight">₹{book.price}</span>
                      <span className="text-[16px] text-stone-400 line-through font-medium">₹{book.oldPrice}</span>
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              <button className="absolute right-0 md:-right-12 top-1/2 -translate-y-1/2 w-10 h-10 bg-[#FFFDF8] shadow-md paper-texture rounded-full flex items-center justify-center z-20 hover:bg-stone-50 border border-stone-100 transition-all hover:scale-110">
                <ChevronRight className="w-6 h-6 text-[#6A5F54]" />
              </button>
            </div>
            
            {/* Pagination dots */}
            <div className="flex justify-center gap-3 mt-4">
              <div className="w-8 h-2 rounded-full bg-[#E86A33] shadow-sm" />
              <div className="w-2 h-2 rounded-full bg-stone-300" />
              <div className="w-2 h-2 rounded-full bg-stone-300" />
            </div>
          </div>
        </section>

        {/* Find your vibe Section */}
        <section className="py-14 px-6 lg:px-10 bg-[#FBF7F1] relative overflow-hidden flex justify-center">
          <div className="max-w-[1320px] w-full flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-16 relative">
            
            {/* Grid Paper Text Box */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-[#FFFDF8] p-10 md:p-14 shadow-xl transform -rotate-1 relative max-w-md w-full border border-stone-200"
              style={{ 
                backgroundImage: `
                  linear-gradient(to right, #F0F0F0 1px, transparent 1px),
                  linear-gradient(to bottom, #F0F0F0 1px, transparent 1px)
                `,
                backgroundSize: '25px 25px'
              }}
            >
              {/* Tape at top left */}
              <div className="absolute -top-4 -left-6 w-24 h-8 bg-[#E0D5C1]/90 transform -rotate-12 shadow-sm z-20 border border-black/5" />
              
              <h2 className="text-[2.6rem] md:text-[3.2rem] font-bold text-[#1E1A17] leading-[1.1] mb-6 tracking-tight" style={{ fontFamily: "var(--font-display)" }}>
                Find your <span className="relative inline-block">
                  <span className="relative z-10 px-1">vibe,</span>
                  <div className="absolute inset-0 bg-[#FFD6E8] rounded-full transform rotate-1 scale-110 z-0" />
                </span><br/>
                we've got the book.
              </h2>
              <p className="text-[1.4rem] text-[#6A5F54] font-serif mb-12 leading-relaxed">Pick a mood. Discover the<br/>perfect read.</p>
              
              {/* Hand-drawn Smiley */}
              <div className="absolute bottom-8 right-10 w-12 h-12 transform rotate-6 flex items-center justify-center">
                <svg className="w-full h-full text-[#1E1A17] opacity-80" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="4">
                  <circle cx="50" cy="50" r="40" />
                  <circle cx="35" cy="40" r="4" fill="currentColor" />
                  <circle cx="65" cy="40" r="4" fill="currentColor" />
                  <path d="M30 60 Q50 80 70 60" strokeLinecap="round" />
                </svg>
              </div>
            </motion.div>

            {/* Double-ended Arrow Doodle */}
            <div className="hidden lg:block absolute left-[38%] top-1/2 -translate-y-1/2 z-20 pointer-events-none transform -translate-x-1/2 opacity-70">
               <svg className="w-16 h-12 text-[#6A5F54]" viewBox="0 0 100 60" fill="none" stroke="currentColor" strokeWidth="2.5">
                 <path d="M15 25 Q 50 10, 85 45" strokeLinecap="round" />
                 <path d="M15 25 L 25 22 M 15 25 L 18 35" strokeLinecap="round" strokeLinejoin="round" />
                 <path d="M85 45 L 75 48 M 85 45 L 82 35" strokeLinecap="round" strokeLinejoin="round" />
               </svg>
            </div>

            {/* Sticky Note Cards Grid - 3 per row */}
            <motion.div 
              variants={staggerContainer}
              initial="initial"
              whileInView="whileInView"
              viewport={{ once: true }}
              className="grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-8 relative z-10 max-w-3xl"
            >
              {[
                { title: "Mindset", icon: <Brain className="w-10 h-10 mb-3 text-[#1E1A17] stroke-[1.5]" />, color: "bg-[#F6E39A]", pin: "bg-[#F59E0B]", rotate: "-rotate-2" },
                { title: "Productivity", icon: <Rocket className="w-10 h-10 mb-3 text-[#1E1A17] stroke-[1.5]" />, color: "bg-[#F6C7D7]", pin: "bg-[#EC4899]", rotate: "rotate-3" },
                { title: "Money", icon: <CircleDollarSign className="w-10 h-10 mb-3 text-[#1E1A17] stroke-[1.5]" />, color: "bg-[#DCEDC8]", pin: "bg-[#8BC34A]", rotate: "-rotate-1" },
                { title: "Health", icon: <Heart className="w-10 h-10 mb-3 text-[#1E1A17] stroke-[1.5]" />, color: "bg-[#CFE5F6]", pin: "bg-[#3B82F6]", rotate: "rotate-2" },
                { title: "Relationships", icon: <Users className="w-10 h-10 mb-3 text-[#1E1A17] stroke-[1.5]" />, color: "bg-[#E1BEE7]", pin: "bg-[#A855F7]", rotate: "-rotate-3" },
                { title: "Stories", icon: <BookOpen className="w-10 h-10 mb-3 text-[#1E1A17] stroke-[1.5]" />, color: "bg-[#FFE0B2]", pin: "bg-[#F97316]", rotate: "rotate-1" },
              ].map((cat, i) => (
                <motion.button
                  key={i}
                  variants={staggerItem}
                  whileHover={{ scale: 1.05, rotate: 0, zIndex: 20 }}
                  whileTap={{ scale: 0.97 }}
                  className={`w-36 h-36 md:w-40 md:h-40 ${cat.color} ${cat.rotate} shadow-lg flex flex-col items-center justify-center p-4 hover:shadow-2xl transition-all border border-black/5 relative group`}
                >
                  {/* Push Pin */}
                  <div className={`w-3.5 h-3.5 rounded-full ${cat.pin} absolute top-3 shadow-md border border-black/10`} 
                       style={{ boxShadow: 'inset -2px -2px 4px rgba(0,0,0,0.2), 2px 2px 4px rgba(0,0,0,0.1)' }} />
                  
                  <div className="group-hover:scale-110 transition-transform duration-300">{cat.icon}</div>
                  <span className="font-serif italic text-[#1E1A17] text-[21px] font-bold tracking-tight mt-2">{cat.title}</span>
                </motion.button>
              ))}
            </motion.div>

            {/* Star Doodles on far right */}
            <div className="hidden xl:block absolute right-[2%] top-1/2 -translate-y-1/2 space-y-12 opacity-40">
               <Star className="w-6 h-6 text-[#1E1A17] transform rotate-12" />
               <Star className="w-8 h-8 text-[#1E1A17] transform -rotate-12 ml-8" />
               <Star className="w-5 h-5 text-[#1E1A17] transform rotate-45" />
            </div>

          </div>
        </section>

        {/* Loved by thousands Section */}
        <section className="py-14 px-6 lg:px-10 bg-[#EFE7DA] relative flex flex-col items-center overflow-visible">
          {/* Main Yellow Torn Banner */}
          <div 
            className="max-w-[1320px] w-full bg-[#F6E39A] p-10 md:p-16 relative shadow-xl flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-8"
            style={{ 
              clipPath: "polygon(0% 2%, 2% 0%, 5% 1%, 8% 0%, 11% 2%, 14% 0%, 17% 1%, 20% 0%, 23% 2%, 26% 0%, 29% 1%, 32% 0%, 35% 2%, 38% 0%, 41% 1%, 44% 0%, 47% 2%, 50% 0%, 53% 1%, 56% 0%, 59% 2%, 62% 0%, 65% 1%, 68% 0%, 71% 2%, 74% 0%, 77% 1%, 80% 0%, 83% 2%, 86% 0%, 89% 1%, 92% 0%, 95% 2%, 98% 0%, 100% 2%, 100% 98%, 98% 100%, 95% 99%, 92% 100%, 89% 98%, 86% 100%, 83% 99%, 80% 100%, 77% 98%, 74% 100%, 71% 99%, 68% 100%, 65% 98%, 62% 100%, 59% 99%, 56% 100%, 53% 98%, 50% 100%, 47% 99%, 44% 100%, 41% 98%, 38% 100%, 35% 99%, 32% 100%, 29% 98%, 26% 100%, 23% 99%, 20% 100%, 17% 98%, 14% 100%, 11% 99%, 8% 100%, 5% 98%, 2% 100%, 0% 98%)"
            }}
          >
            {/* Left side: Text */}
            <div className="lg:w-1/3 text-left relative z-10">
              <h2 className="text-[2.8rem] md:text-[3.2rem] font-serif font-bold text-[#1E1A17] leading-[1.1] mb-6 relative inline-block">
                Loved by thousands<br/>of <span className="relative inline-block">
                  bookaholics!
                  <svg className="absolute -bottom-2 left-0 w-full h-3 text-[#E86A33]" viewBox="0 0 100 10" preserveAspectRatio="none">
                    <path d="M0,5 Q50,2 100,5" stroke="currentColor" strokeWidth="6" fill="none" strokeLinecap="round" />
                  </svg>
                </span>
                {/* Heart Doodle */}
                <svg className="absolute -right-12 top-6 w-12 h-12 text-[#E86A33] transform rotate-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </h2>
              <div className="space-y-1 mt-4">
                <p className="text-[#1E1A17] text-[1.1rem] font-medium">Real readers. Real reviews.</p>
                <p className="text-[#1E1A17] text-[1.1rem] font-medium">Real impact.</p>
              </div>
            </div>

            {/* Right side: 4 Polaroid cards in a row */}
            <motion.div 
              variants={staggerContainer}
              initial="initial"
              whileInView="whileInView"
              viewport={{ once: true, margin: "-100px" }}
              className="lg:w-2/3 flex flex-wrap lg:flex-nowrap justify-center gap-6 md:gap-4 lg:gap-3"
            >
              {[
                { name: "Rohit", quote: "The best collection I've ever found!", rotate: "-rotate-2" },
                { name: "Priya", quote: "Simple, insightful & super useful.", rotate: "rotate-1" },
                { name: "Arjun", quote: "Helped me level up in every area.", rotate: "-rotate-1" },
                { name: "Sneha", quote: "I read more in this year than ever!", rotate: "rotate-2" },
              ].map((review, i) => (
                <motion.div 
                  key={i} 
                  variants={staggerItem}
                  whileHover={{ y: -10, rotate: 0, zIndex: 20, scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  className={`bg-[#FFFDF8] p-3 pb-6 shadow-xl relative transform ${review.rotate} border border-black/5 flex flex-col transition-all w-[180px] md:w-[190px] shrink-0 cursor-pointer group`}
                >
                  {/* Tape top center */}
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-12 h-6 bg-[#E8E0CE]/80 transform rotate-2 shadow-sm z-20 border border-black/5" />
                  
                  {/* Image Placeholder */}
                  <div className="w-full aspect-square bg-stone-100 mb-4 overflow-hidden relative">
                    <Image 
                      src={`/images/reader-${i+1}.png`} 
                      alt={review.name} 
                      fill 
                      className="object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-300"
                    />
                  </div>
                  
                  {/* Stars */}
                  <div className="flex gap-0.5 justify-center mb-3">
                    {[...Array(5)].map((_, j) => (
                      <Star key={j} className="w-3.5 h-3.5 text-[#E8A93A] fill-[#E8A93A]" />
                    ))}
                  </div>
                  
                  {/* Quote */}
                  <p className="font-serif italic text-[#1E1A17] text-[16px] leading-snug text-center px-1 font-bold">
                    "{review.quote}"
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
          {/* Bottom view all reviews link */}
          <div className="mt-12 z-10">
            <a href="#" className="text-[#E86A33] font-bold text-[13px] tracking-widest uppercase hover:underline flex items-center">
              VIEW ALL REVIEWS <ArrowRight className="w-4 h-4 ml-1" />
            </a>
          </div>
        </section>

        
        {/* How it works Section */}
        <section className="py-14 px-6 lg:px-10 bg-[#F6F1E8] relative overflow-hidden flex justify-center">
          <div className="max-w-[1320px] w-full flex flex-col lg:flex-row items-center gap-12 lg:gap-16 relative">
            
            {/* Background Doodles */}
            <Star className="absolute left-4 bottom-20 w-8 h-8 text-[#1E1A17] opacity-20 transform -rotate-12" />
            <Star className="absolute right-10 top-10 w-10 h-10 text-[#1E1A17] opacity-20 transform rotate-12" />
            
            {/* Paper Plane Doodle */}
            <div className="absolute right-10 bottom-10 opacity-30">
               <svg className="w-16 h-16 text-[#1E1A17]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                 <path strokeLinecap="round" strokeLinejoin="round" d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
               </svg>
            </div>

            {/* Dashed Arrow Doodle */}
            <div className="absolute right-4 top-1/3 opacity-20">
               <svg className="w-16 h-24 text-[#1E1A17]" viewBox="0 0 100 150" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 6">
                 <path d="M20 130 Q 80 100, 50 20" strokeLinecap="round" />
                 <path d="M40 30 L 50 20 L 60 30" strokeDasharray="none" strokeLinecap="round" strokeLinejoin="round" />
               </svg>
            </div>

            {/* Left Box: Blue Notebook Paper */}
            <div className="w-full lg:w-[340px] bg-[#CFE5F6] p-10 md:p-12 shadow-xl relative transform -rotate-1 border border-blue-200/50 min-h-[400px] flex flex-col">
              {/* Paper Clip */}
              <div className="absolute -top-4 right-8 w-8 h-20 border-[3px] border-stone-500 rounded-full bg-transparent z-20 opacity-80" />
              <div className="absolute -top-2 right-10 w-3 h-14 border-[3px] border-stone-500 rounded-full bg-transparent z-20 opacity-80" />
              
              {/* Notebook Torn Edge with Holes */}
              <div className="absolute left-0 top-0 bottom-0 w-8 flex flex-col justify-around py-6 z-10">
                {[...Array(10)].map((_, i) => (
                  <div key={i} className="w-5 h-5 rounded-full bg-[#F6F1E8] shadow-inner border border-blue-200/50 -ml-3" />
                ))}
              </div>
              <div className="absolute left-4 top-0 bottom-0 w-px bg-blue-200/50" />
              
              <div className="pl-6 pt-4 relative flex-1 flex flex-col">
                <div className="relative inline-block mb-8">
                  <h2 className="text-[2.8rem] font-bold italic text-[#1E1A17] leading-tight font-bold">
                    How it works?
                  </h2>
                  {/* Double Orange Underline */}
                  <svg className="absolute -bottom-2 left-0 w-full h-4 text-[#E86A33]" viewBox="0 0 100 10" preserveAspectRatio="none">
                    <path d="M0,5 Q50,0 100,5 M0,10 Q50,5 100,10" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" />
                  </svg>
                  {/* Small Star Doodle */}
                  <Star className="absolute -right-8 top-0 w-6 h-6 text-[#1E1A17] opacity-60 transform rotate-12" />
                </div>

                <p className="text-[#1E1A17] text-[21px] font-semibold leading-relaxed mb-8 max-w-[220px]">
                  Smart, simple & instant. Get your next read in just 4 easy steps.
                </p>

                {/* Smiley Face */}
                <div className="mt-auto self-end mr-4 mb-4">
                  <svg className="w-14 h-14 text-[#1E1A17] opacity-80" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="4">
                    <circle cx="50" cy="50" r="40" />
                    <circle cx="35" cy="40" r="4" fill="currentColor" />
                    <circle cx="65" cy="40" r="4" fill="currentColor" />
                    <path d="M30 65 Q 50 85, 70 65" strokeLinecap="round" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Right: 4 Steps */}
            <motion.div 
              variants={staggerContainer}
              initial="initial"
              whileInView="whileInView"
              viewport={{ once: true }}
              className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-3"
            >
              {[
                { step: "01", icon: <ShoppingCart className="w-12 h-12 mb-4 text-[#1E1A17] stroke-[1.2]" />, title: "Choose\nyour book", desc: "Pick from 120+ handpicked e-books.", deg: 2 },
                { step: "02", icon: <CreditCard className="w-12 h-12 mb-4 text-[#1E1A17] stroke-[1.2]" />, title: "Secure\ncheckout", desc: "Safe payments via Razorpay.", deg: -1.5 },
                { step: "03", icon: <CloudDownload className="w-12 h-12 mb-4 text-[#1E1A17] stroke-[1.2]" />, title: "Instant\ndownload", desc: "Get your PDF instantly after purchase.", deg: 1.5 },
                { step: "04", icon: <BookOpen className="w-12 h-12 mb-4 text-[#1E1A17] stroke-[1.2]" />, title: "Read &\ngrow", desc: "Learn, implement & level up!", deg: -2 }
              ].map((item, i) => (
                <motion.div 
                  key={i} 
                  variants={staggerItem}
                  whileHover={{ rotate: 0, y: -10, zIndex: 10, scale: 1.04, boxShadow: '0 20px 40px rgba(0,0,0,0.15)' }}
                  whileTap={{ scale: 0.98 }}
                  className={`bg-[#FFFDF8] p-6 pt-10 shadow-xl paper-texture relative flex flex-col items-center text-center transition-all border border-stone-100 min-h-[300px] cursor-pointer group`}
                  style={{ 
                    rotate: `${item.deg}deg`,
                    clipPath: "polygon(0% 0%, 100% 0%, 100% 96%, 98% 100%, 95% 97%, 92% 100%, 89% 97%, 86% 100%, 83% 97%, 80% 100%, 77% 97%, 74% 100%, 71% 97%, 68% 100%, 65% 97%, 62% 100%, 59% 97%, 56% 100%, 53% 97%, 50% 100%, 47% 97%, 44% 100%, 41% 97%, 38% 100%, 35% 97%, 32% 100%, 29% 97%, 26% 100%, 23% 97%, 20% 100%, 17% 97%, 14% 100%, 11% 97%, 8% 100%, 5% 97%, 2% 100%, 0% 96%)"
                  }}
                >
                  {/* Tape */}
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-12 h-6 bg-[#E0D5C1]/90 transform -rotate-1 shadow-sm z-20 border border-black/5" />
                  
                  {/* Step Number Badge */}
                  <div className="absolute top-6 left-6 w-8 h-8 bg-[#E86A33] text-white rounded-full flex items-center justify-center font-bold text-[13px] shadow-md z-10">
                    {item.step}
                  </div>
                  
                  <div className="mb-4 group-hover:scale-110 group-active:scale-90 transition-transform duration-200">{item.icon}</div>
                  <h3 className="font-serif font-bold text-[25px] leading-[1.1] mb-4 whitespace-pre-line text-[#1E1A17]">{item.title}</h3>
                  <p className="text-[17px] text-[#6A5F54] font-medium px-1 leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Featured Pick Section */}
        <section className="py-14 px-6 lg:px-10 bg-[#FBF7F1] flex justify-center">
          <div className="max-w-[1320px] w-full bg-[#FFFDF8] p-10 md:p-16 paper-texture lg:p-20 relative shadow-2xl transform -rotate-1 border border-stone-200"
               style={{ 
                 backgroundImage: "url('data:image/svg+xml,%3Csvg width=\"20\" height=\"20\" viewBox=\"0 0 20 20\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cg fill=\"%23000000\" fill-opacity=\"0.02\" fill-rule=\"evenodd\"%3E%3Ccircle cx=\"3\" cy=\"3\" r=\"3\"/%3E%3Cg/%3E%3C/g%3E%3C/svg%3E')" 
               }}>
            
            {/* Corner Tapes */}
            <div className="absolute -top-4 -left-4 w-16 h-6 bg-[#E8E0CE] transform -rotate-[30deg] shadow-sm z-20 border border-black/5" />
            <div className="absolute -bottom-4 -right-4 w-16 h-6 bg-[#E8E0CE] transform -rotate-[30deg] shadow-sm z-20 border border-black/5" />
            <div className="absolute -top-4 -right-4 w-16 h-6 bg-[#E8E0CE] transform rotate-[30deg] shadow-sm z-20 border border-black/5" />
            <div className="absolute -bottom-4 -left-4 w-16 h-6 bg-[#E8E0CE] transform rotate-[30deg] shadow-sm z-20 border border-black/5" />

            <div className="flex flex-col lg:flex-row items-center lg:items-start justify-between gap-12 lg:gap-16 relative z-10">
              
              {/* Left Column: Book & Tags */}
              <div className="relative w-full max-w-[280px] lg:max-w-[320px] shrink-0">
                {/* Green Tag */}
                <div className="absolute -top-12 -left-4 bg-[#7CB342] text-white text-[12px] font-bold tracking-widest uppercase px-4 py-2 transform -rotate-6 shadow-md z-30 rounded-sm flex items-center gap-1 border border-black/5">
                  FEATURED BOOK <Heart className="w-4 h-4 text-[#FFF59D] fill-[#FFF59D] stroke-[#FFF59D]" />
                </div>
                {/* Arrow from Tag to Book */}
                <svg className="absolute -top-2 left-32 w-12 h-12 text-[#6A5F54] transform rotate-12 z-20" fill="none" viewBox="0 0 50 50" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 10 Q 30 20, 40 40 M 30 35 L 40 40 L 45 30" />
                </svg>
                
                {/* Book Mockup */}
                <div className="w-full aspect-[2/3] bg-[#FFFDF8] shadow-[0_20px_50px_rgba(0,0,0,0.2)] relative overflow-hidden flex flex-col p-8 pt-12 text-center text-[#1E1A17] rounded-r-md border-y border-r border-black/10 transform rotate-2">
                  <div className="absolute left-0 top-0 bottom-0 w-6 bg-gradient-to-r from-stone-300 to-white z-10 border-r border-black/5" />
                  
                  <span className="font-serif italic text-lg mb-1 text-[#6A5F54] font-bold relative z-20">The</span>
                  <h3 className="font-serif text-[2.8rem] leading-[0.9] mb-6 tracking-tighter font-bold relative z-20">Psychology<br/>of Money</h3>
                  
                  {/* Brain illustration placeholder */}
                  <div className="flex-1 flex justify-center items-center opacity-80 group-hover:scale-110 transition-transform relative z-20">
                    <Brain className="w-32 h-32 stroke-[1.5] text-[#1E1A17]" />
                  </div>
                  
                  <div className="text-[9px] uppercase tracking-[0.15em] text-[#6A5F54] mt-6 px-2 leading-relaxed font-bold relative z-20">
                    TIMELESS LESSONS ON WEALTH, GREED, AND HAPPINESS
                  </div>
                  <div className="font-bold tracking-[0.1em] uppercase mt-6 text-sm relative z-20">
                    MORGAN HOUSEL
                  </div>
                </div>

                {/* Pink Sticky Note */}
                <div className="absolute -bottom-12 -left-12 bg-[#FFD6E8] w-44 h-44 p-6 transform -rotate-6 shadow-xl flex flex-col items-center justify-center text-center z-40 border border-black/5 transition-all hover:scale-105">
                   <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-8 h-4 bg-[#F48FB1]/80 transform rotate-2 shadow-sm z-20 border border-black/10" />
                   <span className="font-serif italic text-[22px] leading-[1.1] text-[#1E1A17] font-bold">One of our<br/>all-time<br/>favourites!</span>
                   
                   {/* Plus Star Doodle */}
                   <svg className="absolute bottom-6 left-6 w-4 h-4 text-[#E86A33]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 2v20M2 12h20" strokeLinecap="round" />
                   </svg>
                   <div className="mt-4 w-8 h-8 rounded-full border-2 border-stone-800 flex items-center justify-center">
                     <svg className="w-5 h-5 text-[#1E1A17]" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="4">
                       <circle cx="35" cy="40" r="4" fill="currentColor" />
                       <circle cx="65" cy="40" r="4" fill="currentColor" />
                       <path d="M30 60 Q50 80 70 60" strokeLinecap="round" />
                     </svg>
                   </div>
                </div>
              </div>

              {/* Middle Column: Description */}
              <div className="flex-1 mt-8 lg:mt-0 relative">
                {/* Crown Doodle */}
                <svg className="absolute -top-10 right-0 w-12 h-12 text-[#1E1A17] transform rotate-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M2 20h20M5 20l-2-12 5 4 4-8 4 8 5-4-2 12" strokeLinecap="round" strokeLinejoin="round" />
                </svg>

                <div className="inline-block bg-[#FFE082] px-4 py-1 text-[14px] font-bold text-[#1E1A17] mb-6 relative">
                  Featured Pick
                </div>
                
                <h2 className="text-[3rem] md:text-[3.5rem] font-serif font-bold text-[#1E1A17] leading-[1.1] mb-8 relative inline-block">
                  The Psychology of Money
                  {/* Pink Double Underline */}
                  <svg className="absolute -bottom-4 left-0 w-[105%] h-6 text-[#FF80AB]" viewBox="0 0 100 15" preserveAspectRatio="none">
                    <path d="M0,5 Q50,2 100,6 M5,12 Q50,9 95,12" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                  </svg>
                  {/* Star Doodle */}
                  <svg className="absolute -top-6 -right-12 w-8 h-8 text-[#6A5F54]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                </h2>
                
                <p className="text-[#1E1A17] text-[18px] font-medium leading-relaxed mb-10 max-w-md">
                  Timeless lessons on wealth, greed & happiness.<br/>Learn how money works in real life.
                </p>

                <motion.ul 
                  variants={staggerContainer}
                  initial="initial"
                  whileInView="whileInView"
                  viewport={{ once: true }}
                  className="space-y-4"
                >
                  {[
                    "Understand how money really works",
                    "Make smarter financial decisions",
                    "Build wealth & freedom over time",
                    "Perfect for beginners & pros"
                  ].map((item, i) => (
                    <motion.li 
                      key={i} 
                      variants={staggerItem}
                      className="flex items-center gap-3 group cursor-default"
                    >
                      <div className="w-5 h-5 rounded-full border border-[#8BC34A] flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                        <Check className="w-3 h-3 text-[#8BC34A] stroke-[3]" />
                      </div>
                      <span className="text-[16px] font-medium text-[#1E1A17] tracking-tight">{item}</span>
                    </motion.li>
                  ))}
                </motion.ul>
              </div>

              {/* Right Column: Price Card */}
              <div className="bg-[#FAF8F3] p-8 w-full max-w-[280px] shadow-lg relative border border-stone-200 mt-8 lg:mt-0 shrink-0">
                {/* Torn edge on left */}
                <div className="absolute left-0 top-0 bottom-0 w-4 bg-[#FFFDF8]/50 border-r border-stone-200/50 overflow-hidden flex flex-col justify-around py-2">
                  {[...Array(12)].map((_, i) => (
                    <div key={i} className="w-6 h-4 -ml-4 rounded-full bg-[#F6F1E8] shadow-inner border border-stone-200" />
                  ))}
                </div>
                
                <div className="pl-6 relative">
                  <div className="flex items-baseline gap-2 mb-4">
                    <span className="font-serif italic text-xl font-bold text-[#1E1A17]">INR</span>
                    <span className="text-[3.5rem] font-bold text-[#1E1A17] leading-none tracking-tighter">149</span>
                    <span className="text-sm text-stone-400 line-through font-medium">₹299</span>
                  </div>
                  
                  <div className="flex items-center gap-1 mb-2">
                    {[...Array(5)].map((_, j) => (
                      <Star key={j} className="w-4 h-4 text-[#E86A33] fill-[#E86A33]" />
                    ))}
                  </div>
                  <div className="text-[16px] text-[#6A5F54] font-medium tracking-tight mb-8">4.9 (2.3K reviews)</div>
                  
                  <motion.button 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full bg-[#E86A33] text-white font-bold tracking-widest text-[13px] py-4 rounded-sm shadow-md hover:bg-[#C94E1B] transition-all mb-6 flex items-center justify-center gap-2 uppercase"
                  >
                    BUY NOW <ArrowRight className="w-4 h-4" />
                  </motion.button>
                  
                  <div className="flex items-center justify-center gap-2 text-[10px] font-bold text-[#6A5F54] tracking-[0.1em] uppercase">
                    <CloudDownload className="w-4 h-4 text-[#E86A33]" /> INSTANT DOWNLOAD
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="py-14 px-6 lg:px-10 bg-[#EFE7DA] relative flex flex-col items-center overflow-hidden">
          <div className="max-w-[1320px] w-full flex flex-col z-10">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 relative">
              <div className="relative inline-block">
                <h2 className="text-[2.8rem] md:text-[3.2rem] font-serif font-bold text-[#1E1A17] leading-tight flex items-center gap-4 relative">
                  What readers are <span className="relative inline-block">
                    saying
                    <svg className="absolute -bottom-2 left-0 w-full h-4 text-[#FFD6E8] opacity-80" viewBox="0 0 100 15" preserveAspectRatio="none">
                      <path d="M0,8 Q30,2 60,10 T100,5" stroke="currentColor" strokeWidth="5" fill="none" strokeLinecap="round" />
                    </svg>
                  </span>
                  <Heart className="w-10 h-10 text-[#E86A33] stroke-[2] fill-transparent transform -rotate-12" />
                </h2>
              </div>
              <a href="#" className="text-[#E86A33] font-bold text-[13px] tracking-widest uppercase hover:underline flex items-center mt-4 md:mt-0">
                VIEW ALL REVIEWS <ArrowRight className="w-4 h-4 ml-1" />
              </a>
                  {/* Sticky Notes Grid */}
            <motion.div 
              variants={staggerContainer}
              initial="initial"
              whileInView="whileInView"
              viewport={{ once: true }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-6 lg:gap-4"
            >
              {[
                { name: "Rohit Sharma", quote: "This book changed the way I think about money. Super practical!", color: "bg-[#DDECCB]", pin: "bg-[#8BC34A]", tape: true, rotate: "-rotate-2" },
                { name: "Priya Nair", quote: "Short, simple and powerful lessons. Loved every page!", color: "bg-[#F6E39A]", pin: "bg-[#F59E0B]", rotate: "rotate-1" },
                { name: "Arjun Mehta", quote: "A must-read for anyone who wants financial clarity.", color: "bg-[#F6C7D7]", pin: "bg-[#EC4899]", rotate: "-rotate-1" },
                { name: "Sneha Iyer", quote: "Downloaded and read in one sitting. Absolutely worth it!", color: "bg-[#CFE5F6]", pin: "bg-[#3B82F6]", rotate: "rotate-2" },
              ].map((review, i) => (
                <motion.div 
                  key={i} 
                  variants={staggerItem}
                  whileHover={{ y: -10, rotate: 0, zIndex: 20, scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  className={`${review.color} p-6 pb-10 shadow-xl relative transform ${review.rotate} border border-black/5 flex flex-col transition-all min-h-[260px] cursor-pointer group`}
                  style={{ 
                    clipPath: "polygon(0% 0%, 100% 0%, 100% 90%, 90% 100%, 0% 100%)"
                  }}
                >
                  {/* Pin */}
                  <div className={`absolute top-4 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full ${review.pin} shadow-md z-20 border border-black/10`} 
                       style={{ boxShadow: 'inset -2px -2px 4px rgba(0,0,0,0.2), 2px 2px 4px rgba(0,0,0,0.1)' }} />
                  
                  {/* Tape (only for the first one) */}
                  {review.tape && (
                    <div className="absolute top-0 right-4 w-12 h-6 bg-[#E0D5C1]/80 transform rotate-12 shadow-sm z-10 border border-black/5" />
                  )}
 
                  {/* Reader Info */}
                  <div className="flex items-center gap-3 mb-6 mt-4">
                    <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-white shadow-sm shrink-0">
                      <Image src={`/images/reader-${i+1}.png`} alt={review.name} width={56} height={56} className="object-cover" />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#1E1A17] text-[17px] leading-tight">{review.name}</h4>
                      <div className="flex gap-0.5 mt-1">
                        {[...Array(5)].map((_, j) => (
                          <Star key={j} className="w-3 h-3 text-[#E8A93A] fill-[#E8A93A]" />
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  {/* Quote */}
                  <p className="font-serif italic text-[#1E1A17] text-[18px] leading-relaxed text-center mt-2 font-bold px-1 group-hover:scale-105 transition-transform">
                    "{review.quote}"
                  </p>
                </motion.div>
              ))}
            </motion.div>        </div>
          </div>

          {/* Background Doodles */}
          <Heart className="absolute left-10 top-20 w-12 h-12 text-[#1E1A17] opacity-20 transform -rotate-12" />
          <Star className="absolute right-10 bottom-20 w-8 h-8 text-[#1E1A17] opacity-20 transform rotate-45" />
          <div className="absolute right-20 bottom-10 opacity-20">
             <svg className="w-12 h-12 text-[#1E1A17]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
               <path d="M12 2 L 15 9 L 22 9 L 16 14 L 18 21 L 12 17 L 6 21 L 8 14 L 2 9 L 9 9 Z" />
             </svg>
          </div>
        </section>

        {/* Got questions Section */}
        <section className="py-14 px-6 lg:px-10 bg-[#F6F1E8] flex justify-center overflow-hidden">
          <div className="max-w-[1320px] w-full flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-16 relative">
            
            {/* Background Doodles */}
            <Star className="absolute -left-8 top-1/2 w-8 h-8 text-stone-300 stroke-[1.5] transform -rotate-12 opacity-40" />
            
            {/* Question Mark Doodle */}
            <div className="absolute right-0 top-0 opacity-20">
               <svg className="w-24 h-24 text-[#1E1A17]" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M40 30 Q 50 10, 70 30 T 50 60 V 70 M 50 85 V 90" strokeLinecap="round" />
               </svg>
            </div>

            {/* Curved Arrow Doodle */}
            <div className="absolute right-0 bottom-0 opacity-20">
               <svg className="w-32 h-32 text-[#1E1A17]" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 6">
                 <path d="M20 90 Q 50 110, 90 60" strokeLinecap="round" />
                 <path d="M80 65 L 90 60 L 95 70" strokeDasharray="none" strokeLinecap="round" strokeLinejoin="round" />
               </svg>
            </div>

            {/* Left Box: Purple Notebook Paper */}
            <div className="w-full lg:w-[320px] bg-[#DCCFF2] p-10 md:p-12 shadow-xl relative transform -rotate-1 border border-purple-200/50 min-h-[380px] flex flex-col justify-center">
              {/* Tape at top left */}
              <div className="absolute -top-3 -left-4 w-16 h-8 bg-[#E0D5C1]/90 transform -rotate-12 shadow-sm z-20 border border-black/5" />
              
              {/* Notebook Holes */}
              <div className="absolute left-0 top-0 bottom-0 w-8 flex flex-col justify-around py-8 z-10">
                {[...Array(8)].map((_, i) => (
                  <div key={i} className="w-5 h-5 rounded-full bg-[#F6F1E8] shadow-inner border border-purple-200/50 -ml-3" />
                ))}
              </div>
              <div className="absolute left-4 top-0 bottom-0 w-px bg-purple-200/50" />
              
              <div className="pl-6 relative">
                <div className="relative inline-block mb-6">
                  <h2 className="text-[3.2rem] font-bold text-[#1E1A17] leading-[1.1]">
                    Got<br/>questions?
                  </h2>
                  {/* Pink Marker Underline */}
                  <div className="absolute -bottom-1 left-0 w-[110%] h-4 bg-[#FFD6E8]/80 -z-10 rounded-full transform -rotate-1" />
                </div>
                
                <p className="text-[#1E1A17] font-serif text-[28px] italic leading-tight mb-8">We've got<br/>answers!</p>
                
                {/* Smiley Face */}
                <div className="absolute bottom-0 right-0 w-14 h-14">
                  <svg className="w-full h-full text-[#1E1A17] opacity-80" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="4">
                    <circle cx="50" cy="50" r="40" />
                    <circle cx="35" cy="40" r="4" fill="currentColor" />
                    <circle cx="65" cy="40" r="4" fill="currentColor" />
                    <path d="M30 65 Q 50 85, 70 65" strokeLinecap="round" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Right: FAQ Strips */}
            <motion.div 
              variants={staggerContainer}
              initial="initial"
              whileInView="whileInView"
              viewport={{ once: true }}
              className="flex-1 w-full max-w-xl flex flex-col gap-3 relative z-10"
            >
              {[
                "How will I get my e-book?",
                "Can I read on my phone or tablet?",
                "Is there a refund policy?",
                "Is my payment secure?",
                "Can I download again if I lose the file?"
              ].map((q, i) => (
                <motion.div 
                  key={i} 
                  variants={staggerItem}
                  whileHover={{ x: 10, zIndex: 20, scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  className="bg-[#FFFDF8] p-5 px-8 shadow-md paper-texture border border-stone-100 flex justify-between items-center cursor-pointer group relative transition-all"
                  style={{ 
                    clipPath: "polygon(0% 0%, 100% 0%, 100% 95%, 98% 100%, 0% 100%)"
                  }}
                >
                  <span className="font-serif italic text-[#1E1A17] text-[24px] font-bold tracking-tight">{q}</span>
                  <Plus className="w-5 h-5 text-stone-400 group-hover:text-[#1E1A17] group-active:scale-90 transition-all" />
                </motion.div>
              ))}
            </motion.div>
            
          </div>
        </section>


        {/* Free Reads, Happy You! Section */}
        <section className="py-14 px-6 lg:px-10 bg-[#FBF7F1] flex justify-center overflow-hidden">
          <div className="max-w-[1320px] w-full flex flex-col lg:flex-row items-stretch justify-center relative">
            
            <Star className="absolute -left-12 top-20 w-8 h-8 text-stone-300 stroke-[1.5] transform rotate-12" />
            <Star className="absolute -right-8 bottom-10 w-8 h-8 text-stone-300 stroke-[1.5] transform rotate-12" />

            {/* Box 1 */}
            <motion.div 
              {...fadeIn}
              whileHover={{ rotate: 0, scale: 1.02, zIndex: 30 }}
              whileTap={{ scale: 0.98 }}
              className="bg-[#FFFDF8] p-10 md:p-12 shadow-xl transform rotate-1 lg:rotate-2 relative border border-stone-200 z-10 w-full lg:w-1/3 min-h-[320px] flex flex-col justify-center cursor-pointer"
            >
               <div className="absolute -top-3 -left-2 w-12 h-6 bg-[#E8E0CE]/80 transform -rotate-[15deg] shadow-sm z-20 border border-black/5" />
               <h2 className="text-[3.2rem] md:text-[3.6rem] font-bold text-[#1E1A17] leading-[1.1] mb-6 italic tracking-tight" style={{ fontFamily: "var(--font-display)" }}>
                  Free Reads,<br/>
                  <span className="relative inline-block">
                    Happy You!
                    <svg className="absolute -bottom-3 left-0 w-full h-3 text-[#E86A33]" viewBox="0 0 100 10" preserveAspectRatio="none">
                      <path d="M0,5 Q50,0 100,5 M0,12 Q50,7 100,12" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                    </svg>
                  </span>
               </h2>
               <p className="text-[#1E1A17] text-[17px] font-serif font-medium leading-relaxed max-w-[240px]">
                 Grab curated booklists, reading guides & more. Delivered to your inbox.
               </p>
               {/* Bow/Ribbon Doodle */}
               <svg className="w-12 h-12 text-[#6A5F54] absolute bottom-6 left-1/2 -translate-x-1/2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                 <path strokeLinecap="round" strokeLinejoin="round" d="M12 12c-2-2-4-4-2-6s4 0 2 6c0 0 2-4 4-2s-2 6-4 2c-2 2-4 2-4 2s2-2 4-2z" />
                 <path strokeLinecap="round" strokeLinejoin="round" d="M12 12l-3 5 M12 12l3 5" />
               </svg>
            </motion.div>

            {/* Box 2 */}
            <motion.div 
              {...fadeIn}
              transition={{ ...fadeIn.transition, delay: 0.1 }}
              whileHover={{ rotate: 0, scale: 1.02, zIndex: 30 }}
              whileTap={{ scale: 0.98 }}
              className="bg-[#FFF6DD] p-10 md:p-12 shadow-xl transform -rotate-1 lg:-rotate-1 relative border border-black/5 z-20 w-full lg:w-1/3 lg:-ml-6 min-h-[320px] flex flex-col justify-center cursor-pointer"
            >
               <div className="absolute -top-3 -left-2 w-12 h-6 bg-[#FFCC80]/60 transform -rotate-[10deg] shadow-sm z-20 border border-black/5" />
               
               <ul className="space-y-4">
                  {[
                    "Top 10 Must-Read Books",
                    "Productivity Cheat Sheet",
                    "Is there Book Recommendations",
                    "Exclusive Discounts"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3 group cursor-default">
                      <div className="w-5 h-5 rounded-full border border-stone-800 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-[#1E1A17] stroke-[2.5]" />
                      </div>
                      <span className="font-bold italic text-[#1E1A17] text-[20px] tracking-tight leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>
                
                {/* Loop Arrow Doodle with Paper Plane */}
                <div className="absolute bottom-6 right-6 flex items-center transform rotate-6">
                  <svg className="w-20 h-10 text-[#6A5F54]" viewBox="0 0 100 50" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4">
                     <path d="M10 40 Q 40 50, 70 25 Q 90 10, 75 10 Q 60 10, 65 25" strokeLinecap="round" />
                     <path d="M60 20 L 65 25 L 70 20" strokeDasharray="none" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <svg className="w-8 h-8 text-[#1E1A17] transform -translate-y-1 -translate-x-2 -rotate-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
                  </svg>
                </div>
            </motion.div>

            {/* Box 3 */}
            <motion.div 
              {...fadeIn}
              transition={{ ...fadeIn.transition, delay: 0.2 }}
              whileHover={{ rotate: 0, scale: 1.02, zIndex: 30 }}
              whileTap={{ scale: 0.98 }}
              className="bg-[#DCEDC8] p-10 md:p-12 shadow-xl transform rotate-1 lg:rotate-2 relative border border-black/5 z-10 w-full lg:w-1/3 lg:-ml-6 min-h-[320px] flex flex-col justify-center cursor-pointer"
            >
               <div className="absolute -top-3 right-6 w-12 h-6 bg-[#C5E1A5]/60 transform rotate-[15deg] shadow-sm z-20 border border-black/5" />
               
               {/* Heart envelope doodle */}
               <svg className="absolute top-8 right-6 w-10 h-10 text-[#1E1A17] transform rotate-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                 <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                 <Heart className="absolute -top-2 -right-2 w-4 h-4 text-[#1E1A17] fill-transparent" />
               </svg>
               <div className="absolute top-10 right-2 w-4 h-4">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-[#1E1A17]">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2 12l5 5m0-5l-5 5" />
                  </svg>
               </div>

               <h3 className="font-bold text-[#1E1A17] text-[24px] tracking-tight mb-6 mt-4">Join 25,000+ book lovers</h3>
               
               <div className="bg-[#FFFDF8] px-4 py-3 shadow-sm paper-texture mb-4 border border-black/5">
                 <input type="email" placeholder="Enter your email" className="w-full bg-transparent focus:outline-none text-[15px] text-[#1E1A17] font-serif" />
               </div>
               
               <motion.button 
                 whileHover={{ scale: 1.02 }}
                 whileTap={{ scale: 0.98 }}
                 className="w-full bg-[#E86A33] text-white font-bold tracking-[0.15em] text-[15px] py-4 shadow-md hover:bg-[#C94E1B] transition-all mb-4 flex items-center justify-center gap-2"
               >
                  SEND ME FREEBIES <ArrowRight className="w-4 h-4" />
               </motion.button>
               
               <div className="flex items-center justify-between text-[11px] text-[#1E1A17] font-bold tracking-tight mt-auto">
                 <span>No spam. Unsubscribe anytime.</span>
                 <svg className="w-6 h-6 text-[#1E1A17]" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="3">
                    <circle cx="50" cy="50" r="40" />
                    <circle cx="35" cy="40" r="4" fill="currentColor" />
                    <circle cx="65" cy="40" r="4" fill="currentColor" />
                    <path d="M35 60 Q50 75 65 60" strokeLinecap="round" />
                  </svg>
               </div>
            </motion.div>
            
          </div>
        </section>

        {/* Why Bookaholic Section */}
        <section className="py-14 px-6 lg:px-10 bg-[#EFE7DA] flex justify-center overflow-hidden">
          <div className="max-w-[1320px] w-full relative">
            
            {/* Title */}
            <div className="mb-16 relative inline-block">
              <h2 className="text-[2.6rem] md:text-[3.2rem] font-bold leading-tight tracking-tight flex gap-3" style={{ fontFamily: "var(--font-display)" }}>
                <span className="text-[#1E1A17] italic">Why</span>
                <span className="text-[#E86A33]">Bookaholic?</span>
              </h2>
              {/* Double Orange Wavy Underline */}
              <svg className="absolute -bottom-5 right-0 w-[60%] h-6 text-[#E86A33]" viewBox="0 0 100 15" preserveAspectRatio="none">
                <path d="M0,5 Q50,0 100,5 M0,12 Q50,7 100,12" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" />
              </svg>
            </div>

            {/* Background Doodles */}
            <Star className="absolute left-0 top-1/2 w-8 h-8 text-stone-300 stroke-[1.5] transform -rotate-12" />
            <div className="absolute right-0 top-0 transform rotate-12">
               <svg className="w-16 h-16 text-[#6A5F54]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2 2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 20s-8-4-8-10V5l8-3 8 3v5s0 6-8 10z" strokeDasharray="none" />
                  <path d="M22 20 Q 20 15, 12 10" />
               </svg>
            </div>
            
            {/* Arrows and Doodles on right */}
            <div className="absolute -right-8 bottom-20">
               <svg className="w-20 h-20 text-stone-400" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4">
                 <path d="M20 80 Q 50 100, 80 50" strokeLinecap="round" />
                 <path d="M80 50 L 70 50 M 80 50 L 80 60" strokeDasharray="none" strokeLinecap="round" strokeLinejoin="round" />
               </svg>
            </div>

            <motion.div 
              variants={staggerContainer}
              initial="initial"
              whileInView="whileInView"
              viewport={{ once: true }}
              className="flex flex-wrap justify-center gap-6 md:gap-8"
            >
              {[
                { 
                  icon: <Heart className="w-8 h-8 text-[#1E1A17] mb-6 stroke-[1.5]" />, 
                  title: "Handpicked\nE-Books", 
                  desc: "Only the best,\nfor you!", 
                  color: "bg-[#E3EBF5]", 
                  rotate: "rotate-2",
                  attachments: <div className="absolute -top-3 right-4 w-10 h-5 bg-[#E8E0CE]/80 transform rotate-6 shadow-sm z-10 border border-black/5" />
                },
                { 
                  icon: <Zap className="w-8 h-8 text-[#1E1A17] mb-6 stroke-[1.5]" />, 
                  title: "Instant\nAccess", 
                  desc: "Download & start\nreading right away.", 
                  color: "bg-[#FFD6E8]", 
                  rotate: "-rotate-2",
                  attachments: <div className="absolute -top-3 right-6 w-10 h-5 bg-[#F48FB1]/80 transform -rotate-12 shadow-sm z-10 border border-black/5" />
                },
                { 
                  icon: <Shield className="w-8 h-8 text-[#1E1A17] mb-6 stroke-[1.5]" />, 
                  title: "Safe &\nSecure", 
                  desc: "100% secure\npayments.", 
                  color: "bg-[#DCEDC8]", 
                  rotate: "rotate-1",
                  attachments: <div className="absolute -top-3 right-6 w-10 h-5 bg-[#C5E1A5]/80 transform rotate-[15deg] shadow-sm z-10 border border-black/5" />
                },
                { 
                  icon: <Tag className="w-8 h-8 text-[#1E1A17] mb-6 stroke-[1.5]" />, 
                  title: "Great Prices\nAlways", 
                  desc: "Premium content,\naffordable pricing.", 
                  color: "bg-[#FFF6DD]", 
                  rotate: "-rotate-3",
                  attachments: (
                    <>
                      <div className="absolute -top-3 left-6 w-10 h-5 bg-[#F48FB1]/80 transform -rotate-6 shadow-sm z-10 border border-black/5" />
                      <div className="absolute -top-3 right-6 w-10 h-5 bg-[#FFCC80]/80 transform rotate-[15deg] shadow-sm z-10 border border-black/5" />
                    </>
                  )
                },
                { 
                  icon: <Gift className="w-8 h-8 text-[#1E1A17] mb-6 stroke-[1.5]" />, 
                  title: "Loved by\nReaders", 
                  desc: "Join thousands\nof happy readers!", 
                  color: "bg-[#E1BEE7]", 
                  rotate: "rotate-2",
                  attachments: (
                    <div className="absolute top-3 left-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full shadow-sm z-20 bg-[#F48FB1]"
                         style={{ boxShadow: 'inset -2px -2px 4px rgba(0,0,0,0.2), 2px 2px 4px rgba(0,0,0,0.1)' }} />
                  )
                }
              ].map((item, i) => (
                <motion.div 
                  key={i} 
                  variants={staggerItem}
                  whileHover={{ y: -10, rotate: 0, zIndex: 20, scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  className={`${item.color} p-6 w-[180px] md:w-[190px] h-[220px] shadow-xl relative transform ${item.rotate} flex flex-col items-center text-center justify-center border border-black/5 group cursor-default transition-all cursor-pointer`}
                >
                  {item.attachments}
                  <div className="group-hover:scale-110 group-active:scale-90 transition-transform duration-200">{item.icon}</div>
                  <h3 className="font-serif italic font-bold text-[20px] leading-tight mb-3 whitespace-pre-line text-[#1E1A17] tracking-tight">{item.title}</h3>
                  <p className="text-[14px] text-[#1E1A17] font-medium whitespace-pre-line leading-relaxed tracking-tight px-1">{item.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Bookish vibes on Instagram Section */}
        <section className="py-14 px-6 lg:px-10 bg-[#F6F1E8] flex justify-center overflow-hidden">
          <div className="max-w-[1320px] w-full flex flex-col relative">
            
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 relative">
              <div className="relative inline-block">
                <h2 className="text-[2.8rem] md:text-[3.2rem] font-bold text-[#1E1A17] leading-tight mb-2 flex items-center gap-4" style={{ fontFamily: "var(--font-display)" }}>
                  bookish vibes on instagram
                  <Heart className="w-10 h-10 text-[#E86A33] stroke-[2] fill-transparent transform -rotate-12" />
                </h2>
                {/* Pink Marker Underline */}
                <svg className="absolute -bottom-2 left-0 w-full h-4 text-[#FFD6E8] opacity-80" viewBox="0 0 100 15" preserveAspectRatio="none">
                  <path d="M0,8 Q30,2 60,10 T100,5" stroke="currentColor" strokeWidth="5" fill="none" strokeLinecap="round" />
                </svg>
              </div>
              <p className="text-[18px] font-medium text-[#6A5F54] mt-6 md:mt-0">
                Follow <a href="#" className="text-[#E86A33] underline font-bold">@bookaholic.in</a> for daily quotes, book recs & more!
              </p>
            </div>

            {/* Instagram Grid - 4 items */}
            <motion.div 
              variants={staggerContainer}
              initial="initial"
              whileInView="whileInView"
              viewport={{ once: true }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-6 lg:gap-4 relative z-10"
            >
              {[
                { text: "A reader\nlives a thousand\nlives before\nhe dies.", bg: "bg-[#2A2A2A]", rotate: "-rotate-2" },
                { text: "Little\nby little,\na little\nbecomes\na lot.", bg: "bg-[#E07A5F]", rotate: "rotate-1" },
                { text: "Just one\nmore\nchapter.", bg: "bg-[#1C2025]", rotate: "-rotate-1" },
                { text: "Read.\nLearn.\nGrow.\nRepeat.", bg: "bg-[#111111]", rotate: "rotate-2" }
              ].map((post, i) => (
                <motion.div 
                  key={i} 
                  variants={staggerItem}
                  whileHover={{ scale: 1.05, rotate: 0, zIndex: 20, boxShadow: '0 20px 40px rgba(0,0,0,0.2)' }}
                  whileTap={{ scale: 0.97 }}
                  className={`aspect-square ${post.bg} p-8 flex flex-col justify-center shadow-xl relative border-[8px] border-white transform ${post.rotate} transition-all cursor-pointer group`}
                >
                  {/* Tape top center */}
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-14 h-7 bg-[#E0D5C1]/90 transform rotate-1 shadow-sm z-20 border border-black/5" />
                  
                  <p className="font-serif italic font-bold text-white text-[24px] leading-tight whitespace-pre-line text-center group-hover:scale-105 transition-transform">{post.text}</p>
                  
                  {/* Instagram Icon Doodle top right */}
                  <div className="absolute top-4 right-4 opacity-30 group-hover:opacity-60 transition-opacity">
                    <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                    </svg>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Background Doodles */}
            <div className="absolute left-[-50px] top-1/2 transform -translate-y-1/2 opacity-20 hidden xl:block">
               <svg className="w-24 h-24 text-[#1E1A17]" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M10 50 Q 30 10, 50 50 T 90 50" strokeLinecap="round" />
               </svg>
            </div>
            <Star className="absolute right-[-20px] top-20 w-12 h-12 text-[#1E1A17] opacity-20 transform rotate-12" />
            <div className="absolute left-[20%] bottom-[-40px] opacity-20">
               <svg className="w-16 h-16 text-[#1E1A17]" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5">
                 <path d="M10 10 L 90 90 M 90 10 L 100 10 M 90 10 L 90 20" strokeLinecap="round" strokeLinejoin="round" />
               </svg>
            </div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="dark-glow pt-14 pb-8 px-6 relative">
        {/* Torn paper edge top */}
        <div className="absolute top-0 left-0 right-0 h-8 transform -translate-y-[90%] bg-[#11100D]" 
             style={{ maskImage: "url('data:image/svg+xml;utf8,<svg viewBox=\"0 0 1000 40\" preserveAspectRatio=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M0 40 L0 20 Q 25 10, 50 20 T 100 20 T 150 20 T 200 20 T 250 20 T 300 20 T 350 20 T 400 20 T 450 20 T 500 20 T 550 20 T 600 20 T 650 20 T 700 20 T 750 20 T 800 20 T 850 20 T 900 20 T 950 20 T 1000 20 L1000 40 Z\" fill=\"black\"/></svg>')", WebkitMaskImage: "url('data:image/svg+xml;utf8,<svg viewBox=\"0 0 1000 40\" preserveAspectRatio=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M0 40 L0 20 Q 25 10, 50 20 T 100 20 T 150 20 T 200 20 T 250 20 T 300 20 T 350 20 T 400 20 T 450 20 T 500 20 T 550 20 T 600 20 T 650 20 T 700 20 T 750 20 T 800 20 T 850 20 T 900 20 T 950 20 T 1000 20 L1000 40 Z\" fill=\"black\"/></svg>')", WebkitMaskSize: "100% 100%" }} />

        <div className="max-w-[1320px] mx-auto flex flex-wrap justify-between gap-12 relative z-10 mb-16 border-b border-white/10 pb-16">
          <div className="w-full md:w-[300px]">
            <div className="text-[2.4rem] font-bold tracking-tight mb-4 flex items-center" style={{ fontFamily: "var(--font-display)" }}>
              <span className="text-white">Book</span>
              <span className="text-[#E86A33]">aholic</span>
            </div>
            <p className="text-[#EDE4D6]/90 text-[18px] font-serif leading-relaxed mb-8">
              Your daily dose of books,<br/>ideas & inspiration.
            </p>
            <div className="flex gap-4">
              {/* Instagram */}
              <div className="w-10 h-10 rounded-full border border-white flex items-center justify-center text-white hover:bg-[#FFFDF8] hover:text-black transition-colors cursor-pointer">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </div>
              {/* Twitter */}
              <div className="w-10 h-10 rounded-full border border-white flex items-center justify-center text-white hover:bg-[#FFFDF8] hover:text-black transition-colors cursor-pointer">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path>
                </svg>
              </div>
              {/* YouTube */}
              <div className="w-10 h-10 rounded-full border border-white flex items-center justify-center text-white hover:bg-[#FFFDF8] hover:text-black transition-colors cursor-pointer">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
                  <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
                </svg>
              </div>
              {/* Email */}
              <div className="w-10 h-10 rounded-full border border-white flex items-center justify-center text-white hover:bg-[#FFFDF8] hover:text-black transition-colors cursor-pointer">
                <Mail className="w-5 h-5" />
              </div>
            </div>
          </div>

          <div className="flex gap-16 flex-wrap lg:flex-nowrap pt-2">
            <div>
              <h4 className="text-[#E8A93A] font-serif italic text-[22px] font-bold mb-6 tracking-tight">Explore</h4>
              <ul className="space-y-4">
                {['All Books', 'Featured', 'Categories', 'Free Resources'].map(link => (
                  <li key={link} className="text-[#EDE4D6]/90 text-[16px] hover:text-white transition-colors cursor-pointer font-medium">{link}</li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-[#E8A93A] font-serif italic text-[22px] font-bold mb-6 tracking-tight">Company</h4>
              <ul className="space-y-4">
                {['About Us', 'FAQ', 'Refund Policy', 'Contact Us'].map(link => (
                  <li key={link} className="text-[#EDE4D6]/90 text-[16px] hover:text-white transition-colors cursor-pointer font-medium">{link}</li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-[#E8A93A] font-serif italic text-[22px] font-bold mb-6 tracking-tight">Support</h4>
              <ul className="space-y-4">
                {['Help Center', 'Terms & Conditions', 'Privacy Policy'].map(link => (
                  <li key={link} className="text-[#EDE4D6]/90 text-[16px] hover:text-white transition-colors cursor-pointer font-medium">{link}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Footer Sticky Note */}
          <div className="bg-[#FFF6DD] p-8 shadow-xl transform -rotate-2 flex flex-col justify-center relative w-[240px] border border-black/10 mt-8 md:mt-0">
             <div className="absolute -top-3 left-6 w-12 h-6 bg-[#E8E0CE]/80 transform rotate-12 shadow-sm z-10 border border-black/5" />
             <p className="font-bold italic text-[#1E1A17] text-[21px] leading-relaxed mb-4 text-center">
               Keep reading.<br/>Keep growing.<br/>Keep being<br/>bookaholic.
             </p>
             <div className="flex justify-between items-end">
               <Heart className="w-5 h-5 text-[#1E1A17]" />
               <svg className="w-8 h-8 text-[#1E1A17] transform rotate-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
               </svg>
             </div>
          </div>
        </div>

        <div className="max-w-[1320px] mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-[14px] text-[#EDE4D6]/70 tracking-wide">
          <div className="font-medium">© 2024 Bookaholic. All rights reserved.</div>
          <div>Made with <Heart className="inline w-3.5 h-3.5 text-[#E86A33] fill-[#E86A33] mx-1" /> for book lovers</div>
        </div>
        
        {/* Floating Scan Button */}
        <div className="absolute bottom-8 right-6 w-14 h-14 bg-[#11100D] border border-white/20 rounded-[20px] flex items-center justify-center cursor-pointer hover:bg-[#FFFDF8]/10 transition-colors shadow-2xl">
          <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
          </svg>
        </div>
      </footer>
    </div>
  );
}