import Link from "next/link";

export default function Footer() {
 return (
   <footer className="bg-[#050505] pt-24 pb-12 px-6 md:px-[8vw] border-t border-white/5">
     <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-24">
       <div className="col-span-1 md:col-span-1">
         <div className="flex flex-col items-start mb-6">
           <span className="font-bebas text-[24px] tracking-[6px] text-white leading-none">LAMBORGHINI</span>
           <span className="font-bebas text-[24px] tracking-[6px] text-accent-green leading-none">OFICIAL</span>
         </div>
         <p className="font-inter text-[14px] text-text-muted leading-relaxed max-w-[200px]">
           Sant'Agata Bolognese, Itália. O coração da lenda.
         </p>
       </div>
       <div>
         <h5 className="font-bebas text-[14px] tracking-[2px] text-white mb-6 uppercase">COLEÇÕES</h5>
         <ul className="space-y-4">
           {["Modelos V12", "Modelos V10", "Lifestyle", "Edições Limitadas"].map(link => (
             <li key={link}><Link href="#" className="font-inter text-[13px] text-text-secondary hover:text-accent-green transition-colors">{link}</Link></li>
           ))}
         </ul>
       </div>
       <div>
         <h5 className="font-bebas text-[14px] tracking-[2px] text-white mb-6 uppercase">A EMPRESA</h5>
         <ul className="space-y-4">
           {["História", "Herança", "Savoir-Faire", "Contato"].map(link => (
             <li key={link}><Link href="#" className="font-inter text-[13px] text-text-secondary hover:text-accent-green transition-colors">{link}</Link></li>
           ))}
         </ul>
       </div>
       <div>
         <h5 className="font-bebas text-[14px] tracking-[2px] text-white mb-6 uppercase">POLÍTICAS</h5>
         <ul className="space-y-4">
           {["Privacidade", "Termos de Uso", "Envio", "Reembolso"].map(link => (
             <li key={link}><Link href="#" className="font-inter text-[13px] text-text-secondary hover:text-accent-green transition-colors">{link}</Link></li>
           ))}
         </ul>
       </div>
     </div>
     <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-white/5">
       <p className="font-inter text-[11px] text-text-muted uppercase tracking-widest mb-4 md:mb-0">
         © 2026 AUTOMOBILI LAMBORGHINI S.P.A. TODOS OS DIREITOS RESERVADOS.
       </p>
       <div className="flex gap-8">
         {["IG", "FB", "YT"].map(social => (
           <Link key={social} href="#" className="font-inter text-[11px] text-text-muted hover:text-white transition-colors tracking-widest">{social}</Link>
         ))}
       </div>
     </div>
   </footer>
 );
}
