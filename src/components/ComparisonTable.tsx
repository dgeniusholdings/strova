import { motion } from 'framer-motion';
import { Check, X, DollarSign, Globe, Headphones, Rocket, TrendingUp, Truck } from 'lucide-react';

const typicalItems = [
  { text: 'Focuses only on rates', has: false },
  { text: 'No website', has: false },
  { text: 'No catering tools', has: false },
  { text: 'No growth support', has: false },
  { text: 'Generic processor', has: false },
];

const axleItems = [
  { icon: DollarSign, text: 'Lower processing costs', has: true },
  { icon: Globe, text: 'Free professional website', has: true },
  { icon: Rocket, text: 'Catering lead generation', has: true },
  { icon: Truck, text: 'Food truck specialization', has: true },
  { icon: Headphones, text: 'Local Texas support', has: true },
  { icon: TrendingUp, text: 'Online growth tools', has: true },
];

export default function Differentiator() {
  return (
    <section id="compare" className="relative py-24 lg:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-surface-900/30 to-transparent" />

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="text-sm font-semibold uppercase tracking-wider text-brand-400">
            The Difference
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            Why Choose Between Saving Money{' '}
            <span className="gradient-text">and Growing Revenue?</span>
          </h2>
        </motion.div>

        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          {/* Typical Processor */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
            className="relative rounded-2xl border border-red-500/20 bg-surface-900/40 p-8"
          >
            <div className="mb-6">
              <h3 className="text-xl font-bold text-surface-300">Typical Processor</h3>
              <p className="mt-1 text-sm text-surface-500">Just processes payments</p>
            </div>

            <div className="space-y-4">
              {typicalItems.map((item, i) => (
                <div key={item.text} className="flex items-center gap-3">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-red-500/10">
                    <X size={14} className="text-red-400" />
                  </div>
                  <span className="text-sm text-surface-400">{item.text}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-xl bg-red-500/5 border border-red-500/10 p-4">
              <p className="text-sm text-surface-500">
                Most processors just handle transactions and leave you to figure out everything else on your own.
              </p>
            </div>
          </motion.div>

          {/* Axle Pay */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative rounded-2xl border border-brand-500/30 bg-surface-900/60 p-8 glow-blue"
          >
            <div className="absolute -top-px -right-px -bottom-px -left-px rounded-2xl bg-gradient-to-br from-brand-500/20 via-transparent to-purple-500/20 opacity-30 pointer-events-none" />

            <div className="relative">
              <div className="mb-6">
                <h3 className="text-xl font-bold text-white">Axle Pay</h3>
                <p className="mt-1 text-sm text-brand-400">Food Truck Growth Platform</p>
              </div>

              <div className="space-y-4">
                {axleItems.map((item, i) => (
                  <div key={item.text} className="flex items-center gap-3">
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500/15">
                      <item.icon size={12} className="text-emerald-400" />
                    </div>
                    <span className="text-sm font-medium text-white">{item.text}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 rounded-xl border border-brand-500/20 bg-brand-500/5 p-4">
                <p className="text-sm text-surface-300">
                  We handle payments <em>and</em> help you grow — with a free website, catering tools, and local support built in.
                </p>
              </div>

              <a
                href="#cta"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand-500 to-purple-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-500/25 transition-all hover:shadow-brand-500/40 hover:brightness-110"
              >
                Get Started
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
