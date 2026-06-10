import { motion } from 'framer-motion';
import { Shield, Heart, ArrowRight } from 'lucide-react';

export default function Guarantee() {
  return (
    <section className="relative py-24 lg:py-32">
      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl border border-emerald-500/20 bg-surface-900/50 p-10 text-center sm:p-14"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 via-transparent to-brand-500/5" />

          <div className="relative">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500/20 to-brand-500/20"
            >
              <Shield size={28} className="text-emerald-400" />
            </motion.div>

            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              No Pressure.{' '}
              <span className="gradient-text">No Obligation.</span>
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-surface-400">
              If we can&apos;t identify a meaningful opportunity to improve your payment setup,
              we&apos;ll still provide guidance on improving your online presence.
            </p>

            <p className="mt-4 text-lg font-medium text-white">
              You decide whether switching makes sense. No sales pressure.
            </p>

            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <a
                href="#cta"
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-brand-500 px-8 py-4 text-base font-semibold text-white shadow-lg shadow-emerald-500/25 transition-all hover:shadow-emerald-500/40 hover:brightness-110"
              >
                <Heart size={18} />
                Get My Free Analysis
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </a>
            </div>

            <p className="mt-4 text-sm text-surface-500">
              Free review &middot; No commitment &middot; No contracts
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
