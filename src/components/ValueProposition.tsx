import { motion } from 'framer-motion';
import { DollarSign, Users, Headphones } from 'lucide-react';

const cards = [
  {
    icon: DollarSign,
    title: 'Save Money',
    description: 'Reduce unnecessary payment processing costs and keep more of your revenue.',
    gradient: 'from-emerald-500 to-teal-500',
    glow: 'shadow-emerald-500/20',
  },
  {
    icon: Users,
    title: 'Get More Customers',
    description: 'Professional websites, online menus, catering forms, and local SEO.',
    gradient: 'from-brand-500 to-blue-500',
    glow: 'shadow-brand-500/20',
  },
  {
    icon: Headphones,
    title: 'Local Support',
    description: 'Real people who understand food truck businesses and the Austin market.',
    gradient: 'from-purple-500 to-pink-500',
    glow: 'shadow-purple-500/20',
  },
];

export default function ValueProposition() {
  return (
    <section id="features" className="relative py-24 lg:py-32">
      <div className="absolute inset-0">
        <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-brand-500/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="text-sm font-semibold uppercase tracking-wider text-brand-400">
            Why Switch
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            Everything you need.{' '}
            <span className="gradient-text">Nothing you don't.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-surface-400">
            We built Axle Pay specifically for food truck owners. No bloated features, no hidden fees.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {cards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className={`group relative rounded-2xl border border-white/10 bg-surface-900/50 p-8 transition-all duration-300 hover:border-white/20 hover:bg-surface-900/80`}
            >
              <div className="absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <div className={`absolute -inset-px rounded-2xl bg-gradient-to-b ${card.gradient} opacity-5`} />
              </div>

              <div className="relative">
                <div className={`mb-6 inline-flex rounded-xl bg-gradient-to-br ${card.gradient} p-3 shadow-lg ${card.glow}`}>
                  <card.icon size={24} className="text-white" />
                </div>

                <h3 className="text-xl font-bold text-white">{card.title}</h3>
                <p className="mt-3 leading-relaxed text-surface-400">{card.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
