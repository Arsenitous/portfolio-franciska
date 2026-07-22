'use client';

import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Download, ExternalLink } from 'lucide-react';
import AnimatedSection from '@/components/ui/AnimatedSection';
import { contactInfo, socialLinks } from '@/data/contactData';
import { services } from '@/data/skillsData';
import { workExperience, organizationExperience, education } from '@/data/experienceData';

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

const socialIconMap = { linkedin: LinkedInIcon, instagram: InstagramIcon, threads: ThreadsIcon, tiktok: TikTokIcon, facebook: FacebookIcon };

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
                    href="https://www.instagram.com/dyno.boo/?hl=en"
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

          {/* ─── EDUCATION ─── */}
          <div className="mt-24">
            <div className="w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent mb-16" />
            
            <AnimatedSection className="text-center mb-16">
              <span className="text-accent text-sm font-semibold uppercase tracking-widest">Academic Background</span>
              <h2 className="text-3xl lg:text-5xl font-bold mt-3 mb-4">Education</h2>
              <p className="text-text-sub max-w-2xl mx-auto">
                My formal education and academic achievements that laid the foundation for my career.
              </p>
            </AnimatedSection>

            <div className="max-w-5xl mx-auto flex flex-col gap-6">
              {education.map((exp, index) => (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="p-6 md:p-8 bg-white/5 border border-white/10 rounded-3xl hover:border-accent/40 transition-all duration-300 group hover:bg-white/10 relative overflow-hidden shadow-lg hover:shadow-[0_0_40px_rgba(250,204,21,0.05)]"
                >
                  <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-[80px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                  
                  <div className="relative z-10 flex flex-col md:flex-row md:items-start gap-6 md:gap-10">
                    <div className="md:w-1/3 shrink-0">
                      <span className="inline-block px-4 py-1.5 bg-accent/10 border border-accent/20 text-accent text-xs font-bold rounded-full mb-4">
                        {exp.period}
                      </span>
                      <h3 className="text-xl lg:text-2xl font-bold text-text-main group-hover:text-accent transition-colors duration-300 mb-1">
                        {exp.title}
                      </h3>
                      <p className="text-text-sub font-medium text-sm">{exp.company}</p>
                    </div>
                    
                    <div className="md:w-2/3">
                      <ul className="space-y-3">
                        {exp.points.map((point, i) => (
                          <li key={i} className="text-sm text-text-sub/90 flex items-start gap-3 group-hover:text-text-main/90 transition-colors">
                            <span className="text-accent mt-0.5 text-sm shrink-0">✨</span>
                            <span className="leading-relaxed">{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* ─── WORK EXPERIENCE ─── */}
          <div className="mt-24">
            <div className="w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent mb-16" />
            
            <AnimatedSection className="text-center mb-16">
              <span className="text-accent text-sm font-semibold uppercase tracking-widest">Career Path</span>
              <h2 className="text-3xl lg:text-5xl font-bold mt-3 mb-4">Work Experience</h2>
              <p className="text-text-sub max-w-2xl mx-auto">
                My professional journey and the roles that have shaped my skills and work ethic.
              </p>
            </AnimatedSection>

            <div className="max-w-5xl mx-auto flex flex-col gap-6">
              {workExperience.map((exp, index) => (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="p-6 md:p-8 bg-white/5 border border-white/10 rounded-3xl hover:border-accent/40 transition-all duration-300 group hover:bg-white/10 relative overflow-hidden shadow-lg hover:shadow-[0_0_40px_rgba(250,204,21,0.05)]"
                >
                  {/* Glow effect on hover */}
                  <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-[80px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                  
                  <div className="relative z-10 flex flex-col md:flex-row md:items-start gap-6 md:gap-10">
                    <div className="md:w-1/3 shrink-0">
                      <span className="inline-block px-4 py-1.5 bg-accent/10 border border-accent/20 text-accent text-xs font-bold rounded-full mb-4">
                        {exp.period}
                      </span>
                      <h3 className="text-xl lg:text-2xl font-bold text-text-main group-hover:text-accent transition-colors duration-300 mb-1">
                        {exp.title}
                      </h3>
                      <p className="text-text-sub font-medium text-sm">{exp.company}</p>
                    </div>
                    
                    <div className="md:w-2/3">
                      <ul className="space-y-3">
                        {exp.points.map((point, i) => (
                          <li key={i} className="text-sm text-text-sub/90 flex items-start gap-3 group-hover:text-text-main/90 transition-colors">
                            <span className="text-accent mt-0.5 text-sm shrink-0">✨</span>
                            <span className="leading-relaxed">{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* ─── ORGANIZATION EXPERIENCE ─── */}
          <div className="mt-24">
            <div className="w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent mb-16" />
            
            <AnimatedSection className="text-center mb-16">
              <span className="text-accent text-sm font-semibold uppercase tracking-widest">Leadership & Involvement</span>
              <h2 className="text-3xl lg:text-5xl font-bold mt-3 mb-4">Organization Experience</h2>
              <p className="text-text-sub max-w-2xl mx-auto">
                My active participation in campus organizations, developing leadership and teamwork skills.
              </p>
            </AnimatedSection>

            <div className="max-w-5xl mx-auto flex flex-col gap-6">
              {organizationExperience.map((exp, index) => (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="p-6 md:p-8 bg-white/5 border border-white/10 rounded-3xl hover:border-accent/40 transition-all duration-300 group hover:bg-white/10 relative overflow-hidden shadow-lg hover:shadow-[0_0_40px_rgba(250,204,21,0.05)]"
                >
                  {/* Glow effect on hover */}
                  <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-[80px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                  
                  <div className="relative z-10 flex flex-col md:flex-row md:items-start gap-6 md:gap-10">
                    <div className="md:w-1/3 shrink-0">
                      <span className="inline-block px-4 py-1.5 bg-accent/10 border border-accent/20 text-accent text-xs font-bold rounded-full mb-4">
                        {exp.period}
                      </span>
                      <h3 className="text-xl lg:text-2xl font-bold text-text-main group-hover:text-accent transition-colors duration-300 mb-1">
                        {exp.title}
                      </h3>
                      <p className="text-text-sub font-medium text-sm">{exp.company}</p>
                    </div>
                    
                    <div className="md:w-2/3">
                      <ul className="space-y-3">
                        {exp.points.map((point, i) => (
                          <li key={i} className="text-sm text-text-sub/90 flex items-start gap-3 group-hover:text-text-main/90 transition-colors">
                            <span className="text-accent mt-0.5 text-sm shrink-0">✨</span>
                            <span className="leading-relaxed">{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
