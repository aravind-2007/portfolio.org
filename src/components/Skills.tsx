import { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { FaCode, FaServer, FaDatabase, FaPaintBrush, FaBullhorn, FaVideo, FaRobot, FaLightbulb } from 'react-icons/fa';
import { SectionHeading } from './SectionHeading';

const skillsData = [
  {
    title: 'Frontend Development',
    icon: FaCode,
    percentage: 92,
    skills: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Responsive Design', 'Framer Motion'],
  },
  {
    title: 'Backend Development',
    icon: FaServer,
    percentage: 85,
    skills: ['Node.js', 'Express.js', 'REST APIs', 'Python', 'Authentication', 'Firebase Functions'],
  },
  {
    title: 'Database',
    icon: FaDatabase,
    percentage: 82,
    skills: ['Firebase', 'Supabase', 'MySQL', 'MongoDB', 'Database Design'],
  },
  {
    title: 'UI/UX Design',
    icon: FaPaintBrush,
    percentage: 88,
    skills: ['Figma', 'Wireframing', 'Prototyping', 'Design Systems', 'User Research', 'Responsive Design'],
  },
  {
    title: 'Digital Marketing',
    icon: FaBullhorn,
    percentage: 75,
    skills: ['SEO', 'Social Media', 'Brand Strategy', 'Content Planning'],
  },
  {
    title: 'Content Creation',
    icon: FaVideo,
    percentage: 80,
    skills: ['Video Editing', 'Brand Storytelling', 'Motion Graphics', 'Presentation Design'],
  },
  {
    title: 'AI & Research',
    icon: FaRobot,
    percentage: 78,
    skills: ['Prompt Engineering', 'AI Tools', 'Automation', 'Machine Learning Basics', 'Research'],
  },
  {
    title: 'Entrepreneurship',
    icon: FaLightbulb,
    percentage: 95,
    skills: ['Leadership', 'Product Strategy', 'Startup Growth', 'Problem Solving', 'Business Planning', 'Pitching'],
  },
];

const SkillCard = ({ data, index }: { data: typeof skillsData[0]; index: number }) => {
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, margin: '-50px' });
  const [currentPercent, setCurrentPercent] = useState(0);

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const duration = 1500;
      const increment = data.percentage / (duration / 16);
      
      const timer = setInterval(() => {
        start += increment;
        if (start > data.percentage) {
          setCurrentPercent(data.percentage);
          clearInterval(timer);
        } else {
          setCurrentPercent(Math.floor(start));
        }
      }, 16);
      
      return () => clearInterval(timer);
    }
  }, [isInView, data.percentage]);

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.12, ease: [0.22, 0.61, 0.36, 1] }}
      whileHover={{ y: -8 }}
      className="group relative glass rounded-[28px] p-8 flex flex-col h-full overflow-hidden transition-all duration-500 hover:bg-card/80 hover:border-primary/50 hover:shadow-[0_0_30px_rgba(123,46,255,0.15)]"
    >
      <div className="flex justify-between items-start mb-6">
        <div className="p-4 rounded-2xl bg-white/5 border border-white/10 group-hover:border-primary/30 group-hover:bg-primary/10 transition-colors duration-500">
          <data.icon className="text-2xl text-white group-hover:text-primary transition-colors duration-500 group-hover:rotate-12 transform" />
        </div>
        <span className="text-2xl font-space font-bold text-white">{currentPercent}%</span>
      </div>

      <h3 className="text-xl font-sora font-semibold text-white mb-6">{data.title}</h3>
      
      <div className="mt-auto">
        <div className="flex flex-wrap gap-2 mb-6">
          {data.skills.map((skill, idx) => (
            <span key={idx} className="text-xs font-inter text-text-secondary bg-white/5 px-3 py-1.5 rounded-full border border-white/5 group-hover:border-white/10 transition-colors">
              {skill}
            </span>
          ))}
        </div>

        {/* Progress Bar */}
        <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-primary rounded-full relative"
            initial={{ width: 0 }}
            animate={isInView ? { width: `${data.percentage}%` } : { width: 0 }}
            transition={{ duration: 1.5, ease: [0.22, 0.61, 0.36, 1] }}
          >
            <div className="absolute top-0 right-0 w-4 h-full bg-white/50 blur-[2px]" />
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

const Skills = () => {
  return (
    <section id="skills" className="relative w-full py-24 md:py-32 bg-background overflow-hidden">
      {/* Background Grid & Glow */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-glow-radial opacity-30 blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-[60px] xl:px-[100px]">
        <SectionHeading 
          title="Expertise"
          subtitle="A combination of technical knowledge, creative thinking, and business strategy that helps transform ideas into high-quality digital products."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillsData.map((skill, index) => (
            <SkillCard key={index} data={skill} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
