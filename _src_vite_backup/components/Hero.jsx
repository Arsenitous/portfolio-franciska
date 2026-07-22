import { motion, useMotionValue, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useEffect } from 'react';

const Hero = () => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  };

  const parallaxX = useTransform(x, [-500, 500], [-15, 15]);
  const parallaxY = useTransform(y, [-500, 500], [-15, 15]);

  return (
    <section 
      className="min-h-screen flex items-center justify-center pt-20 pb-10 px-6 lg:px-16 overflow-hidden"
      onMouseMove={handleMouseMove}
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Column - Text */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col space-y-6 text-center lg:text-left z-10"
        >
          <h1 className="text-4xl lg:text-6xl font-bold font-sans leading-tight">
            Hello, I'm <br/>
            <span className="text-accent">Franciska Angelica</span>
          </h1>
          
          <h2 className="text-xl lg:text-2xl font-medium text-text-sub">
            Graphic Design | Virtual Assistant | Founder DynoBoo
          </h2>
          
          <p className="text-base lg:text-lg text-text-sub max-w-lg mx-auto lg:mx-0">
            I help brands and ideas come to life through clean, effective, and visually engaging design.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
            <button className="px-8 py-3 bg-accent text-primary font-semibold rounded-full hover:bg-accent-hover transition-colors flex items-center justify-center gap-2">
              Let's Work Together <ArrowRight size={20} />
            </button>
            <button className="px-8 py-3 border-2 border-accent text-text-main font-semibold rounded-full hover:bg-accent/10 transition-colors">
              View My Works
            </button>
          </div>
        </motion.div>

        {/* Right Column - Visuals */}
        <div className="relative h-[400px] lg:h-[600px] flex items-center justify-center">
          <motion.div 
            style={{ x: parallaxX, y: parallaxY }}
            className="relative w-64 h-64 lg:w-96 lg:h-96 z-10"
          >
            {/* Gold Circle Background */}
            <div className="absolute inset-0 bg-accent rounded-full opacity-20 blur-2xl"></div>
            <div className="absolute inset-4 rounded-full border-2 border-accent/50"></div>
            
            {/* Profile Image */}
            <div className="absolute inset-0 rounded-full overflow-hidden border-4 border-accent">
              <img src="/profile.png" alt="Franciska Angelica" className="w-full h-full object-cover" />
            </div>
            
            {/* Floating Elements */}
            <motion.img 
              src="/portfolio1.png"
              animate={{ y: [-10, 10, -10] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -top-10 -left-10 w-24 h-24 lg:w-32 lg:h-32 rounded-lg object-cover shadow-2xl border-2 border-white/10"
            />
            <motion.img 
              src="/portfolio1.png"
              animate={{ y: [10, -10, 10] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
              className="absolute top-1/2 -right-12 w-20 h-20 lg:w-28 lg:h-28 rounded-lg object-cover shadow-2xl border-2 border-white/10"
            />
            <motion.img 
              src="/portfolio1.png"
              animate={{ y: [-10, 10, -10] }}
              transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut", delay: 0.5 }}
              className="absolute -bottom-10 left-10 w-28 h-28 lg:w-36 lg:h-36 rounded-lg object-cover shadow-2xl border-2 border-white/10"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
