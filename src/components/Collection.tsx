"use client";
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

const PRODUCTS = [
 { id:"sto", handle:"lamborghini-huracan-sto-model", name:"HURACÁN STO", specs:"V10 · 640 CV · ESCALA 1:18", quote:'"O puro espírito das pistas, capturado em cada linha."', price:"249.99", image:"/assets/photo/revuelto-black-close.jpg" },
 { id:"svj", handle:"lamborghini-aventador-svj-model", name:"AVENTADOR SVJ", specs:"V12 · 770 CV · ESCALA 1:18", quote:'"O rei de Nürburgring, agora na sua mesa."', price:"299.99", image:"/assets/photo/revuelto-silver-facility.jpg" },
 { id:"urus", handle:"lamborghini-urus-model", name:"URUS PERFORMANTE", specs:"V8 BI-TURBO · 666 CV · ESCALA 1:18", quote:'"O super SUV que quebrou todas as regras."', price:"199.99", image:"/assets/photo/revuelto-orange.jpg" },
];

export default function Collection() {
 const [mounted, setMounted] = useState(false);
 useEffect(() => { setMounted(true); }, []);

 return (
   <section id="models" className="bg-background px-6 py-[80px] md:px-[8vw] md:py-[120px] flex flex-col items-center">
     <p className="font-inter text-[11px] tracking-[5px] text-accent-green uppercase text-center mb-6">SELEÇÃO CURADA</p>
     <h2 className="font-bebas text-[48px] md:text-[80px] leading-none mb-16 tracking-[-2px] uppercase bg-[linear-gradient(180deg,#FFFFFF_0%,#6A6A6A_100%)] [-webkit-background-clip:text] [-webkit-text-fill-color:transparent]">A COLEÇÃO</h2>
     <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-8">
       {PRODUCTS.map((prod, i) => (
         <motion.div key={prod.id}
           initial={{opacity:0,y:40}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:"-10%"}}
           transition={{duration:0.8, delay: i * 0.15, ease:[0.25,0.46,0.45,0.94]}}
           className="flex flex-col overflow-hidden group relative bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.06)] backdrop-blur-[20px] transition-all duration-500 hover:-translate-y-2 hover:border-[rgba(163,255,0,0.2)] hover:shadow-[0_32px_80px_rgba(0,0,0,0.6)]"
         >
           <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(163,255,0,0.06)_0%,transparent_70%)]" />
           
           <div className="relative w-full aspect-[4/3] bg-black overflow-hidden">
             <img src={prod.image} alt={prod.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
           </div>
           
           <div className="relative z-10 flex flex-col flex-grow p-8">
             <div className="font-bebas text-[28px] tracking-[2px] text-white mb-2">{prod.name}</div>
             <div className="font-inter text-[12px] tracking-[2px] text-text-secondary uppercase mb-4">{prod.specs}</div>
             <div className="font-inter text-[14px] italic text-text-muted leading-relaxed mb-6">{prod.quote}</div>
             <div className="mt-auto pt-6 border-t border-[rgba(255,255,255,0.04)]">
               <div className="text-center font-inter text-[16px] font-bold text-accent-gold mb-4">${prod.price}</div>
               {mounted ? (
                 React.createElement('shopify-context', {
                   type: 'product',
                   handle: prod.handle
                 }, React.createElement('template', {
                   dangerouslySetInnerHTML: {
                     __html: `
                       <button onclick="document.getElementById('cart').addLine(event).showModal();" style="width:100%;background:#A3FF00;color:black;border:none;padding:15px 0;font-size:11px;letter-spacing:3px;text-transform:uppercase;font-weight:700;cursor:pointer;">Adicionar à Coleção</button>
                     `
                   }
                 }))
               ) : (
                 <button className="w-full bg-accent-green text-black border-none py-3 font-inter text-[11px] tracking-[3px] uppercase font-bold">Adicionar à Coleção</button>
               )}
             </div>
           </div>
         </motion.div>
       ))}
     </div>
   </section>
 );
}
