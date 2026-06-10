import { motion } from 'framer-motion';
import { ArrowRight, Shield, Zap, TrendingDown, Gift, Clock } from 'lucide-react';

function DashboardMockup() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.4 }}
      className="relative mx-auto mt-12 max-w-4xl lg:mt-16"
    >
      <div className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-brand-500/20 to-purple-500/20 blur-2xl" />
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-surface-900/80 p-6 backdrop-blur-xl">
        {/* Top bar */}
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-3 w-3 rounded-full bg-red-500/80" />
            <div className="h-3 w-3 rounded-full bg-yellow-500/80" />
            <div className="h-3 w-3 rounded-full bg-green-500/80" />
          </div>
          <div className="text-xs text-surface-500">dashboard.axlepay.com</div>
        </div>

        {/* Stats row */}
        <div className="mb-6 grid grid-cols-3 gap-4">
          {[
            { label: 'Monthly Volume', value: '$24,580', change: '+12%', positive: true },
            { label: 'Processing Fees', value: '$391', change: '-43%', positive: true },
            { label: 'Monthly Savings', value: '$294', change: '+$294', positive: true },
          ].map((stat) => (
            <div key={stat.label} className="rounded-xl bg-surface-800/60 p-4">
              <div className="text-xs text-surface-400">{stat.label}</div>
              <div className="mt-1 text-xl font-bold text-white">{stat.value}</div>
              <div className={`mt-1 text-xs font-medium ${stat.positive ? 'text-emerald-400' : 'text-red-400'}`}>
                {stat.change}
              </div>
            </div>
          ))}
        </div>

        {/* Chart */}
        <div className="rounded-xl bg-surface-800/60 p-4">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-sm font-medium text-surface-300">Savings Over Time</span>
            <span className="text-xs text-surface-500">Last 6 months</span>
          </div>
          <div className="flex h-32 items-end gap-2">
            {[35, 42, 55, 48, 65, 78].map((h, i) => (
              <motion.div
                key={i}
                className="flex-1 rounded-t-md bg-gradient-to-t from-brand-500/60 to-brand-500/20"
                initial={{ height: 0 }}
                animate={{ height: `${h}%` }}
                transition={{ duration: 0.6, delay: 0.8 + i * 0.1 }}
              />
            ))}
          </div>
          <div className="mt-2 flex justify-between text-xs text-surface-500">
            <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden pt-20 lg:pt-0">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-brand-500/10 blur-3xl" />
        <div className="absolute right-1/4 bottom-1/4 h-96 w-96 rounded-full bg-purple-500/10 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,#0d0e11_70%)]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:flex lg:min-h-screen lg:items-center lg:px-8">
        <div className="pt-20 pb-8 lg:w-1/2 lg:py-0">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-500/30 bg-brand-500/10 px-4 py-1.5 text-sm font-medium text-brand-400"
          >
            <Zap size={14} />
            Built for Austin Food Trucks
          </motion.div>

          {/* Free Website Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="mb-6 inline-flex items-center gap-3 rounded-xl border border-purple-500/30 bg-gradient-to-r from-purple-500/15 to-brand-500/15 px-5 py-3"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-purple-500 to-brand-500">
              <Gift size={16} className="text-white" />
            </div>
            <div>
              <div className="text-sm font-bold text-white">FREE WEBSITE INCLUDED</div>
              <div className="text-xs font-semibold text-purple-300">$2,500+ VALUE</div>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl"
          >
            Stop Overpaying for{' '}
            <span className="gradient-text">Payment Processing.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-surface-400 sm:text-xl"
          >
            Switch to Axle Pay and get lower processing costs, local Texas support, and a{' '}
            <span className="font-semibold text-white">FREE professional website worth $2,500+</span> built specifically for your food truck.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8 flex flex-col gap-4 sm:flex-row"
          >
            <a
              href="#cta"
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-500 to-purple-500 px-8 py-4 text-base font-semibold text-white shadow-xl shadow-brand-500/25 transition-all hover:shadow-brand-500/40 hover:brightness-110"
            >
              Get My Free Savings Analysis
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#website"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-8 py-4 text-base font-semibold text-white transition-all hover:bg-white/10"
            >
              See the Website Included
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-6 flex flex-wrap items-center gap-6 text-sm"
          >
            <span className="flex items-center gap-2 text-surface-400">
              <Shield size={16} className="text-brand-400" /> PCI Compliant
            </span>
            <span className="flex items-center gap-2 text-surface-400">
              <TrendingDown size={16} className="text-emerald-400" /> Avg 43% savings
            </span>
            <span className="flex items-center gap-2 text-surface-400">
              <Zap size={16} className="text-yellow-400" /> No setup fees
            </span>
          </motion.div>

          {/* Trust text + urgency */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-6 space-y-2"
          >
            <p className="text-sm text-surface-500">
              Built by a Texas web developer from a food truck family.
            </p>
            <p className="flex items-center gap-2 text-sm font-medium text-amber-400/80">
              <Clock size={14} />
              Limited onboarding spots available each month.
            </p>
          </motion.div>
        </div>

        <div className="lg:w-1/2">
          <DashboardMockup />
        </div>
      </div>
    </section>
  );
}
