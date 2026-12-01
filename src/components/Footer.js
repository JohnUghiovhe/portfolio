import React from 'react';
import Iconify from './Iconify';
import { FOOTER_SOCIAL_LINKS } from '../mock/profile';

// ----------------------------------------------------------------------

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-gray-200 bg-neutral-50/80 dark:border-gray-700 dark:bg-[#0a1929]">
      <div className="container mx-auto max-w-6xl px-4 py-8 sm:px-6">
        {/* Social Links */}
        <div className="mb-6 flex flex-wrap justify-end gap-4">
          {FOOTER_SOCIAL_LINKS.map(({ icon, link, label }, index) => (
            <a
              key={`footer-link-${index}`}
              href={link}
              rel="noreferrer"
              target="_blank"
              className="group inline-flex flex-col items-center space-y-2 transition-transform hover:scale-105"
              aria-label={label}
            >
              <div className="inline-flex items-center rounded-full border border-[var(--accent)] p-3 text-center text-sm font-semibold text-[var(--accent)] transition hover:bg-[var(--accent)] hover:text-[var(--page)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]">
                <Iconify classes="text-xl" icon={icon} />
              </div>
              <span className="text-xs font-semibold text-[var(--muted)]">{label}</span>
            </a>
          ))}
        </div>

        {/* Copyright */}
        <div className="border-t border-[var(--border)] pt-6 text-center">
          <p className="text-sm font-medium text-[var(--muted)]">
            © {currentYear} <span className="font-bold text-[var(--accent)]">John Ughiovhe</span>. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
