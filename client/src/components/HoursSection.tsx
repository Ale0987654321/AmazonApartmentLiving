import { motion } from 'framer-motion';
import { Clock, Calendar } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function HoursSection() {
  const [isOpen, setIsOpen] = useState(false);
  
  const hours = [
    { day: 'Lunes', hours: '10:00 a.m. – 8:00 p.m.' },
    { day: 'Martes', hours: '10:00 a.m. – 8:00 p.m.' },
    { day: 'Miércoles', hours: '10:00 a.m. – 8:00 p.m.' },
    { day: 'Jueves', hours: '10:00 a.m. – 8:00 p.m.' },
    { day: 'Viernes', hours: '10:00 a.m. – 8:00 p.m.' },
    { day: 'Sábado', hours: '11:00 a.m. – 5:00 p.m.' },
    { day: 'Domingo', hours: '11:00 a.m. – 5:00 p.m.' },
  ];

  useEffect(() => {
    const today = new Date().getDay();
    const dayIndex = today === 0 ? 6 : today - 1;
    const now = new Date();
    const currentHour = now.getHours();
    
    let open = false;
    if (dayIndex < 5) {
      open = currentHour >= 10 && currentHour < 20;
    } else {
      open = currentHour >= 11 && currentHour < 17;
    }
    setIsOpen(open);
  }, []);

  return (
    <section className="py-16 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto"
        >
          <h2 className="text-4xl font-bold text-foreground mb-12 text-center">Horario de Atención</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {hours.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl shadow-luxury p-6 flex items-center gap-4 hover:shadow-luxury-lg transition-all transform hover:scale-105 hover:-translate-y-1"
              >
                <div className="flex-shrink-0">
                  <Calendar className="text-primary" size={24} />
                </div>
                <div className="flex-grow">
                  <p className="font-semibold text-foreground">{item.day}</p>
                  <p className="text-sm text-foreground/70 flex items-center gap-1">
                    <Clock size={14} />
                    {item.hours}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Status Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <div className={`inline-flex items-center gap-3 px-8 py-4 rounded-full font-semibold text-white ${
              isOpen ? 'bg-green-500' : 'bg-red-500'
            } shadow-luxury-lg`}>
              <div className={`w-3 h-3 rounded-full ${isOpen ? 'bg-green-300' : 'bg-red-300'} animate-pulse`}></div>
              {isOpen ? 'Abierto ahora' : 'Cerrado ahora'}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
