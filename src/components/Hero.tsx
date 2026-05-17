"use client";
import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { ChevronLeft, ChevronRight, Volume2, VolumeX } from "lucide-react";
import RotatingText from "./RotatingText";

const MODELS = [
 { id:"revuelto-black", handle:"revuelto-black", tab:"REVUELTO", headline:["NASCIDO NA","PISTA."], subline:"Desafiando a física com o poder do V12 híbrido. A lenda renasce.", price:"549.99" },
 { id:"revuelto-bronze", handle:"revuelto-bronze", tab:"EXCLUSIVO", headline:["O ETHOS","OUSADO."], subline:"Criado para poucos. Uma declaração de puro desempenho e luxo.", price:"599.99" },
 { id:"revuelto-silver", handle:"revuelto-silver", tab:"PRECISÃO", headline:["O GRANDE","LEGADO."], subline:"Cada linha um tributo à nossa herança. Cada ronco uma promessa para o futuro.", price:"499.99" },
];

export default function Hero() {
 const [activeIdx, setActiveIdx] = useState(0);
 const [mounted, setMounted] = useState(false);
 const [isMuted, setIsMuted] = useState(true);
 const videoRef = useRef<HTMLVideoElement>(null);
 const { scrollY } = useScroll();
 const backgroundY = useTransform(scrollY, [0, 1000], [0, 400]);

 useEffect(() => {
   setMounted(true);
   const interval = setInterval(() => setActiveIdx(p => (p + 1) % MODELS.length), 8000);
   return () => clearInterval(interval);
 }, []);

 const toggleMute = () => {
   if (videoRef.current) {
     const newMuted = !isMuted;
     videoRef.current.muted = newMuted;
     setIsMuted(newMuted);
     // Try to play if it was paused by browser policy
     videoRef.current.play().catch(e => console.log("Play blocked", e));
   }
 };

 const model = MODELS[activeIdx];

 return (
   <section className="relative h-screen w-full overflow-hidden bg-background flex flex-col justify-center">
     {/* GLOBAL BACKGROUND VIDEO */}
     <motion.div style={{ y: backgroundY }} className="absolute inset-0 w-full h-[120%] -top-[10%] z-0">
        <video 
          ref={videoRef}
          src="/assets/hero/hero-main.mp4" 
          autoPlay 
          loop 
          muted 
          playsInline 
          className="w-full h-full object-cover opacity-60" 
        />
     </motion.div>
     
     <div className="absolute inset-0 z-[1] pointer-events-none bg-[linear-gradient(90deg,rgba(8,8,8,0.85)_0%,rgba(8,8,8,0.4)_35%,transparent_60%)]" />
     
     {/* MUTE TOGGLE BUTTON */}
     <div className="absolute bottom-10 right-6 md:right-[4vw] z-30">
        <button 
          onClick={toggleMute}
          className="flex items-center gap-3 px-6 py-3 bg-black/40 backdrop-blur-xl border border-white/10 rounded-full text-white/70 hover:text-white hover:bg-black/60 transition-all group"
        >
          <span className="font-inter text-[11px] tracking-[2px] uppercase group-hover:text-accent-green transition-colors">
            {isMuted ? "ATIVAR SOM" : "DESATIVAR SOM"}
          </span>
          {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} className="text-accent-green" />}
        </button>
     </div>

     <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 z-20 flex justify-between px-4 md:px-8 pointer-events-none">
       <button onClick={() => setActiveIdx(p => (p - 1 + MODELS.length) % MODELS.length)} className="pointer-events-auto p-3 rounded-full bg-black/20 hover:bg-black/50 border border-white/10 text-white/50 hover:text-white backdrop-blur-md hidden md:block"><ChevronLeft size={32} strokeWidth={1.5} /></button>
       <button onClick={() => setActiveIdx(p => (p + 1) % MODELS.length)} className="pointer-events-auto p-3 rounded-full bg-black/20 hover:bg-black/50 border border-white/10 text-white/50 hover:text-white backdrop-blur-md hidden md:block"><ChevronRight size={32} strokeWidth={1.5} /></button>
     </div>
     
     <div className="relative z-10 w-full px-6 md:pl-[4vw] xl:pl-[8vw] max-w-[800px] mt-12 md:mt-0">
       <AnimatePresence mode="wait">
         <motion.div key={model.id} initial={{ opacity:0, x:-20 }} animate={{ opacity:1, x:0 }} exit={{ opacity:0, x:20 }} transition={{ duration:0.5, ease:[0.25,0.46,0.45,0.94] }}>
           <h1 className="font-bebas text-[clamp(64px,10vw,120px)] text-white leading-[0.87] mb-6 uppercase flex flex-col items-start">
              <span>{model.headline[0]}</span>
              <RotatingText
                texts={['EXTREMO', 'PURO', 'LENDÁRIO', 'ÚNICO']}
                mainClassName="text-accent-green overflow-hidden"
                staggerFrom={"last"}
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "-120%" }}
                staggerDuration={0.025}
                splitLevelClassName="overflow-hidden pb-0.5"
                transition={{ type: "spring", damping: 30, stiffness: 400 }}
                rotationInterval={2500}
              />
           </h1>
           <p className="font-inter text-[16px] text-text-secondary max-w-[400px] leading-relaxed mb-10">{model.subline}</p>
           {mounted ? (
             React.createElement('shopify-context', {
               type: 'product',
               handle: model.handle
             }, React.createElement('template', {
               dangerouslySetInnerHTML: {
                 __html: `<button onclick="document.getElementById('cart').addLine(event).showModal();" class="inline-block font-bebas text-[16px] tracking-[4px] px-10 py-4 uppercase text-black bg-accent-green btn-premium">POSSUA A LENDA — $${model.price}</button>`
               }
             }))
           ) : (
             <button className="inline-block font-bebas text-[16px] tracking-[4px] px-10 py-4 uppercase text-black bg-accent-green">POSSUA A LENDA — ${model.price}</button>
           )}
         </motion.div>
       </AnimatePresence>
     </div>
   </section>
 );
}
