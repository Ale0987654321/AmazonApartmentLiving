import { motion } from 'framer-motion';
import { MapPin, Navigation } from 'lucide-react';

export default function LocationSection() {
  return (
    <section id="location" className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-foreground mb-4">Ubicación</h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">Ubicados en la mejor zona de Pucallpa</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="rounded-2xl overflow-hidden shadow-luxury-lg h-96"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3930.4878436456586!2d-74.57606!3d-8.379!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x91d3e0b0b0b0b0b1%3A0x0!2sUrbanizaci%C3%B3n%20Pedro%20Portillo%20Mz%20A%20Lote%207%2C%20Pucallpa%2025004!5e0!3m2!1ses!2spe!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-bold text-foreground mb-2">Dirección</h3>
                <div className="flex items-start gap-3">
                  <MapPin className="text-primary mt-1 flex-shrink-0" size={24} />
                  <div>
                    <p className="text-lg font-semibold text-foreground">Urbanización Fonavi</p>
                    <p className="text-lg font-semibold text-foreground">Pucallpa, Perú</p>
                    <p className="text-sm text-foreground/70 mt-1">Yarinacocha - Cerca a los mejores restaurantes</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-foreground mb-2">Ubicación Estratégica</h3>
                <p className="text-lg font-semibold text-foreground mb-2">Zona Yarinacocha</p>
                <p className="text-foreground/70">Ubicado en una de las mejores zonas de Pucallpa, cercano a restaurantes, comercios y servicios de calidad.</p>
              </div>

              <a
                href="https://maps.google.com/?q=Urbanización+Pedro+Portillo+Mz+A+Lote+7,+Pucallpa"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-white rounded-lg font-semibold hover:bg-primary/90 transition-all hover:shadow-luxury-lg transform hover:scale-105"
              >
                <Navigation size={20} />
                Abrir en Google Maps
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
