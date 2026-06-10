import { Github, Twitter, Linkedin, Instagram } from 'lucide-react';

const footerLinks = {
  Product: ['Payment Processing', 'Free Websites', 'Online Menus', 'Catering Forms', 'QR Code Menus'],
  Company: ['About Us', 'Careers', 'Blog', 'Press'],
  Support: ['Help Center', 'Contact Us', 'Status', 'Documentation'],
  Legal: ['Privacy Policy', 'Terms of Service', 'PCI Compliance', 'Cookie Policy'],
};

const socialLinks = [
  { icon: Twitter, label: 'Twitter' },
  { icon: Instagram, label: 'Instagram' },
  { icon: Linkedin, label: 'LinkedIn' },
  { icon: Github, label: 'GitHub' },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-surface-950 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-6">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-purple-500">
                <span className="text-sm font-black text-white">A</span>
              </div>
              <span className="text-lg font-bold tracking-tight text-white">
                AXLE<span className="gradient-text">PAY</span>
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-surface-400">
              Payment processing built for food trucks. Lower costs, local support, and a free professional
              website included.
            </p>

            <div className="mt-6 flex gap-3">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href="#"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-surface-400 transition-colors hover:border-white/20 hover:text-white"
                >
                  <s.icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-sm font-semibold text-white">{title}</h4>
              <ul className="mt-4 space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-surface-400 transition-colors hover:text-white">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 sm:flex-row">
          <p className="text-sm text-surface-500">
            &copy; {new Date().getFullYear()} Axle Pay. All rights reserved.
          </p>
          <p className="text-sm text-surface-500">
            Made with care in Austin, Texas
          </p>
        </div>
      </div>
    </footer>
  );
}
