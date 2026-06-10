import { motion } from 'framer-motion';
import { MapPin, Shield, Building2, CreditCard } from 'lucide-react';

const stats = [
  { icon: MapPin, label: 'Local Texas Food Trucks', value: '150+' },
  { icon: Building2, label: 'Austin Businesses', value: '200+' },
  { icon: CreditCard, label: 'Secure Payment Processing', value: '256-bit' },
  { icon: Shield, label: 'PCI Compliant', value: 'Level 1' },
];

export default function SocialProof() {
  return (
    <section className="relative border-y border-white/5 bg-surface-900/50 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex flex-col items-center text-center"
            >
              <stat.icon size={24} className="mb-3 text-brand-400" />
              <div className="text-2xl font-bold text-white sm:text-3xl">{stat.value}</div>
              <div className="mt-1 text-sm text-surface-400">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
