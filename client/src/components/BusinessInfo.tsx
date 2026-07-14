import { motion } from 'framer-motion';
import { MapPin, Phone, Globe, Share2, Bookmark, Navigation } from 'lucide-react';

export default function BusinessInfo() {
  const actionButtons = [
    { icon: Phone, label: 'Llamar', href: 'tel:933921980', color: 'bg-primary' },
    { icon: Share2, label: 'WhatsApp', href: 'https://wa.me/933921980', color: 'bg-primary hover:bg-primary/90' },
    { icon: Navigation, label: 'Cómo llegar', href: 'https://maps.google.com/?q=Urbanización+Pedro+Portillo+Mz+A+Lote+7,+Pucallpa', color: 'bg-primary hover:bg-primary/90' },
    { icon: Bookmark, label: 'Guardar', onClick: () => alert('Guardado'), color: 'bg-primary/80 hover:bg-primary' },
  ];

  return (
    <section className="py-12 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl shadow-luxury-lg p-8 md:p-12 max-w-4xl mx-auto"
        >
          {/* Header */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-foreground mb-2">Amazon Apartment Living</h2>
            <p className="text-primary font-medium">Edificio de apartamentos</p>
          </div>

          {/* Info Grid */}
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div>
              <div className="flex items-start gap-3 mb-6">
                <MapPin className="text-primary mt-1 flex-shrink-0" size={24} />
                <div>
                  <p className="text-sm text-foreground/60 font-medium">Dirección</p>
                  <p className="text-foreground font-semibold">Urbanización Fonavi</p>
                  <p className="text-foreground font-semibold">Pucallpa, Perú</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="text-primary mt-1 flex-shrink-0" size={24} />
                <div>
                  <p className="text-sm text-foreground/60 font-medium">Teléfono</p>
                  <p className="text-foreground font-semibold">933 921 980</p>
                </div>
              </div>
            </div>
            <div>
              <div className="flex items-start gap-3 mb-6">
                <MapPin className="text-primary mt-1 flex-shrink-0" size={24} />
                <div>
                  <p className="text-sm text-foreground/60 font-medium">Zona</p>
                  <p className="text-foreground font-semibold">Yarinacocha</p>
                  <p className="text-foreground font-semibold">Cerca a restaurantes premium</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Globe className="text-primary mt-1 flex-shrink-0" size={24} />
                <div>
                  <p className="text-sm text-foreground/60 font-medium">Sitio web</p>
                  <p className="text-foreground font-semibold text-sm break-all">alquileresdepartamentospucallpa.netlify.app</p>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
            {actionButtons.map((btn, idx) => {
              const Icon = btn.icon;
              return (
                <motion.a
                  key={idx}
                  href={btn.href || '#'}
                  target={btn.href?.startsWith('http') ? '_blank' : undefined}
                  rel={btn.href?.startsWith('http') ? 'noopener noreferrer' : undefined}
                  onClick={btn.onClick}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`${btn.color} text-white rounded-lg py-3 px-4 font-medium flex flex-col items-center gap-2 transition-all hover:shadow-lg transform hover:scale-105`}
                >
                  <Icon size={20} />
                  <span className="text-xs text-center">{btn.label}</span>
                </motion.a>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
