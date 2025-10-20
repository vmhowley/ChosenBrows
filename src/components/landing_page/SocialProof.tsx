import { Building2, GraduationCap, Award } from 'lucide-react';

export default function SocialProof() {
  const institutions = [
    { icon: GraduationCap, name: 'Universidad Nacional' },
    { icon: Award, name: 'Sociedad de Dermatología' },
    { icon: Building2, name: 'Colegio Médico' },
  ];

  return (
    <section className="py-12 bg-white border-y border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-gray-600 mb-8 font-medium">Respaldado por instituciones médicas de prestigio</p>
        <div className="flex flex-wrap justify-center items-center gap-12">
          {institutions.map((inst, index) => (
            <div key={index} className="flex items-center space-x-3 text-gray-400">
              <inst.icon size={32} />
              <span className="text-lg font-semibold">{inst.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
