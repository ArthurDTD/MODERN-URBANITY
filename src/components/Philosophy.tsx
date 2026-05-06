/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";

export default function Philosophy() {
  return (
    <section className="py-32 bg-zinc-50 border-y border-gray-100 overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           transition={{ duration: 1 }}
        >
          <span className="text-[10px] font-bold tracking-[0.4em] uppercase text-blue-500 mb-12 block">Craftsmanship</span>
          
          <blockquote className="text-2xl md:text-4xl font-light leading-snug text-zinc-900 italic mb-16 px-4 md:px-0">
            "Fashion is the armor to survive the reality of everyday life. We build that armor with precision and poise."
          </blockquote>
          
          <div className="flex justify-center space-x-12 md:space-x-24">
            <div className="text-center group">
              <span className="block text-xl font-bold mb-1 group-hover:scale-110 transition-transform">Ethical</span>
              <span className="text-[9px] uppercase tracking-[0.3em] text-gray-400">Production</span>
            </div>
            <div className="text-center group">
              <span className="block text-xl font-bold mb-1 group-hover:scale-110 transition-transform">Premium</span>
              <span className="text-[9px] uppercase tracking-[0.3em] text-gray-400">Materials</span>
            </div>
            <div className="text-center group">
              <span className="block text-xl font-bold mb-1 group-hover:scale-110 transition-transform">Global</span>
              <span className="text-[9px] uppercase tracking-[0.3em] text-gray-400">Shipping</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
