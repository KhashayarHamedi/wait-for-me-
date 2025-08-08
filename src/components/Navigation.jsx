import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Menu, X, Home, Users, UserCheck, Settings, Sparkles, Zap } from 'lucide-react';
import LanguageSelector from './LanguageSelector';

const Navigation = () => {
  const { t } = useTranslation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { 
      name: t('nav.home'), 
      path: '/', 
      icon: <Home className="w-5 h-5" />,
      gradient: 'from-neon-blue to-neon-purple'
    },
    { 
      name: t('nav.client'), 
      path: '/client', 
      icon: <Users className="w-5 h-5" />,
      gradient: 'from-neon-pink to-neon-green'
    },
    { 
      name: t('nav.waiter'), 
      path: '/waiter', 
      icon: <UserCheck className="w-5 h-5" />,
      gradient: 'from-neon-green to-neon-blue'
    },
    { 
      name: t('nav.admin'), 
      path: '/admin', 
      icon: <Settings className="w-5 h-5" />,
      gradient: 'from-neon-purple to-neon-pink'
    },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled 
            ? 'bg-berlin-dark/90 backdrop-blur-lg border-b border-accent/20 shadow-glow' 
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/">
              <motion.div
                className="flex items-center gap-3"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <motion.div
                  className="w-10 h-10 bg-gradient-to-r from-neon-blue to-neon-pink rounded-xl flex items-center justify-center shadow-glow"
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                >
                  <Zap className="w-6 h-6 text-white" />
                </motion.div>
                <span className="text-2xl font-black">
                  <span className="gradient-text">WaitForMe</span>
                </span>
              </motion.div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-2">
              {navItems.map((item) => (
                <Link key={item.path} to={item.path}>
                  <motion.div
                    className={`relative px-6 py-3 rounded-xl transition-all duration-300 flex items-center gap-2 ${
                      location.pathname === item.path
                        ? 'bg-gradient-to-r ' + item.gradient + ' text-white shadow-glow'
                        : 'text-gray-300 hover:text-white hover:bg-berlin-light/50'
                    }`}
                    whileHover={{ scale: 1.05, rotate: 1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {item.icon}
                    <span className="font-semibold">{item.name}</span>
                    {location.pathname === item.path && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute inset-0 bg-gradient-to-r from-white/10 to-white/5 rounded-xl"
                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                      />
                    )}
                  </motion.div>
                </Link>
              ))}
            </div>

            {/* Right side items */}
            <div className="flex items-center gap-4">
              <LanguageSelector />
              
              {/* Mobile menu button */}
              <motion.button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden p-2 rounded-xl bg-berlin-light/50 border border-accent/30 text-white hover:border-neon-blue/50 transition-all duration-300"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <AnimatePresence mode="wait">
                  {isMobileMenuOpen ? (
                    <motion.div
                      key="close"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <X className="w-6 h-6" />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="menu"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Menu className="w-6 h-6" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed top-20 left-0 right-0 z-40 bg-berlin-dark/95 backdrop-blur-lg border-b border-accent/20 md:hidden"
          >
            <div className="max-w-7xl mx-auto px-6 py-6">
              <div className="flex flex-col gap-4">
                {navItems.map((item, index) => (
                  <Link key={item.path} to={item.path} onClick={() => setIsMobileMenuOpen(false)}>
                    <motion.div
                      initial={{ x: -50, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: index * 0.1 }}
                      className={`p-4 rounded-xl transition-all duration-300 flex items-center gap-3 ${
                        location.pathname === item.path
                          ? 'bg-gradient-to-r ' + item.gradient + ' text-white shadow-glow'
                          : 'text-gray-300 hover:text-white hover:bg-berlin-light/50 border border-gray-700/50'
                      }`}
                      whileHover={{ scale: 1.02, x: 10 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {item.icon}
                      <span className="font-semibold text-lg">{item.name}</span>
                      {location.pathname === item.path && (
                        <Sparkles className="w-5 h-5 ml-auto animate-pulse" />
                      )}
                    </motion.div>
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navigation;