import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="fixed w-full top-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center gap-2">
            <img
              src="https://i.ibb.co/gM0z32q8/Clinica-MM-azul.png"
              alt="Clínica MM"
              className="h-12 w-auto"
            />
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link
              to="/"
              className={`transition-colors ${
                isActive('/') ? 'text-[#1A6690] font-semibold' : 'text-gray-700 hover:text-[#1A6690]'
              }`}
            >
              Home
            </Link>
            <Link
              to="/servicos"
              className={`transition-colors ${
                isActive('/servicos') ? 'text-[#1A6690] font-semibold' : 'text-gray-700 hover:text-[#1A6690]'
              }`}
            >
              Serviços
            </Link>
            <Link
              to="/unidades"
              className={`transition-colors ${
                isActive('/unidades') ? 'text-[#1A6690] font-semibold' : 'text-gray-700 hover:text-[#1A6690]'
              }`}
            >
              Unidades
            </Link>
            <Link
              to="/faq"
              className={`transition-colors ${
                isActive('/faq') ? 'text-[#1A6690] font-semibold' : 'text-gray-700 hover:text-[#1A6690]'
              }`}
            >
              FAQ
            </Link>
            <Link
              to="/contato"
              className={`transition-colors ${
                isActive('/contato') ? 'text-[#1A6690] font-semibold' : 'text-gray-700 hover:text-[#1A6690]'
              }`}
            >
              Contato
            </Link>
            <a
              href="https://app.sgg.net.br/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#1A6690] text-white px-6 py-2 rounded-lg hover:bg-[#3F987C] transition-colors"
            >
              Área do Cliente
            </a>
          </div>

          <button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <div className="flex flex-col gap-4">
              <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className={`transition-colors ${
                  isActive('/') ? 'text-[#1A6690] font-semibold' : 'text-gray-700 hover:text-[#1A6690]'
                }`}
              >
                Home
              </Link>
              <Link
                to="/servicos"
                onClick={() => setMobileMenuOpen(false)}
                className={`transition-colors ${
                  isActive('/servicos') ? 'text-[#1A6690] font-semibold' : 'text-gray-700 hover:text-[#1A6690]'
                }`}
              >
                Serviços
              </Link>
              <Link
                to="/unidades"
                onClick={() => setMobileMenuOpen(false)}
                className={`transition-colors ${
                  isActive('/unidades') ? 'text-[#1A6690] font-semibold' : 'text-gray-700 hover:text-[#1A6690]'
                }`}
              >
                Unidades
              </Link>
              <Link
                to="/faq"
                onClick={() => setMobileMenuOpen(false)}
                className={`transition-colors ${
                  isActive('/faq') ? 'text-[#1A6690] font-semibold' : 'text-gray-700 hover:text-[#1A6690]'
                }`}
              >
                FAQ
              </Link>
              <Link
                to="/contato"
                onClick={() => setMobileMenuOpen(false)}
                className={`transition-colors ${
                  isActive('/contato') ? 'text-[#1A6690] font-semibold' : 'text-gray-700 hover:text-[#1A6690]'
                }`}
              >
                Contato
              </Link>
              <a
                href="https://app.sgg.net.br/"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="bg-[#1A6690] text-white px-6 py-2 rounded-lg hover:bg-[#3F987C] transition-colors text-center"
              >
                Área do Cliente
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
