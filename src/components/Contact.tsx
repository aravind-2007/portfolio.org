import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { SectionHeading } from './SectionHeading';
import { Button } from './Button';
import { FaEnvelope, FaPhoneAlt, FaLinkedin, FaGithub, FaMapMarkerAlt, FaCheckCircle, FaExclamationCircle, FaTimes } from 'react-icons/fa';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { AnimatePresence } from 'framer-motion';

export function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs));
}

const Contact = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });
  const formRef = useRef<HTMLFormElement>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [shake, setShake] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }

    if (formData.phone.trim()) {
      const phoneRegex = /^\d+$/;
      if (!phoneRegex.test(formData.phone)) {
        newErrors.phone = 'Phone number must contain only digits';
      } else if (formData.phone.trim().length < 10) {
        newErrors.phone = 'Phone number must be at least 10 digits';
      }
    }

    if (!formData.subject.trim()) newErrors.subject = 'Subject is required';
    
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 20) {
      newErrors.message = 'Message must be at least 20 characters';
    } else if (formData.message.trim().length > 1000) {
      newErrors.message = 'Message cannot exceed 1000 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    // Clear error on type
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      setShake(true);
      setTimeout(() => setShake(false), 500);
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      await emailjs.sendForm(
        'service_qb00v8b',
        'template_2m1up4a',
        formRef.current!,
        'nvoKZu9frcqXyyw4i'
      );
      setSubmitStatus('success');
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch (error) {
      console.error('EmailJS Error:', error);
      setSubmitStatus('error');
      setShake(true);
      setTimeout(() => setShake(false), 500);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" ref={containerRef} className="relative w-full pt-24 md:pt-32 pb-12 bg-background-secondary overflow-hidden">
      
      <div className="max-w-[1440px] mx-auto px-6 md:px-[60px] xl:px-[100px] relative z-10">
        
        <SectionHeading 
          title="Let's Build Something Great"
          subtitle="Whether you're looking for a developer, startup partner, freelancer, or simply want to discuss your next big idea, I'd love to hear from you."
        />

        <div className="mt-16 md:mt-24 flex flex-col lg:flex-row gap-12 lg:gap-20">
          
          {/* Left Side: Contact Details */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 0.61, 0.36, 1] }}
            className="w-full lg:w-5/12 glass rounded-[32px] p-8 md:p-12 flex flex-col h-full"
          >
            <h3 className="text-2xl font-sora font-bold text-white mb-8">Contact Information</h3>
            
            <div className="flex flex-col gap-8 mb-12">
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-text-secondary group-hover:text-primary group-hover:border-primary/50 transition-colors duration-300">
                  <FaEnvelope size={20} />
                </div>
                <div>
                  <div className="text-text-muted text-sm font-space mb-1">Email</div>
                  <a href="mailto:aravindmuthiah23@gmail.com" className="text-white font-inter font-medium hover:text-primary transition-colors">
                    aravindmuthiah23@gmail.com
                  </a>
                </div>
              </div>
              
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-text-secondary group-hover:text-primary group-hover:border-primary/50 transition-colors duration-300">
                  <FaPhoneAlt size={18} />
                </div>
                <div>
                  <div className="text-text-muted text-sm font-space mb-1">Phone</div>
                  <a href="tel:+919445180946" className="text-white font-inter font-medium hover:text-primary transition-colors">
                    +91 9445180946
                  </a>
                </div>
              </div>
              
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-text-secondary group-hover:text-primary group-hover:border-primary/50 transition-colors duration-300">
                  <FaMapMarkerAlt size={20} />
                </div>
                <div>
                  <div className="text-text-muted text-sm font-space mb-1">Location</div>
                  <div className="text-white font-inter font-medium">
                    Tamil Nadu, India
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-auto">
              <div className="text-white font-sora font-semibold mb-4">Available for</div>
              <div className="flex flex-wrap gap-2">
                {['Freelancing', 'Collaborations', 'Startups', 'Internships', 'Consulting'].map((tag, idx) => (
                  <span key={idx} className="text-xs font-inter font-medium text-text-secondary bg-background/50 px-3 py-1.5 rounded-full border border-white/10">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex gap-4 mt-10 pt-8 border-t border-white/10">
              <a href="https://www.linkedin.com/in/aravind-muthiah-m/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-text-muted hover:text-white hover:bg-primary transition-colors duration-300">
                <FaLinkedin size={18} />
              </a>
              <a href="https://github.com/aravind-2007" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-text-muted hover:text-white hover:bg-primary transition-colors duration-300">
                <FaGithub size={18} />
              </a>
            </div>
          </motion.div>

          {/* Right Side: Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 0.61, 0.36, 1] }}
            className={cn(
              "w-full lg:w-7/12 transition-transform duration-300",
              shake && "animate-[shake_0.5s_ease-in-out]"
            )}
          >
            <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-6">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="text-sm font-space text-text-secondary">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={cn(
                      "w-full bg-background border rounded-xl px-4 py-3 text-white font-inter placeholder:text-text-muted/50 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all",
                      errors.name ? "border-red-500" : "border-white/10"
                    )}
                    placeholder="John Doe"
                  />
                  {errors.name && <span className="text-xs text-red-400">{errors.name}</span>}
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-sm font-space text-text-secondary">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={cn(
                      "w-full bg-background border rounded-xl px-4 py-3 text-white font-inter placeholder:text-text-muted/50 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all",
                      errors.email ? "border-red-500" : "border-white/10"
                    )}
                    placeholder="john@example.com"
                  />
                  {errors.email && <span className="text-xs text-red-400">{errors.email}</span>}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label htmlFor="phone" className="text-sm font-space text-text-secondary">Phone Number (Optional)</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className={cn(
                      "w-full bg-background border rounded-xl px-4 py-3 text-white font-inter placeholder:text-text-muted/50 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all",
                      errors.phone ? "border-red-500" : "border-white/10"
                    )}
                    placeholder="+1234567890"
                  />
                  {errors.phone && <span className="text-xs text-red-400">{errors.phone}</span>}
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="subject" className="text-sm font-space text-text-secondary">Subject</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className={cn(
                      "w-full bg-background border rounded-xl px-4 py-3 text-white font-inter placeholder:text-text-muted/50 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all",
                      errors.subject ? "border-red-500" : "border-white/10"
                    )}
                    placeholder="How can I help you?"
                  />
                  {errors.subject && <span className="text-xs text-red-400">{errors.subject}</span>}
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-sm font-space text-text-secondary">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={6}
                  className={cn(
                    "w-full bg-background border rounded-xl px-4 py-3 text-white font-inter placeholder:text-text-muted/50 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none",
                    errors.message ? "border-red-500" : "border-white/10"
                  )}
                  placeholder="Tell me about your project..."
                />
                {errors.message && <span className="text-xs text-red-400">{errors.message}</span>}
              </div>

              <Button 
                type="submit" 
                variant="primary" 
                className="w-full mt-2 h-14"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Sending...
                  </span>
                ) : (
                  'Send Message'
                )}
              </Button>

              {/* Status Messages */}
              {submitStatus === 'error' && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 text-red-400 bg-red-400/10 p-4 rounded-xl border border-red-400/20"
                >
                  <FaExclamationCircle />
                  <span>Oops! Something went wrong. Please try again later.</span>
                </motion.div>
              )}

            </form>
          </motion.div>
        </div>

      </div>

      {/* Success Modal */}
      <AnimatePresence>
        {submitStatus === 'success' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-lg flex items-center justify-center p-6"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="relative w-full max-w-[500px] glass rounded-3xl p-8 md:p-12 text-center"
            >
              <div className="w-20 h-20 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <FaCheckCircle className="text-success text-4xl" />
              </div>
              <h3 className="text-2xl font-sora font-bold text-white mb-4">Thank you for reaching out.</h3>
              <p className="text-text-secondary font-inter mb-8">
                Your message has been successfully sent. I will get back to you as soon as possible.
              </p>
              <Button variant="primary" className="w-full" onClick={() => setSubmitStatus('idle')}>
                Close
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CSS for Shake Animation */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
          20%, 40%, 60%, 80% { transform: translateX(5px); }
        }
      `}} />
    </section>
  );
};

export default Contact;
