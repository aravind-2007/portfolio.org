import { useState, useEffect } from 'react';
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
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
  const [isOpen, setIsOpen] = useState(false);

  // Close menu on ESC key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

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
        (scrolled || isOpen) ? 'glass bg-background-secondary/80' : 'bg-transparent'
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
        
        {/* Mobile menu button */}
        <button 
          className="lg:hidden text-white hover:text-primary transition-colors z-[60] relative p-1"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 w-screen h-screen z-50 bg-background/98 backdrop-blur-2xl flex flex-col items-center justify-center pt-16 pb-10 px-6"
            onClick={() => setIsOpen(false)}
          >
            <div 
              className="flex flex-col items-center justify-center gap-6 w-full max-w-sm h-full overflow-y-auto no-scrollbar"
              onClick={(e) => e.stopPropagation()}
            >
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ delay: 0.05 * i }}
                  className="text-2xl font-sora font-semibold text-text-secondary hover:text-white transition-colors"
                >
                  {link.name}
                </motion.a>
              ))}
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ delay: 0.05 * navLinks.length }}
                className="mt-4 flex flex-col w-full gap-4 pt-6 border-t border-white/10"
              >
                <button 
                  onClick={() => { openResumeModal(); setIsOpen(false); }}
                  className="w-full py-4 rounded-2xl bg-white/5 border border-white/10 text-white font-sora font-medium hover:bg-white/10 transition-all"
                >
                  View Resume
                </button>
                <button 
                  onClick={() => { downloadResume(); setIsOpen(false); }}
                  className="w-full py-4 rounded-2xl bg-primary text-white font-sora font-medium flex items-center justify-center gap-2 hover:bg-primary/90 transition-all shadow-[0_0_20px_rgba(123,46,255,0.3)]"
                >
                  <Download size={20} />
                  Download Resume
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navbar;
