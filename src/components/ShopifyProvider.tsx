"use client";
import React from "react";

export default function ShopifyProvider({ children }: { children: React.ReactNode }) {
 return (
   <>
     {children}
     {React.createElement('shopify-cart', { id: 'cart' })}
   </>
 );
}
