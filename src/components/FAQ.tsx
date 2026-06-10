import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    q: 'How much can I save?',
    a: 'Most food truck owners save between 30-50% on processing fees. Our average customer saves over $300 per month. The exact amount depends on your volume and current rates, which we analyze for free.',
  },
  {
    q: 'Is the website really free?',
    a: 'Yes, 100%. When you switch to Axle Pay, we build and host a professional website for your food truck at no additional cost. This includes your menu, location info, catering forms, and more. No hidden fees, no monthly website charges.',
  },
  {
    q: 'How long does switching take?',
    a: 'Most food trucks are fully switched over within 48 hours. We handle the entire transition, including hardware setup, so you experience zero downtime. Your website is typically ready within one week.',
  },
  {
    q: 'Do I need new hardware?',
    a: 'We provide everything you need. Our terminals and card readers work with WiFi or cellular data, perfect for food truck environments. If you already have compatible hardware, we can often use it.',
  },
  {
    q: 'What processors do you replace?',
    a: 'We replace Square, Clover, Toast, Heartland, First Data, and most other payment processors. Our team handles the full transition regardless of your current provider.',
  },
  {
    q: 'Is there a contract?',
    a: 'No long-term contracts. We earn your business every month. If you\'re not satisfied, you can switch back at any time. We\'re confident you won\'t want to.',
  },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-white/5">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between py-5 text-left transition-colors hover:text-white"
      >
        <span className="pr-4 text-base font-medium text-surface-200">{q}</span>
        <ChevronDown
          size={20}
          className={`shrink-0 text-surface-400 transition-transform duration-300 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="pb-5 leading-relaxed text-surface-400">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  return (
    <section id="faq" className="relative py-24 lg:py-32">
      <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="text-sm font-semibold uppercase tracking-wider text-brand-400">
            FAQ
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            Common{' '}
            <span className="gradient-text">questions.</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-12"
        >
          {faqs.map((faq) => (
            <FAQItem key={faq.q} q={faq.q} a={faq.a} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
