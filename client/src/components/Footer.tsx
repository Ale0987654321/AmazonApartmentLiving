import { motion } from 'framer-motion';
import { Facebook, Instagram, MessageCircle, Music } from 'lucide-react';
import { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
import LeafAccent from './LeafAccent';

export default function Footer() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socialLinks = [
    { icon: Facebook, href: 'https://facebook.com', label: 'Facebook' },
    { icon: Instagram, href: 'https://instagram.com', label: 'Instagram' },
    { icon: Music, href: 'https://tiktok.com', label: 'TikTok' },
    { icon: MessageCircle, href: 'https://wa.me/933921980', label: 'WhatsApp' },
  ];

  return (
    <footer className="bg-foreground text-white relative">
      {/* Leaf Accent */}
      <LeafAccent position="top-left" size="md" opacity={0.08} delay={0.2} />
      
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-4">
              <img 
                src="/manus-storage/logo-mark_e05097a9.png" 
                alt="Amazon Apartment Living" 
                className="h-12 w-12 filter brightness-0 invert hover:scale-110 transition-transform"
              />
              <div>
                <p className="font-bold text-lg leading-tight">Amazon</p>
                <p className="font-bold text-lg leading-tight">Apartment</p>
              </div>
            </div>
            <p className="text-white/70">Amazon Apartment Living</p>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h4 className="font-semibold mb-4">Contacto</h4>
            <ul className="space-y-2 text-white/70">
              <li>
                <a href="tel:933921980" className="hover:text-white transition-colors">
                  933 921 980
                </a>
              </li>
              <li>
                <a href="mailto:info@amazonapartments.com" className="hover:text-white transition-colors">
                  info@amazonapartments.com
                </a>
              </li>
              <li className="text-sm">
                Urbanización Pedro Portillo Mz A Lote 7, Pucallpa
              </li>
            </ul>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h4 className="font-semibold mb-4">Enlaces</h4>
            <ul className="space-y-2 text-white/70">
              <li><a href="#home" className="hover:text-white transition-colors">Inicio</a></li>
              <li><a href="#apartments" className="hover:text-white transition-colors">Departamentos</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Servicios</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contacto</a></li>
            </ul>
          </motion.div>

          {/* Social */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h4 className="font-semibold mb-4">Síguenos</h4>
            <div className="flex gap-3">
              {socialLinks.map((link, idx) => {
                const Icon = link.icon;
                return (
                  <a
                    key={idx}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-white/10 rounded-lg hover:bg-white/20 transition-colors"
                    title={link.label}
                  >
                    <Icon size={20} />
                  </a>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-8 mb-8"></div>

        {/* Copyright */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row items-center justify-between text-white/60 text-sm"
        >
          <p>&copy; 2024 Amazon Apartment Living. Todos los derechos reservados.</p>
          <p>Diseñado con elegancia y profesionalismo</p>
        </motion.div>
      </div>

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 p-3 bg-primary text-white rounded-full shadow-luxury-lg hover:bg-primary/90 transition-all z-40"
          title="Volver arriba"
        >
          <ArrowUp size={24} />
        </motion.button>
      )}

      {/* WhatsApp Floating Button */}
      <motion.a
        href="https://wa.me/933921980"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-8 left-8 p-4 bg-green-500 text-white rounded-full shadow-luxury-lg hover:bg-green-600 transition-all z-40"
        title="Contactar por WhatsApp"
      >
        <MessageCircle size={24} />
      </motion.a>
    </footer>
  );
}
