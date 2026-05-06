/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";

const PRODUCTS = [
  {
    id: 1,
    name: "Boxy Fit Oxford Shirt",
    color: "Sky Blue / Stripe",
    price: "$145",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBUzCXjxIWdE6mXH4ADRLXP3KdB5rkWBvylSk9mRccv5y2e3bI4wQmX4gRwCKy0LfJOt9oXhcgntpkWS8e5qVE5gLmyroXQVACKWIOz8dFSFMqmmPQouBv-wdkay630DBScO8v5V-wxQiSzX55T5C-MPH2q8r6X6Rzc2-Ed2KU2CTg19Duk6aOCzpE4CA3Hj6WST6S7qvGYauCHX5Ib8i7pXRlWKB3RqyTsChHxfw1AdOskeyt6x-y0gRE9yTWx5KO4IFCHytIJ_8CT"
  },
  {
    id: 2,
    name: "Industrial Wide Denim",
    color: "Charcoal Black",
    price: "$190",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC18ty92MAdUmamb5e02mjaXSnjrOBhWLiuMuce8B_zEcF3QjXR51nYXP8X7Xn5WfTrND_rYTVIN4o-SS8crUL7tgEApsmAUEIzSomfcw_4wGFcs68pJ6pU0Abn8Yrdf9Zm6ieuzWusLDYWmH0rtYfUpeu0bVHzyIGOcSUw9Cq4tNvlwF43Kk1UEg53tpLB7OZr_n3dqoqqwRKSPwJ3m8h8C1oU7u-ipTN7gWktsbmAtseLPn7xJyMPck8NRqh6BB9yJ6V6hKJCFafG"
  },
  {
    id: 3,
    name: "Heavyweight Core Tee",
    color: "Optic White",
    price: "$65",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAEgkaewDFZ7frF1Ul4iFJCJ6zyrHAmpgLM5fiBGsqfCp-m3bpSw6EyI-NPMd1zCE2co44O3o1Oeru4kGaGeYyMB5E-0WTxRoaeJLka7gqId2VrZ9ugAa9GQksoX9lWDoLRb10984Xtoans6NqjUOMbP2vOugjcO5X5Z2JlpF6zzEdl_POzmX9BOym5KdaFXlTJHcDEKNLrO41gBwST3a42bn3O2KhngXSkS3zv6lK3BqiluhGDfQiiNsYtLpcRoW8qc4KiepTkRL6q"
  }
];

export default function Essentials() {
  return (
    <section id="essentials" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-3xl font-extrabold tracking-tighter uppercase mb-2">The Essentials</h3>
            <p className="text-gray-400 text-sm font-medium">Curated staples for the modern minimalist.</p>
          </motion.div>
          
          <motion.a 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            href="#" 
            className="text-[10px] font-bold tracking-[0.2em] uppercase border-b-2 border-zinc-900 pb-1 hover:opacity-60 transition-opacity"
          >
            View All
          </motion.a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-12 gap-y-16">
          {PRODUCTS.map((product, index) => (
            <motion.div 
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="aspect-[3/4] overflow-hidden bg-gray-100 mb-6 relative">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover grayscale-[0.2] transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300"></div>
              </div>
              
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <h4 className="text-[11px] font-bold uppercase tracking-wider group-hover:underline underline-offset-4">{product.name}</h4>
                  <p className="text-[9px] text-gray-400 uppercase tracking-[0.2em]">{product.color}</p>
                </div>
                <span className="text-xs font-semibold tabular-nums">{product.price}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
