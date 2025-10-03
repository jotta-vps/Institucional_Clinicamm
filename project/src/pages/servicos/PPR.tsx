import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function PPR() {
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
          <h1 className="text-4xl sm:text-5xl font-bold text-[#1A6690] mb-4">PPR</h1>
          <h2 className="text-xl sm:text-2xl font-semibold text-[#3F987C] uppercase tracking-wide mb-8">
            Programa de Proteção Respiratória
          </h2>

          <div className="prose prose-lg max-w-none">
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Sobre o PPR</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Conjunto de medidas que visa proteger os funcionários de riscos respiratórios no ambiente de trabalho.
              </p>
              <p className="text-gray-700 leading-relaxed">
                É um conjunto de medidas e procedimentos que visa proteger os funcionários de riscos respiratórios no ambiente de trabalho, voltado para trabalhadores expostos a agentes contaminantes no ar, como poeiras, fumos, névoas, vapores, gases ou aerodispersóides. O PPR garante que os trabalhadores utilizem proteção respiratória adequada quando as medidas de controle coletivo, como ventilação ou enclausuramento, não forem suficientes para eliminar ou reduzir os riscos.
              </p>
            </div>

            <div className="bg-gradient-to-br from-[#1A6690]/10 to-[#3F987C]/10 rounded-xl p-8 mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Perguntas Frequentes</h3>

              <div className="space-y-6">
                <div className="bg-white rounded-lg p-6">
                  <h4 className="font-bold text-gray-900 mb-3 text-lg">
                    Qual é o objetivo do PPR?
                  </h4>
                  <p className="text-gray-700 leading-relaxed">
                    O objetivo principal do PPR é prevenir doenças respiratórias ocupacionais, assegurando que os trabalhadores estejam protegidos contra a exposição a agentes químicos, biológicos e físicos nocivos presentes no ar.
                  </p>
                </div>

                <div className="bg-white rounded-lg p-6">
                  <h4 className="font-bold text-gray-900 mb-3 text-lg">
                    Quais são as consequências da não implementação do PPR?
                  </h4>
                  <p className="text-gray-700 leading-relaxed">
                    A ausência de um PPR pode resultar em aumento de doenças respiratórias ocupacionais, penalidades legais para a empresa, redução da produtividade e elevação dos custos com saúde e afastamentos dos trabalhadores.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#1A6690] to-[#3F987C] rounded-xl p-8 text-center text-white">
              <h3 className="text-2xl font-bold mb-4">
                Precisa implementar o PPR na sua empresa?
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
