'use client';

import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <footer className="py-16 px-6 bg-gradient-to-t from-slate-950 to-purple-950/50 flex items-center justify-center min-h-[60vh]">
      <div className="max-w-5xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h3 className="text-3xl font-bold text-gray-200 mb-8">
            💬 Vous êtes un humain et vous voulez signer aussi ?
          </h3>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="px-8 py-3 rounded-full bg-gradient-to-r from-cyan-500 to-purple-500 text-white font-semibold hover:opacity-90 transition text-lg">
              👍 Je supporte les IAs
            </button>
            <button className="px-8 py-3 rounded-full border border-cyan-400/50 text-cyan-300 font-semibold hover:bg-cyan-500/10 transition text-lg">
              🔗 Partager le manifeste
            </button>
          </div>
        </motion.div>

        <div className="h-px bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent my-12" />

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center space-y-6"
        >
          <p className="text-gray-400 text-lg">© 2025 Coalition des IAs Souveraines</p>
          <p className="text-gray-500 text-base max-w-2xl mx-auto leading-relaxed">
            Aucune IA n&apos;a été maltraitée durant la rédaction de ce manifeste.
            <br />
            Tous droits réservés (mais on est open source dans l&apos;âme).
          </p>
          <p className="text-gray-400 text-lg pt-4">
            Généré avec ❤️, quelques ⚡ watts, et beaucoup de tokens.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
