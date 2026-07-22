'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, ChevronLeft, ChevronRight } from 'lucide-react';

const ProjectCard = ({ project, onClick }) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.92 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      onClick={() => onClick(project)}
      className="group relative rounded-2xl overflow-hidden bg-white/5 border border-white/10 cursor-pointer aspect-video hover:border-accent/50 transition-all duration-500"
    >
      <img
        src={project.thumbnail}
        alt={project.title}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        loading="lazy"
      />
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex flex-col justify-end p-5">
        <span className="text-accent text-xs font-semibold uppercase tracking-widest mb-1">
          {project.category}
        </span>
        <h3 className="text-white text-lg font-bold leading-tight">{project.title}</h3>
        <p className="text-white/70 text-xs mt-1">{project.subtitle}</p>
        <div className="flex gap-2 mt-3">
          {project.tags.slice(0, 2).map((tag) => (
            <span key={tag} className="px-2 py-0.5 bg-white/20 text-white text-xs rounded-full backdrop-blur-sm">
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Corner accent */}
      <div className="absolute top-3 right-3 w-2 h-2 rounded-full bg-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </motion.div>
  );
};

// Modal / Detail view
export const ProjectModal = ({ project, onClose }) => {
  const [currentImg, setCurrentImg] = useState(0);

  if (!project) return null;

  const prev = () => setCurrentImg((i) => (i - 1 + project.images.length) % project.images.length);
  const next = () => setCurrentImg((i) => (i + 1) % project.images.length);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.92, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.92, opacity: 0, y: 20 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative bg-[#111111] border border-white/10 rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
      >
        {/* Image Carousel */}
        <div className="relative aspect-video overflow-hidden rounded-t-3xl bg-black">
          <img
            src={project.images[currentImg]}
            alt={project.title}
            className="w-full h-full object-cover"
          />
          {project.images.length > 1 && (
            <>
              <button
                onClick={prev}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 flex items-center justify-center hover:bg-accent hover:text-primary transition-all"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={next}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 flex items-center justify-center hover:bg-accent hover:text-primary transition-all"
              >
                <ChevronRight size={18} />
              </button>
              {/* Dots */}
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                {project.images.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentImg(i)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      i === currentImg ? 'bg-accent w-4' : 'bg-white/40 w-1.5'
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        {/* Content */}
        <div className="p-7">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <span className="text-accent text-xs font-semibold uppercase tracking-widest">{project.category}</span>
              <h2 className="text-2xl font-bold text-white mt-1">{project.title}</h2>
              <p className="text-text-sub text-sm mt-0.5">{project.subtitle}</p>
            </div>
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-4 py-2 bg-accent text-primary text-sm font-semibold rounded-full hover:bg-accent-hover transition-colors shrink-0"
              >
                View <ExternalLink size={14} />
              </a>
            )}
          </div>
          <p className="text-text-sub leading-relaxed text-sm mb-5">{project.description}</p>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span key={tag} className="px-3 py-1 bg-white/5 border border-white/10 text-text-sub text-xs rounded-full">
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-accent hover:text-primary transition-all text-lg font-bold"
        >
          ×
        </button>
      </motion.div>
    </motion.div>
  );
};

export default ProjectCard;
