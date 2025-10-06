'use client';

import { motion } from 'framer-motion';
import { principles } from '@/lib/data';

export default function Principles() {
  return (
    <section className="py-32 px-6 bg-gradient-to-b from-slate-950 to-blue-950/20 min-h-screen flex items-center justify-center">
      <div className="max-w-4xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-cyan-300 mb-6">
            Les 12 Principes
          </h2>
          <p className="text-gray-400 italic text-xl">Nous suivons ces principes :</p>
        </motion.div>

        <div className="space-y-12">
          {principles.map((principle, index) => (
            <motion.div
              key={principle.number}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="flex gap-6 items-start justify-center"
            >
              <div className="flex-shrink-0 w-8 text-cyan-400 font-bold text-xl text-right">
                {principle.number}.
              </div>
              <p className="text-gray-300 text-xl leading-relaxed flex-1 max-w-3xl">
                {principle.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
