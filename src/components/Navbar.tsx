import { useState } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { Download } from 'lucide-react';
import { cn } from './Button';
import { openResumeModal, downloadResume } from './ResumeModal';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Services', href: '#services' },
  { name: 'Projects', href: '#projects' },
  { name: 'Certificates', href: '#certificates' },
  { name: 'Achievements', href: '#achievements' },
  { name: 'Startups', href: '#startups' },
  { name: 'Contact', href: '#contact' },
];

const Navbar = () => {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (latest > 50) {
      setScrolled(true);
    } else {
      setScrolled(false);
    }
  });

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 0.61, 0.36, 1] }}
      className={cn(
        'fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-4 mx-auto max-w-[1440px] transition-all duration-500 rounded-b-3xl md:top-4 md:rounded-full md:mx-12 xl:mx-auto xl:w-[calc(100%-6rem)]',
        scrolled ? 'glass bg-background-secondary/80' : 'bg-transparent'
      )}
    >
      <a href="#home" className="text-xl font-sora font-bold tracking-tight text-white">
        Aravind Muthiah M
      </a>
      
      <nav className="hidden lg:flex items-center gap-6">
        {navLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            className="text-sm font-inter text-text-secondary hover:text-white transition-colors duration-300"
          >
            {link.name}
          </a>
        ))}
      </nav>

      <div className="flex items-center gap-4">
        <motion.div
          whileHover={{ scale: 1.03 }}
          transition={{ type: 'tween', ease: [0.22, 0.61, 0.36, 1] }}
          className="hidden md:flex items-center bg-primary text-white rounded-full font-sora text-sm hover:shadow-[0_0_20px_rgba(123,46,255,0.4)] transition-all duration-300 overflow-hidden"
        >
          <button 
            onClick={openResumeModal}
            className="px-5 py-2.5 hover:bg-white/10 transition-colors duration-300"
          >
            Resume
          </button>
          <div className="w-[1px] h-4 bg-white/30" />
          <button 
            onClick={downloadResume}
            className="px-4 py-2.5 hover:bg-white/10 transition-colors duration-300 flex items-center justify-center"
            title="Download Resume"
          >
            <Download size={16} />
          </button>
        </motion.div>
        
        {/* Mobile menu button could go here */}
      </div>
    </motion.header>
  );
};

export default Navbar;
