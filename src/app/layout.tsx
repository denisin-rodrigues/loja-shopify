import type { Metadata, Viewport } from "next";
import { Inter, Bebas_Neue } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";
import ClientWrapper from "@/components/ClientWrapper";
import ShopifyProvider from "@/components/ShopifyProvider";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", weight: ["400","500","600"] });
const bebas = Bebas_Neue({ subsets: ["latin"], weight: "400", variable: "--font-bebas" });

export const metadata: Metadata = {
 title: "Lamborghini Oficial | Alimente sua Ambição",
 description: "Experimente a lenda. Mercadorias oficiais e modelos de precisão da Lamborghini.",
 icons: {
   icon: [{ url: "/favicon.svg", type: "image/svg+xml" }, { url: "/favicon.ico" }],
   shortcut: "/favicon.svg", apple: "/favicon.svg",
 },
};
export const viewport: Viewport = { themeColor: "#080808" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
 return (
   <html lang="pt-BR">
     <head>
       <script type="module" src="https://cdn.shopify.com/storefront/web-components.js" async />
     </head>
     <body className={`${inter.variable} ${bebas.variable} antialiased bg-[#080808] text-white`}>
       <CustomCursor />
       <ShopifyProvider>
         <ClientWrapper>{children}</ClientWrapper>
       </ShopifyProvider>
     </body>
   </html>
 );
}
