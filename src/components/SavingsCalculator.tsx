import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calculator, ArrowRight, DollarSign } from 'lucide-react';

export default function SavingsCalculator() {
  const [volume, setVolume] = useState(25000);
  const [ticket, setTicket] = useState(18);

  const currentRate = 0.029 + 0.03; // typical processor rate + markup
  const axleRate = 0.018 + 0.01; // axle rate
  const currentFees = volume * currentRate;
  const axleFees = volume * axleRate;
  const monthlySavings = currentFees - axleFees;
  const annualSavings = monthlySavings * 12;

  const fmt = (n: number) =>
    n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

  return (
    <section id="calculator" className="relative py-24 lg:py-32">
      <div className="absolute inset-0">
        <div className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-brand-500/5 blur-3xl" />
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
            Savings Calculator
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            See your{' '}
            <span className="gradient-text">real savings.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-surface-400">
            Enter your numbers below to see how much you could save every month.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mx-auto mt-16 max-w-2xl"
        >
          <div className="relative">
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-brand-500/20 to-purple-500/20 blur-xl" />
            <div className="relative rounded-2xl border border-white/10 bg-surface-900/80 p-8 backdrop-blur-sm">
              <div className="mb-8 flex items-center gap-3">
                <div className="inline-flex rounded-xl bg-gradient-to-br from-brand-500 to-purple-500 p-2.5">
                  <Calculator size={20} className="text-white" />
                </div>
                <h3 className="text-lg font-bold text-white">Estimate Your Savings</h3>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="mb-2 flex items-center justify-between text-sm font-medium text-surface-300">
                    Monthly Card Volume
                    <span className="text-brand-400">{fmt(volume)}</span>
                  </label>
                  <input
                    type="range"
                    min={5000}
                    max={100000}
                    step={1000}
                    value={volume}
                    onChange={(e) => setVolume(Number(e.target.value))}
                    className="w-full accent-brand-500"
                  />
                  <div className="mt-1 flex justify-between text-xs text-surface-500">
                    <span>$5,000</span>
                    <span>$100,000</span>
                  </div>
                </div>

                <div>
                  <label className="mb-2 flex items-center justify-between text-sm font-medium text-surface-300">
                    Average Ticket Size
                    <span className="text-brand-400">${ticket}</span>
                  </label>
                  <input
                    type="range"
                    min={5}
                    max={100}
                    step={1}
                    value={ticket}
                    onChange={(e) => setTicket(Number(e.target.value))}
                    className="w-full accent-brand-500"
                  />
                  <div className="mt-1 flex justify-between text-xs text-surface-500">
                    <span>$5</span>
                    <span>$100</span>
                  </div>
                </div>
              </div>

              <div className="mt-8 grid grid-cols-3 gap-4">
                <div className="rounded-xl bg-red-500/10 p-4 text-center">
                  <div className="text-xs font-medium text-red-400">Current Fees</div>
                  <div className="mt-1 text-lg font-bold text-red-400">{fmt(currentFees)}</div>
                  <div className="text-xs text-surface-500">/month</div>
                </div>
                <div className="rounded-xl bg-surface-800/60 p-4 text-center">
                  <div className="text-xs font-medium text-brand-400">With Axle Pay</div>
                  <div className="mt-1 text-lg font-bold text-brand-400">{fmt(axleFees)}</div>
                  <div className="text-xs text-surface-500">/month</div>
                </div>
                <div className="rounded-xl bg-emerald-500/10 p-4 text-center">
                  <div className="text-xs font-medium text-emerald-400">You Save</div>
                  <div className="mt-1 text-lg font-bold text-emerald-400">{fmt(annualSavings)}</div>
                  <div className="text-xs text-surface-500">/year</div>
                </div>
              </div>

              <a
                href="#cta"
                className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-500 to-purple-500 px-6 py-4 text-base font-semibold text-white shadow-lg shadow-brand-500/25 transition-all hover:shadow-brand-500/40 hover:brightness-110"
              >
                <DollarSign size={18} />
                Get My Exact Savings Analysis
                <ArrowRight size={18} />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
