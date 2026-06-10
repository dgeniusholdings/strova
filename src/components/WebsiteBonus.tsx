import { motion } from 'framer-motion';
import {
  Smartphone,
  UtensilsCrossed,
  ClipboardList,
  QrCode,
  MapPin,
  Search,
  Mail,
  Share2,
  Gift,
  Monitor,
  ExternalLink,
} from 'lucide-react';

const features = [
  { icon: UtensilsCrossed, label: 'Online menu', desc: 'Beautiful, updatable menu display' },
  { icon: ClipboardList, label: 'Catering request form', desc: 'Generate new catering leads' },
  { icon: MapPin, label: 'Google Maps integration', desc: 'Customers find you instantly' },
  { icon: QrCode, label: 'QR code menu', desc: 'Scan at the window to browse' },
  { icon: Smartphone, label: 'Mobile optimization', desc: 'Perfect on every device' },
  { icon: Search, label: 'SEO optimization', desc: 'Rank higher in local search' },
  { icon: Mail, label: 'Contact forms', desc: 'Easy customer communication' },
  { icon: Share2, label: 'Social links', desc: 'Connect all your platforms' },
];

function DesktopMockup() {
  return (
    <div className="relative">
      <div className="absolute -inset-3 rounded-3xl bg-gradient-to-r from-purple-500/15 to-brand-500/15 blur-2xl" />
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-surface-900/90">
        {/* Browser chrome */}
        <div className="flex items-center gap-2 border-b border-white/5 px-4 py-3">
          <div className="h-2.5 w-2.5 rounded-full bg-red-500/70" />
          <div className="h-2.5 w-2.5 rounded-full bg-yellow-500/70" />
          <div className="h-2.5 w-2.5 rounded-full bg-green-500/70" />
          <div className="ml-4 flex-1 rounded-md bg-surface-800/60 px-3 py-1 text-xs text-surface-400">
            tacoloco-austin.com
          </div>
        </div>

        {/* Desktop website */}
        <div className="p-6">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-orange-500 to-red-500" />
              <span className="text-sm font-bold text-white">Taco Loco</span>
            </div>
            <div className="hidden gap-4 text-xs text-surface-400 sm:flex">
              <span className="hover:text-white">Menu</span>
              <span className="hover:text-white">Locations</span>
              <span className="hover:text-white">Catering</span>
              <span className="hover:text-white">About</span>
            </div>
            <div className="rounded-lg bg-brand-500/20 px-3 py-1.5 text-xs font-medium text-brand-300">
              Order Now
            </div>
          </div>

          <div className="mb-4 overflow-hidden rounded-xl bg-gradient-to-br from-orange-500/30 to-red-500/30 p-8">
            <div className="text-lg font-bold text-white">Authentic Austin Tacos</div>
            <div className="mt-1 text-sm text-surface-300">Fresh ingredients, daily specials &amp; catering available</div>
            <div className="mt-3 inline-flex rounded-lg bg-white/20 px-3 py-1.5 text-xs font-medium text-white">
              View Full Menu
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {['Street Tacos $3.50', 'Burrito Bowl $9.99', 'Quesadilla $7.50', 'Nachos Supreme $8.99'].map(
              (item) => (
                <div key={item} className="rounded-lg bg-surface-800/50 p-3 text-xs text-surface-300">
                  {item}
                </div>
              )
            )}
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="rounded-lg bg-surface-800/50 p-3">
              <div className="flex items-center gap-2 text-xs text-surface-300">
                <MapPin size={12} className="text-brand-400" />
                South Congress &amp; 6th - Open Now
              </div>
            </div>
            <div className="rounded-lg bg-surface-800/50 p-3">
              <div className="flex items-center gap-2 text-xs text-surface-300">
                <ClipboardList size={12} className="text-purple-400" />
                Request Catering
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MobileMockup() {
  return (
    <div className="relative mx-auto max-w-[220px]">
      <div className="overflow-hidden rounded-2xl border-2 border-white/10 bg-surface-900/90">
        {/* Phone notch */}
        <div className="mx-auto mt-2 h-4 w-16 rounded-full bg-surface-800" />

        <div className="p-3 pt-2">
          {/* Mobile website */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <div className="h-5 w-5 rounded bg-gradient-to-br from-orange-500 to-red-500" />
              <span className="text-[10px] font-bold text-white">Taco Loco</span>
            </div>
            <div className="h-4 w-4 flex items-center justify-center text-surface-400">
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 12h18M3 6h18M3 18h18"/></svg>
            </div>
          </div>

          <div className="mt-2 overflow-hidden rounded-lg bg-gradient-to-br from-orange-500/25 to-red-500/25 p-3">
            <div className="text-[10px] font-bold text-white">Austin Tacos</div>
            <div className="mt-0.5 text-[8px] text-surface-300">Fresh &amp; local</div>
          </div>

          <div className="mt-2 space-y-1.5">
            {['Tacos $3.50', 'Burrito $9.99', 'Quesadilla $7.50'].map((item) => (
              <div key={item} className="rounded bg-surface-800/50 p-1.5 text-[8px] text-surface-300">
                {item}
              </div>
            ))}
          </div>

          <div className="mt-2 rounded bg-surface-800/50 p-1.5">
            <div className="flex items-center gap-1 text-[8px] text-surface-300">
              <MapPin size={8} className="text-brand-400" />
              SoCo &amp; 6th - Open
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function WebsiteBonus() {
  return (
    <section id="website" className="relative overflow-hidden py-24 lg:py-32">
      <div className="absolute inset-0">
        <div className="absolute left-0 top-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full bg-purple-500/8 blur-3xl" />
        <div className="absolute right-0 bottom-0 h-[400px] w-[400px] rounded-full bg-brand-500/8 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Value badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-8 text-center"
        >
          <div className="inline-flex items-center gap-3 rounded-2xl border border-purple-500/30 bg-gradient-to-r from-purple-500/15 to-brand-500/15 px-6 py-4">
            <Gift size={24} className="text-purple-400" />
            <div className="text-left">
              <div className="text-base font-bold text-white">$2,500+ VALUE INCLUDED</div>
              <div className="text-sm text-purple-300">Professional website at zero cost</div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            The Website You Get{' '}
            <span className="gradient-text">For Free</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-surface-400">
            Most food trucks rely only on Instagram and Facebook. We help you own your online presence.
          </p>
        </motion.div>

        <div className="mt-16 lg:grid lg:items-center lg:gap-16">
          <div className="lg:w-1/2">
            <DesktopMockup />
            <div className="mt-8">
              <MobileMockup />
            </div>
          </div>

          <div className="mt-12 lg:mt-0 lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="grid gap-4 sm:grid-cols-2">
                {features.map((feat, i) => (
                  <motion.div
                    key={feat.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.05 }}
                    className="group rounded-xl border border-white/5 bg-surface-900/40 p-4 transition-all hover:border-white/15 hover:bg-surface-900/70"
                  >
                    <div className="mb-2 flex items-center gap-2">
                      <feat.icon size={16} className="text-brand-400" />
                      <span className="text-sm font-semibold text-white">{feat.label}</span>
                    </div>
                    <p className="text-xs leading-relaxed text-surface-400">{feat.desc}</p>
                  </motion.div>
                ))}
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#cta"
                  className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-500 to-brand-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-purple-500/25 transition-all hover:shadow-purple-500/40 hover:brightness-110"
                >
                  <Monitor size={16} />
                  See Example Website
                  <ExternalLink size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
