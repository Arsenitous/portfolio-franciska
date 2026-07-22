'use client';

import Link from 'next/link';
import { socialLinks, contactInfo } from '@/data/contactData';

const LinkedInIcon = () => (
  <svg width={18} height={18} viewBox="0 0 24 24" fill="currentColor">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>
  </svg>
);
const InstagramIcon = () => (
  <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
);
const TikTokIcon = () => (
  <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/>
  </svg>
);
const FacebookIcon = () => (
  <svg width={18} height={18} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);

const socialIcons = {
  linkedin: LinkedInIcon,
  instagram: InstagramIcon,
  tiktok: TikTokIcon,
  facebook: FacebookIcon,
};

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Skills', path: '/skills' },
  { label: 'Projects', path: '/projects' },
  { label: 'Contact', path: '/contact' },
];

const Footer = () => {
  return (
    <footer className="bg-primary border-t border-white/10 pt-14 pb-8 px-6 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center font-bold text-primary text-lg">
                FA
              </div>
              <span className="text-text-main font-semibold tracking-wide">Franciska Angelica</span>
            </div>
            <p className="text-text-sub text-sm leading-relaxed">
              Graphic Designer &amp; Creative Professional based in Pontianak, Indonesia.
              Crafting visual experiences that inspire and connect.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-text-main font-semibold mb-4 text-sm tracking-wider uppercase">Quick Links</h4>
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  href={link.path}
                  className="text-text-sub hover:text-accent transition-colors duration-200 text-sm"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact & Social */}
          <div>
            <h4 className="text-text-main font-semibold mb-4 text-sm tracking-wider uppercase">Connect</h4>
            <div className="flex gap-3 mb-5">
              {socialLinks.map((social) => {
                const Icon = socialIcons[social.id];
                return (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-accent hover:text-primary hover:border-accent transition-all duration-300 hover:-translate-y-1 text-text-sub"
                  >
                    {Icon && <Icon />}
                  </a>
                );
              })}
            </div>
            <a
              href={`mailto:${contactInfo.email}`}
              className="text-text-sub hover:text-accent transition-colors text-sm"
            >
              {contactInfo.email}
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-text-sub text-xs">
            &copy; {new Date().getFullYear()} Franciska Angelica. All rights reserved.
          </p>
          <p className="text-text-sub text-xs">
            Designed &amp; Built with <span className="text-accent">♥</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
