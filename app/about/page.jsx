'use client';

import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Download, ExternalLink } from 'lucide-react';
import AnimatedSection from '@/components/ui/AnimatedSection';
import { contactInfo, socialLinks } from '@/data/contactData';
import { services } from '@/data/skillsData';

const LinkedInIcon = () => (
  <svg width={20} height={20} viewBox="0 0 24 24" fill="currentColor">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>
  </svg>
);
const InstagramIcon = () => (
  <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
);
const TikTokIcon = () => (
  <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/>
  </svg>
);
const FacebookIcon = () => (
  <svg width={20} height={20} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);

const socialIconMap = { linkedin: LinkedInIcon, instagram: InstagramIcon, tiktok: TikTokIcon, facebook: FacebookIcon };

export default function AboutPage() {
  return (
    <div className="pt-20">
      {/* ─── HEADER ─── */}
      <section className="py-20 px-6 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="text-center mb-16">
            <span className="text-accent text-sm font-semibold uppercase tracking-widest">Get to Know Me</span>
            <h1 className="text-4xl lg:text-6xl font-bold mt-3 mb-4">About Me</h1>
            <p className="text-text-sub max-w-2xl mx-auto text-lg">
              A passionate creative professional who believes that great design is where art meets purpose.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Profile Card */}
            <AnimatedSection
              direction="left"
              className="lg:col-span-4 bg-white/5 border border-white/10 rounded-3xl p-8 flex flex-col items-center text-center shadow-xl backdrop-blur-sm hover:border-accent/30 transition-all duration-500"
            >
              <div className="relative mb-6">
                <div className="w-48 h-56 rounded-[2rem] overflow-hidden border-2 border-accent shadow-[0_0_30px_rgba(250,204,21,0.2)]">
                  <img
                    src="/profile-about.png"
                    alt="Franciska Angelica"
                    className="w-full h-full object-cover"
                    style={{ objectPosition: 'center 30%' }}
                  />
                </div>
                <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-accent rounded-full flex items-center justify-center text-primary text-sm font-bold">
                  ✓
                </div>
              </div>

              <h2 className="text-2xl font-bold mb-1">Franciska Angelica</h2>
              <p className="text-accent text-sm font-medium mb-5">Graphic Designer &amp; VA</p>

              {/* Social Icons */}
              <div className="flex gap-3 mb-7">
                {socialLinks.map((s) => {
                  const Icon = socialIconMap[s.id];
                  return (
                    <a
                      key={s.id}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-accent hover:text-primary hover:border-accent transition-all duration-300 hover:scale-110 text-text-sub"
                    >
                      {Icon && <Icon />}
                    </a>
                  );
                })}
              </div>

              {/* Contact Info */}
              <div className="w-full space-y-4 text-left mb-7">
                <a
                  href={`tel:${contactInfo.phone}`}
                  className="flex items-center gap-3 text-text-sub hover:text-text-main transition-colors group"
                >
                  <Phone size={16} className="text-accent shrink-0" />
                  <span className="text-sm">{contactInfo.phone}</span>
                </a>
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="flex items-center gap-3 text-text-sub hover:text-text-main transition-colors group"
                >
                  <Mail size={16} className="text-accent shrink-0" />
                  <span className="text-sm">{contactInfo.email}</span>
                </a>
                <div className="flex items-center gap-3 text-text-sub">
                  <MapPin size={16} className="text-accent shrink-0" />
                  <span className="text-sm">{contactInfo.location}</span>
                </div>
              </div>

              <a
                href={contactInfo.cvPath}
                download
                className="w-full py-3 bg-accent text-primary font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-accent-hover transition-all duration-300 hover:shadow-[0_0_20px_rgba(250,204,21,0.3)]"
              >
                <Download size={16} />
                Download CV
              </a>
            </AnimatedSection>

            {/* Right – Description */}
            <div className="lg:col-span-8 flex flex-col justify-start gap-8">
              <AnimatedSection direction="right" delay={0.1}>
                <h2 className="text-3xl font-bold mb-4">My Story</h2>
                <p className="text-text-sub text-lg leading-relaxed mb-4">
                  I am a <span className="text-text-main font-medium">Digital Business student</span> with a strong focus on{' '}
                  <span className="text-accent font-medium">Creative Design &amp; Entrepreneurship</span>. Passionate about
                  blending visual aesthetics with business strategies, I strive to create designs that are not only
                  beautiful but also solve real-world problems.
                </p>
                <p className="text-text-sub leading-relaxed">
                  My journey involves continuous learning, exploring new creative mediums, and building meaningful
                  connections in the creative industry. As the founder of{' '}
                  <a
                    href="https://www.instagram.com/dynoboo/?hl=en"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent hover:underline inline-flex items-center gap-1"
                  >
                    DynoBoo <ExternalLink size={12} />
                  </a>{' '}
                  — a handmade craft and creative business — I&apos;ve learned to merge passion with entrepreneurship.
                </p>
              </AnimatedSection>

              {/* What I Do */}
              <AnimatedSection delay={0.2}>
                <h3 className="text-2xl font-bold mb-5">What I Do</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                  {services.map((service, i) => (
                    <motion.div
                      key={i}
                      whileHover={{ y: -4, scale: 1.02 }}
                      className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-accent/40 hover:bg-white/10 transition-all duration-300 text-center"
                    >
                      <div className="text-xl mb-2">{service.icon}</div>
                      <div className="text-xs font-medium text-text-sub">{service.title}</div>
                    </motion.div>
                  ))}
                </div>
              </AnimatedSection>

              {/* Career Goal */}
              <AnimatedSection delay={0.3}>
                <div className="p-5 bg-accent/10 border border-accent/20 rounded-2xl">
                  <p className="text-text-main font-medium">
                    <span className="text-accent">Career Goals: </span>
                    Virtual Assistant · Graphic Designer · Accounting · Entrepreneur
                  </p>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
