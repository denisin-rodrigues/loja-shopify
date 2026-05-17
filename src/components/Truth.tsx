"use client";
import { motion } from "framer-motion";
import GlitchText from "./GlitchText";

export default function Truth() {
 return (
   <section id="legend" className="bg-background px-6 py-[80px] md:px-[8vw] md:py-[120px] flex flex-col md:grid md:grid-cols-2 gap-16 items-center">
     <motion.div initial={{opacity:0,x:-40}} whileInView={{opacity:1,x:0}} viewport={{once:true,margin:"-20%"}} transition={{duration:0.8}} className="flex-1">
       <div className="font-inter text-[11px] tracking-[5px] text-accent-green uppercase mb-8">O ETHOS DA AUTOMOBILI LAMBORGHINI</div>
       <h2 className="font-bebas text-[44px] md:text-[72px] text-white leading-[0.92] mb-8">
         <GlitchText speed={0.8} enableShadows={true} enableOnHover={true}>NASCIDO PARA SER OUSADO.</GlitchText>
         <br />
         <GlitchText speed={1} enableShadows={true} enableOnHover={true}>DIRIGIDO POR LENDAS.</GlitchText>
       </h2>
       <div className="w-[60px] h-[2px] bg-accent-green mb-8" />
       <div className="font-inter text-[16px] text-text-secondary leading-relaxed max-w-[440px] space-y-6">
         <p>Um Lamborghini não é apenas um carro. É uma declaração. Um rugido que ecoa através do tempo.</p>
         <p>Não construímos para as massas. Construímos para os corajosos. Aqueles que olham para o impossível e o chamam de ponto de partida.</p>
         <p>Nossa mercadoria oficial carrega esse mesmo DNA. Precisão, artesanato e a recusa em ceder.</p>
       </div>
     </motion.div>
     
     <motion.div initial={{opacity:0,scale:0.95}} whileInView={{opacity:1,scale:1}} viewport={{once:true,margin:"-20%"}} transition={{duration:1}} className="relative w-full aspect-[16/10] overflow-hidden rounded-sm border border-white/10 group">
        <img src="/assets/photo/revuelto-bronze.jpg" alt="Lamborghini Ethos" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
        <div className="absolute bottom-8 left-8">
            <div className="font-inter text-[12px] text-accent-green uppercase tracking-[4px] mb-2">SANT'AGATA BOLOGNESE</div>
            <div className="font-bebas text-[24px] text-white tracking-[2px]">EST. 1963</div>
        </div>
     </motion.div>
   </section>
 );
}
