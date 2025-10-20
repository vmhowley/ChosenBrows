import { Star, Quote } from 'lucide-react';
import { useState, useEffect } from 'react';

const testimonials = [
  {
    name: 'Dr. Carlos Mendoza',
    specialty: 'Médico General',
    text: 'Este curso transformó completamente mi práctica. Ahora puedo diagnosticar con confianza patologías que antes derivaba. La metodología es clara y práctica.',
    rating: 5,
  },
  {
    name: 'Dra. Ana Martínez',
    specialty: 'Residente de Dermatología',
    text: 'Los casos reales y el enfoque sistemático me ayudaron a reducir mi margen de error significativamente. Recomiendo este taller a todos mis colegas.',
    rating: 5,
  },
  {
    name: 'Dr. Luis Rodríguez',
    specialty: 'Medicina Familiar',
    text: 'Contenido excepcional y muy bien estructurado. La Dra. tiene un don para explicar conceptos complejos de manera simple y aplicable.',
    rating: 5,
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative py-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50"></div>
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-4">
          Lo que dicen los profesionales
        </h2>
        <p className="text-center text-gray-600 mb-12">
          Médicos que ya transformaron su práctica con este método
        </p>

        <div className="relative bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl p-8 md:p-12 border border-white/20">
          <Quote className="absolute top-8 left-8 text-emerald-200" size={48} />

          <div className="relative z-10">
            <div className="flex justify-center mb-4">
              {[...Array(testimonials[current].rating)].map((_, i) => (
                <Star key={i} className="text-yellow-400 fill-current" size={20} />
              ))}
            </div>

            <p className="text-xl text-gray-700 text-center mb-6 italic">
              "{testimonials[current].text}"
            </p>

            <div className="text-center">
              <p className="font-bold text-gray-900">{testimonials[current].name}</p>
              <p className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent font-semibold">{testimonials[current].specialty}</p>
            </div>
          </div>

          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrent(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  current === index ? 'w-8 bg-gradient-to-r from-emerald-600 to-teal-600' : 'w-2 bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
