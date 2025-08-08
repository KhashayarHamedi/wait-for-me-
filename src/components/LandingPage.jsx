import { useState, useEffect, useMemo } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { 
  Clock, 
  CreditCard, 
  User, 
  ArrowRight, 
  CheckCircle,
  Star,
  Users,
  MapPin,
  Sparkles,
  Zap,
  Music,
  Heart,
  Play,
  Shield,
  TrendingUp,
  Award,
  PartyPopper
} from 'lucide-react';

const ParticleBackground = () => {
  const particles = Array.from({ length: 50 }, (_, i) => (
    <motion.div
      key={i}
      className="absolute w-1 h-1 bg-neon-blue rounded-full"
      initial={{
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        opacity: 0
      }}
      animate={{
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        opacity: [0, 1, 0]
      }}
      transition={{
        duration: Math.random() * 10 + 10,
        repeat: Infinity,
        repeatType: "loop"
      }}
    />
  ));

  return <div className="fixed inset-0 pointer-events-none overflow-hidden">{particles}</div>;
};

const FloatingIcon = ({ children, delay = 0 }) => (
  <motion.div
    className="absolute text-neon-blue/30"
    initial={{ y: 0, rotate: 0 }}
    animate={{ 
      y: [-10, -20, -10], 
      rotate: [-5, 5, -5],
      scale: [1, 1.1, 1]
    }}
    transition={{
      duration: 4,
      delay,
      repeat: Infinity,
      repeatType: "loop"
    }}
  >
    {children}
  </motion.div>
);

// NEW: Floating club badges
const clubNames = [
  'Berghain', 'Watergate', 'Tresor', 'Sisyphos', 'Kater Blau', 'Renate', 'KitKat', 'About Blank', 'OHM', 'Fiese Remise', 'Anomalie', 'Golden Gate'
];

// NEW: Testimonials content
const testimonials = [
  { name: 'Lena (DE)', text: 'Hat uns 2 Stunden Warten erspart. Mega Idee!' },
  { name: 'Marco (ES)', text: 'Llegamos directo a la fiesta, servicio perfecto.' },
  { name: 'Sophie (FR)', text: 'Super fluide, plus de file d’attente. Je recommande !' },
  { name: 'Yusuf (TR)', text: 'Sırayı atlattı, çok pratik ve hızlı.' },
  { name: 'Omar (AR)', text: 'وفّر علينا وقت طويل، خدمة ممتازة.' },
  { name: 'Hannah (UK)', text: 'Game changer for Berlin nights. Totally worth it.' },
];

function FloatingClubs() {
  const badges = useMemo(() => (
    Array.from({ length: 12 }).map((_, i) => ({
      id: i,
      label: clubNames[i % clubNames.length],
      top: Math.random() * 70 + 10, // 10% - 80%
      left: Math.random() * 70 + 10,
      delay: Math.random() * 3,
      rotate: (Math.random() * 10) - 5,
    }))
  ), []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0">
      {badges.map(b => (
        <motion.div
          key={b.id}
          className="absolute px-3 py-1 rounded-full bg-berlin-gray/70 backdrop-blur border border-accent/30 text-xs md:text-sm text-white shadow-glow"
          style={{ top: `${b.top}%`, left: `${b.left}%` }}
          initial={{ opacity: 0, y: 10, rotate: b.rotate }}
          animate={{ opacity: 0.6, y: [0, -8, 0], rotate: [b.rotate, b.rotate + 3, b.rotate] }}
          transition={{ duration: 4, delay: b.delay, repeat: Infinity, repeatType: 'mirror' }}
        >
          {b.label}
        </motion.div>
      ))}
    </div>
  );
}

