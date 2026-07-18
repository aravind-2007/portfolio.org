import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LoadingScreenProps {
  onComplete: () => void;
  isVideoLoaded: boolean;
}

const LoadingScreen = ({ onComplete, isVideoLoaded }: LoadingScreenProps) => {
  const [isVisible, setIsVisible] = useState(true);
  const [minimumTimePassed, setMinimumTimePassed] = useState(false);
  const [fallbackTriggered, setFallbackTriggered] = useState(false);

  // Guarantee minimum 2.5s loading time for cinematic effect
  useEffect(() => {
    const timer = setTimeout(() => {
      setMinimumTimePassed(true);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  // Hard fallback: Force exit after 3.5s to prevent infinite loading
  useEffect(() => {
    const fallbackTimer = setTimeout(() => {
      setFallbackTriggered(true);
    }, 3500);

    return () => clearTimeout(fallbackTimer);
  }, []);

  // Fade out when BOTH minimum time has passed AND (video metadata is loaded OR fallback is triggered)
  useEffect(() => {
    if (minimumTimePassed && (isVideoLoaded || fallbackTriggered)) {
      setIsVisible(false);
      const timer = setTimeout(onComplete, 500); // Wait for exit animation
      return () => clearTimeout(timer);
    }
  }, [minimumTimePassed, isVideoLoaded, fallbackTriggered, onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 0.61, 0.36, 1] }}
          className="fixed inset-0 z-[100] bg-[#050505] flex flex-col items-center justify-center overflow-hidden"
        >
          {/* Subtle Particle Background (simulated with CSS grid/noise) */}
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent bg-[length:20px_20px]" />

          {/* Central Logo Container */}
          <div className="relative flex flex-col items-center justify-center">
            
            {/* Purple Glow - Appears after logo */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 0.5, scale: 1 }}
              transition={{ delay: 0.8, duration: 1, ease: 'easeOut' }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-primary rounded-full blur-[60px]"
            />

            {/* Logo Text */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8, ease: [0.22, 0.61, 0.36, 1] }}
              className="text-white text-center font-sora font-semibold tracking-widest leading-tight z-10"
            >
              <div className="text-2xl md:text-3xl uppercase">Aravind</div>
              <div className="text-2xl md:text-3xl uppercase text-white/70">Muthiah M</div>
            </motion.div>

            {/* Loading Line */}
            <div className="absolute -bottom-12 w-32 h-[2px] bg-white/10 overflow-hidden rounded-full">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ delay: 1, duration: 1.2, ease: [0.22, 0.61, 0.36, 1] }}
                className="w-full h-full bg-primary"
              />
            </div>
            
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LoadingScreen;
