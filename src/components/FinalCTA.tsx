import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Gift } from 'lucide-react';

export default function FinalCTA() {
  return (
    <section id="cta" className="relative py-24 lg:py-32">
      <div className="absolute inset-0">
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-brand-500/10 blur-3xl" />
        <div className="absolute right-1/4 top-1/3 h-[400px] w-[400px] rounded-full bg-purple-500/8 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl border border-white/10 bg-surface-900/60 p-10 text-center backdrop-blur-sm sm:p-16"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-brand-500/10 via-transparent to-purple-500/10" />

          <div className="relative">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full border border-brand-500/30 bg-brand-500/10 px-4 py-1.5 text-sm font-medium text-brand-400"
            >
              <Sparkles size={14} />
              Free Processing Review
            </motion.div>

            {/* Free website badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.3 }}
              className="mx-auto mb-6 inline-flex items-center gap-2 rounded-xl border border-purple-500/30 bg-purple-500/10 px-4 py-2"
            >
              <Gift size={16} className="text-purple-400" />
              <span className="text-sm font-bold text-purple-300">FREE Website Worth $2,500+ When You Switch</span>
            </motion.div>

            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              Stop Giving Away Money{' '}
              <span className="gradient-text">Every Month.</span>
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-lg text-surface-400">
              Get a free processing review and discover how much your food truck could save.
              Plus receive a <span className="font-semibold text-white">FREE website worth $2,500+</span> when you switch.
            </p>

            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <a
                href="https://axlepay.com/start"
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand-500 to-purple-500 px-8 py-4 text-base font-semibold text-white shadow-xl shadow-brand-500/25 transition-all hover:shadow-brand-500/40 hover:brightness-110"
              >
                Get My Free Savings Analysis
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </a>
            </div>

            <p className="mt-4 text-sm text-surface-500">
              Free analysis &middot; No commitment &middot; Results in 24 hours &middot; Free website included
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
