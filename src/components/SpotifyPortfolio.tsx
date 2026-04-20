import React, { useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { Music, TrendingUp, Briefcase, User, ExternalLink, Play, Search, Library, Home, ChevronRight, Headphones, Globe, Sparkles, Zap, PenTool, Scissors } from 'lucide-react';
import { TRENDS, PROJECTS, MARKET_SHARE, PLAYLISTS, ARTIST_FASHION, KEY_STRENGTHS } from '../constants.ts';
import { ArtistFashion } from '../types.ts';

/**
 * Navbar component with Spotify aesthetic
 */
const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/5 px-6 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2 cursor-pointer group"
        >
          <div className="w-8 h-8 rounded-full bg-spotify-green flex items-center justify-center">
            <Play className="w-4 h-4 text-black fill-black" />
          </div>
          <span className="font-display font-bold text-xl tracking-tight uppercase">LSCHAN.PORTFOLIO</span>
        </motion.div>
        
        <div className="hidden md:flex items-center gap-8">
          {['About', 'Trends', 'Portfolio'].map((item, i) => (
            <motion.a
              key={item}
              href={`#${item.toLowerCase()}`}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="text-sm font-semibold text-spotify-gray hover:text-white transition-colors"
            >
              {item}
            </motion.a>
          ))}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white text-black px-6 py-2 rounded-full text-sm font-bold shadow-lg hover:bg-spotify-green transition-colors"
          >
            Contact
          </motion.button>
        </div>
      </div>
    </nav>
  );
};

/**
 * Hero Section
 */
