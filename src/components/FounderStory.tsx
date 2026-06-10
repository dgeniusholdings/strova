import { motion } from 'framer-motion';
import { Heart, Truck, Users, Star } from 'lucide-react';

export default function FounderStory() {
  return (
    <section className="relative border-t border-white/5 py-24 lg:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-surface-950 via-surface-900/30 to-surface-950" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:items-center lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="lg:w-1/2"
          >
            <span className="text-sm font-semibold uppercase tracking-wider text-brand-400">
              Our Story
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              Built by People Who{' '}
              <span className="gradient-text">Understand Food Trucks</span>
            </h2>

            <div className="mt-6 space-y-4 text-lg leading-relaxed text-surface-400">
              <p>
                Our family owns and operates food trucks, so we understand the challenges of rising costs,
                processing fees, and attracting new customers.
              </p>
              <p>
                Axle Pay was created to help food truck owners keep more of their revenue while building a
                stronger online presence.
              </p>
            </div>

            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-3">
                <div className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-brand-500/20">
                  <Truck size={14} className="text-brand-400" />
                </div>
                <p className="text-base font-medium text-white">
                  We&apos;re not another generic payment processor.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-purple-500/20">
                  <Heart size={14} className="text-purple-400" />
                </div>
                <p className="text-base font-medium text-white">
                  We&apos;re a growth partner built specifically for food trucks.
                </p>
              </div>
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
              <div className="absolute -inset-2 rounded-3xl bg-gradient-to-br from-brand-500/15 to-purple-500/15 blur-2xl" />

              {/* Founder card */}
              <div className="relative rounded-2xl border border-white/10 bg-surface-900/60 p-8 backdrop-blur-sm">
                <div className="flex items-center gap-5">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-purple-500 text-2xl font-bold text-white">
                    DG
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">DGenius Family</h3>
                    <p className="text-sm text-surface-400">Food truck owners &amp; operators since 2015</p>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-4">
                  <div className="rounded-xl bg-surface-800/50 p-4 text-center">
                    <Users size={20} className="mx-auto mb-2 text-brand-400" />
                    <div className="text-sm font-semibold text-white">Family Operated</div>
                    <div className="text-xs text-surface-500">3 food trucks in Austin</div>
                  </div>
                  <div className="rounded-xl bg-surface-800/50 p-4 text-center">
                    <Star size={20} className="mx-auto mb-2 text-purple-400" />
                    <div className="text-sm font-semibold text-white">Firsthand Experience</div>
                    <div className="text-xs text-surface-500">We know the pain points</div>
                  </div>
                </div>

                <div className="mt-4 rounded-xl bg-gradient-to-r from-brand-500/10 to-purple-500/10 p-4">
                  <p className="text-sm italic leading-relaxed text-surface-300">
                    &ldquo;We built what we wished existed — a partner that actually helps food truck owners
                    save money and grow, not just process payments.&rdquo;
                  </p>
                </div>

                <div className="mt-4 flex items-center gap-4 text-xs text-surface-500">
                  <span className="flex items-center gap-1">
                    <div className="h-2 w-2 rounded-full bg-emerald-400" />
                    Based in Austin, TX
                  </span>
                  <span className="flex items-center gap-1">
                    <div className="h-2 w-2 rounded-full bg-brand-400" />
                    Serving 150+ trucks
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
