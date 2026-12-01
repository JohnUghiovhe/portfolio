import React from 'react';
import Iconify from '../Iconify';
import { SOCIAL_LINKS } from '../../mock/profile';

// ----------------------------------------------------------------------

export default function SocialLinks() {
  return (
    <div className="flex space-x-5">
      {SOCIAL_LINKS.map(({ icon, link }, index) => (
        <a
          key={`link ${index}`}
          href={link}
          rel="noreferrer"
          target="_blank"
          className="inline-flex items-center rounded-xl border border-white/25 bg-white/10 p-3 text-center text-sm font-semibold text-white shadow-md shadow-[#0a0f2c]/60 backdrop-blur-sm transition hover:-translate-y-0.5 hover:border-[#ffd166]/70 hover:bg-[#2a1b1d] focus:outline-none focus:ring-2 focus:ring-[#ff8a00]"
        >
          <Iconify classes="text-xl" icon={icon} />
        </a>
      ))}
    </div>
  );
}
