import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

const categories = ["All Project", "Design Event", "Virtual Assistant", "Social Media Design", "WorkShop"];

const portfolioData = [
  { id: 1, title: "Annual Tech Conference", category: "Design Event", image: "/portfolio1.png" },
  { id: 2, title: "Instagram Branding", category: "Social Media Design", image: "/portfolio1.png" },
  { id: 3, title: "Client Email Management", category: "Virtual Assistant", image: "/portfolio1.png" },
  { id: 4, title: "Creative Leadership", category: "WorkShop", image: "/portfolio1.png" },
  { id: 5, title: "Music Festival Poster", category: "Design Event", image: "/portfolio1.png" },
  { id: 6, title: "Daily Content Strategy", category: "Social Media Design", image: "/portfolio1.png" },
];

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState("All Project");

  const filteredProjects = portfolioData.filter(project => 
    activeFilter === "All Project" ? true : project.category === activeFilter
  );

  return (
    <section className="py-20 px-6 lg:px-16 bg-primary" id="portfolio">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold mb-4"
          >
            Portfolio Showcase
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-text-sub max-w-2xl mx-auto text-lg"
          >
            A Collection of my selected works. Each project is crafted with purpose, creativity, and attention to detail.
          </motion.p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveFilter(category)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeFilter === category 
                  ? 'bg-accent text-primary' 
                  : 'bg-white/5 text-text-sub hover:text-white hover:bg-white/10'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group relative rounded-2xl overflow-hidden bg-white/5 border border-white/10 aspect-video cursor-pointer"
              >
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <span className="text-accent text-sm font-medium mb-1">{project.category}</span>
                  <h3 className="text-xl font-bold text-white">{project.title}</h3>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Portfolio;
