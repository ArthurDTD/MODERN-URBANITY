/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";

export default function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100"
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center space-x-8">
          <a href="#" className="text-[10px] font-bold tracking-[0.2em] uppercase hover:opacity-50 transition-opacity">Shop</a>
          <a href="#" className="text-[10px] font-bold tracking-[0.2em] uppercase hover:opacity-50 transition-opacity">Collections</a>
          <a href="#" className="text-[10px] font-bold tracking-[0.2em] uppercase hover:opacity-50 transition-opacity">Editorial</a>
        </div>
        
        <div className="absolute left-1/2 -translate-x-1/2">
          <h1 className="text-xl font-extrabold tracking-[-0.05em] uppercase">Urban Edge</h1>
        </div>
        
        <div className="flex items-center space-x-6">
          <a href="#" className="text-[10px] font-bold tracking-[0.2em] uppercase hover:opacity-50 transition-opacity">Search</a>
          <a href="#" className="text-[10px] font-bold tracking-[0.2em] uppercase hover:opacity-50 transition-opacity">Cart (0)</a>
        </div>
      </div>
    </motion.nav>
  );
}
