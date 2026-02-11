import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function HireMeModal({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  const [isSubmitted, setIsSubmitted] = useState(false);

  // React Feature: useEffect to auto-hide the toast after 3 seconds
  useEffect(() => {
    if (isSubmitted) {
      const timer = setTimeout(() => {
        setIsSubmitted(false);
        onClose(); // Close the modal after showing success
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [isSubmitted, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-zinc-900/60 backdrop-blur-sm">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }} 
        animate={{ scale: 1, opacity: 1 }} 
        className="bg-white w-full max-w-lg rounded-[3rem] p-10 shadow-2xl relative overflow-hidden"
      >
        <AnimatePresence mode="wait">
          {!isSubmitted ? (
            <motion.div key="form" exit={{ opacity: 0, x: -20 }}>
              <button onClick={onClose} className="absolute top-0 right-0 p-4 text-zinc-400 hover:text-zinc-900">✕</button>
              <h2 className="text-3xl font-black mb-2 text-zinc-900">Hire Me</h2>
              <p className="text-zinc-500 mb-8">Ready to start? Send me a message.</p>

              <form 
                onSubmit={(e) => {
                  e.preventDefault();
                  // In a real app, you'd fetch() to FormSubmit here
                  setIsSubmitted(true);
                }} 
                className="space-y-4"
              >
                <input type="text" placeholder="Name" required className="w-full p-4 bg-zinc-50 border border-zinc-100 rounded-2xl" />
                <input type="email" placeholder="Email" required className="w-full p-4 bg-zinc-50 border border-zinc-100 rounded-2xl" />
                <textarea placeholder="Your message" rows={4} className="w-full p-4 bg-zinc-50 border border-zinc-100 rounded-2xl" />
                <button type="submit" className="w-full py-4 bg-purple-600 text-white font-bold rounded-2xl">Send</button>
              </form>
            </motion.div>
          ) : (
            <motion.div 
              key="success" 
              initial={{ opacity: 0, x: 20 }} 
              animate={{ opacity: 1, x: 0 }}
              className="text-center py-10"
            >
              <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6 text-3xl">✓</div>
              <h2 className="text-2xl font-bold text-zinc-900">Message Sent!</h2>
              <p className="text-zinc-500 mt-2">I'll get back to you within 24 hours.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}