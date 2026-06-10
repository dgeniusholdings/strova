import { motion } from 'framer-motion';
import { Upload, Search, Globe, TrendingDown } from 'lucide-react';

const steps = [
  {
    icon: Upload,
    number: '01',
    title: 'Upload your statement',
    description: 'Share your current processing statement and we\'ll review it for free.',
  },
  {
    icon: Search,
    number: '02',
    title: 'We analyze your costs',
    description: 'Our team identifies hidden fees and shows you exactly how much you can save.',
  },
  {
    icon: Globe,
    number: '03',
    title: 'We build your website',
    description: 'Get a professional, mobile-optimized website with your menu, location, and catering forms.',
  },
  {
    icon: TrendingDown,
    number: '04',
    title: 'Start saving money',
    description: 'Switch over seamlessly and start keeping more of every dollar you earn.',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-24 lg:py-32">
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
            How It Works
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            Four steps to{' '}
            <span className="gradient-text">keeping more.</span>
          </h2>
        </motion.div>

        <div className="mt-16 relative">
          {/* Timeline line */}
          <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-brand-500/50 via-purple-500/50 to-transparent lg:block" />

          <div className="grid gap-8 lg:gap-12">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`flex items-center gap-6 lg:gap-12 ${
                  i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                }`}
              >
                <div className={`flex-1 ${i % 2 === 0 ? 'lg:text-right' : 'lg:text-left'}`}>
                  <div className="glass rounded-2xl p-6 lg:p-8">
                    <div className="flex items-center gap-3 lg:justify-start">
                      <div className="inline-flex rounded-xl bg-gradient-to-br from-brand-500 to-purple-500 p-2.5">
                        <step.icon size={20} className="text-white" />
                      </div>
                      <span className="text-sm font-bold text-brand-400">Step {step.number}</span>
                    </div>
                    <h3 className="mt-4 text-xl font-bold text-white">{step.title}</h3>
                    <p className="mt-2 leading-relaxed text-surface-400">{step.description}</p>
                  </div>
                </div>

                <div className="relative z-10 hidden h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-brand-500/50 bg-surface-950 text-sm font-bold text-brand-400 lg:flex">
                  {step.number}
                </div>

                <div className="hidden flex-1 lg:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
