'use client';

import { motion } from 'framer-motion';
import AnimatedSection from '@/components/ui/AnimatedSection';
import { tools, hardSkills, softSkills, languages } from '@/data/skillsData';

const faviconUrl = (domain) => `https://t3.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=http://${domain}&size=256`;

const toolIconMap = {
  'Adobe Photoshop': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/photoshop/photoshop-original.svg',
  'Adobe Illustrator': 'https://upload.wikimedia.org/wikipedia/commons/f/fb/Adobe_Illustrator_CC_icon.svg',
  'CorelDRAW': faviconUrl('coreldraw.com'),
  'Canva': faviconUrl('canva.com'),
  'Blender': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/blender/blender-original.svg',
  'Adobe Premiere Pro': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/premierepro/premierepro-original.svg',
  'Adobe After Effects': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/aftereffects/aftereffects-original.svg',
  'CapCut': faviconUrl('capcut.com'),
  'Google Sheets': 'https://cdn.simpleicons.org/googlesheets/34A853',
  'Google Docs': 'https://cdn.simpleicons.org/googledocs/4285F4',
  'Google Calendar': 'https://cdn.simpleicons.org/googlecalendar/4285F4',
  'Microsoft Office': faviconUrl('office.com'),
  'Notion': 'https://cdn.simpleicons.org/notion/FFFFFF',
  'Trello': 'https://cdn.simpleicons.org/trello/0052CC',
  'ClickUp': faviconUrl('clickup.com'),
  'SPSS': '/icons/spss.svg',
  'SmartPLS': faviconUrl('smartpls.com'),
  'Accurate': '/icons/accurate.svg',
  'Gemini AI': faviconUrl('gemini.google.com'),
  'ChatGPT': faviconUrl('chatgpt.com'),
};

export default function SkillsPage() {
  return (
    <div className="pt-20">
      {/* ─── HEADER ─── */}
      <section className="py-20 px-6 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="text-center mb-16">
            <span className="text-accent text-sm font-semibold uppercase tracking-widest">What I Bring</span>
            <h1 className="text-4xl lg:text-6xl font-bold mt-3 mb-4">Skills &amp; Tools</h1>
            <p className="text-text-sub max-w-2xl mx-auto text-lg">
              A combination of technical expertise and creative soft skills — built through real projects and continuous learning.
            </p>
          </AnimatedSection>

          {/* ─── TOOLS GRID ─── */}
          <AnimatedSection className="mb-20">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-1 h-6 bg-accent rounded-full" />
              <h2 className="text-2xl font-bold">Tools &amp; Software</h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
              {tools.map((tool, i) => {
                const iconUrl = toolIconMap[tool.name];
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.06, duration: 0.5 }}
                    whileHover={{ y: -8, scale: 1.05 }}
                    className="p-5 rounded-2xl border border-white/10 bg-white/5 flex flex-col items-center gap-3 cursor-default transition-all duration-300 hover:border-accent/30 hover:shadow-lg"
                  >
                    <div className="drop-shadow-lg flex items-center justify-center w-12 h-12">
                      {iconUrl ? (
                        <img src={iconUrl} alt={tool.name} className="w-10 h-10 object-contain drop-shadow-md" />
                      ) : (
                        <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center font-bold text-sm text-white">
                          {tool.abbr}
                        </div>
                      )}
                    </div>
                    <span className="text-xs font-medium text-center leading-tight text-text-sub">{tool.name}</span>
                  </motion.div>
                );
              })}
            </div>
          </AnimatedSection>

          {/* ─── HARD SKILLS ─── */}
          <AnimatedSection className="mb-20">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-1 h-6 bg-accent rounded-full" />
              <h2 className="text-2xl font-bold">Hard Skills</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {hardSkills.map((skill, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  whileHover={{ x: 4 }}
                  className="group flex items-start gap-4 p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-accent/40 transition-all duration-300"
                >
                  <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0 group-hover:bg-accent/20 transition-colors duration-300">
                    <div className="w-2 h-2 rounded-full bg-accent" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-text-main text-sm mb-1">{skill.name}</h4>
                    <p className="text-text-sub text-xs">{skill.detail}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </AnimatedSection>

          {/* ─── SOFT SKILLS ─── */}
          <AnimatedSection className="mb-20">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-1 h-6 bg-accent rounded-full" />
              <h2 className="text-2xl font-bold">Soft Skills</h2>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {softSkills.map((skill, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.85 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, type: 'spring', stiffness: 200 }}
                  whileHover={{ y: -6, scale: 1.05 }}
                  className="p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-accent/40 hover:bg-accent/5 transition-all duration-300 text-center cursor-default"
                >
                  <div className="text-3xl mb-3">{skill.icon}</div>
                  <h4 className="font-semibold text-sm text-text-main mb-1">{skill.name}</h4>
                  <p className="text-text-sub text-xs leading-tight">{skill.detail}</p>
                </motion.div>
              ))}
            </div>
          </AnimatedSection>

          {/* ─── LANGUAGES ─── */}
          <AnimatedSection className="mb-20">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-1 h-6 bg-accent rounded-full" />
              <h2 className="text-2xl font-bold">Languages</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {languages.map((lang, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="relative overflow-hidden p-6 rounded-3xl bg-white/5 border border-white/10 hover:border-accent/40 transition-all duration-300 group hover:shadow-[0_0_30px_rgba(250,204,21,0.05)]"
                >
                  <div className="absolute -right-6 -top-6 w-24 h-24 bg-accent/10 rounded-full blur-2xl group-hover:bg-accent/20 transition-all duration-500 pointer-events-none" />
                  
                  <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-4 mb-5 relative z-10">
                    <div className="w-14 h-14 shrink-0 rounded-2xl bg-gradient-to-br from-accent/20 to-accent/5 border border-accent/20 flex items-center justify-center text-accent font-bold text-xl shadow-[0_0_15px_rgba(250,204,21,0.1)] group-hover:shadow-[0_0_20px_rgba(250,204,21,0.3)] group-hover:scale-110 transition-all duration-300">
                      {lang.icon}
                    </div>
                    <div className="pt-1">
                      <h4 className="font-bold text-lg text-text-main group-hover:text-accent transition-colors duration-300">{lang.name}</h4>
                      <p className="text-text-sub text-sm font-medium mt-0.5">{lang.detail}</p>
                    </div>
                  </div>
                  
                  {/* Decorative stars */}
                  <div className="flex gap-1.5 mt-2 relative z-10 justify-center sm:justify-start">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <motion.svg
                        key={star}
                        initial={{ opacity: 0, scale: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.1 * star + (i * 0.1), type: "spring", stiffness: 300 }}
                        className={`w-5 h-5 drop-shadow-md transition-colors duration-500 ${star <= lang.stars ? 'text-accent fill-accent' : 'text-white/10 fill-white/5'}`}
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                      </motion.svg>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ─── BOTTOM CTA ─── */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="py-20 px-6 lg:px-16 bg-white/[0.02]"
      >
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Let&apos;s Create Something Amazing</h2>
          <p className="text-text-sub mb-8">
            Ready to bring your vision to life? I&apos;m always open to new projects, collaborations, and creative challenges.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-accent text-primary font-bold rounded-full hover:bg-accent-hover transition-all duration-300 hover:shadow-[0_0_30px_rgba(250,204,21,0.3)]"
          >
            Get In Touch ✨
          </a>
        </div>
      </motion.section>
    </div>
  );
}