function TestimonialsTicker() {
  // duplicate list for seamless loop
  const items = [...testimonials, ...testimonials];
  return (
    <div className="relative overflow-hidden">
      <motion.div
        className="flex gap-6"
        initial={{ x: 0 }}
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
      >
        {items.map((t, i) => (
          <div
            key={i}
            className="min-w-[280px] md:min-w-[360px] card-glow bg-berlin-gray/80 border-accent/20"
          >
            <div className="text-sm md:text-base text-gray-200">“{t.text}”</div>
            <div className="mt-3 text-accent text-xs md:text-sm">— {t.name}</div>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

const LandingPage = () => {
  const { t } = useTranslation();
  const [email, setEmail] = useState('');
  const [preferredClub, setPreferredClub] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 300], [0, -50]);
  const y2 = useTransform(scrollY, [0, 300], [0, -100]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleWaitlistSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    console.log('Waitlist submission:', { email, preferredClub });
  };

  const steps = [
    {
      icon: <MapPin className="w-12 h-12 text-neon-blue" />,
      title: t('howItWorks.step1.title'),
      description: t('howItWorks.step1.description'),
      gradient: 'from-neon-blue to-neon-purple'
    },
    {
      icon: <CreditCard className="w-12 h-12 text-neon-pink" />,
      title: t('howItWorks.step2.title'),
      description: t('howItWorks.step2.description'),
      gradient: 'from-neon-pink to-neon-green'
    },
    {
      icon: <User className="w-12 h-12 text-neon-green" />,
      title: t('howItWorks.step3.title'),
      description: t('howItWorks.step3.description'),
      gradient: 'from-neon-green to-neon-blue'
    }
  ];

  const clubs = [
    { name: 'Berghain', rating: 4.9, waitTime: '2-3h' },
    { name: 'Watergate', rating: 4.8, waitTime: '1-2h' },
    { name: 'Tresor', rating: 4.7, waitTime: '1-2h' },
    { name: 'Sisyphos', rating: 4.8, waitTime: '2-4h' },
    { name: 'Kater Blau', rating: 4.6, waitTime: '1-2h' },
    { name: 'Salon zur Wilden Renate', rating: 4.5, waitTime: '1-2h' }
  ];

  const stats = [
    { icon: <Users className="w-8 h-8" />, value: '10K+', label: 'Happy Customers' },
    { icon: <Clock className="w-8 h-8" />, value: '50K+', label: 'Hours Saved' },
    { icon: <Star className="w-8 h-8" />, value: '4.9', label: 'App Rating' },
    { icon: <Award className="w-8 h-8" />, value: '99%', label: 'Success Rate' }
  ];

  return (
    <div className="min-h-screen bg-berlin-dark text-white overflow-hidden relative">
      <ParticleBackground />
      <FloatingClubs />
      
      {/* Floating Icons */}
      <FloatingIcon delay={0}>
        <Music className="w-8 h-8 absolute top-20 left-10" />
      </FloatingIcon>
      <FloatingIcon delay={1}>
        <Heart className="w-6 h-6 absolute top-40 right-20" />
      </FloatingIcon>
      <FloatingIcon delay={2}>
        <Sparkles className="w-10 h-10 absolute top-60 left-1/4" />
      </FloatingIcon>
      <FloatingIcon delay={3}>
        <Zap className="w-7 h-7 absolute top-32 right-1/3" />
      </FloatingIcon>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-6 pt-20">
        {/* Glow Effect following mouse */}
        <div 
          className="fixed w-96 h-96 bg-neon-blue/20 rounded-full blur-3xl pointer-events-none transition-all duration-300"
          style={{
            left: mousePosition.x - 192,
            top: mousePosition.y - 192,
          }}
        />
        
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mb-8"
          >
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-neon-blue/20 to-neon-pink/20 border border-neon-blue/30 rounded-full px-6 py-3 mb-8">
              <PartyPopper className="w-5 h-5 text-neon-blue" />
              <span className="text-neon-blue font-semibold">Berlin's #1 Queue Skipping Service</span>
              <Sparkles className="w-5 h-5 text-neon-pink animate-pulse" />
            </div>
          </motion.div>

          <motion.h1
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hero-title text-center leading-tight mb-8"
          >
            {t('hero.title')}
          </motion.h1>

          <motion.p
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed"
          >
            {t('hero.subtitle')}
          </motion.p>

          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16"
          >
            <Link to="/client">
              <motion.button
                className="btn-glow"
                whileHover={{ scale: 1.05, rotate: 1 }}
                whileTap={{ scale: 0.95 }}
              >
                <Zap className="w-6 h-6 mr-2" />
                {t('hero.bookNow')}
              </motion.button>
            </Link>

            <Link to="/waiter">
              <motion.button
                className="btn-neon"
                whileHover={{ scale: 1.05, rotate: -1 }}
                whileTap={{ scale: 0.95 }}
              >
                <Users className="w-6 h-6 mr-2" />
                {t('hero.becomeWaiter')}
              </motion.button>
            </Link>

            <motion.button
              className="btn-secondary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Play className="w-6 h-6 mr-2" />
              {t('hero.watchDemo')}
            </motion.button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="card-glow text-center"
                whileHover={{ scale: 1.05, rotate: Math.random() * 2 - 1 }}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.8 + index * 0.1 }}
              >
                <div className="text-neon-blue mb-3 flex justify-center">
                  {stat.icon}
                </div>
                <div className="neon-text text-3xl font-black mb-1">{stat.value}</div>
                <div className="text-gray-400 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-32 px-6 relative">
        <motion.div style={{ y: y1 }} className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl md:text-6xl font-black mb-6">
              <span className="gradient-text">{t('howItWorks.title')}</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              {t('howItWorks.subtitle')}
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-12">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                whileHover={{ scale: 1.05, rotateY: 5 }}
                className="card-glow text-center relative overflow-hidden"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${step.gradient} opacity-10`} />
                <div className="relative z-10">
                  <div className="bg-berlin-dark/50 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-glow">
                    {step.icon}
                  </div>
                  <h3 className="text-2xl font-bold mb-4 neon-text">{step.title}</h3>
                  <p className="text-gray-300 leading-relaxed">{step.description}</p>
                  <div className="absolute top-4 right-4 text-6xl font-black text-white/5">
                    {index + 1}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Pricing */}
      <section className="py-32 px-6 relative">
        <motion.div style={{ y: y2 }} className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl md:text-6xl font-black mb-6">
              <span className="gradient-text">{t('pricing.title')}</span>
            </h2>
            <p className="text-xl text-gray-300">{t('pricing.subtitle')}</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02, rotateY: 5 }}
              className="card-glow relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/20 to-neon-purple/20" />
              <div className="relative z-10">
                <h3 className="text-2xl font-bold mb-4 neon-text">{t('pricing.weekdays')}</h3>
                <div className="text-5xl font-black mb-2">
                  <span className="gradient-text">€10</span>
                </div>
                <p className="text-gray-300">{t('pricing.perMinutes')}</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02, rotateY: -5 }}
              className="card-glow relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-neon-pink/20 to-neon-green/20" />
              <div className="relative z-10">
                <h3 className="text-2xl font-bold mb-4 neon-text">{t('pricing.weekends')}</h3>
                <div className="text-5xl font-black mb-2">
                  <span className="gradient-text">€12</span>
                </div>
                <p className="text-gray-300">{t('pricing.perMinutes')}</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Testimonials ticker */}
      <section className="pb-24 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <TestimonialsTicker />
        </div>
      </section>

      {/* Waitlist */}
      <section className="py-32 px-6 relative">
        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="card-glow text-center relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/10 via-neon-pink/10 to-neon-green/10" />
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-black mb-6">
                <span className="gradient-text">{t('waitlist.title')}</span>
              </h2>
              <p className="text-xl text-gray-300 mb-8">
                {t('waitlist.subtitle')}
              </p>

              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleWaitlistSubmit}
                    className="space-y-6"
                  >
                    <motion.input
                      type="email"
                      placeholder={t('waitlist.emailPlaceholder')}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="input-field w-full"
                      whileFocus={{ scale: 1.02, boxShadow: "0 0 20px rgba(99, 102, 241, 0.3)" }}
                    />
                    
                    <motion.select
                      value={preferredClub}
                      onChange={(e) => setPreferredClub(e.target.value)}
                      className="input-field w-full"
                      whileFocus={{ scale: 1.02 }}
                    >
                      <option value="">{t('waitlist.citySelect')}</option>
                      {clubs.map((club) => (
                        <option key={club.name} value={club.name} className="bg-berlin-dark">
                          {club.name} ⭐ {club.rating} • ~{club.waitTime} wait
                        </option>
                      ))}
                    </motion.select>

                    <motion.button
                      type="submit"
                      className="btn-glow w-full"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Sparkles className="w-6 h-6 mr-2" />
                      {t('waitlist.joinButton')}
                    </motion.button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center"
                  >
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, ease: "easeInOut" }}
                      className="inline-block mb-6"
                    >
                      <CheckCircle className="w-20 h-20 text-neon-green" />
                    </motion.div>
                    <h3 className="text-2xl font-bold mb-4 neon-text">
                      {t('waitlist.successMessage')}
                    </h3>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-6 border-t border-gray-800">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="md:col-span-2">
              <h3 className="text-2xl font-bold mb-4">
                <span className="gradient-text">WaitForMe</span>
              </h3>
              <p className="text-gray-400 mb-6 text-lg">
                {t('footer.slogan')}
              </p>
              <div className="flex gap-4">
                {['🇺🇸', '🇩🇪', '🇫🇷', '🇪🇸', '🇸🇦', '🇹🇷'].map((flag, index) => (
                  <motion.span
                    key={index}
                    className="text-2xl cursor-pointer"
                    whileHover={{ scale: 1.2, rotate: 10 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    {flag}
                  </motion.span>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-neon-blue">{t('footer.legal')}</h4>
              <div className="space-y-3">
                <a href="#" className="block text-gray-400 hover:text-neon-blue transition-colors">{t('footer.terms')}</a>
                <a href="#" className="block text-gray-400 hover:text-neon-blue transition-colors">{t('footer.privacy')}</a>
                <a href="#" className="block text-gray-400 hover:text-neon-blue transition-colors">{t('footer.imprint')}</a>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-neon-pink">{t('footer.support')}</h4>
              <div className="space-y-3">
                <a href="#" className="block text-gray-400 hover:text-neon-pink transition-colors">{t('footer.contact')}</a>
                <a href="#" className="block text-gray-400 hover:text-neon-pink transition-colors">{t('footer.help')}</a>
                <a href="#" className="block text-gray-400 hover:text-neon-pink transition-colors">{t('footer.about')}</a>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center">
            <p className="text-gray-400">
              © 2024 WaitForMe. Made with <Heart className="w-4 h-4 inline text-neon-pink" /> in Berlin.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;