import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

const hotspots = [
  { id: 1, title: "Gedung DynoBoo", desc: "The core headquarters where creative ideas are forged and brands are built.", top: "45%", left: "50%" },
  { id: 2, title: "Who I Serve", desc: "Startups, established brands, and visionaries looking to make a lasting impact.", top: "30%", left: "30%" },
  { id: 3, title: "My Values", desc: "Integrity, innovation, and a relentless pursuit of pixel-perfect quality.", top: "65%", left: "70%" },
  { id: 4, title: "How I Work", desc: "Collaborative, transparent, and iterative process from concept to delivery.", top: "70%", left: "35%" },
];

const Branding = () => {
  const [activeHotspot, setActiveHotspot] = useState(null);

  return (
    <section className="py-20 px-6 lg:px-16 bg-primary" id="branding">
      <div className="max-w-6xl mx-auto text-center mb-12">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl font-bold mb-4"
        >
          DynoBoo Universe
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-text-sub max-w-2xl mx-auto"
        >
          Explore the interactive map of my creative agency. Hover over the hotspots to learn more about my process and values.
        </motion.p>
      </div>

      <div className="relative max-w-5xl mx-auto rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
        <img src="/dynoboo.png" alt="DynoBoo 3D Map" className="w-full h-auto object-cover" />
        
        {/* Overlay Darken to make hotspots pop */}
        <div className="absolute inset-0 bg-black/20 pointer-events-none"></div>

        {hotspots.map((spot) => (
          <div 
            key={spot.id}
            className="absolute z-10"
            style={{ top: spot.top, left: spot.left, transform: 'translate(-50%, -50%)' }}
            onMouseEnter={() => setActiveHotspot(spot.id)}
            onMouseLeave={() => setActiveHotspot(null)}
          >
            <motion.div 
              whileHover={{ scale: 1.15 }}
              className="w-6 h-6 bg-accent rounded-full border-4 border-white cursor-pointer relative shadow-[0_0_15px_rgba(250,204,21,0.5)] flex items-center justify-center animate-pulse"
            >
              <div className="w-2 h-2 bg-primary rounded-full"></div>
            </motion.div>

            <AnimatePresence>
              {activeHotspot === spot.id && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 5, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="absolute bottom-full left-1/2 -translate-x-1/2 mb-4 w-48 p-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl shadow-2xl pointer-events-none"
                >
                  <h4 className="text-accent font-bold mb-1 text-sm">{spot.title}</h4>
                  <p className="text-xs text-text-sub leading-relaxed">{spot.desc}</p>
                  
                  {/* Arrow pointing down */}
                  <div className="absolute top-full left-1/2 -translate-x-1/2 border-8 border-transparent border-t-white/10"></div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Branding;
