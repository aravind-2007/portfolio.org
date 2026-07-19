import type { MouseEvent } from 'react';
import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useAnimation } from 'framer-motion';
import { Button } from './Button';
import profileImg from '../assets/profile/profile.png';
import { openResumeModal, downloadResume } from './ResumeModal';

const Counter = ({ end, suffix = '' }: { end: number, suffix?: string }) => {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "0px" });

  useEffect(() => {
    if (isInView) setHasStarted(true);
  }, [isInView]);

  useEffect(() => {
    const checkVisibility = () => {
      if (ref.current) {
        const rect = ref.current.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom >= 0) {
          setHasStarted(true);
        }
      }
    };

    window.addEventListener('scroll', checkVisibility, { passive: true });
    window.addEventListener('touchmove', checkVisibility, { passive: true });
    
    // Check initially after a short delay to allow rendering
    const initTimer = setTimeout(checkVisibility, 100);
    
    // Ultimate fallback if events fail
    const fallbackTimer = setTimeout(() => {
      setHasStarted(true);
    }, 3000);

    return () => {
      window.removeEventListener('scroll', checkVisibility);
      window.removeEventListener('touchmove', checkVisibility);
      clearTimeout(initTimer);
      clearTimeout(fallbackTimer);
    };
  }, []);

  useEffect(() => {
    if (hasStarted) {
      let start = 0;
      const duration = 2000;
      const increment = end / (duration / 16);
      
      const timer = setInterval(() => {
        start += increment;
        if (start > end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      
      return () => clearInterval(timer);
    }
  }, [hasStarted, end]);

  return <span ref={ref}>{count}{suffix}</span>;
};

const About = () => {
  const containerRef = useRef<HTMLElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });
  const controls = useAnimation();

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    }
  }, [isInView, controls]);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - left - width / 2) / 25;
    const y = (e.clientY - top - height / 2) / 25;
    setMousePos({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePos({ x: 0, y: 0 });
  };

  const stats = [
    { value: 20, suffix: '+', label: 'Projects Delivered' },
    { value: 10, suffix: '+', label: 'Hackathon Wins' },
    { value: 3, suffix: '', label: 'Startups Founded' },
    { value: 100, suffix: '%', label: 'Client Satisfaction' },
  ];

  return (
    <section id="about" ref={containerRef} className="relative w-full py-24 md:py-32 bg-background-secondary overflow-hidden">
      
      {/* Wave Transition Top */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-[0] hidden md:block">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-[60px]">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="fill-background"></path>
        </svg>
      </div>

      <div className="max-w-[1280px] 2xl:max-w-[1440px] mx-auto px-6 md:px-[60px] xl:px-[100px] mt-10 md:mt-20">
        
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          
          {/* Image Side */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={controls}
            variants={{
              visible: { opacity: 1, scale: 1, transition: { duration: 0.8, ease: [0.22, 0.61, 0.36, 1] } }
            }}
            className="w-full lg:w-5/12 relative perspective-[1000px]"
          >
            {/* Animated Purple Gradient Blob */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-glow-radial opacity-40 blur-3xl rounded-full z-0 pointer-events-none" />

            <motion.div
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              animate={{
                rotateY: mousePos.x,
                rotateX: -mousePos.y,
              }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="relative z-10 glass rounded-[32px] p-2 overflow-hidden shadow-2xl"
            >
              <div className="relative w-full aspect-[4/5] rounded-[24px] overflow-hidden">
                <img 
                  src={profileImg} 
                  alt="Aravind Muthiah M" 
                  className="w-full h-full object-cover"
                  loading="eager"
                />
              </div>
            </motion.div>
          </motion.div>

          {/* Text Side */}
          <div className="w-full lg:w-7/12">
            <motion.div
              initial="hidden"
              animate={controls}
              variants={{
                visible: { transition: { staggerChildren: 0.1 } },
                hidden: {}
              }}
            >
              <motion.span 
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 0.61, 0.36, 1] } }
                }}
                className="text-primary font-space tracking-widest text-sm uppercase mb-4 block"
              >
                About Me
              </motion.span>
              
              <motion.h2 
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 0.61, 0.36, 1] } }
                }}
                className="text-[32px] md:text-[48px] font-sora font-bold text-white leading-tight mb-8"
              >
                Building Technology<br className="hidden md:block"/> That Creates Real Impact.
              </motion.h2>
              
              <div className="space-y-6 text-text-secondary font-inter text-[16px] md:text-[18px] leading-relaxed mb-12">
                <motion.p variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 0.61, 0.36, 1] } }
                }}>
                  I am Aravind Muthiah M, a passionate Full Stack Developer, UI/UX Designer, and Entrepreneur dedicated to building meaningful digital products that solve real-world challenges. My journey extends beyond writing code—I focus on creating experiences that are intuitive, scalable, and impactful.
                </motion.p>
                <motion.p variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 0.61, 0.36, 1] } }
                }}>
                  Over the years, I have delivered multiple software solutions across healthcare, education, e-commerce, travel, and AI-powered platforms while actively participating in hackathons, startup initiatives, and community leadership. My work combines modern design principles with robust engineering to create products that users genuinely enjoy.
                </motion.p>
                <motion.p variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 0.61, 0.36, 1] } }
                }}>
                  As the Founder & CEO of DexLora Innovations and part of multiple technology ventures, I strive to transform innovative ideas into practical solutions that help businesses grow and people succeed.
                </motion.p>
                <motion.p variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 0.61, 0.36, 1] } }
                }} className="text-white font-medium">
                  I believe technology should be simple, elegant, and meaningful.
                </motion.p>
              </div>

              {/* Stats */}
              <motion.div 
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 0.61, 0.36, 1] } }
                }}
                className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12"
              >
                {stats.map((stat, idx) => (
                  <div key={idx} className="flex flex-col gap-2">
                    <span className="text-[32px] md:text-[40px] font-space font-bold text-white leading-none">
                      <Counter end={stat.value} suffix={stat.suffix} />
                    </span>
                    <span className="text-text-muted text-sm font-inter">{stat.label}</span>
                  </div>
                ))}
              </motion.div>

              {/* Resume Buttons */}
              <motion.div 
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 0.61, 0.36, 1] } }
                }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <Button 
                  variant="primary" 
                  onClick={openResumeModal}
                >
                  View Resume
                </Button>
                <Button 
                  variant="secondary"
                  onClick={downloadResume}
                >
                  Download Resume
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
