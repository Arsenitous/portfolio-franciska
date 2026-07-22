'use client';

import { motion, useMotionValue, useTransform } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Download, Sparkles } from 'lucide-react';
import { contactInfo } from '@/data/contactData';

// Floating preview thumbnails from real projects
const floatingImages = [
  { src: '/projects/festival-vocal.png', className: 'absolute -top-8 -left-8 w-24 h-24 lg:w-32 lg:h-32', delay: 0 },
  { src: '/projects/dynoboo.png', className: 'absolute top-1/2 -right-12 w-20 h-20 lg:w-28 lg:h-28', delay: 1 },
  { src: '/projects/workshop-flowerpot-1.png', className: 'absolute -bottom-8 left-8 w-28 h-28 lg:w-36 lg:h-36', delay: 0.5 },
];

const highlights = [
  { number: '3+', label: 'Years Experience' },
  { number: '10+', label: 'Projects Done' },
  { number: '5+', label: 'Happy Clients' },
];

export default function HomePage() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const parallaxX = useTransform(x, [-500, 500], [-12, 12]);
  const parallaxY = useTransform(y, [-500, 500], [-12, 12]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  };

  return (
    <div>
      {/* ─── HERO SECTION ─── */}
      <section
        className="min-h-screen flex items-center justify-center pt-24 pb-16 px-6 lg:px-16 overflow-hidden relative"
        onMouseMove={handleMouseMove}
      >
        {/* Ambient glow bg */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-accent/10 rounded-full blur-[120px]" />
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-accent/5 rounded-full blur-[80px]" />
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          {/* Left – Text */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col space-y-6 text-center lg:text-left"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-medium w-fit mx-auto lg:mx-0"
            >
              <Sparkles size={14} />
              Available for Freelance Work
            </motion.div>

            <h1 className="text-5xl lg:text-7xl font-bold leading-[1.1] tracking-tight">
              Hello, I&apos;m{' '}
              <span className="relative">
                <span className="text-accent">Franciska</span>
                <br />
                <span className="text-accent">Angelica</span>
              </span>
            </h1>

            <p className="text-lg lg:text-xl text-text-sub font-medium">
              Graphic Designer · Virtual Assistant · Founder{' '}
              <a
                href="https://www.instagram.com/dynoboo/?hl=en"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline"
              >
                DynoBoo
              </a>
            </p>

            <p className="text-base text-text-sub max-w-lg mx-auto lg:mx-0 leading-relaxed">
              I help brands and ideas come to life through clean, effective, and visually engaging design.
              Passionate about blending aesthetics with purpose.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-2">
              <Link
                href="/contact"
                className="group px-8 py-3.5 bg-accent text-primary font-bold rounded-full hover:bg-accent-hover transition-all duration-300 flex items-center justify-center gap-2 hover:shadow-[0_0_30px_rgba(250,204,21,0.4)]"
              >
                Let&apos;s Work Together{' '}
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
              <Link
                href="/projects"
                className="px-8 py-3.5 border-2 border-white/20 text-text-main font-semibold rounded-full hover:bg-white/5 hover:border-accent/40 transition-all duration-300"
              >
                View My Works
              </Link>
            </div>

            {/* Download CV */}
            <div className="flex justify-center lg:justify-start">
              <a
                href={contactInfo.cvPath}
                download
                className="flex items-center gap-2 text-text-sub hover:text-accent transition-colors duration-300 text-sm"
              >
                <Download size={15} />
                Download CV
              </a>
            </div>
          </motion.div>

          {/* Right – Profile Visual */}
          <div className="relative h-[420px] lg:h-[600px] flex items-center justify-center">
            <motion.div
              style={{ x: parallaxX, y: parallaxY }}
              className="relative w-64 h-64 lg:w-96 lg:h-96 z-10"
            >
              {/* Glow ring */}
              <div className="absolute inset-0 bg-accent rounded-full opacity-15 blur-3xl" />
              <div className="absolute inset-3 rounded-full border border-accent/30" />
              <div className="absolute inset-6 rounded-full border border-accent/15" />

              {/* Profile image */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="absolute inset-0 rounded-full overflow-hidden border-4 border-accent shadow-[0_0_60px_rgba(250,204,21,0.2)]"
              >
                <img
                  src="/profile-about.png"
                  alt="Franciska Angelica"
                  className="w-full h-full object-cover"
                  style={{ objectPosition: 'center 30%' }}
                />
              </motion.div>

              {/* Floating thumbnails */}
              {floatingImages.map((img, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1, y: [0, i % 2 === 0 ? -12 : 12, 0] }}
                  transition={{
                    opacity: { delay: 0.6 + i * 0.15, duration: 0.4 },
                    scale: { delay: 0.6 + i * 0.15, duration: 0.4 },
                    y: { repeat: Infinity, duration: 3.5 + i * 0.7, ease: 'easeInOut', delay: img.delay },
                  }}
                  className={`${img.className} rounded-xl overflow-hidden border-2 border-white/20 shadow-2xl`}
                >
                  <img src={img.src} alt="" className="w-full h-full object-cover" />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── STATS BAR ─── */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="px-6 lg:px-16 py-12"
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-3 gap-4 py-8 px-8 bg-white/5 border border-white/10 rounded-3xl backdrop-blur-sm">
            {highlights.map((item, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl lg:text-4xl font-bold text-accent">{item.number}</div>
                <div className="text-text-sub text-sm mt-1">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* ─── QUICK ABOUT TEASER ─── */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="px-6 lg:px-16 py-16"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-accent text-sm font-semibold uppercase tracking-widest">Who I Am</span>
            <h2 className="text-3xl lg:text-4xl font-bold mt-2 mb-5">
              A Creative Mind with a Business Heart
            </h2>
            <p className="text-text-sub leading-relaxed mb-6">
              I&apos;m a Digital Business student specializing in Creative Design &amp; Entrepreneurship.
              I blend visual aesthetics with strategic thinking to craft designs that don&apos;t just look good —
              they solve real problems and make lasting impressions.
            </p>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-accent font-semibold hover:gap-3 transition-all duration-300"
            >
              More About Me <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { emoji: '🎨', title: 'Graphic Design', desc: 'Visual identity & print materials' },
              { emoji: '📱', title: 'Social Media', desc: 'Feed & story design for brands' },
              { emoji: '💻', title: 'Virtual Assistant', desc: 'Admin & digital support' },
              { emoji: '🚀', title: 'Entrepreneur', desc: 'Founder of DynoBoo craft business' },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                className="p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-accent/30 transition-all duration-300"
              >
                <div className="text-2xl mb-2">{item.emoji}</div>
                <h4 className="font-semibold text-sm mb-1">{item.title}</h4>
                <p className="text-text-sub text-xs">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* ─── FEATURED PROJECTS CTA ─── */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="px-6 lg:px-16 py-20"
      >
        <div className="max-w-7xl mx-auto text-center">
          <span className="text-accent text-sm font-semibold uppercase tracking-widest">My Work</span>
          <h2 className="text-3xl lg:text-4xl font-bold mt-2 mb-4">Selected Projects</h2>
          <p className="text-text-sub max-w-xl mx-auto mb-10">
            A glimpse of my creative work — from event design to handmade business branding.
          </p>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
            {[
              '/projects/festival-vocal.png',
              '/projects/dynoboo.png',
              '/projects/virtual-assistant.png',
            ].map((src, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.03 }}
                className="aspect-video rounded-2xl overflow-hidden border border-white/10"
              >
                <img src={src} alt="" className="w-full h-full object-cover" />
              </motion.div>
            ))}
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-accent text-primary font-bold rounded-full hover:bg-accent-hover transition-all duration-300 hover:shadow-[0_0_30px_rgba(250,204,21,0.3)]"
          >
            View All Projects <ArrowRight size={16} />
          </Link>
        </div>
      </motion.section>
    </div>
  );
}
