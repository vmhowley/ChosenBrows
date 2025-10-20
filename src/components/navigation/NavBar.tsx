import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import Logo from '../../assets/images/logo.png';
export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-xl shadow-sm z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* <div className="flex items-center">
            <span className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">Chosen Brows</span>
          </div> */}
          <div className="flex items-center">
            <img src={Logo} alt="Chosen Brows Logo" className="w-90 relative -top-2 " />
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <button onClick={() => scrollToSection('temario')} className="text-gray-700 hover:text-emerald-600 transition-colors duration-200">
              Productos
            </button>
            <button onClick={() => scrollToSection('temario')} className="text-gray-700 hover:text-emerald-600 transition-colors duration-200">
              Temario
            </button>
            <button onClick={() => scrollToSection('instructora')} className="text-gray-700 hover:text-emerald-600 transition-colors duration-200">
              Instructora
            </button>
            <button onClick={() => scrollToSection('precio')} className="text-gray-700 hover:text-emerald-600 transition-colors duration-200">
              Inversión
            </button>
            <button onClick={() => scrollToSection('precio')} className="bg-gradient-to-r from-[#6A7260] to-[#9FA599] text-white px-6 py-2 rounded-xl hover:shadow-lg transition-all duration-300 font-semibold transform hover:-translate-y-0.5">
              Inscríbete Ahora
            </button>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-700">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white/90 backdrop-blur-xl border-t animate-fade-in">
          <div className="px-4 pt-2 pb-4 space-y-2">
            <button onClick={() => scrollToSection('temario')} className="block w-full text-left py-2 text-gray-700 hover:text-emerald-600 transition-colors">
              Temario
            </button>
            <button onClick={() => scrollToSection('instructora')} className="block w-full text-left py-2 text-gray-700 hover:text-emerald-600 transition-colors">
              Instructora
            </button>
            <button onClick={() => scrollToSection('precio')} className="block w-full text-left py-2 text-gray-700 hover:text-emerald-600 transition-colors">
              Inversión
            </button>
            <button onClick={() => scrollToSection('precio')} className="block w-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-6 py-2 rounded-xl hover:shadow-lg transition font-semibold mt-2">
              Inscríbete Ahora
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
