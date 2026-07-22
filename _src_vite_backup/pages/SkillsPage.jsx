import { motion } from 'framer-motion';
import AnimatedSection from '../components/ui/AnimatedSection';
import { tools, hardSkills, softSkills } from '../data/skillsData';

const faviconUrl = (domain) => `https://t3.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=http://${domain}&size=128`;

const toolIconMap = {
  'Adobe Photoshop': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/photoshop/photoshop-original.svg',
  'Adobe Premiere Pro': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/premierepro/premierepro-original.svg',
  'Canva': faviconUrl('canva.com'),
  'CapCut': faviconUrl('capcut.com'),
  'Google Sheets': 'https://cdn.simpleicons.org/googlesheets/34A853',
  'Google Docs': 'https://cdn.simpleicons.org/googledocs/4285F4',
  'Google Calendar': 'https://cdn.simpleicons.org/googlecalendar/4285F4',
  'Microsoft Office': faviconUrl('office.com'),
  'Gemini AI': faviconUrl('gemini.google.com'),
  'ChatGPT': faviconUrl('chatgpt.com'),
};

const SkillsPage = () => {
  return (
    <div className="pt-20">
      {/* ─── HEADER ─── */}
      <section className="py-20 px-6 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="text-center mb-16">
            <span className="text-accent text-sm font-semibold uppercase tracking-widest">What I Bring</span>
            <h1 className="text-4xl lg:text-6xl font-bold mt-3 mb-4">Skills & Tools</h1>
            <p className="text-text-sub max-w-2xl mx-auto text-lg">
              A combination of technical expertise and creative soft skills — built through real projects and continuous learning.
            </p>
          </AnimatedSection>

          {/* ─── TOOLS GRID ─── */}
          <AnimatedSection className="mb-20">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-1 h-6 bg-accent rounded-full" />
              <h2 className="text-2xl font-bold">Tools & Software</h2>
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
                    className="p-5 rounded-2xl border border-white/10 bg-white/5 flex flex-col items-center gap-3 cursor-default transition-all duration-300 hover:border-accent/30 hover:bg-white/8 hover:shadow-lg"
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
                  className="group flex items-start gap-4 p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-accent/40 hover:bg-white/8 transition-all duration-300"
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
          <AnimatedSection>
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
          <h2 className="text-3xl font-bold mb-4">Let's Create Something Amazing</h2>
          <p className="text-text-sub mb-8">
            Ready to bring your vision to life? I'm always open to new projects, collaborations, and creative challenges.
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
};

export default SkillsPage;
