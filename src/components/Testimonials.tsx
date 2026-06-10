import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Maria Rodriguez',
    business: 'Taco Mama Rita',
    type: 'Taco Truck',
    quote:
      'We switched from Square and started saving hundreds every month. The website paid for itself almost immediately through new catering requests.',
    savings: '$380/mo saved',
    since: 'Customer since 2024',
  },
  {
    name: 'James Washington',
    business: 'Smoke & Soul BBQ',
    type: 'BBQ Trailer',
    quote:
      'The free website alone made the switch worth it. We went from zero online presence to getting catering leads every week. And we save on processing too.',
    savings: '$290/mo saved',
    since: 'Customer since 2024',
  },
  {
    name: 'Sophia Chen',
    business: 'Brew & Go Coffee',
    type: 'Coffee Trailer',
    quote:
      'Customers can finally find our menu, hours, and location online. Processing costs dropped 40% overnight. The local support is incredible.',
    savings: '$210/mo saved',
    since: 'Customer since 2025',
  },
  {
    name: 'Carlos Mendez',
    business: 'Sweet Wheels',
    type: 'Dessert Truck',
    quote:
      'I was skeptical about switching, but the savings analysis was eye-opening. The website brought in 12 new catering jobs in the first month alone.',
    savings: '$350/mo saved',
    since: 'Customer since 2024',
  },
];

export default function Testimonials() {
  return (
    <section className="relative py-24 lg:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-surface-900/50 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="text-sm font-semibold uppercase tracking-wider text-brand-400">
            Testimonials
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            Trusted by{' '}
            <span className="gradient-text">Austin food trucks.</span>
          </h2>
        </motion.div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative rounded-2xl border border-white/5 bg-surface-900/40 p-6 transition-all duration-300 hover:border-white/15 hover:bg-surface-900/70"
            >
              <Quote size={24} className="mb-4 text-brand-500/30" />

              <p className="text-sm leading-relaxed text-surface-300">
                &ldquo;{t.quote}&rdquo;
              </p>

              <div className="mt-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-purple-500 text-sm font-bold text-white">
                    {t.name[0]}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">{t.name}</div>
                    <div className="text-xs text-surface-400">
                      {t.business} &middot; {t.type}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-white/5 pt-4">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400">
                  {t.savings}
                </span>
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star key={j} size={10} className="fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
