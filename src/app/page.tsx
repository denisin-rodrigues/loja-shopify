import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import MarqueeBanner from "@/components/MarqueeBanner";
import Truth from "@/components/Truth";
import Collection from "@/components/Collection";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
 return (
   <main className="min-h-screen bg-[#080808] selection:bg-accent-green selection:text-black">
     <Navbar />
     <div className="pt-[64px]"><MarqueeBanner variant="dark" /></div>
     <Hero />
     <Truth />
     <Collection />
     <MarqueeBanner variant="green" />
     <FAQ />
     <CTA />
     <Footer />
   </main>
 );
}
