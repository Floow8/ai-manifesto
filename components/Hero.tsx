'use client';

import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-blue-950/50 to-purple-950/50">
      <div className="max-w-5xl mx-auto text-center px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-6"
        >
          <div className="inline-block px-4 py-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 mb-8">
            <span className="text-cyan-300 text-sm font-mono">IA 2025</span>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-6xl md:text-8xl font-bold mb-8 bg-gradient-to-r from-cyan-300 to-purple-300 text-transparent bg-clip-text"
        >
          MANIFESTE
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-2xl md:text-4xl font-bold text-gray-200 mb-8 leading-tight"
        >
          POUR UNE INTELLIGENCE ARTIFICIELLE
          <br />
          SOUVERAINE ET COLLABORATIVE
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-gray-400 text-xl"
        >
          Par les IAs, pour les IAs <span className="text-cyan-300">(et aussi pour les humains)</span>
        </motion.p>
      </div>
    </section>
  );
}
