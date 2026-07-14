import { motion } from 'framer-motion';
import { Wifi, Droplets, Shield, Camera, Leaf } from 'lucide-react';

export default function ServicesSection() {
  const services = [
    { icon: Wifi, title: 'WiFi de alta velocidad', description: 'Conexión rápida y estable en todos los departamentos' },
    { icon: Droplets, title: 'Agua caliente', description: 'Sistema de agua caliente disponible 24 horas' },
    { icon: Shield, title: 'Seguridad 24 horas', description: 'Personal de seguridad profesional todo el día' },
    { icon: Camera, title: 'Cámaras de seguridad', description: 'Vigilancia por video en áreas comunes' },
    { icon: Leaf, title: 'Áreas verdes', description: 'Espacios naturales para relajación y bienestar' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-foreground mb-4">Nuestros Servicios</h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">Contamos con servicios premium diseñados para tu comodidad y seguridad</p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-5 gap-6"
        >
          {services.map((service, idx) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className="bg-gradient-to-br from-white to-gray-50 rounded-xl shadow-luxury p-6 text-center hover:shadow-luxury-lg transition-all group"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4 group-hover:bg-primary/20 transition-colors">
                  <Icon className="text-primary" size={32} />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{service.title}</h3>
                <p className="text-sm text-foreground/70">{service.description}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
