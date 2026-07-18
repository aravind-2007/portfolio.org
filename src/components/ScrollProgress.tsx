import { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { FaArrowUp } from 'react-icons/fa';

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  
  // Smooth the progress bar animation
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    return scrollYProgress.onChange((latest) => {
      // Show back to top button when scrolled down 40% (0.4)
      if (latest > 0.4) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    });
  }, [scrollYProgress]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Reading Progress Bar at top of screen */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-primary origin-left z-[9999]"
        style={{ scaleX }}
      />

      {/* Back to Top Button */}
      <motion.button
        initial={{ opacity: 0, y: 20, scale: 0.8 }}
        animate={showBackToTop ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 20, scale: 0.8 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        onClick={scrollToTop}
        className={`fixed bottom-8 right-8 w-12 h-12 rounded-full bg-primary/90 backdrop-blur text-white flex items-center justify-center z-[9000] shadow-[0_0_20px_rgba(123,46,255,0.4)] hover:bg-primary transition-colors duration-300 ${!showBackToTop && 'pointer-events-none'}`}
        aria-label="Back to top"
      >
        <FaArrowUp size={18} />
      </motion.button>
    </>
  );
};

export default ScrollProgress;
