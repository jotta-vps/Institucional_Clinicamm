import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function LTCAT() {
  return (
    <section className="pt-24 pb-20 bg-gray-50 px-4 sm:px-6 lg:px-8 min-h-screen">
      <div className="max-w-4xl mx-auto">
        <Link
          to="/servicos"
          className="inline-flex items-center gap-2 text-[#1A6690] hover:text-[#3F987C] transition-colors mb-8 font-semibold"
        >
          <ArrowLeft className="w-5 h-5" />
          Voltar para Serviços
        </Link>

        <div className="bg-white rounded-2xl shadow-lg p-8 sm:p-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-[#1A6690] mb-4">LTCAT</h1>
          <h2 className="text-xl sm:text-2xl font-semibold text-[#3F987C] uppercase tracking-wide mb-8">
            Laudo Técnico das Condições Ambientais do Trabalho
          </h2>

          <div className="prose prose-lg max-w-none">
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Sobre o LTCAT</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Laudo que identifica a exposição a agentes nocivos e garante direitos previdenciários aos trabalhadores.
              </p>
              <p className="text-gray-700 leading-relaxed">
                O LTCAT, recomendado pela Fundacentro (e adotado como boa prática em conjunto com as NRs), tem foco específico em proteção respiratória. Nele, são definidas as diretrizes para selecionar, usar e verificar a eficácia de respiradores quando a eliminação ou redução dos riscos à saúde respiratória não puder ser feita apenas por medidas de engenharia ou administrativas.
              </p>
            </div>

            <div className="bg-gradient-to-br from-[#1A6690]/10 to-[#3F987C]/10 rounded-xl p-8 mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Perguntas Frequentes</h3>

              <div className="space-y-6">
                <div className="bg-white rounded-lg p-6">
                  <h4 className="font-bold text-gray-900 mb-3 text-lg">
                    Para que serve o LTCAT?
                  </h4>
                  <p className="text-gray-700 leading-relaxed">
                    O principal objetivo do LTCAT é identificar a exposição habitual e permanente a agentes nocivos que podem garantir ao trabalhador o direito à aposentadoria especial.
                  </p>
                </div>

                <div className="bg-white rounded-lg p-6">
                  <h4 className="font-bold text-gray-900 mb-3 text-lg">
                    O LTCAT é obrigatório?
                  </h4>
                  <p className="text-gray-700 leading-relaxed">
                    Sim, o LTCAT é obrigatório para todas as empresas que possuem colaboradores expostos a condições ambientais de trabalho que possam prejudicar sua saúde ou segurança. Ele está previsto na Norma Regulamentadora 15 (NR-15) do Ministério do Trabalho.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#1A6690] to-[#3F987C] rounded-xl p-8 text-center text-white">
              <h3 className="text-2xl font-bold mb-4">
                Precisa do LTCAT para sua empresa?
              </h3>
              <p className="mb-6 text-lg">
                Entre em contato conosco e nossa equipe especializada irá ajudá-lo
              </p>
              <Link
                to="/contato"
                className="inline-block bg-white text-[#1A6690] px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors font-semibold"
              >
                Entrar em Contato
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
