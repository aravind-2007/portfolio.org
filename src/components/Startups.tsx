import { useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { SectionHeading } from './SectionHeading';
import { FaBuilding, FaLeaf, FaGraduationCap } from 'react-icons/fa';

const startupsData = [
  {
    name: 'DexLora Innovations (DLI)',
    role: 'Founder & CEO',
    icon: FaBuilding,
    description: 'DexLora Innovations is a technology-driven service company dedicated to delivering high-quality software, hardware, AI, IoT, embedded systems, mobile applications, game development, enterprise platforms, cybersecurity solutions, and digital transformation services. The company focuses on helping businesses convert innovative ideas into scalable products with exceptional user experiences.',
  },
  {
    name: 'ARganics',
    role: 'Co-Founder & COO',
    icon: FaLeaf,
    description: 'ARganics is an AI-powered agricultural technology company focused on transforming sustainable farming through Hydroponics, Aquaponics, and Multilevel Farming solutions. By connecting India\'s millions of smallholder farmers to intelligent farming tools, financial support, premium markets, and global buyers, ARganics aims to improve agricultural productivity while promoting environmental sustainability.',
  },
  {
    name: 'INDUSKILLER',
    role: 'Managing Director',
    icon: FaGraduationCap,
    description: 'INDUSKILLER is an education and technology platform committed to empowering students with industry-ready skills through practical learning. The organization provides specialized training in Full Stack Development, Artificial Intelligence, Machine Learning, Cloud Computing, Cybersecurity, UI/UX Design, and emerging technologies while bridging the gap between academic learning and industry expectations.',
  }
];

const StartupTimelineCard = ({ data, index, isLast }: { data: typeof startupsData[0], index: number, isLast: boolean }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, margin: '-150px' });
  const isEven = index % 2 === 0;

  return (
    <div className="relative flex justify-between items-center w-full mb-16 md:mb-24 group" ref={cardRef}>
      
      {/* Center Line connecting nodes */}
      <motion.div 
        className="absolute left-[28px] md:left-1/2 md:-translate-x-1/2 top-[56px] w-[2px] h-[calc(100%+4rem)] md:h-[calc(100%+6rem)] bg-white/10 origin-top"
          initial={{ scaleY: 0 }}
          animate={isInView ? { scaleY: 1 } : { scaleY: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.22, 0.61, 0.36, 1] }}
        >
          <motion.div 
            className="w-full h-full bg-gradient-to-b from-primary via-secondary to-transparent opacity-50 origin-top"
            initial={{ scaleY: 0 }}
            animate={isInView ? { scaleY: 1 } : { scaleY: 0 }}
            transition={{ duration: 1.5, delay: 0.8, ease: "easeInOut" }}
          />
      </motion.div>

      {/* Node Icon */}
      <motion.div 
        initial={{ scale: 0, rotate: -180 }}
        animate={isInView ? { scale: 1, rotate: 0 } : {}}
        transition={{ type: 'spring', bounce: 0.5, duration: 0.8, delay: index * 0.2 + 0.3 }}
        className="absolute left-[28px] md:left-1/2 transform -translate-x-1/2 w-14 h-14 rounded-full bg-background border-4 border-card flex items-center justify-center z-10 shadow-[0_0_20px_rgba(123,46,255,0.3)] group-hover:shadow-[0_0_30px_rgba(123,46,255,0.6)] group-hover:border-primary transition-all duration-500"
      >
        <data.icon className="text-primary text-xl group-hover:rotate-12 transition-transform duration-500" />
      </motion.div>

      {/* Empty space for alternating layout on desktop */}
      <div className={`hidden md:block w-[45%] ${isEven ? 'order-1' : 'order-3'}`} />

      {/* Content Card */}
      <motion.div 
        initial={{ opacity: 0, x: isEven ? 50 : -50, y: 20 }}
        animate={isInView ? { opacity: 1, x: 0, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 0.61, 0.36, 1] }}
        className={`w-[calc(100%-80px)] ml-auto md:ml-0 md:w-[45%] ${isEven ? 'order-3 md:text-left' : 'order-1 md:text-right'}`}
      >
        <div className="glass rounded-[24px] p-8 transition-transform duration-500 hover:-translate-y-2 hover:border-primary/30 relative overflow-hidden group/card">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-500" />
          
          <h3 className="text-2xl md:text-3xl font-sora font-bold text-white mb-2 relative z-10">{data.name}</h3>
          <p className="text-primary font-space font-medium tracking-wide mb-6 relative z-10">{data.role}</p>
          <p className="text-text-secondary font-inter leading-relaxed text-sm md:text-base relative z-10">
            {data.description}
          </p>
        </div>
      </motion.div>
    </div>
  );
};

const Startups = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);

  return (
    <section id="startups" ref={containerRef} className="relative w-full py-24 md:py-32 bg-background-secondary overflow-hidden">
      
      {/* Very slow parallax background element */}
      <motion.div 
        style={{ y }}
        className="absolute top-0 right-0 w-[800px] h-[800px] bg-glow-radial opacity-20 blur-[120px] pointer-events-none"
      />

      <div className="max-w-[1280px] 2xl:max-w-[1440px] mx-auto px-6 md:px-[60px] xl:px-[100px] relative z-10">
        <SectionHeading 
          title="Building Companies, Not Just Projects."
          subtitle="Entrepreneurship has always been a driving force behind my journey. Beyond developing software, I focus on building organizations that create lasting impact through technology and innovation."
        />

        <div className="mt-20 md:mt-32 relative">
          {startupsData.map((startup, index) => (
            <StartupTimelineCard 
              key={index} 
              data={startup} 
              index={index} 
              isLast={index === startupsData.length - 1} 
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Startups;
