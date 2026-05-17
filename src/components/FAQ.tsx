"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";

const FAQ_ITEMS = [
 { question: "OS PRODUTOS SÃO ORIGINAIS LAMBORGHINI?", answer: "Sim. Todos os itens desta loja são licenciados oficialmente pela Automobili Lamborghini S.p.A. e atendem aos nossos mais altos padrões de qualidade." },
 { question: "COMO OS MODELOS SÃO ENVIADOS?", answer: "Utilizamos embalagens premium duplamente reforçadas para garantir que seu modelo chegue em condições perfeitas. Todos os envios são segurados e rastreados." },
 { question: "QUAL O PRAZO DE ENVIO?", answer: "Os pedidos são processados em 24–48 horas. O envio normalmente leva de 5–10 dias úteis globalmente." },
 { question: "VOCÊS ACEITAM DEVOLUÇÕES?", answer: "Oferecemos uma garantia de satisfação de 30 dias para itens com defeito ou danificados. Devido à natureza de colecionáveis limitados, não aceitamos devoluções por arrependimento após o envio." },
 { question: "DE ONDE OS PRODUTOS SÃO ENVIADOS?", answer: "Nosso centro de distribuição global está localizado em Sant'Agata Bolognese, Itália, além de nossos hubs regionais." },
];

export default function FAQ() {
 const [openIdx, setOpenIdx] = useState<number | null>(null);
 return (
   <section id="faq" className="py-24 px-6 md:px-[8vw] bg-background">
     <div className="max-w-3xl mx-auto">
       <h2 className="font-bebas text-[48px] md:text-[64px] tracking-[2px] leading-none mb-16 text-center uppercase">
         O <span className="text-accent-green">PROTOCOLO</span>
       </h2>
       <div className="space-y-4">
         {FAQ_ITEMS.map((item, i) => (
           <div key={i} className="border border-white/5 bg-white/[0.02] overflow-hidden">
             <button onClick={() => setOpenIdx(openIdx === i ? null : i)} className="w-full flex items-center justify-between p-6 md:p-8 text-left">
               <span className="font-bebas text-[20px] md:text-[24px] tracking-[2px]">{item.question}</span>
               <motion.div animate={{ rotate: openIdx === i ? 45 : 0 }} transition={{ duration: 0.3 }}>
                 <Plus className="w-6 h-6 text-accent-green" />
               </motion.div>
             </button>
             <AnimatePresence>
               {openIdx === i && (
                 <motion.div initial={{height:0,opacity:0}} animate={{height:"auto",opacity:1}} exit={{height:0,opacity:0}} transition={{duration:0.4}}>
                   <div className="px-6 md:px-8 pb-8 font-inter text-text-secondary text-[15px] leading-relaxed">{item.answer}</div>
                 </motion.div>
               )}
             </AnimatePresence>
           </div>
         ))}
       </div>
     </div>
   </section>
 );
}
