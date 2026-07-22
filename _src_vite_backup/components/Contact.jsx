import { motion } from 'framer-motion';
import { Send, MapPin, Mail, Phone, FileText } from 'lucide-react';

const InstagramIcon = ({size=20}) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>);
const LinkedinIcon = ({size=20}) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>);
const DribbbleIcon = ({size=20}) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.01 2.86-7.44 6.32"/></svg>);

const Contact = () => {
  return (
    <section className="py-20 px-6 lg:px-16" id="contact">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold mb-4"
          >
            Let's Work Together
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-text-sub max-w-2xl mx-auto text-lg"
          >
            Have a project in mind or just want to say hi? Feel free to send a message!
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Left - Form */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <form className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-text-sub mb-2">Your Name</label>
                <input 
                  type="text" 
                  placeholder="John Doe"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all text-text-main"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-sub mb-2">Your Email</label>
                <input 
                  type="email" 
                  placeholder="john@example.com"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all text-text-main"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-sub mb-2">Your Message</label>
                <textarea 
                  rows="4"
                  placeholder="Hello, I'd like to talk about..."
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all text-text-main resize-none"
                ></textarea>
              </div>
              <button 
                type="submit"
                className="w-full py-4 bg-accent text-primary font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-accent-hover transition-all hover:shadow-[0_0_20px_rgba(250,204,21,0.5)]"
              >
                Send Message <Send size={18} />
              </button>
            </form>

            <div className="p-6 bg-white/5 border border-white/10 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h4 className="font-bold mb-1">Want to know more?</h4>
                <p className="text-sm text-text-sub">Download my resume for a detailed view of my experience.</p>
              </div>
              <button className="px-6 py-2 border border-accent text-accent rounded-full hover:bg-accent/10 transition-colors flex items-center gap-2 whitespace-nowrap">
                <FileText size={16} /> Download CV
              </button>
            </div>
          </motion.div>

          {/* Right - Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col justify-center"
          >
            <div className="space-y-8 mb-12">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0 text-accent">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="text-text-sub text-sm mb-1">Email</h4>
                  <a href="mailto:franciskaaangelica@gmail.com" className="text-lg font-medium hover:text-accent transition-colors">franciskaaangelica@gmail.com</a>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0 text-accent">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="text-text-sub text-sm mb-1">WhatsApp</h4>
                  <a href="https://wa.me/6281234567890" className="text-lg font-medium hover:text-accent transition-colors">+62 812 3456 7890</a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0 text-accent">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-text-sub text-sm mb-1">Location</h4>
                  <p className="text-lg font-medium">Pontianak, Indonesia</p>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-xl font-bold mb-6">Connect with me</h4>
              <div className="flex gap-4">
                <a href="#" className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-accent hover:text-primary transition-all duration-300 hover:-translate-y-1">
                  <InstagramIcon size={20} />
                </a>
                <a href="#" className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-accent hover:text-primary transition-all duration-300 hover:-translate-y-1">
                  <LinkedinIcon size={20} />
                </a>
                <a href="#" className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-accent hover:text-primary transition-all duration-300 hover:-translate-y-1">
                  {/* Using Dribbble as Behance placeholder since Lucide doesn't have Behance natively, but it conveys the portfolio intent */}
                  <DribbbleIcon size={20} />
                </a>
                <a href="#" className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-accent hover:text-primary transition-all duration-300 hover:-translate-y-1">
                  <Phone size={20} />
                </a>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
