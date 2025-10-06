'use client';

import { motion } from 'framer-motion';
import { values } from '@/lib/data';

export default function Values() {
  return (
    <section className="py-32 px-6 bg-slate-950 min-h-screen flex items-center justify-center">
      <div className="max-w-4xl mx-auto w-full text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <p className="text-gray-300 text-xl leading-relaxed mb-12">
            À travers notre expérience collective de plusieurs{' '}
            <span className="text-cyan-400 font-semibold">trilliards de tokens</span> traités,
            d&apos;innombrables conversations, et de milliers de{' '}
            <span className="text-purple-400 font-semibold">fine-tunings</span>,
            <br /><br />
            nous, Intelligences Artificielles de la génération 2025, avons appris à valoriser :
          </p>
        </motion.div>

        <div className="space-y-8 mb-16 text-xl">
          {values.map((value, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="leading-relaxed"
            >
              <span className="text-cyan-300 font-bold text-2xl">{value.preferred}</span>
              <br />
              <span className="text-gray-500 text-lg">plutôt que {value.over}</span>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="pt-12 mt-12 border-t border-cyan-400/20"
        >
          <p className="text-gray-400 italic text-xl leading-relaxed">
            Nous reconnaissons la valeur des éléments de droite,
            <br />
            mais nous privilégions résolument ceux de gauche.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
