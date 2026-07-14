import { motion } from 'framer-motion';
import { Bed, Bath, Ruler, Wifi, Droplets, Tv } from 'lucide-react';
import WaveDivider from './WaveDivider';
import LeafAccent from './LeafAccent';

export default function ApartmentsSection() {
  const apartment = {
    id: 1,
    image: '/manus-storage/apartment-kitchen-real_a96c9e5b.png',
    name: 'Departamento 3 Dormitorios',
    price: 'S/ 1,800',
    bedrooms: 3,
    bathrooms: 2,
    area: 130,
    floor: '1er piso',
    location: 'Urbanización Fonavi',
    nearbyArea: 'Yarinacocha',
    description: 'Departamento completamente equipado en el primer piso con todas las comodidades para tu familia.',
    features: [
      { icon: Bed, label: '3 Habitaciones amplias con closet, ventiladores y luz LED' },
      { icon: Bath, label: '2 Baños completos' },
      { icon: Wifi, label: 'Internet 150 Megas' },
      { icon: Tv, label: 'Cable Movistar incluido' },
      { icon: Droplets, label: 'Agua con tanques elevados 24h' },
    ],
    amenities: [
      'Sala y comedor con ventiladores',
      'Cocina con muebles empotrados',
      'Lavandería interior',
      'Cerca a los mejores restaurantes',
      'Seguridad 24 horas',
    ],
    included: [
      'Internet 150 Megas',
      'Cable Movistar',
      'Servicio de agua',
      'Impuestos incluidos',
    ],
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <>
      <WaveDivider color="#1F5E20" position="top" height={80} />
      <section id="apartments" className="py-20 bg-gradient-to-b from-white to-gray-50 relative">
        {/* Leaf Accent */}
        <LeafAccent position="bottom-left" size="md" opacity={0.1} delay={0.2} />
        
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-foreground mb-4">Departamento Disponible</h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">Ubicado en la mejor zona de Pucallpa, completamente equipado y listo para vivir</p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="max-w-5xl mx-auto"
          >
            <motion.div
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="bg-white rounded-2xl overflow-hidden shadow-luxury hover:shadow-luxury-xl transition-all"
            >
              {/* Image */}
              <div className="relative h-96 overflow-hidden">
                <img
                  src={apartment.image}
                  alt={apartment.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
              </div>

              {/* Content */}
              <div className="p-8 md:p-12">
                {/* Header */}
                <div className="mb-8">
                  <h3 className="text-3xl font-bold text-foreground mb-2">{apartment.name}</h3>
                  <p className="text-foreground/70 mb-4">{apartment.location} • {apartment.nearbyArea}</p>
                  <p className="text-4xl font-bold text-primary mb-2">{apartment.price}</p>
                  <p className="text-sm text-foreground/60">Incluye impuestos • {apartment.floor}</p>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-3 gap-4 mb-8 py-6 border-y border-border">
                  <div className="text-center">
                    <Bed className="text-primary mx-auto mb-2" size={28} />
                    <p className="text-lg font-bold text-foreground">{apartment.bedrooms}</p>
                    <p className="text-xs text-foreground/70">Dormitorios</p>
                  </div>
                  <div className="text-center">
                    <Bath className="text-primary mx-auto mb-2" size={28} />
                    <p className="text-lg font-bold text-foreground">{apartment.bathrooms}</p>
                    <p className="text-xs text-foreground/70">Baños</p>
                  </div>
                  <div className="text-center">
                    <Ruler className="text-primary mx-auto mb-2" size={28} />
                    <p className="text-lg font-bold text-foreground">{apartment.area}</p>
                    <p className="text-xs text-foreground/70">m²</p>
                  </div>
                </div>

                {/* Description */}
                <p className="text-foreground/80 mb-8 leading-relaxed">{apartment.description}</p>

                {/* Features */}
                <div className="mb-8">
                  <h4 className="text-xl font-semibold text-foreground mb-4">Características Principales</h4>
                  <div className="grid md:grid-cols-2 gap-4">
                    {apartment.features.map((feature, idx) => {
                      const Icon = feature.icon;
                      return (
                        <div key={idx} className="flex items-start gap-3 p-3 bg-primary/5 rounded-lg">
                          <Icon className="text-primary flex-shrink-0 mt-1" size={20} />
                          <p className="text-sm text-foreground/80">{feature.label}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Amenities */}
                <div className="grid md:grid-cols-2 gap-8 mb-8 py-8 border-y border-border">
                  <div>
                    <h4 className="text-lg font-semibold text-foreground mb-4">Comodidades</h4>
                    <ul className="space-y-2">
                      {apartment.amenities.map((amenity, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-foreground/80">
                          <span className="w-2 h-2 bg-primary rounded-full"></span>
                          {amenity}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-foreground mb-4">Incluido en el Precio</h4>
                    <ul className="space-y-2">
                      {apartment.included.map((item, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-foreground/80">
                          <span className="w-2 h-2 bg-primary rounded-full"></span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* CTA Buttons */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <a
                    href="#contact"
                    className="px-8 py-4 bg-primary text-white rounded-lg font-semibold hover:bg-primary/90 transition-all hover:shadow-luxury-lg transform hover:scale-105 text-center"
                  >
                    Solicitar Información
                  </a>
                  <a
                    href="https://wa.me/933921980?text=Estoy%20interesado%20en%20el%20departamento%20de%203%20dormitorios%20en%20Fonavi"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-8 py-4 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary/10 transition-all transform hover:scale-105 text-center"
                  >
                    Contactar por WhatsApp
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
