import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

export default function ReviewsSection() {
  const reviews = [
    {
      id: 1,
      name: 'María García',
      date: 'Hace 2 meses',
      rating: 5,
      comment: 'Excelente ubicación y muy seguro. El personal es muy atento y profesional. Recomendado 100%',
      avatar: '👩',
    },
    {
      id: 2,
      name: 'Juan Rodríguez',
      date: 'Hace 1 mes',
      rating: 5,
      comment: 'Departamento limpio y moderno. Las áreas comunes son hermosas y bien mantenidas.',
      avatar: '👨',
    },
    {
      id: 3,
      name: 'Carmen López',
      date: 'Hace 3 semanas',
      rating: 5,
      comment: 'Muy satisfecha con mi departamento. El WiFi es rápido y el agua caliente funciona perfectamente.',
      avatar: '👩',
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Rating Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-block">
            <div className="flex items-center justify-center gap-2 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={32} className="fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <p className="text-5xl font-bold text-foreground mb-2">4.9 / 5</p>
            <p className="text-lg text-foreground/70">Más de 150 clientes satisfechos</p>
          </div>
        </motion.div>

        {/* Reviews Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-6"
        >
          {reviews.map((review, idx) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-gray-50 to-white rounded-xl shadow-luxury p-6 hover:shadow-luxury-lg transition-all"
            >
              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={18} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              {/* Comment */}
              <p className="text-foreground/80 mb-6 leading-relaxed italic">\"{review.comment}\"</p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-border">
                <div className="text-3xl">{review.avatar}</div>
                <div>
                  <p className="font-semibold text-foreground">{review.name}</p>
                  <p className="text-sm text-foreground/60">{review.date}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
