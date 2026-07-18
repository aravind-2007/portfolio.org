import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaFileAlt } from 'react-icons/fa';
import resumePdf from '../assets/resume/resume.pdf';

let openModalCallback: () => void = () => {};

export const openResumeModal = () => openModalCallback();

export const downloadResume = () => {
  const link = document.createElement('a');
  link.href = resumePdf;
  link.download = 'Aravind_Muthiah_M_Resume.pdf';
  link.click();
};

export const ResumeModal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [fileError, setFileError] = useState(false);

  useEffect(() => {
    openModalCallback = () => {
      setIsOpen(true);
      setFileError(false);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-lg flex items-center justify-center p-6 md:p-10 cursor-pointer"
        >
          <button 
            onClick={() => setIsOpen(false)}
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
            onClick={(e) => e.stopPropagation()}
          >
            {fileError ? (
              <div className="flex flex-col items-center justify-center text-center p-8">
                <FaFileAlt className="text-white/20 text-6xl mb-4" />
                <h3 className="text-2xl font-sora font-bold text-white mb-2">Certificate unavailable.</h3>
                <p className="text-white/60 font-inter">The requested resume file could not be found or loaded.</p>
              </div>
            ) : (
              <iframe 
                src={`${resumePdf}#toolbar=0`} 
                className="w-full h-full border-none rounded-[24px]"
                onError={() => setFileError(true)}
                title="Resume Viewer"
              />
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
