import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { SectionHeading } from './SectionHeading';
import { FaArrowRight } from 'react-icons/fa';
import androidImage from '../assets/android-dev.png';

const servicesData = [
  {
    title: 'Full Stack Web Development',
    description: 'Designing and developing scalable, responsive, and high-performance web applications using modern technologies. From concept to deployment, every product is built with clean architecture, intuitive user experiences, and optimized performance.',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80',
    tags: ['Code Editor', 'Dashboard']
  },
  {
    title: 'UI/UX Design',
    description: 'Crafting user-centered interfaces that combine aesthetics with usability. Every design focuses on creating seamless experiences that improve engagement and solve real user problems.',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80',
    tags: ['Figma Workspace', 'Wireframes', 'Prototype']
  },
  {
    title: 'Custom Software Development',
    description: 'Developing tailored software solutions for businesses, institutions, startups, and healthcare organizations with scalable architecture and secure infrastructure.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80',
    tags: ['Enterprise Dashboard', 'Workflow']
  },
  {
    title: 'Android App Development',
    description: 'Design and develop high-performance Android applications with modern user interfaces, scalable architecture, secure backend integration, and optimized performance. Build intuitive mobile experiences that help startups and businesses reach users effectively across Android devices.',
    image: androidImage,
    tags: ['Android Studio', 'Mobile App']
  },
  {
    title: 'AI Solutions',
    description: 'Integrating intelligent automation, predictive systems, AI-powered assistants, and smart workflows into applications that improve productivity and decision making.',
    image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80',
    tags: ['Artificial Intelligence', 'Neural Network']
  },
  {
    title: 'Branding & Digital Presence',
    description: 'Creating impactful digital identities including websites, branding systems, UI kits, marketing assets, and professional online experiences.',
    image: 'https://images.unsplash.com/photo-1434626881859-194d67b2b86f?auto=format&fit=crop&q=80',
    tags: ['Brand Design', 'Social Media']
  }
];

const ServiceCard = ({ data, index }: { data: typeof servicesData[0]; index: number }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, margin: '-100px' });
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const { left, top, width, height } = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - left - width / 2) / 40;
    const y = (e.clientY - top - height / 2) / 40;
    setMousePos({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePos({ x: 0, y: 0 });
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0, rotateY: mousePos.x, rotateX: -mousePos.y } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.22, 0.61, 0.36, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group relative w-full h-[500px] md:h-[600px] rounded-[32px] overflow-hidden perspective-[1000px] cursor-pointer"
    >
      {/* Background Image */}
      <motion.div className="absolute inset-0 w-full h-full">
        <img 
          src={data.image}
          alt={data.title}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-background/60 transition-all duration-700 group-hover:bg-background/40 group-hover:backdrop-blur-sm" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent opacity-90 transition-opacity duration-700 group-hover:opacity-100" />
      </motion.div>

      {/* Border Glow */}
      <div className="absolute inset-0 border border-white/10 rounded-[32px] transition-all duration-700 group-hover:border-primary/50 group-hover:shadow-[inset_0_0_40px_rgba(123,46,255,0.2)] z-10 pointer-events-none" />

      {/* Content */}
      <div className="absolute inset-0 p-8 md:p-12 flex flex-col justify-end z-20 overflow-hidden">
        
        <div className="flex flex-wrap gap-2 mb-6 transform translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out">
          {data.tags.map((tag, idx) => (
            <span key={idx} className="text-xs font-inter font-medium text-white bg-white/10 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
              {tag}
            </span>
          ))}
        </div>

        <h3 className="text-2xl md:text-3xl font-sora font-bold text-white mb-4 transform transition-transform duration-500 ease-out group-hover:-translate-y-2">
          {data.title}
        </h3>
        
        <div className="h-0 group-hover:h-auto overflow-hidden transition-all duration-500 ease-out">
          <p className="text-text-secondary font-inter text-sm md:text-base leading-relaxed transform translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100 ease-out mb-6">
            {data.description}
          </p>
        </div>

        {/* Button */}
        <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/10 flex items-center justify-center transform translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 group-hover:bg-primary transition-all duration-500 delay-150 ease-out">
          <FaArrowRight className="text-white transform -rotate-45 group-hover:rotate-0 transition-transform duration-500" />
        </div>

      </div>
    </motion.div>
  );
};

const Services = () => {
  return (
    <section id="services" className="relative w-full py-24 md:py-32 bg-background-secondary">
      <div className="max-w-[1440px] mx-auto px-6 md:px-[60px] xl:px-[100px]">
        <SectionHeading 
          title="What I Can Do"
          subtitle="Helping startups, businesses, and entrepreneurs build modern digital experiences through design, development, and innovation."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
          {servicesData.map((service, index) => (
            <ServiceCard key={index} data={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
