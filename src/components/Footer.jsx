import {  FaHeart } from 'react-icons/fa';

import { socialLinks } from '../constant/socialMedia/social';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/5 py-10 px-4">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="text-center sm:text-left">
          <p className="text-xl font-bold gradient-text mb-1">&lt;Ankit /&gt;</p>
          <p className="text-xs text-gray-500">Full Stack Software Engineer · India</p>
        </div>

        {/* Social icons */}
        <div className="flex items-center gap-4">
          {socialLinks.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className="text-gray-500 hover:text-violet-400 transition-colors duration-200"
            >
              <Icon size={18} />
            </a>
          ))}
        </div>

        <p className="text-xs text-gray-600 flex items-center gap-1">
          © {year} Ankit · Made with{' '}
          <FaHeart className="text-pink-500 inline" size={11} /> &amp; React
        </p>
      </div>
    </footer>
  );
}
