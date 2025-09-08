import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  navItems: Array<{ title: string; href: string }>;
  onLoginClick: () => void;
}

const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, onClose, navItems, onLoginClick }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, x: '100%' }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: '100%' }}
          transition={{ type: 'spring', damping: 25 }}
          className="fixed inset-y-0 right-0 w-full sm:w-80 bg-white shadow-2xl z-50 overflow-hidden"
        >
          <div className="p-6">
            <button
              onClick={onClose}
              className="absolute right-4 top-4 text-gray-400 hover:text-gray-600"
            >
              <X size={24} />
            </button>
            
            <div className="mt-8 space-y-6">
              {navItems.map((item) => (
                <motion.a
                  key={item.title}
                  href={item.href}
                  onClick={onClose}
                  whileHover={{ x: 4 }}
                  className="block text-xl font-medium text-gray-900 hover:text-purple-600 transition-colors"
                >
                  {item.title}
                </motion.a>
              ))}
              
               <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  onLoginClick();
                  onClose();
                }}
                className="w-full py-3 bg-gradient-to-r from-purple-600 to-blue-500 text-white rounded-lg font-semibold"
              >
                Se connecter
              </motion.button> 
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MobileMenu;