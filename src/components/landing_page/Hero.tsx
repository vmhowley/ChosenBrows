import { Award, Clock, Users } from 'lucide-react';
import doc from '../../assets/images/doc.jpg';
export default function Hero() {
  return (
    <section className="relative pt-24 pb-16 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#9da595]/50 via-[#9FA599]/10 to-[#6A7260]/10"></div>
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgxNiwgMTg1LCAxMjksIDAuMDUpIiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-40"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-block bg-gradient-to-r from-[#9FA599] to-[#6A7260] text-white px-5 py-2 rounded-full text-sm font-semibold mb-6 shadow-lg backdrop-blur-sm animate-pulse">
              ✨ Taller Online Exclusivo
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
              Domina el Diagnóstico Clínico en <span className="bg-gradient-to-r from-[#6A7260] to-[#9FA599] bg-clip-text text-transparent">Dermatología</span>
            </h1>

            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              ¿Cansado de la incertidumbre? Aprende el método probado para identificar y tratar las 10 patologías cutáneas más comunes con protocolos y casos reales.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <a href="#precio" className="group relative bg-gradient-to-r from-[#6A7260] to-[#9FA599] text-white px-8 py-4 rounded-xl hover:shadow-2xl transition-all duration-300 font-semibold text-lg text-center shadow-xl transform hover:-translate-y-1 overflow-hidden">
                <span className="relative z-10">Quiero Acceder al Taller Exclusivo</span>
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-700 to-teal-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </a>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-gray-200">
              <div className="flex items-start space-x-3">
                <Clock className="text-emerald-600 flex-shrink-0" size={24} />
                <div>
                  <p className="font-semibold text-gray-900">15 Horas</p>
                  <p className="text-sm text-gray-600">de contenido HD</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Users className="text-emerald-600 flex-shrink-0" size={24} />
                <div>
                  <p className="font-semibold text-gray-900">500+</p>
                  <p className="text-sm text-gray-600">profesionales</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Award className="text-emerald-600 flex-shrink-0" size={24} />
                <div>
                  <p className="font-semibold text-gray-900">Certificado</p>
                  <p className="text-sm text-gray-600">incluido</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-[4/5] bg-gradient-to-br from-emerald-400 via-teal-400 to-cyan-400 rounded-3xl overflow-hidden shadow-2xl relative transform hover:scale-105 transition-transform duration-500">
              <div className="absolute inset-0 backdrop-blur-3xl bg-white/30"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <img className='' src={doc} alt="" />
              </div>
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white/90 backdrop-blur-xl p-6 rounded-2xl shadow-2xl border border-white/20 transform hover:scale-110 transition-transform duration-300">
              <p className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">Pamela Andujar</p>
              <p className="text-sm text-gray-600"></p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
