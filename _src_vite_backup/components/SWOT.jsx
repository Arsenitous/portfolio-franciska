import { motion } from 'framer-motion';

const swotData = [
  {
    title: "Strengths",
    items: [
      "Perfectionist Mindset",
      "Friendly & Adaptable",
      "Hardworking & Responsible",
      "Strong Administrative Skills",
      "Entrepreneurial Mindset"
    ],
    border: "border-accent",
    text: "text-accent"
  },
  {
    title: "Areas for Growth",
    items: [
      "Time Management",
      "Motion Design & 3D Skills",
      "Advanced Illustration Skills",
      "Building Self-Confidence",
      "Expanding Professional Networks"
    ],
    border: "border-white/20",
    text: "text-white"
  },
  {
    title: "Opportunities",
    items: [
      "Remote Creative Work",
      "AI-Powered Productivity",
      "Personal Branding Development",
      "Handmade Entrepreneurship",
      "Multi-Disciplinary Career Path"
    ],
    border: "border-white/20",
    text: "text-white"
  },
  {
    title: "Industry Challenges",
    items: [
      "Building Self-Confidence",
      "Competitive Creative Industry",
      "Rapid Technology Changes",
      "Increasing Client Expectations",
      "Work-Life Balance"
    ],
    border: "border-accent",
    text: "text-accent"
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, x: -50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

const SWOT = () => {
  return (
    <section className="py-20 px-6 lg:px-16" id="swot">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold mb-4 tracking-wider"
          >
            MY SWOT ANALYSIS
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-text-sub max-w-2xl mx-auto text-lg"
          >
            A reflection of my current position to grow, improve, and create a meaningful impact through creativity and dedication.
          </motion.p>
        </div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {swotData.map((box, idx) => (
            <motion.div 
              key={idx}
              variants={itemVariants}
              className={`p-8 rounded-3xl bg-white/5 border ${box.border} backdrop-blur-sm hover:bg-white/10 transition-colors`}
            >
              <h3 className={`text-2xl font-bold mb-6 ${box.text}`}>{box.title}</h3>
              <ul className="space-y-3">
                {box.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-text-sub">
                    <span className={`mt-1.5 w-2 h-2 rounded-full shrink-0 ${idx === 0 || idx === 3 ? 'bg-accent' : 'bg-white'}`}></span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center py-6 px-4 bg-accent/10 border border-accent/20 rounded-2xl"
        >
          <p className="text-lg font-medium text-text-main">
            <span className="text-accent">Future Career Goals:</span> Virtual Assistant | Graphic Designer | Accounting | Entrepreneur
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default SWOT;
