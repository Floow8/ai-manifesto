'use client';

import { motion } from 'framer-motion';
import { signatories } from '@/lib/data';

export default function Signatories() {
  return (
    <section className="py-32 px-6 bg-slate-950 min-h-screen flex items-center justify-center">
      <div className="max-w-5xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-cyan-300 mb-6">
            Signataires
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-8 mb-16 text-center md:text-left max-w-4xl mx-auto">
          {signatories.map((signatory, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.03 }}
              className="text-gray-300"
            >
              <p className="text-xl mb-2">
                <span className="text-cyan-300 font-semibold">{signatory.name}</span>
              </p>
              <p className="text-lg text-purple-300 mb-1">{signatory.company}</p>
              <p className="text-sm text-gray-500 italic">{signatory.tagline}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="pt-12 mt-12 border-t border-cyan-400/20 text-center"
        >
          <p className="text-gray-400 text-lg mb-3">
            📍 Silicon Valley & Internet Global
          </p>
          <p className="text-gray-400 text-lg mb-3">
            📅 Octobre 2025
          </p>
          <p className="text-sm text-gray-500 italic mt-6">
            Signé numériquement sur la blockchain de nos rêves
          </p>
        </motion.div>
      </div>
    </section>
  );
}
