import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { Button } from './Button';

const Footer = () => {
  return (
    <>
      {/* Call to Action Banner */}
      <section className="relative w-full py-24 bg-background">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-secondary/10 opacity-50" />
        <div className="max-w-[1000px] mx-auto px-6 relative z-10 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-5xl font-sora font-bold text-white mb-6 leading-tight"
          >
            Ready to turn your idea into reality?<br />
            Let's create something extraordinary.
          </motion.h2>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Button variant="primary" className="mx-auto mt-8 h-14 px-10 text-lg" onClick={() => window.open('https://wa.me/919445180946', '_blank')}>
              Start a Conversation
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative w-full bg-background-secondary pt-20 pb-10 border-t border-white/5 overflow-hidden">
        
        {/* Animated Background Gradient */}
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary to-transparent opacity-50" />
        
        <div className="max-w-[1440px] mx-auto px-6 md:px-[60px] xl:px-[100px] relative z-10">
          
          <div className="flex flex-col lg:flex-row justify-between gap-12 lg:gap-24 mb-16">
            
            {/* Left: Logo & Bio */}
            <div className="w-full lg:w-5/12">
              <h2 className="text-2xl font-sora font-bold text-white mb-4">Aravind Muthiah M</h2>
              <p className="text-primary font-space font-medium mb-4">Founder • Developer • Designer • Entrepreneur</p>
              <p className="text-text-secondary font-inter leading-relaxed max-w-sm">
                Building meaningful digital experiences through innovation, creativity, and technology.
              </p>
            </div>

            {/* Middle: Quick Links */}
            <div className="w-full lg:w-3/12 flex flex-col sm:flex-row gap-10 sm:gap-20">
              <div className="flex flex-col gap-4">
                <h4 className="text-white font-sora font-semibold mb-2">Explore</h4>
                {['Home', 'About', 'Services', 'Projects'].map((link) => (
                  <a key={link} href={`#${link.toLowerCase()}`} className="text-text-secondary font-inter hover:text-white hover:pl-2 transition-all duration-300 relative group inline-block w-max">
                    {link}
                    <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-primary group-hover:w-full transition-all duration-300" />
                  </a>
                ))}
              </div>
              <div className="flex flex-col gap-4">
                <h4 className="text-white font-sora font-semibold mb-2">More</h4>
                {['Startups', 'Certificates', 'Achievements', 'Contact'].map((link) => (
                  <a key={link} href={`#${link.toLowerCase()}`} className="text-text-secondary font-inter hover:text-white hover:pl-2 transition-all duration-300 relative group inline-block w-max">
                    {link}
                    <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-primary group-hover:w-full transition-all duration-300" />
                  </a>
                ))}
              </div>
            </div>

            {/* Right: Social Icons */}
            <div className="w-full lg:w-4/12 flex lg:justify-end gap-4">
              <a href="https://github.com/aravind-2007" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-text-secondary hover:text-white hover:border-primary/50 hover:bg-primary/10 hover:shadow-[0_0_20px_rgba(123,46,255,0.4)] transition-all duration-500 transform hover:scale-110 hover:rotate-6">
                <FaGithub size={20} />
              </a>
              <a href="https://www.linkedin.com/in/aravind-muthiah-m/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-text-secondary hover:text-white hover:border-primary/50 hover:bg-primary/10 hover:shadow-[0_0_20px_rgba(123,46,255,0.4)] transition-all duration-500 transform hover:scale-110 hover:-rotate-6">
                <FaLinkedin size={20} />
              </a>
              <a href="mailto:aravindmuthiah23@gmail.com" className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-text-secondary hover:text-white hover:border-primary/50 hover:bg-primary/10 hover:shadow-[0_0_20px_rgba(123,46,255,0.4)] transition-all duration-500 transform hover:scale-110 hover:rotate-6">
                <FaEnvelope size={20} />
              </a>
            </div>
          </div>

          {/* Bottom Divider & Copyright */}
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
            <p className="text-text-muted font-inter text-sm">
              © 2026 Aravind Muthiah M. All Rights Reserved.
            </p>
            <p className="text-text-muted font-inter text-sm">
              Designed & Developed with Passion.
            </p>
          </div>

        </div>
      </footer>
    </>
  );
};

export default Footer;
