import { motion } from 'framer-motion';
import { MapPin, Truck, Coffee, IceCream, Flame, Star } from 'lucide-react';

const truckTypes = [
  { icon: Flame, label: 'BBQ Trailers', desc: 'Smoky brisket and slow-cooked ribs' },
  { icon: Truck, label: 'Taco Trucks', desc: 'Authentic street tacos and burritos' },
  { icon: Coffee, label: 'Coffee Carts', desc: 'Espresso, cold brew, and lattes' },
  { icon: IceCream, label: 'Dessert Trucks', desc: 'Ice cream, churros, and pastries' },
];

export default function AustinSection() {
  return (
    <section className="relative overflow-hidden border-y border-white/5 py-24 lg:py-32">
      <div className="absolute inset-0">
        <div className="absolute left-1/3 top-0 h-96 w-96 rounded-full bg-brand-500/5 blur-3xl" />
        <div className="absolute right-1/3 bottom-0 h-96 w-96 rounded-full bg-purple-500/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:items-center lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="lg:w-1/2"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-500/30 bg-brand-500/10 px-4 py-1.5 text-sm font-medium text-brand-400">
              <MapPin size={14} />
              Austin, Texas
            </span>

            <h2 className="mt-6 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              Built for{' '}
              <span className="gradient-text">Austin Food Trucks</span>
            </h2>

            <p className="mt-4 text-lg leading-relaxed text-surface-400">
              From taco trucks and BBQ trailers to coffee carts and dessert vendors, Axle Pay helps
              Austin food truck owners reduce costs and attract more customers.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-4">
              {truckTypes.map((truck, i) => (
                <motion.div
                  key={truck.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="group rounded-xl border border-white/5 bg-surface-900/40 p-4 transition-all hover:border-white/15 hover:bg-surface-900/70"
                >
                  <truck.icon size={20} className="mb-2 text-brand-400" />
                  <div className="text-sm font-semibold text-white">{truck.label}</div>
                  <div className="text-xs text-surface-400">{truck.desc}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-12 lg:mt-0 lg:w-1/2"
          >
            <div className="relative">
              <div className="absolute -inset-2 rounded-3xl bg-gradient-to-br from-brand-500/10 to-purple-500/10 blur-2xl" />
              <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-surface-900/60 p-8 backdrop-blur-sm">
                {/* Austin skyline abstract */}
                <div className="mb-6 flex h-40 items-end justify-center gap-2">
                  {[
                    { h: 60, color: 'from-brand-500/30 to-brand-500/10' },
                    { h: 90, color: 'from-brand-500/40 to-brand-500/15' },
                    { h: 120, color: 'from-purple-500/40 to-purple-500/15' },
                    { h: 80, color: 'from-brand-500/35 to-brand-500/12' },
                    { h: 100, color: 'from-purple-500/35 to-purple-500/12' },
                    { h: 55, color: 'from-brand-500/25 to-brand-500/8' },
                    { h: 70, color: 'from-brand-500/30 to-brand-500/10' },
                    { h: 45, color: 'from-purple-500/25 to-purple-500/8' },
                  ].map((b, i) => (
                    <motion.div
                      key={i}
                      className={`w-6 rounded-t-md bg-gradient-to-t ${b.color}`}
                      initial={{ height: 0 }}
                      whileInView={{ height: b.h }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
                    />
                  ))}
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between rounded-xl bg-surface-800/50 p-4">
                    <div className="flex items-center gap-3">
                      <MapPin size={18} className="text-brand-400" />
                      <span className="text-sm font-medium text-white">Austin Metro Area</span>
                    </div>
                    <span className="text-sm font-semibold text-brand-400">150+ trucks</span>
                  </div>

                  <div className="flex items-center justify-between rounded-xl bg-surface-800/50 p-4">
                    <div className="flex items-center gap-3">
                      <Star size={18} className="text-yellow-400" />
                      <span className="text-sm font-medium text-white">Average Savings</span>
                    </div>
                    <span className="text-sm font-semibold text-emerald-400">43% on fees</span>
                  </div>

                  <div className="flex items-center justify-between rounded-xl bg-surface-800/50 p-4">
                    <div className="flex items-center gap-3">
                      <Truck size={18} className="text-purple-400" />
                      <span className="text-sm font-medium text-white">Free Websites Built</span>
                    </div>
                    <span className="text-sm font-semibold text-purple-400">90+ sites</span>
                  </div>
                </div>

                <p className="mt-6 text-center text-sm text-surface-500">
                  Expanding to San Antonio, Dallas, and Houston soon
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
