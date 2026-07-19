import { useRef, useState, useEffect, memo } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { SectionHeading } from './SectionHeading';
import { Button } from './Button';
import { FaExternalLinkAlt, FaDownload, FaTimes, FaFileAlt } from 'react-icons/fa';
import dpuThumbnail from '../assets/certificates/dpu-thumbnail.png';
import dpuCert from '../assets/certificates/dpu-international-it-program.pdf';
import javaCert from '../assets/certificates/oracle-java-se17.pdf';
import iotCert from '../assets/certificates/nptel-iot.pdf';
import pythonCert from '../assets/certificates/guvi-python.pdf';
import aiCert from '../assets/certificates/hp-ai-beginners.pdf';

const certificatesData = [
  {
    title: 'International Short-Term Information Technology Program',
    issuer: 'DPU University International College, Bangkok, Thailand',
    description: 'Successfully completed a 15-day International Short-Term Information Technology Program conducted by DPU University International College in Bangkok, Thailand. The program provided practical exposure to modern software development, cybersecurity fundamentals, application development, emerging technologies, international collaboration, and real-world IT practices while working in a multicultural academic environment. This international training strengthened both technical knowledge and professional collaboration skills through hands-on learning and industry-focused activities.',
    image: dpuThumbnail,
    file: dpuCert
  },
  {
    title: 'Java SE 17 Developer',
    issuer: 'Oracle',
    description: 'Successfully completed Oracle\'s Java SE 17 Developer certification, gaining practical knowledge of object-oriented programming, Java fundamentals, collections, exception handling, multithreading, and modern Java development practices.',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80',
    file: javaCert
  },
  {
    title: 'Introduction to Internet of Things',
    issuer: 'NPTEL',
    description: 'Completed the NPTEL certification focused on Internet of Things, covering sensors, embedded systems, communication protocols, cloud integration, and smart connected devices.',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80',
    file: iotCert
  },
  {
    title: 'Python Programming',
    issuer: 'GUVI HCL',
    description: 'Completed an industry-oriented Python programming course covering core programming concepts, problem-solving, automation, file handling, functions, and object-oriented programming.',
    image: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?auto=format&fit=crop&q=80',
    file: pythonCert
  },
  {
    title: 'AI For Beginners',
    issuer: 'HP LIFE',
    description: 'Successfully completed the Artificial Intelligence for Beginners certification covering AI fundamentals, machine learning concepts, real-world AI applications, and responsible AI practices.',
    image: 'https://images.unsplash.com/photo-1677442135136-760c813028c0?auto=format&fit=crop&q=80',
    file: aiCert
  }
];

const CertificateCard = memo(({ data, index, onOpen }: { data: typeof certificatesData[0], index: number, onOpen: (file: string) => void }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, scale: 0.9, y: 30 }}
      animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15, ease: [0.22, 0.61, 0.36, 1] }}
      className="group relative glass rounded-[28px] overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_0_40px_rgba(123,46,255,0.2)]"
    >
      <div className="absolute inset-0 border border-white/10 rounded-[28px] pointer-events-none transition-colors duration-500 group-hover:border-primary/50" />
      
      {/* Thumbnail Area */}
      <div className="relative w-full aspect-[4/3] overflow-hidden bg-background">
        <img 
          src={data.image} 
          alt={data.title}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent opacity-80" />
      </div>

      {/* Content Area */}
      <div className="p-6 md:p-8 flex flex-col relative z-10 -mt-10 h-[calc(100%-75%)] min-h-[300px]">
        <div className="flex justify-between items-start mb-4">
          <span className="text-primary font-space text-sm tracking-wider uppercase font-semibold">{data.issuer}</span>
        </div>
        
        <h3 className="text-xl font-sora font-bold text-white mb-4 line-clamp-1 group-hover:text-primary transition-colors duration-300">
          {data.title}
        </h3>
        
        <p className="text-text-secondary font-inter text-sm mb-8 line-clamp-3 leading-relaxed">
          {data.description}
        </p>

        <div className="flex flex-row items-center justify-center gap-3 mt-auto opacity-0 transform translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 w-full">
          <Button variant="secondary" className="flex-1 w-[50%] h-[42px] px-0 gap-2 flex justify-center items-center" onClick={() => onOpen(data.file)}>
            <FaExternalLinkAlt size={12} /> View
          </Button>
          <Button variant="primary" className="flex-1 w-[50%] h-[42px] px-0 gap-2 flex justify-center items-center" onClick={() => {
            const link = document.createElement('a');
            link.href = data.file;
            link.download = `${data.title.replace(/\s+/g, '_')}_Certificate.pdf`;
            link.click();
          }}>
            <FaDownload size={12} /> Download
          </Button>
        </div>
      </div>
    </motion.div>
  );
});