const Hero = () => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-20 overflow-hidden bg-black">
      <div className="absolute inset-0 spotify-gradient -z-10 opacity-40" />
      
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center w-full relative z-10">
        {/* Left Column: Concept 1 - Digital Trend Dashboard Visual */}
        <motion.div
           initial={{ opacity: 0, x: -50 }}
           animate={{ opacity: 1, x: 0 }}
           transition={{ duration: 1 }}
           className="relative group lg:pr-8"
        >
          {/* Main Visual Card */}
          <div className="relative aspect-[4/5] md:aspect-square lg:aspect-[4/5] rounded-[2.5rem] overflow-hidden border border-white/10 shadow-[0_0_50px_rgba(29,185,84,0.1)] group-hover:shadow-[0_0_80px_rgba(29,185,84,0.3)] transition-all duration-700">
             {/* Concept 1: Fashion & Tech Fusion Visual - Modern Studio Base */}
             <img 
               src="https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&q=80&w=1000" 
               alt="Global Trend Analysis" 
               className="w-full h-full object-cover grayscale brightness-[0.3] group-hover:grayscale-0 group-hover:brightness-100 group-hover:scale-105 transition-all duration-1000 ease-out"
               referrerPolicy="no-referrer"
             />
             
             {/* Dynamic Data Overlay */}
             <div className="absolute inset-0 bg-gradient-to-tr from-black via-transparent to-spotify-green/10 pointer-events-none" />
             
             {/* SVG Waveforms - Representing Digital DNA */}
             <svg className="absolute inset-0 w-full h-full opacity-40 group-hover:opacity-100 transition-opacity duration-700">
                <motion.path
                  d="M 0 350 Q 80 250 160 350 T 320 350 T 480 350"
                  stroke="#1DB954"
                  strokeWidth="3"
                  strokeDasharray="8 8"
                  fill="none"
                  animate={{ strokeDashoffset: [0, -100] }}
                  transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                />
                <motion.path
                  d="M 0 400 Q 120 300 240 400 T 480 400"
                  stroke="#1DB954"
                  strokeWidth="1"
                  fill="none"
                  animate={{ d: ["M 0 400 Q 120 300 240 400 T 480 400", "M 0 400 Q 120 450 240 400 T 480 400", "M 0 400 Q 120 300 240 400 T 480 400"] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                />
             </svg>

             {/* Floating DNA Stats */}
             <div className="absolute inset-0 p-10 flex flex-col justify-between">
                <div className="flex justify-between items-start">
                   <motion.div 
                     whileHover={{ scale: 1.1 }}
                     className="bg-black/60 backdrop-blur-md border border-white/10 p-4 rounded-2xl"
                   >
                      <div className="flex items-center gap-3 mb-2">
                         <div className="p-2 bg-spotify-green/20 rounded-lg text-spotify-green">
                            <TrendingUp size={16} />
                         </div>
                         <span className="text-[10px] font-black tracking-widest text-spotify-gray uppercase">Market Share</span>
                      </div>
                      <div className="text-2xl font-display font-black text-white">74.2%</div>
                   </motion.div>

                   <div className="space-y-3">
                      {['VISUAL DNA', 'TREND SYNC'].map((label, i) => (
                        <div key={label} className="bg-spotify-green text-black px-3 py-1 rounded-full text-[8px] font-black tracking-wider uppercase flex items-center gap-2">
                           <div className="w-1 h-1 bg-black rounded-full" />
                           {label}
                        </div>
                      ))}
                   </div>
                </div>

                <div className="bg-black/60 backdrop-blur-xl border border-white/10 p-6 rounded-[2rem] transform translate-y-10 group-hover:translate-y-0 transition-transform duration-700">
                   <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 rounded-full border-2 border-spotify-green flex items-center justify-center p-1">
                         <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100" className="w-full h-full rounded-full object-cover" />
                      </div>
                      <div>
                         <h5 className="text-white font-bold text-sm">Z-Gen Aesthetic Analysis</h5>
                         <p className="text-[10px] text-spotify-gray uppercase tracking-widest">Global Trend Report Vol. 14</p>
                      </div>
                   </div>
                   <div className="grid grid-cols-3 gap-2">
                      {[1, 2, 3].map(i => (
                        <div key={i} className="h-1 bg-white/10 rounded-full overflow-hidden">
                           <motion.div 
                             initial={{ width: 0 }}
                             whileInView={{ width: '100%' }}
                             transition={{ duration: 1, delay: i * 0.2 }}
                             className="h-full bg-spotify-green" 
                           />
                        </div>
                      ))}
                   </div>
                </div>
             </div>
          </div>

          {/* Background Ambient Glow */}
          <div className="absolute -inset-10 bg-spotify-green/5 rounded-[4rem] blur-[100px] -z-10 group-hover:bg-spotify-green/10 transition-all duration-700" />
        </motion.div>

        {/* Right Column: Identity Info */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-left"
        >
          <span className="inline-block px-3 py-1 rounded-full bg-spotify-green/10 text-spotify-green text-[10px] font-black uppercase tracking-[0.3em] mb-8">
            Future Spotify Trend Analyst
          </span>
          <h1 className="font-display font-black text-7xl md:text-8xl xl:text-9xl tracking-tighter leading-[0.85] mb-8 text-glow-green">
            이승찬
          </h1>
          <p className="font-sans text-xl md:text-2xl text-spotify-gray max-w-xl font-medium leading-relaxed mb-12">
            <span className="text-white">Music Trend Analyst</span> & <span className="text-spotify-green">Content Director</span>
          </p>

          <div className="flex flex-col gap-6 w-full">
            <div className="flex items-center gap-3 text-spotify-green">
              <div className="h-[1px] w-6 bg-spotify-green/30" />
              <span className="uppercase text-[9px] font-black tracking-[0.4em]">Academic Foundation</span>
              <div className="h-[1px] w-6 bg-spotify-green/30" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Major 1 */}
              <div className="bg-white/5 backdrop-blur-sm p-5 rounded-2xl border border-white/5 hover:border-spotify-green/30 transition-all group/card overflow-hidden relative">
                <div className="absolute inset-0 bg-spotify-green/0 group-hover/card:bg-spotify-green/5 transition-colors" />
                <div className="flex items-center gap-4 relative z-10">
                  <div className="w-10 h-10 rounded-xl bg-spotify-green/10 flex items-center justify-center text-spotify-green group-hover/card:bg-spotify-green group-hover/card:text-black transition-all">
                    <PenTool size={20} />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-sm leading-tight uppercase">문학문화콘텐츠</h4>
                    <span className="text-[10px] text-spotify-gray uppercase block mt-0.5">Culture Specialist</span>
                  </div>
                </div>
              </div>

              {/* Major 2 */}
              <div className="bg-white/5 backdrop-blur-sm p-5 rounded-2xl border border-white/5 hover:border-spotify-green/30 transition-all group/card overflow-hidden relative">
                <div className="absolute inset-0 bg-spotify-green/0 group-hover/card:bg-spotify-green/5 transition-colors" />
                <div className="flex items-center gap-4 relative z-10">
                  <div className="w-10 h-10 rounded-xl bg-spotify-green/10 flex items-center justify-center text-spotify-green group-hover/card:bg-spotify-green group-hover/card:text-black transition-all">
                    <Scissors size={20} />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-sm leading-tight uppercase">패션크리에이티브</h4>
                    <span className="text-[10px] text-spotify-gray uppercase block mt-0.5">Fashion Creative</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Decorative elements */}
      <motion.div 
        animate={{ 
          y: [0, -20, 0],
          rotate: [0, 5, 0]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 -right-12 w-64 h-64 rounded-full border border-spotify-green/20 -z-10" 
      />
      <motion.div 
        animate={{ 
          y: [0, 20, 0],
          rotate: [0, -5, 0]
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-1/4 -left-12 w-96 h-96 rounded-full border border-spotify-green/10 -z-10" 
      />
    </section>
  );
};

/**
 * About Section
 */
const About = () => {
  return (
    <section id="about" className="py-24 bg-spotify-dark">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        <motion.div
           initial={{ opacity: 0, x: -50 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           className="relative group"
        >
          {/* Stylish Music-Fashion Identity Visual - Modern Workstation Concept */}
          <div className="relative rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(29,185,84,0.3)] group-hover:shadow-[0_0_80px_rgba(29,185,84,0.6)] transition-all duration-700 border border-white/10">
            <img 
              src="https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&q=80&w=1000" 
              alt="이승찬 Identity Visual - Modern Studio" 
              className="w-full aspect-square object-cover grayscale brightness-75 group-hover:grayscale-0 group-hover:brightness-100 group-hover:scale-110 transition-all duration-1000 ease-out"
              referrerPolicy="no-referrer"
            />
            {/* Visual Overlay for Waveform vibe */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80 group-hover:opacity-40 transition-opacity duration-700" />
            <div className="absolute bottom-6 left-6 right-6 h-16 flex items-end gap-[2px] opacity-60 group-hover:opacity-100 transition-opacity">
              {[...Array(25)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={{ height: [15, Math.random() * 50 + 15, 15] }}
                  transition={{ duration: 0.8 + Math.random(), repeat: Infinity, ease: "easeInOut", delay: i * 0.05 }}
                  className="flex-1 bg-spotify-green rounded-full shadow-[0_0_15px_rgba(29,185,84,0.5)]"
                />
              ))}
            </div>
          </div>
          {/* Intense Background Glow */}
          <div className="absolute -inset-6 bg-spotify-green/10 rounded-full blur-[80px] -z-10 group-hover:bg-spotify-green/20 transition-all duration-700" />
        </motion.div>
        
        <motion.div
           initial={{ opacity: 0, x: 50 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           transition={{ delay: 0.2 }}
        >
          <div className="flex items-center gap-2 text-spotify-green mb-4">
            <User size={20} />
            <span className="uppercase text-sm font-bold tracking-widest">About Me</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 leading-tight">
            패션과 문화, 노래의 <br /> 경계를 허무는 트렌드 파인더
          </h2>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="mb-8 p-6 bg-white/5 border-l-4 border-spotify-green rounded-r-lg relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-spotify-green/5 translate-x-full group-hover:translate-x-0 transition-transform duration-700" />
            <p className="font-display font-black text-2xl lg:text-3xl text-white leading-tight relative z-10">
              "음악을 <span className="text-spotify-green">데이터</span>로 읽고,<br /> 
              패션으로 <span className="text-spotify-green">시각화</span>하며,<br /> 
              콘텐츠로 <span className="text-spotify-green">완성</span>하는 전략가"
            </p>
          </motion.div>

          <div className="space-y-6 text-spotify-gray text-lg leading-relaxed font-medium">
            <p>
              문화 콘텐츠와 패션 마케팅의 결합은 단순한 이미징을 넘어 아티스트의 정체성을 입체적으로 구축하는 핵심 전략입니다. 
              시각적 트렌드와 청각적 감수성이 만나는 지점을 선점하여 시장의 다음 'Vibe'를 예측합니다.
            </p>
            <p>
              Z세대의 60% 이상이 숏폼을 통해 새로운 사운드를 발견하는 지금, 음악은 이제 감상의 대상을 넘어 
              개인의 스타일을 표현하는 가장 강력한 액세서리가 되었습니다.
            </p>
          </div>
          
          <div className="grid grid-cols-2 gap-6 mt-12">
            {[
              { label: 'Major', val: 'Fashion & Culture' },
              { label: 'Obsession', val: 'Global Music Genres' },
              { label: 'Skill', val: 'Data-driven Intuition' },
              { label: 'Goal', val: 'Spotify Trend Lead' },
            ].map((stat, i) => (
              <div key={i} className="border-l-2 border-spotify-green pl-4 py-2">
                <span className="block text-xs uppercase text-spotify-gray font-bold">{stat.label}</span>
                <span className="text-white font-bold">{stat.val}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

/**
 * Trend Report Section
 */
const TrendReport = () => {
  return (
    <section id="trends" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center gap-2 text-spotify-green mb-4">
              <TrendingUp size={20} />
              <span className="uppercase text-sm font-bold tracking-widest">Deep Dive</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-display font-black leading-none uppercase">Market Share</h2>
          </div>
          <p className="text-spotify-gray max-w-sm font-medium">
            현재 전 세계 스트리밍 시장에서 가장 강력한 영향력을 발휘하고 있는 장르별 점유율 리포트입니다.
          </p>
        </div>

        {/* Data Visualization: Market Share Chart */}
        <div className="bg-spotify-card p-8 rounded-2xl mb-24 border border-white/5 shadow-2xl">
          <h3 className="text-xl font-bold mb-10 flex items-center gap-2">
            <Search size={18} className="text-spotify-green" /> 2024 Global Streaming Share Index
          </h3>
          <div className="space-y-8">
            {MARKET_SHARE.map((item, i) => (
              <div key={item.name} className="space-y-2">
                <div className="flex justify-between text-sm font-bold uppercase tracking-wider">
                  <span>{item.name}</span>
                  <span className="text-spotify-gray">{item.share}%</span>
                </div>
                <div className="h-3 w-full bg-white/5 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${item.share}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: i * 0.1, ease: "circOut" }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {TRENDS.map((trend, i) => (
            <motion.a
              key={trend.id}
              href={trend.link || '#'}
              target={trend.link ? "_blank" : "_self"}
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              whileHover={{ y: -10 }}
              className="spotify-card group flex flex-col h-full cursor-pointer relative"
            >
              <div className="relative aspect-square rounded-lg overflow-hidden mb-6 shadow-xl">
                <img 
                  src={trend.imageUrl} 
                  alt={trend.genre} 
                  className="object-cover w-full h-full group-hover:scale-105 transition-all duration-700 blur-[0.5px] group-hover:blur-0 group-hover:brightness-110"
                  referrerPolicy="no-referrer"
                />
                
                {/* Hover Overlay: Open in Spotify */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                  <span className="bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest text-white translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    Open in Spotify
                  </span>
                </div>

                <motion.div 
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileHover={{ opacity: 1, scale: 1 }}
                  className="absolute bottom-4 right-4 w-12 h-12 bg-spotify-green rounded-full flex items-center justify-center shadow-lg"
                >
                  <Play className="text-black fill-black w-6 h-6 ml-1" />
                </motion.div>
              </div>
              
              <h3 className="text-2xl font-bold mb-4 group-hover:text-spotify-green transition-colors">{trend.genre}</h3>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between items-end">
                  <span className="text-[10px] font-black uppercase tracking-widest text-spotify-gray">Growth Velocity</span>
                  <span className="text-sm font-bold text-spotify-green">{trend.growth}</span>
                </div>
                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: '85%' }}
                    viewport={{ once: true }}
                    className="h-full bg-spotify-green"
                  />
                </div>
                
                <div className="flex justify-between items-end">
                  <span className="text-[10px] font-black uppercase tracking-widest text-spotify-gray">Gen Z Resonance</span>
                  <span className="text-sm font-bold">{trend.share}%</span>
                </div>
                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${trend.share}%` }}
                    viewport={{ once: true }}
                    className="h-full bg-white"
                  />
                </div>
              </div>

              <p className="text-spotify-gray text-xs leading-relaxed font-medium">
                {trend.description}
              </p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

/**
 * Key Strengths Section
 */
const KeyStrengths = () => {
  const iconMap: { [key: string]: any } = {
    Headphones: Headphones,
    Globe: Globe,
    Sparkles: Sparkles,
  };

  return (
    <section className="py-24 relative bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-2 text-spotify-green mb-4"
          >
            <Zap size={20} className="fill-spotify-green" />
            <span className="uppercase text-sm font-bold tracking-widest">Killer Skills</span>
          </motion.div>
          <h2 className="text-4xl md:text-6xl font-display font-black leading-none uppercase">Core Competencies</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {KEY_STRENGTHS.map((strength, i) => {
            const Icon = iconMap[strength.icon];
            return (
              <motion.div
                key={strength.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="group relative bg-spotify-card p-10 rounded-2xl border border-white/5 hover:border-spotify-green/50 transition-all duration-500 overflow-hidden"
              >
                {/* Background Glow */}
                <div className="absolute -top-24 -right-24 w-48 h-48 bg-spotify-green/10 rounded-full blur-[80px] group-hover:bg-spotify-green/20 transition-all duration-500" />
                
                <div className="relative z-10">
                  <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-spotify-green group-hover:text-black transition-all duration-500">
                    <Icon size={32} />
                  </div>
                  
                  <span className="text-spotify-green text-[10px] font-black uppercase tracking-[0.4em] mb-4 block">
                    {strength.category}
                  </span>
                  
                  <h3 className="text-2xl font-display font-black text-white mb-6 leading-tight group-hover:text-spotify-green transition-colors">
                    {strength.title}
                  </h3>
                  
                  <p className="text-spotify-gray text-base leading-relaxed font-medium group-hover:text-white transition-colors">
                    {strength.description}
                  </p>
                </div>

                {/* Decorative Bottom Line */}
                <div className="absolute bottom-0 left-0 h-1 bg-spotify-green transition-all duration-500 w-0 group-hover:w-full" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
/**
 * Visual DNA Infographic Component
 */
const VisualDNAInfographic = ({ artist }: { artist: ArtistFashion }) => {
  return (
    <div 
      className="absolute inset-0 flex flex-col items-center justify-center p-8 transition-all duration-700 group-hover:scale-110"
      style={{ backgroundColor: artist.themeColor }}
    >
      {/* Dynamic Background Graphics based on artist name */}
      <div className="absolute inset-0 opacity-20 overflow-hidden pointer-events-none">
        {artist.name === 'DPR IAN' && (
          <div className="absolute inset-0" style={{ 
            backgroundImage: `linear-gradient(45deg, ${artist.accentColor} 25%, transparent 25%), linear-gradient(-45deg, ${artist.accentColor} 25%, transparent 25%)`,
            backgroundSize: '40px 40px',
            opacity: 0.1
          }} />
        )}
        {artist.name === 'Keshi' && (
          <svg width="100%" height="100%" className="opacity-30">
            <filter id="noise">
              <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
            </filter>
            <rect width="100%" height="100%" filter="url(#noise)" />
          </svg>
        )}
        {artist.name === 'Playboi Carti' && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-[150%] h-[150%] border-[20px] border-white/5 rotate-45" />
            <div className="absolute w-[120%] h-[120%] border-[10px] border-white/5 -rotate-12" />
          </div>
        )}
      </div>

      <div className="relative z-10 w-full mb-12 text-center">
         <div 
            className="w-20 h-20 mx-auto rounded-full border-2 mb-6 flex items-center justify-center animate-pulse"
            style={{ borderColor: artist.accentColor, boxShadow: `0 0 20px ${artist.accentColor}40` }}
         >
            <Sparkles size={32} style={{ color: artist.accentColor }} />
         </div>
         <div className="h-px w-12 mx-auto bg-white/20 mb-4" />
         <span className="text-[10px] font-black uppercase tracking-[0.5em] text-white/40">Visual DNA</span>
      </div>

      <div className="relative z-10 flex flex-wrap justify-center gap-3 w-full">
        {artist.keywords.map((keyword, i) => (
          <motion.div
            key={keyword}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ scale: 1.1, color: artist.accentColor, borderColor: artist.accentColor }}
            className="px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm text-[10px] font-bold uppercase tracking-widest text-white/70 transition-all cursor-default"
          >
            {keyword}
          </motion.div>
        ))}
      </div>

      {/* Aesthetic Overlay */}
      <div 
        className="absolute bottom-0 left-0 right-0 h-1 transition-all duration-700" 
        style={{ backgroundColor: artist.accentColor, width: '0%', groupHover: { width: '100%' } }} 
      />
    </div>
  );
};

/**
 * Global Artist Fashion Analysis Section
 */
const ArtistFashionAnalysis = () => {
  return (
    <section className="py-24 bg-spotify-dark border-y border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-2 text-spotify-green mb-4">
              <TrendingUp size={20} />
              <span className="uppercase text-sm font-bold tracking-widest">Editorial Analysis</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-display font-black leading-none uppercase">Global Artist <br /> Fashion Analysis</h2>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-spotify-green/10 p-6 rounded-xl border border-spotify-green/20 max-w-md"
          >
            <h4 className="text-spotify-green font-bold text-sm uppercase mb-2">Editorial Note</h4>
            <p className="text-white text-sm leading-relaxed font-medium italic">
              "음악은 패션을 움직이고, 패션은 음악의 서사를 시각화합니다. 예술적 정체성이 가장 강력한 세 명의 글로벌 아티스트를 통해 2026년의 비주얼 코드를 해부합니다."
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {ARTIST_FASHION.map((artist, i) => (
            <motion.div
              key={artist.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group flex flex-col h-full bg-spotify-card rounded-2xl overflow-hidden border border-white/5 hover:border-spotify-green/30 transition-all duration-500"
            >
              <div className="relative aspect-[3/4] overflow-hidden">
                 <VisualDNAInfographic artist={artist} />
                 <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80 pointer-events-none" />
                 
                 <div className="absolute bottom-6 left-6 right-6 z-20 pointer-events-none">
                    <span className="text-spotify-green text-[10px] font-black uppercase tracking-[0.3em] mb-2 block">{artist.musicStyle}</span>
                    <h3 className="text-3xl font-display font-black text-white uppercase leading-none">{artist.name}</h3>
                 </div>
              </div>

              <div className="p-8 flex-1 flex flex-col">
                <div className="mb-6">
                   <h4 className="text-white font-bold text-lg mb-2 group-hover:text-spotify-green transition-colors">{artist.concept}</h4>
                   <p className="text-spotify-gray text-xs font-semibold leading-relaxed line-clamp-2 italic">{artist.description}</p>
                </div>

                <div className="mt-auto pt-6 border-t border-white/5">
                   <span className="text-spotify-green text-[10px] font-black uppercase tracking-widest mb-4 block">Analysis Note</span>
                   <p className="text-white/80 text-xs leading-relaxed font-medium">
                      {artist.analysisNote}
                   </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

/**
 * Playlist Section
 */
const PlaylistSection = () => {
  return (
    <section id="playlists" className="py-24 bg-spotify-black border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-2 text-spotify-green mb-4">
          <Library size={20} />
          <span className="uppercase text-sm font-bold tracking-widest">Curation</span>
        </div>
        <h2 className="text-4xl md:text-6xl font-display font-black mb-4">2026 FORECAST</h2>
        <p className="text-spotify-gray mb-16 font-medium">트렌드 전략가가 직접 큐레이션한 미래의 글로벌 사운드 트랙</p>
        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-10">
          {PLAYLISTS.map((item, i) => (
            <motion.a
              key={item.id}
              href={item.link || '#'}
              target={item.link ? "_blank" : "_self"}
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              className="group cursor-pointer relative"
            >
              <div className="relative aspect-square rounded-xl overflow-hidden mb-6 shadow-2xl transition-transform duration-500 group-hover:scale-105">
                <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover group-hover:brightness-110 transition-all duration-500" />
                
                {/* Hover Overlay: Listen on Spotify */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                  <span className="bg-white/10 backdrop-blur-md border border-white/20 px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest text-white translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    Listen on Spotify
                  </span>
                </div>

                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Play className="text-white fill-white w-12 h-12" />
                </div>
              </div>
              <h3 className="font-bold text-lg mb-1 group-hover:text-spotify-green transition-colors">{item.title}</h3>
              <p className="text-xs font-bold text-spotify-gray uppercase tracking-widest">{item.slug}</p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

/**
 * Portfolio Section
 */
const Portfolio = () => {
  return (
    <section id="portfolio" className="py-24 bg-spotify-dark">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-2 text-spotify-green mb-4">
          <Briefcase size={20} />
          <span className="uppercase text-sm font-bold tracking-widest">Portfolio</span>
        </div>
        <h2 className="text-4xl md:text-6xl font-display font-black mb-16">CURATED PROJECTS</h2>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project, i) => (
            <motion.a
              key={project.id}
              href={project.link || '#'}
              target={project.link ? "_blank" : "_self"}
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative rounded-xl overflow-hidden aspect-square cursor-pointer"
            >
              <img 
                src={project.imageUrl} 
                alt={project.title} 
                className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105 group-hover:blur-[2px] group-hover:brightness-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-60 group-hover:opacity-90 transition-opacity" />
              
              {/* Hover Overlay: View Insight */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none mb-24">
                <span className="bg-spotify-green text-black px-4 py-2 rounded-full text-xs font-black uppercase tracking-widest shadow-xl">
                  View Insight
                </span>
              </div>

              <div className="absolute inset-0 p-8 flex flex-col justify-end transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <span className="text-spotify-green flex items-center gap-1 text-xs font-bold uppercase tracking-widest mb-2">
                  <Library size={14} /> {project.category}
                </span>
                <h3 className="text-2xl font-bold leading-tight group-hover:text-spotify-green transition-colors">
                  {project.title}
                </h3>
              </div>
              
              <div className="absolute top-6 right-6 w-10 h-10 rounded-full bg-spotify-green flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all translate-x-4 group-hover:translate-x-0 duration-300">
                <ExternalLink className="text-black w-4 h-4" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

/**
 * Footer component
 */
const Footer = () => {
  return (
    <footer className="py-20 bg-spotify-black border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-12">
        <div className="text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2 mb-4">
             <div className="w-8 h-8 rounded-full bg-spotify-green flex items-center justify-center">
                <Play className="w-4 h-4 text-black fill-black" />
             </div>
             <span className="font-display font-bold text-xl tracking-tight uppercase">LSCHAN.SPOTIFY</span>
          </div>
          <p className="text-spotify-gray text-sm max-w-xs">
            음악을 넘어서 문화의 흐름을 읽는 트렌드 전문가를 꿈꿉니다.
          </p>
        </div>
        
        <div className="flex gap-12">
          <div className="flex flex-col gap-4">
             <span className="text-xs font-bold uppercase tracking-widest text-spotify-gray">Contact</span>
             <a href="mailto:lscpia0320@gmail.com" className="text-sm font-semibold hover:text-spotify-green transition-colors">lscpia0320@gmail.com</a>
             <span className="text-sm font-semibold">Seoul, South Korea</span>
          </div>
          <div className="flex flex-col gap-4">
             <span className="text-xs font-bold uppercase tracking-widest text-spotify-gray">Phone</span>
             <span className="text-sm font-semibold">010-2650-8146</span>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-bold uppercase tracking-[0.2em] text-spotify-gray">
        <span>© 2024 LEE SEUNG CHAN. ALL RIGHTS RESERVED.</span>
        <div className="flex gap-6">
          <span>DESIGNED WITH SPOTIFY IDENTITY</span>
          <span className="text-spotify-green">MADE FOR MUSIC</span>
        </div>
      </div>
    </footer>
  );
};

export default function SpotifyPortfolio() {
  return (
    <div className="min-h-screen relative">
      <div className="noise-bg" />
      <Navbar />
      <Hero />
      <About />
      <KeyStrengths />
      <TrendReport />
      <ArtistFashionAnalysis />
      <PlaylistSection />
      <Portfolio />
      <Footer />
      
      {/* Floating music bar - purely decorative */}
      <div className="fixed bottom-0 left-0 right-0 h-1 bg-spotify-green/20 z-[60]">
        <motion.div 
          animate={{ scaleX: [0, 0.4, 0.2, 0.7, 1] }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="h-full bg-spotify-green shadow-[0_0_10px_#1DB954] origin-left" 
        />
      </div>
    </div>
  );
}
