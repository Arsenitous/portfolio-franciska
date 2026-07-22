'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, Phone, MapPin, FileText, CheckCircle } from 'lucide-react';
import AnimatedSection from '@/components/ui/AnimatedSection';
import { contactInfo, socialLinks } from '@/data/contactData';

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
const ThreadsIcon = () => (
  <svg width={20} height={20} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.586-1.308-.883-2.359-.89h-.029c-.844 0-1.992.232-2.721 1.32L7.734 7.847c.98-1.454 2.568-2.256 4.478-2.256h.044c3.194.02 5.097 1.975 5.287 5.388.108.046.216.094.321.142 1.49.7 2.58 1.761 3.154 3.07.797 1.82.871 4.79-1.548 7.158-1.85 1.81-4.094 2.628-7.277 2.65Zm1.003-11.69c-.242 0-.487.007-.739.021-1.836.103-2.98.946-2.916 2.143.067 1.256 1.452 1.839 2.784 1.767 1.224-.065 2.818-.543 3.086-3.71a10.5 10.5 0 0 0-2.215-.221z" />
  </svg>
);

const socialIconMap = { linkedin: LinkedInIcon, instagram: InstagramIcon, tiktok: TikTokIcon, facebook: FacebookIcon, threads: ThreadsIcon };

const contactCards = [
  {
    icon: Mail,
    label: 'Email',
    value: contactInfo.email,
    href: `mailto:${contactInfo.email}`,
    desc: 'Send me an email anytime',
  },
  {
    icon: Phone,
    label: 'WhatsApp',
    value: contactInfo.phone,
    href: contactInfo.whatsapp,
    desc: 'Chat with me on WhatsApp',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: contactInfo.location,
    href: null,
    desc: 'Available for remote work worldwide',
  },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const mailtoUrl = `mailto:${contactInfo.email}?subject=${encodeURIComponent(
      formData.subject || 'Portfolio Contact'
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    )}`;
    window.open(mailtoUrl, '_blank');
    setSubmitted(true);
  };

  return (
    <div className="pt-20">
      {/* ─── HEADER ─── */}
      <section className="py-20 px-6 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="text-center mb-16">
            <span className="text-accent text-sm font-semibold uppercase tracking-widest">Get In Touch</span>
            <h1 className="text-4xl lg:text-6xl font-bold mt-3 mb-4">Let&apos;s Work Together</h1>
            <p className="text-text-sub max-w-2xl mx-auto text-lg">
              Have a project in mind, want to collaborate, or just want to say hi?
              I&apos;d love to hear from you!
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14">
            {/* ─── FORM ─── */}
            <AnimatedSection direction="left">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="h-full flex flex-col items-center justify-center text-center py-16 bg-white/5 border border-accent/20 rounded-3xl"
                >
                  <CheckCircle size={60} className="text-accent mb-5" />
                  <h3 className="text-2xl font-bold mb-2">Message Sent! 🎉</h3>
                  <p className="text-text-sub max-w-sm">
                    Your email client should have opened. I&apos;ll get back to you as soon as possible!
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-6 px-6 py-2 border border-accent/30 text-accent rounded-full hover:bg-accent/10 transition-colors text-sm"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-text-sub mb-2">
                        Your Name
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Jane Doe"
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/50 transition-all text-text-main placeholder:text-text-sub/50"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-text-sub mb-2">
                        Your Email
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="jane@example.com"
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/50 transition-all text-text-main placeholder:text-text-sub/50"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-text-sub mb-2">
                      Subject
                    </label>
                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Project Collaboration"
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/50 transition-all text-text-main placeholder:text-text-sub/50"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-text-sub mb-2">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Hi Franciska, I'd love to work with you on..."
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/50 transition-all text-text-main placeholder:text-text-sub/50 resize-none"
                    />
                  </div>
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-4 bg-accent text-primary font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-accent-hover transition-all hover:shadow-[0_0_30px_rgba(250,204,21,0.4)]"
                  >
                    Send Message <Send size={18} />
                  </motion.button>
                </form>
              )}

              {/* Download CV card */}
              <div className="mt-5 p-5 bg-white/5 border border-white/10 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <h4 className="font-bold mb-0.5">Want to know more?</h4>
                  <p className="text-sm text-text-sub">Download my resume for a detailed overview.</p>
                </div>
                <a
                  href={contactInfo.cvPath}
                  download
                  className="flex items-center gap-2 px-5 py-2.5 border border-accent text-accent rounded-full hover:bg-accent/10 transition-colors text-sm font-semibold whitespace-nowrap"
                >
                  <FileText size={15} />
                  Download CV
                </a>
              </div>
            </AnimatedSection>

            {/* ─── CONTACT INFO ─── */}
            <AnimatedSection direction="right" delay={0.1} className="flex flex-col justify-center gap-8">
              {/* Contact Cards */}
              <div className="space-y-4">
                {contactCards.map((card, i) => {
                  const Icon = card.icon;
                  const content = (
                    <motion.div
                      key={i}
                      whileHover={{ x: 6 }}
                      className="flex items-center gap-5 p-5 bg-white/5 border border-white/10 rounded-2xl hover:border-accent/40 transition-all duration-300 cursor-pointer group"
                    >
                      <div className="w-12 h-12 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center text-accent shrink-0 group-hover:bg-accent/20 transition-colors duration-300">
                        <Icon size={22} />
                      </div>
                      <div>
                        <p className="text-text-sub text-xs mb-0.5">{card.label}</p>
                        <p className="font-semibold text-text-main text-sm group-hover:text-accent transition-colors duration-300">
                          {card.value}
                        </p>
                        <p className="text-text-sub text-xs mt-0.5">{card.desc}</p>
                      </div>
                    </motion.div>
                  );
                  return card.href ? (
                    <a
                      key={i}
                      href={card.href}
                      target={card.href.startsWith('mailto') ? undefined : '_blank'}
                      rel="noopener noreferrer"
                    >
                      {content}
                    </a>
                  ) : (
                    <div key={i}>{content}</div>
                  );
                })}
              </div>

              {/* Social Links */}
              <div>
                <h3 className="text-xl font-bold mb-5">Connect with Me</h3>
                <div className="flex flex-wrap gap-3">
                  {socialLinks.map((social) => {
                    const Icon = socialIconMap[social.id];
                    return (
                      <a
                        key={social.id}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.label}
                        className="flex items-center gap-2 px-4 py-2.5 bg-white/5 border border-white/10 rounded-full hover:bg-accent hover:text-primary hover:border-accent transition-all duration-300 hover:-translate-y-1 text-text-sub text-sm font-medium"
                      >
                        {Icon && <Icon />}
                        {social.label}
                      </a>
                    );
                  })}
                </div>
              </div>

              {/* Availability badge */}
              <div className="p-5 bg-green-500/10 border border-green-500/20 rounded-2xl flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse shrink-0" />
                <div>
                  <p className="text-green-300 font-semibold text-sm">Currently Available</p>
                  <p className="text-text-sub text-xs mt-0.5">
                    Open to freelance projects, collaborations, and full-time opportunities.
                  </p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </div>
  );
}
