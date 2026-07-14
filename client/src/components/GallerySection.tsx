import { motion } from 'framer-motion';
import { useState } from 'react';
import { X } from 'lucide-react';
import LeafAccent from './LeafAccent';

export default function GallerySection() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState('Todos');

  const categories = ['Todos', 'Cocina', 'Apartamentos', 'Habitaciones', 'Exterior'];

  const images = [
    { id: 1, category: 'Cocina', src: '/manus-storage/apartment-kitchen-real_a96c9e5b.png', title: 'Cocina con muebles empotrados' },
    { id: 2, category: 'Cocina', src: '/manus-storage/apartment-kitchen-real_a96c9e5b.png', title: 'Muebles de cocina' },
    { id: 3, category: 'Apartamentos', src: '/manus-storage/apartment-living-room_73067a03.png', title: 'Sala y comedor' },
    { id: 4, category: 'Habitaciones', src: '/manus-storage/apartment-bedroom-real_4f2537a5.png', title: 'Habitación amplia con closet' },
    { id: 5, category: 'Exterior', src: '/manus-storage/hero-building_ab4fb12f.png', title: 'Ubicación en Fonavi' },
  ];

  const filteredImages = activeCategory === 'Todos' 
    ? images 
    : images.filter(img => img.category === activeCategory);

  return (
    <section id="gallery" className="py-20 bg-white relative">
      {/* Leaf Accent */}
      <LeafAccent position="top-right" size="md" opacity={0.1} delay={0.2} />
      
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-foreground mb-4">Galería</h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">Explora nuestros departamentos y áreas comunes</p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                activeCategory === category
                  ? 'bg-primary text-white shadow-luxury'
                  : 'bg-gray-100 text-foreground hover:bg-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Gallery Grid */}
        <motion.div
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredImages.map((image, idx) => (
            <motion.div
              key={image.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              onClick={() => setSelectedImage(image.src)}
              className="relative h-64 rounded-xl overflow-hidden cursor-pointer group shadow-luxury hover:shadow-luxury-lg transition-all"
            >
              <img
                src={image.src}
                alt={image.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                <p className="text-white font-semibold">{image.title}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedImage(null)}
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.9 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full"
          >
            <img
              src={selectedImage}
              alt="Lightbox"
              className="w-full h-auto rounded-xl"
            />
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 p-2 bg-white/20 hover:bg-white/40 rounded-full transition-colors"
            >
              <X size={24} className="text-white" />
            </button>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}
