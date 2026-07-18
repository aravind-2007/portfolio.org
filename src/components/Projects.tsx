import { useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { SectionHeading } from './SectionHeading';
import { Button } from './Button';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const projectsData = [
  {
    title: 'Lumi Craft',
    category: 'Business Website',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80',
    description: 'Lumi Craft is a premium custom engraving platform that specializes in transforming metal into personalized works of art. The platform enables customers to order customized photo engravings, logos, QR codes, nameplates, awards, and personalized gifts crafted with precision fiber laser technology. The website provides an elegant product showcase, seamless ordering experience, and a premium brand identity that reflects craftsmanship and innovation.',
    features: ['Premium UI', 'Product Showcase', 'Custom Orders', 'Gallery', 'Inquiry System', 'Responsive Design'],
  },
  {
    title: 'Lena Travels',
    category: 'Travel Platform',
    image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80',
    description: 'Lena Travels is a modern travel booking platform designed to simplify trip planning across Uttar Pradesh and nearby destinations. Users can explore curated travel packages, view itineraries, book transportation, discover attractions, and receive personalized travel recommendations through an intuitive digital experience.',
    features: ['Trip Booking', 'Tour Packages', 'Travel Gallery', 'Reviews', 'Booking Forms', 'Maps'],
  },
  {
    title: 'DLI ClinicScan',
    category: 'Healthcare AI',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80',
    description: 'DLI ClinicScan is an intelligent healthcare application developed to assist medical professionals in the early prediction of ulcers and various forms of cancer using AI-powered data analysis. The platform combines patient records, diagnostic insights, predictive algorithms, and an intuitive medical dashboard to support faster, more informed clinical decisions while improving healthcare efficiency.',
    features: ['AI Prediction', 'Medical Dashboard', 'Patient Records', 'Reports', 'Analytics', 'Role Based Login'],
  },
  {
    title: 'Restaurant Website',
    category: 'Restaurant Platform',
    image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&q=80',
    description: 'A modern restaurant platform that combines elegant visual storytelling with seamless online ordering. Customers can explore menus, reserve tables, customize meals, and place orders through a responsive and user-friendly digital experience designed to increase customer engagement.',
    features: ['Food Ordering', 'Reservations', 'Gallery', 'Chef Showcase', 'Menu', 'Reviews'],
  },
  {
    title: 'CampusRunner',
    category: 'Campus Delivery',
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80',
    description: 'CampusRunner is a smart campus delivery platform designed specifically for educational institutions. Students can conveniently request deliveries for food, documents, groceries, and parcels within the campus while optimizing routes, reducing costs, and improving delivery efficiency for student communities.',
    features: ['Student Login', 'Order Tracking', 'Campus Navigation', 'Payments', 'Notifications'],
  },
  {
    title: 'TrueScope',
    category: 'AI Fact Checking',
    image: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&q=80',
    description: 'TrueScope is an AI-powered misinformation detection platform developed to verify the authenticity of news articles and online content. Using intelligent analysis and trusted sources, the platform helps users distinguish between verified information and misleading content while promoting digital awareness and responsible information sharing.',
    features: ['Fake News Detection', 'AI Verification', 'Trust Score', 'Reports', 'History'],
  }
];

const ProjectCard = ({ data, index }: { data: typeof projectsData[0], index: number }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, margin: '-100px' });
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"]
  });
  
  // Subtle parallax for the image
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  const isEven = index % 2 === 0;

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.8, ease: [0.22, 0.61, 0.36, 1] }}
      className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-8 lg:gap-16 items-center w-full mb-32 last:mb-0 group`}
    >
      {/* Image Container */}
      <div className="w-full lg:w-1/2 overflow-hidden rounded-[24px] md:rounded-[32px] aspect-[16/9] lg:aspect-[4/3] relative">
        <motion.div style={{ y, translateZ: 0 }} className="w-full h-[120%] absolute -top-[10%] -bottom-[10%] will-change-transform transform-gpu backface-hidden">
          <img 
            src={data.image} 
            alt={data.title}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />
        </motion.div>
        {/* Overlay */}
        <div className="absolute inset-0 bg-background/20 group-hover:bg-transparent transition-colors duration-500" />
      </div>

      {/* Content Container */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center">
        <motion.span 
          initial={{ opacity: 0, x: isEven ? -20 : 20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 0.61, 0.36, 1] }}
          className="text-primary font-space font-medium tracking-wider text-sm uppercase mb-3"
        >
          {data.category}
        </motion.span>
        
        <motion.h3 
          initial={{ opacity: 0, x: isEven ? -20 : 20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 0.61, 0.36, 1] }}
          className="text-3xl md:text-4xl lg:text-5xl font-sora font-bold text-white mb-6"
        >
          {data.title}
        </motion.h3>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4, ease: [0.22, 0.61, 0.36, 1] }}
          className="bg-background-secondary/95 border border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.1)] rounded-2xl p-6 md:p-8 mb-8 relative z-10 lg:-ml-12 lg:group-even:-ml-0 lg:group-even:-mr-12"
        >
          <p className="text-text-secondary font-inter leading-relaxed text-sm md:text-base">
            {data.description}
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5, ease: [0.22, 0.61, 0.36, 1] }}
          className="flex flex-wrap gap-2 mb-8"
        >
          {data.features.map((feature, idx) => (
            <span key={idx} className="text-xs font-inter font-medium text-text-muted bg-white/5 px-4 py-2 rounded-full border border-white/5 hover:border-primary/50 hover:text-white transition-colors duration-300">
              {feature}
            </span>
          ))}
        </motion.div>

      </div>
    </motion.div>
  );
};

const Projects = () => {
  return (
    <section id="projects" className="relative w-full py-24 md:py-32 bg-background overflow-hidden">
      <div className="absolute inset-0 bg-glow-radial opacity-20 pointer-events-none" />
      
      <div className="max-w-[1280px] 2xl:max-w-[1440px] mx-auto px-6 md:px-[60px] xl:px-[100px] relative z-10">
        <SectionHeading 
          title="Featured Work"
          subtitle="A collection of products built to solve real-world challenges across multiple industries."
          align="left"
        />

        <div className="mt-20">
          {projectsData.map((project, index) => (
            <ProjectCard key={index} data={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
