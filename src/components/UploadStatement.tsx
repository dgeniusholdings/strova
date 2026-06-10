import { useState } from 'react';
import { motion } from 'framer-motion';
import { Upload, FileText, Image, Search, TrendingDown, ArrowRight, CheckCircle2 } from 'lucide-react';

const steps = [
  { icon: Upload, label: 'Upload', desc: 'Share your statement' },
  { icon: Search, label: 'Analyze', desc: 'We review your fees' },
  { icon: FileText, label: 'Review Savings', desc: 'See your opportunity' },
  { icon: CheckCircle2, label: 'Switch If It Makes Sense', desc: 'Zero pressure' },
];

export default function UploadStatement() {
  const [dragActive, setDragActive] = useState(false);

  return (
    <section id="upload" className="relative py-24 lg:py-32">
      <div className="absolute inset-0">
        <div className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-brand-500/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="text-sm font-semibold uppercase tracking-wider text-brand-400">
            Free Analysis
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            See How Much You&apos;re{' '}
            <span className="gradient-text">Overpaying</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-surface-400">
            Upload a recent processing statement and we&apos;ll analyze it for free.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-12"
        >
          <div className="relative">
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-brand-500/15 to-purple-500/15 blur-xl" />
            <div className="relative rounded-2xl border border-white/10 bg-surface-900/80 p-8 backdrop-blur-sm">
              {/* Drag-and-drop zone */}
              <div
                onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
                onDragLeave={() => setDragActive(false)}
                onDrop={(e) => { e.preventDefault(); setDragActive(false); }}
                className={`relative flex flex-col items-center justify-center rounded-xl border-2 border-dashed p-10 transition-all ${
                  dragActive
                    ? 'border-brand-400 bg-brand-500/10'
                    : 'border-white/10 bg-surface-800/30 hover:border-white/20 hover:bg-surface-800/50'
                }`}
              >
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500/20 to-purple-500/20">
                  <Upload size={24} className="text-brand-400" />
                </div>
                <p className="text-base font-semibold text-white">
                  Drag &amp; drop your statement here
                </p>
                <p className="mt-1 text-sm text-surface-400">
                  or click to browse files
                </p>

                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  {[
                    { icon: FileText, label: 'PDF' },
                    { icon: Image, label: 'Screenshot' },
                    { icon: Image, label: 'Statement Image' },
                  ].map((type) => (
                    <span
                      key={type.label}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-surface-800/50 px-3 py-1.5 text-xs font-medium text-surface-300"
                    >
                      <type.icon size={12} className="text-brand-400" />
                      {type.label}
                    </span>
                  ))}
                </div>
              </div>

              {/* Process steps */}
              <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {steps.map((step, i) => (
                  <motion.div
                    key={step.label}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.1 }}
                    className="rounded-xl bg-surface-800/40 p-4 text-center"
                  >
                    <step.icon size={18} className="mx-auto mb-2 text-brand-400" />
                    <div className="text-xs font-semibold text-white">{step.label}</div>
                    <div className="mt-0.5 text-[10px] text-surface-500">{step.desc}</div>
                  </motion.div>
                ))}
              </div>

              <a
                href="#cta"
                className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-500 to-purple-500 px-6 py-4 text-base font-semibold text-white shadow-lg shadow-brand-500/25 transition-all hover:shadow-brand-500/40 hover:brightness-110"
              >
                <Upload size={18} />
                Upload My Statement
                <ArrowRight size={18} />
              </a>

              <p className="mt-3 text-center text-xs text-surface-500">
                100% free &middot; No obligation &middot; Results within 24 hours
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
