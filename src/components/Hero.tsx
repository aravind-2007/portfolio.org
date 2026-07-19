import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import { Button } from './Button';
import heroVideo from '../assets/videos/hero-video.mp4';

interface HeroProps {
  isLoading?: boolean;
  onVideoLoaded?: () => void;
}

const Hero = ({ onVideoLoaded, isLoading = false }: HeroProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.05]);

  const headingText = "Crafting Digital Experiences That Inspire, Perform & Scale.";
  const words = headingText.split(' ');

  const [videoError, setVideoError] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  // Initialize sound preference from localStorage
  useEffect(() => {
    const savedSoundPref = localStorage.getItem('heroSoundEnabled');
    if (savedSoundPref === 'true') {
      setIsMuted(false);
      if (videoRef.current) {
        videoRef.current.muted = false;
      }
    }
  }, []);

  const toggleSound = () => {
    const newMutedState = !isMuted;
    setIsMuted(newMutedState);
    if (videoRef.current) {
      videoRef.current.muted = newMutedState;
    }
    localStorage.setItem('heroSoundEnabled', (!newMutedState).toString());
  };

  // Video Playback Lifecycle & Intersection Observer
  useEffect(() => {
    if (isLoading) return; // Wait until loader is gone

    const video = videoRef.current;
    if (!video) return;

    // Helper to attempt play only if in viewport
    const attemptPlay = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          if (video.paused) {
            video.play().catch(e => console.log('Autoplay prevented:', e));
          }
        }
      }
    };

    // Initial page load playback
    if (video.readyState >= 1) {
      attemptPlay();
    } else {
      video.addEventListener('loadedmetadata', attemptPlay, { once: true });
      video.addEventListener('canplay', attemptPlay, { once: true });
    }

    // Intersection Observer for scrolling pause/resume
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (video.paused) {
              video.play().catch(e => console.log('Autoplay prevented:', e));
            }
          } else {
            if (!video.paused) {
              video.pause();
            }
          }
        });
      },
      { threshold: 0.1 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      if (containerRef.current) {
        observer.unobserve(containerRef.current);
      }
      video.removeEventListener('loadedmetadata', attemptPlay);
      video.removeEventListener('canplay', attemptPlay);
    };
  }, [isLoading]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      // Add a subtle highlight class temporarily if desired
      element.classList.add('highlight-section');
      setTimeout(() => element.classList.remove('highlight-section'), 1000);
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Animation variants
  const wordVariants: any = {
    hidden: { opacity: 0, y: 40 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: 2.5 + i * 0.08,
        duration: 0.8,
        ease: [0.22, 0.61, 0.36, 1],
      },
    }),
  };

  return (
    <motion.section 
      id="home" 
      ref={containerRef}
      initial={{ opacity: 0, scale: 0.98 }}
      animate={!isLoading ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.8, ease: [0.22, 0.61, 0.36, 1] }}
      className="relative w-full h-[100vh] min-h-[600px] overflow-hidden bg-[#050505]"
    >
      {/* Background Video with Parallax & GPU Acceleration */}
      <motion.div 
        style={{ y, scale }}
        className="absolute inset-0 w-full h-full will-change-transform transform-gpu backface-hidden bg-gradient-to-b from-[#050505] to-[#1a0b2e]"
      >
        {!videoError && (
          <video
            ref={videoRef}
            muted={isMuted}
            autoPlay
            loop
            playsInline
            preload="metadata"
            onLoadedMetadata={onVideoLoaded}
            onError={() => {
              setVideoError(true);
              if (onVideoLoaded) onVideoLoaded();
            }}
            className="w-full h-full object-cover transform-gpu"
          >
            <source src={heroVideo} type="video/mp4" />
          </video>
        )}
        
        {/* Cinematic Gradient Overlay */}
        <div 
          className="absolute inset-0" 
          style={{
            background: `
              linear-gradient(to bottom, 
                rgba(0,0,0,0.45) 0%, 
                rgba(0,0,0,0.60) 50%, 
                rgba(0,0,0,0.82) 100%
              )
            `
          }}
        />
        {/* Subtle purple radial glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(123,46,255,0.15)_0%,transparent_70%)] mix-blend-screen" />
      </motion.div>

      {/* Hero Content */}
      <div 
        className="relative z-10 flex flex-col items-center justify-center w-full h-full max-w-[1440px] mx-auto px-6 text-center" 
        style={{ 
          paddingTop: 'calc(env(safe-area-inset-top) + 5%)',
          paddingBottom: 'env(safe-area-inset-bottom)',
          paddingLeft: 'max(1.5rem, env(safe-area-inset-left))',
          paddingRight: 'max(1.5rem, env(safe-area-inset-right))'
        }}
      >
        
        <h1 
          className="text-[32px] sm:text-[48px] md:text-[64px] xl:text-[76px] font-sora text-white flex flex-wrap justify-center gap-x-2 sm:gap-x-4 gap-y-1 sm:gap-y-2 mx-auto w-[90%] max-w-[1000px] leading-[0.95] tracking-[-0.04em] font-[800]"
        >
          {words.map((word, i) => (
            <motion.span
              key={i}
              custom={i}
              variants={wordVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="inline-block"
            >
              {word}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 0.61, 0.36, 1], delay: 3.5 }}
          className="w-[90%] max-w-[700px] text-[16px] md:text-[18px] font-inter mt-6 mb-8 text-white/80 leading-[1.8] mx-auto"
          style={{ color: 'rgba(255, 255, 255, 0.82)' }}
        >
          I transform ambitious ideas into digital products that combine beautiful design, exceptional performance, and meaningful user experiences.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 0.61, 0.36, 1], delay: 3.8 }}
          className="flex flex-col sm:flex-row items-center gap-[20px] w-full justify-center"
        >
          <Button 
            variant="primary" 
            className="w-full sm:w-auto max-w-[220px] hover:shadow-[0_0_30px_rgba(123,46,255,0.6)]"
            onClick={() => scrollToSection('projects')}
          >
            View Projects
          </Button>
          <Button 
            variant="secondary" 
            className="w-full sm:w-auto max-w-[220px] backdrop-blur-md"
            onClick={() => scrollToSection('contact')}
          >
            Let's Connect
          </Button>
        </motion.div>
      </div>

      {/* Social Icons - Hidden on tablet/mobile */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.22, 0.61, 0.36, 1], delay: 4.0 }}
        className="hidden lg:flex absolute bottom-[20%] left-12 flex-col gap-6 z-10"
      >
        <a href="https://github.com/aravind-2007" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white transition-colors duration-300 transform hover:scale-110">
          <FaGithub size={22} />
        </a>
        <a href="https://www.linkedin.com/in/aravind-muthiah-m/" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white transition-colors duration-300 transform hover:scale-110">
          <FaLinkedin size={22} />
        </a>
        <a href="mailto:aravindmuthiah23@gmail.com" className="text-white/60 hover:text-white transition-colors duration-300 transform hover:scale-110">
          <FaEnvelope size={22} />
        </a>
      </motion.div>

      {/* Audio Toggle Button */}
      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 4.2 }}
        onClick={toggleSound}
        className="absolute bottom-8 right-6 md:bottom-10 md:right-10 z-20 w-12 h-12 rounded-full glass flex items-center justify-center text-white hover:bg-white/10 hover:shadow-[0_0_20px_rgba(123,46,255,0.4)] transition-all duration-300"
        aria-label={isMuted ? "Unmute video" : "Mute video"}
      >
        {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
      </motion.button>

    </motion.section>
  );
};

export default Hero;
