import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-[#1A6690] text-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img
                src="https://i.ibb.co/gM0z32q8/Clinica-MM-azul.png"
                alt="Clínica MM"
                className="h-12 w-auto brightness-0 invert"
              />
            </div>
            <p className="text-gray-200">
              Cuidando do seu maior patrimônio: as pessoas.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-4">Links Rápidos</h4>
            <div className="space-y-2">
              <Link to="/" className="block text-gray-200 hover:text-white transition-colors">
                Home
              </Link>
              <Link to="/#sobre" className="block text-gray-200 hover:text-white transition-colors">
                Sobre
              </Link>
              <Link to="/servicos" className="block text-gray-200 hover:text-white transition-colors">
                Serviços
              </Link>
              <Link to="/contato" className="block text-gray-200 hover:text-white transition-colors">
                Contato
              </Link>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-4">Serviços</h4>
            <div className="space-y-2">
              <p className="text-gray-200">Medicina do Trabalho</p>
              <p className="text-gray-200">Exames Ocupacionais</p>
              <p className="text-gray-200">Segurança do Trabalho</p>
              <p className="text-gray-200">Consultoria</p>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-4">Newsletter</h4>
            <p className="text-gray-200 mb-4">Receba novidades e atualizações</p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Seu email"
                className="flex-1 px-4 py-2 rounded-lg bg-[#1A6690]/50 border border-[#3F987C]/30 focus:ring-2 focus:ring-[#3F987C] focus:border-transparent"
              />
              <button className="bg-[#3F987C] px-4 py-2 rounded-lg hover:bg-[#3F987C]/80 transition-colors">
                →
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 pt-8 text-center text-white/80">
          <p>© 2024 Clínica MM. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