const Certificates = () => {
  const [modalFile, setModalFile] = useState<string | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [loadedFiles, setLoadedFiles] = useState<Set<string>>(new Set());
  const [fileError, setFileError] = useState(false);

  // Close modal on ESC key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleOpen = (file: string) => {
    setModalFile(file);
    setLoadedFiles(prev => new Set(prev).add(file));
    setIsOpen(true);
    setFileError(false);
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  return (
    <section id="certificates" className="relative w-full py-24 md:py-32 bg-background-secondary overflow-hidden">
      
      <div className="max-w-[1440px] mx-auto px-6 md:px-[60px] xl:px-[100px] relative z-10">
        <SectionHeading 
          title="Professional Certifications"
          subtitle="Continuous learning has been an essential part of my journey. These certifications represent my commitment to improving my technical knowledge and staying updated with modern technologies."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mt-16 md:mt-24">
          {certificatesData.map((cert, index) => (
            <CertificateCard 
              key={index} 
              data={cert} 
              index={index} 
              onOpen={handleOpen} 
            />
          ))}
        </div>
      </div>

      {/* Fullscreen Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={handleClose}
            className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-lg flex items-center justify-center p-6 md:p-10 cursor-pointer"
          >
            <button 
              onClick={handleClose}
              className="absolute top-6 right-6 md:top-10 md:right-10 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-primary transition-colors duration-300 z-50"
              aria-label="Close modal"
            >
              <FaTimes size={20} />
            </button>
            
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ type: 'spring', bounce: 0.3, duration: 0.6 }}
              className="relative w-full max-w-[900px] h-[80vh] max-h-[900px] rounded-[24px] overflow-hidden shadow-2xl glass cursor-default flex items-center justify-center bg-background-secondary/80"
              onClick={(e) => e.stopPropagation()} // Prevent closing when clicking the content
            >
              {fileError ? (
                <div className="flex flex-col items-center justify-center text-center p-8">
                  <FaFileAlt className="text-white/20 text-6xl mb-4" />
                  <h3 className="text-2xl font-sora font-bold text-white mb-2">Certificate unavailable.</h3>
                  <p className="text-white/60 font-inter">The requested certificate file could not be found or loaded.</p>
                </div>
              ) : (
                <>
                  {Array.from(loadedFiles).map(file => {
                    const isFilePdf = file.toLowerCase().endsWith('.pdf');
                    const isVisible = file === modalFile;
                    
                    if (!isFilePdf) {
                      return isVisible ? (
                        <img
                          key={file}
                          src={file}
                          alt="Certificate Full View"
                          className="w-full h-full object-contain rounded-[24px]"
                          onError={() => setFileError(true)}
                        />
                      ) : null;
                    }

                    return (
                      <iframe 
                        key={file}
                        src={`${file}#toolbar=0`} 
                        className={`w-full h-full border-none rounded-[24px] ${isVisible ? 'block' : 'hidden'}`}
                        onError={() => setFileError(true)}
                        title="Certificate Viewer"
                        loading="lazy"
                      />
                    );
                  })}
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Certificates;
