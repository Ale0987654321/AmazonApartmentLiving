import { motion } from 'framer-motion';
import { MessageCircle, ArrowRight } from 'lucide-react';
import LeafAccent from './LeafAccent';

export default function HeroSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Leaf Accent */}
      <LeafAccent position="top-right" size="lg" opacity={0.08} delay={0.3} />
      
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/manus-storage/hero-building_ab4fb12f.png"
          alt="Amazon Apartment Living Building"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/40 to-black/30"></div>
      </div>

      {/* Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 container mx-auto px-4 text-center md:text-left max-w-4xl"
      >
        <motion.div variants={itemVariants} className="mb-6">
          <span className="inline-block px-4 py-2 bg-primary/20 text-primary rounded-full text-sm font-medium backdrop-blur-sm">
            Bienvenido a Amazon Apartment Living
          </span>
        </motion.div>

        <motion.h1
          variants={itemVariants}
          className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight"
        >
          Departamentos en Alquiler en Pucallpa
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto md:mx-0 leading-relaxed"
        >
          Disfruta de departamentos cómodos, modernos y seguros en una de las mejores zonas de Pucallpa. Ubicados estratégicamente con servicios premium 24 horas.
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
        >
          <a
            href="#apartments"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-white rounded-lg font-semibold hover:bg-primary/90 transition-all hover:shadow-luxury-lg transform hover:scale-105"
          >
            Ver Departamentos
            <ArrowRight size={20} />
          </a>
          <a
            href="https://wa.me/933921980"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-primary rounded-lg font-semibold hover:bg-white/90 transition-all hover:shadow-luxury-lg transform hover:scale-105"
          >
            <MessageCircle size={20} />
            Contactar por WhatsApp
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity as any }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-10"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-white/70 text-sm">Desplázate hacia abajo</span>
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-white rounded-full"></div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
