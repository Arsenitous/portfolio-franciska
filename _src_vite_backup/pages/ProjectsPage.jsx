import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AnimatedSection from '../components/ui/AnimatedSection';
import ProjectCard, { ProjectModal } from '../components/ui/ProjectCard';
import { projects, categories } from '../data/projectsData';

const ProjectsPage = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filtered = projects.filter((p) =>
    activeFilter === 'All' ? true : p.category === activeFilter
  );

  return (
    <div className="pt-20">
      {/* ─── HEADER ─── */}
      <section className="py-20 px-6 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="text-center mb-14">
            <span className="text-accent text-sm font-semibold uppercase tracking-widest">My Work</span>
            <h1 className="text-4xl lg:text-6xl font-bold mt-3 mb-4">Projects</h1>
            <p className="text-text-sub max-w-2xl mx-auto text-lg">
              A curated collection of my work — each project crafted with purpose, creativity, and attention to detail.
            </p>
          </AnimatedSection>

          {/* ─── FILTER TABS ─── */}
          <AnimatedSection delay={0.1} className="mb-12 relative z-10">
            <div className="flex flex-wrap justify-center gap-3">
              {categories.map((cat) => (
                <motion.button
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                    activeFilter === cat
                      ? 'bg-accent text-primary shadow-[0_0_20px_rgba(250,204,21,0.3)]'
                      : 'bg-white/5 border border-white/10 text-text-sub hover:text-text-main hover:bg-white/10 hover:border-white/20'
                  }`}
                >
                  {cat}
                  <span className="ml-2 text-xs opacity-60">
                    ({cat === 'All' ? projects.length : projects.filter(p => p.category === cat).length})
                  </span>
                </motion.button>
              ))}
            </div>
          </AnimatedSection>


          {/* ─── PROJECTS GRID ─── */}
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filtered.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onClick={setSelectedProject}
                />
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Empty state */}
          {filtered.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20 text-text-sub"
            >
              No projects in this category yet. More coming soon! 🚀
            </motion.div>
          )}
        </div>
      </section>

      {/* ─── PROJECT MODAL ─── */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProjectsPage;
