/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";

export default function Hero() {
  return (
    <section className="relative h-[90vh] flex items-center overflow-hidden bg-gray-100">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://lh3.googleusercontent.com/aida/ADBb0uhJ4hhcK0SrniSxKIocEjbtBN9Tz6ED0rhjCwqi4bcqIQDmXToxEwDOZIB2a6TNLDxhbnAl7osh4CRqKTlUUFMiWPIfpJ68JMofYfWh8KLVqqQnUfMzIlWbcMj9TJZXWQtqjVBGc0FFW0-HxmU688CoFLkHOVwUGoesWUlGfaVROCb3TDmp43cFfOZT5B52A1bMfdzg4Xa2-xSJlY9DtHD7vkPydIIcOf6-hwOQd7AoFHZqN1GSycvsn2xSVAvOHhJIchmVYwxj9Ec"
          alt="Urban Fashion Hero"
          className="w-full h-full object-cover object-[center_20%] grayscale-[0.1]"
        />
        <div className="absolute inset-0 bg-black/5"></div>
      </div>

      {/* Content Box */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
          className="max-w-md bg-white p-12 md:p-16 shadow-2xl"
        >
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="text-[10px] font-bold tracking-[0.3em] uppercase text-blue-400 mb-4 block"
          >
            New Season 2024
          </motion.span>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4 }}
            className="text-5xl md:text-6xl font-extrabold tracking-tighter leading-[0.9] mb-8 uppercase"
          >
            Modern <br />Urbanity.
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.6 }}
            className="text-gray-500 text-sm mb-10 leading-relaxed font-medium"
          >
            Redefining the street silhouette with oversized cuts, premium textures, and a palette of industrial hues.
          </motion.p>
          
          <motion.a 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.8 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            href="#essentials"
            className="inline-block bg-zinc-900 text-white px-10 py-4 text-[10px] font-bold tracking-[0.2em] uppercase hover:bg-zinc-800 transition-colors"
          >
            Shop the Look
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
