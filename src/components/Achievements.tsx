import { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { SectionHeading } from './SectionHeading';

const achievementsData = [
  {
    value: 10,
    suffix: '+',
    title: 'Hackathon Championships',
    description: 'Successfully secured victories in more than ten national and institutional hackathons by solving real-world challenges through innovative software solutions and collaborative teamwork.',
  },
  {
    value: 2,
    suffix: '',
    title: 'Agnito Awards',
    description: 'Recognized with two prestigious Agnito Awards for outstanding contributions, innovation, and leadership within academic and technology communities.',
  },
  {
    value: 1,
    suffix: '',
    title: 'Community Head - SIMATS',
    description: 'Led and managed the hackathon community by organizing technical events, mentoring participants, and promoting innovation among students.',
    isTextOnlyValue: true,
    textValue: 'Leader'
  },
  {
    value: 1,
    suffix: '',
    title: 'GDG Member',
    description: 'Active member of Google Developer Groups, continuously learning emerging technologies, collaborating with developers, and participating in technical communities.',
    isTextOnlyValue: true,
    textValue: 'Member'
  },
  {
    value: 20,
    suffix: '+',
    title: 'Projects Delivered',
    description: 'Successfully designed and developed over twenty projects spanning healthcare, AI, education, travel, business, and startup ecosystems.',
  }
];

const timelineData = [
  { year: '2022', title: 'Started Programming' },
  { year: '2023', title: 'Won First Hackathon' },
  { year: '2024', title: 'Community Leader' },
  { year: '2025', title: 'Founded DexLora Innovations' },
  { year: '2026', title: 'Building Multiple Startups' },
];

const Counter = ({ value, suffix, isTextOnlyValue, textValue }: typeof achievementsData[0]) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView && !isTextOnlyValue) {
      let start = 0;
      const duration = 2000;
      const increment = value / (duration / 16);
      
      const timer = setInterval(() => {
        start += increment;
        if (start > value) {
          setCount(value);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      
      return () => clearInterval(timer);
    }
  }, [isInView, value, isTextOnlyValue]);

  if (isTextOnlyValue) return <span ref={ref}>{textValue}</span>;
  
  return <span ref={ref}>{count}{suffix}</span>;
};

const AchievementCard = ({ data, index }: { data: typeof achievementsData[0], index: number }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, x: -50 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 0.61, 0.36, 1] }}
      className="glass rounded-[28px] p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-12 group hover:-translate-y-2 transition-transform duration-500 hover:shadow-[0_0_40px_rgba(123,46,255,0.15)] hover:border-primary/30"
    >
      <div className="w-full md:w-1/3 flex flex-col">
        <h3 className="text-4xl md:text-5xl lg:text-6xl font-space font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary mb-2">
          <Counter {...data} />
        </h3>
        <span className="text-white font-sora font-semibold text-lg md:text-xl group-hover:text-primary transition-colors duration-300">
          {data.title}
        </span>
      </div>
      <div className="w-full md:w-2/3">
        <p className="text-text-secondary font-inter leading-relaxed text-sm md:text-base">
          {data.description}
        </p>
      </div>
    </motion.div>
  );
};

const TimelineNode = ({ data, isLast }: { data: typeof timelineData[0], isLast: boolean }) => {
  const nodeRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(nodeRef, { once: true, margin: '-100px' });
  
  return (
    <div className="flex flex-col items-center relative" ref={nodeRef}>
      <motion.div 
        initial={{ scale: 0 }}
        animate={isInView ? { scale: 1 } : {}}
        transition={{ type: 'spring', bounce: 0.5, duration: 0.6, delay: 0.2 }}
        className="w-12 h-12 rounded-full bg-background border-4 border-card z-10 flex items-center justify-center shadow-[0_0_20px_rgba(123,46,255,0.5)]"
      >
        <div className="w-4 h-4 rounded-full bg-primary" />
      </motion.div>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="mt-4 text-center"
      >
        <div className="text-primary font-space font-bold text-xl mb-1">{data.year}</div>
        <div className="text-text-secondary font-inter text-sm max-w-[120px]">{data.title}</div>
      </motion.div>
      
      {!isLast && (
        <div className="hidden md:block absolute top-6 left-1/2 w-full h-[2px] bg-white/10 -z-0">
          <motion.div 
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 1, delay: 0.5 }}
            className="w-full h-full bg-gradient-to-r from-primary to-transparent origin-left"
          />
        </div>
      )}
      
      {/* Mobile vertical line */}
      {!isLast && (
        <div className="md:hidden w-[2px] h-16 bg-white/10 my-2">
          <motion.div 
            initial={{ scaleY: 0 }}
            animate={isInView ? { scaleY: 1 } : {}}
            transition={{ duration: 1, delay: 0.5 }}
            className="w-full h-full bg-gradient-to-b from-primary to-transparent origin-top"
          />
        </div>
      )}
    </div>
  );
};

const Achievements = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  
  return (
    <section id="achievements" ref={sectionRef} className="relative w-full py-24 md:py-32 bg-background overflow-hidden">
      
      {/* Background elements */}
      <div className="absolute top-1/4 left-0 w-1/2 h-1/2 bg-glow-radial opacity-20 pointer-events-none" />

      <div className="max-w-[1280px] 2xl:max-w-[1440px] mx-auto px-6 md:px-[60px] xl:px-[100px] relative z-10">
        
        <SectionHeading 
          title="Milestones"
          subtitle="A journey driven by innovation, collaboration, and continuous growth through competitions, leadership, and real-world product development."
          align="left"
        />

        <div className="mt-16 md:mt-20 flex flex-col gap-6 md:gap-8">
          {achievementsData.map((item, index) => (
            <AchievementCard key={index} data={item} index={index} />
          ))}
        </div>

      </div>
    </section>
  );
};

export default Achievements;
