import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Download } from 'lucide-react';

const GithubIcon = ({size=20}) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3-.3 6-1.5 6-6.5a5.4 5.4 0 0 0-1.5-3.8 5 5 0 0 0-.1-3.8s-1.2-.4-3.9 1.4a13.4 13.4 0 0 0-7 0C6.1 1.4 4.9 1.8 4.9 1.8a5 5 0 0 0-.1 3.8A5.4 5.4 0 0 0 3 11c0 5 3 6.2 6 6.5a4.8 4.8 0 0 0-1 3.2v4"/><path d="M9 18c-4.5 1.5-5-2.5-7-3"/></svg>);
const InstagramIcon = ({size=20}) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>);
const LinkedinIcon = ({size=20}) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>);
const TiktokIcon = ({size=20}) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/></svg>);

const services = [
  { title: "Graphic Design", bg: "bg-accent text-primary", border: "border-transparent" },
  { title: "Social Media Design", bg: "bg-transparent text-text-main", border: "border-accent" },
  { title: "Website Design", bg: "bg-accent text-primary", border: "border-transparent" },
  { title: "Digital Marketing", bg: "bg-transparent text-text-main", border: "border-accent" },
  { title: "Handmade Business", bg: "bg-accent text-primary", border: "border-transparent" },
  { title: "Entrepreneurship", bg: "bg-transparent text-text-main", border: "border-accent" },
];

const About = () => {
  return (
    <section className="py-20 px-6 lg:px-16" id="about">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Left - Profile Card */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-4 bg-white/5 border border-white/10 rounded-3xl p-8 flex flex-col items-center text-center shadow-xl backdrop-blur-sm"
        >
          <div className="w-32 h-32 rounded-[2rem] overflow-hidden mb-6 border-2 border-accent">
            <img src="/profile.png" alt="Franciska Angelica" className="w-full h-full object-cover" />
          </div>
          
          <h3 className="text-2xl font-bold mb-4">Franciska Angelica</h3>
          
          <div className="flex gap-4 mb-8">
            <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-accent hover:text-primary transition-all duration-300 hover:scale-110">
              <LinkedinIcon size={20} />
            </a>
            <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-accent hover:text-primary transition-all duration-300 hover:scale-110">
              <GithubIcon size={20} />
            </a>
            <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-accent hover:text-primary transition-all duration-300 hover:scale-110">
              <InstagramIcon size={20} />
            </a>
            <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-accent hover:text-primary transition-all duration-300 hover:scale-110">
              <TiktokIcon size={20} />
            </a>
          </div>
          
          <div className="w-full space-y-4 text-left mb-8">
            <div className="flex items-center gap-3 text-text-sub">
              <Phone size={18} className="text-accent" />
              <span>+6282148764308</span>
            </div>
            <div className="flex items-center gap-3 text-text-sub">
              <Mail size={18} className="text-accent" />
              <span>franciskangelica@gmail.com</span>
            </div>
            <div className="flex items-center gap-3 text-text-sub">
              <MapPin size={18} className="text-accent" />
              <span>Pontianak, Indonesia</span>
            </div>
          </div>
          
          <button className="w-full py-3 bg-white/10 hover:bg-white/20 text-text-main font-semibold rounded-xl transition-colors flex items-center justify-center gap-2">
            Download Resume <Download size={18} />
          </button>
        </motion.div>

        {/* Right - Description & Services */}
        <div className="lg:col-span-8 flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-3xl font-bold mb-6">About Me</h2>
            <p className="text-text-sub text-lg leading-relaxed mb-10">
              I am a Digital Business student with a strong focus on Creative Design & Entrepreneurship. 
              Passionate about blending visual aesthetics with business strategies, I strive to create designs that are not only beautiful but also solve real-world problems. 
              My journey involves continuous learning, exploring new mediums, and building meaningful connections in the creative industry.
            </p>

            <h3 className="text-2xl font-bold mb-6">What I do!</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {services.map((service, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -5, boxShadow: "0px 10px 20px rgba(0,0,0,0.2)" }}
                  className={`p-6 rounded-2xl flex items-center justify-center text-center font-medium border-2 transition-all ${service.bg} ${service.border}`}
                >
                  {service.title}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default About;
