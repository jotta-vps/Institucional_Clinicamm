import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function PCA() {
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
          <h1 className="text-4xl sm:text-5xl font-bold text-[#1A6690] mb-4">PCA</h1>
          <h2 className="text-xl sm:text-2xl font-semibold text-[#3F987C] uppercase tracking-wide mb-8">
            Programa de Conservação Auditiva
          </h2>

          <div className="prose prose-lg max-w-none">
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Sobre o PCA</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Programa voltado para a prevenção de perdas auditivas relacionadas à exposição a níveis elevados de ruído no ambiente de trabalho.
              </p>
              <p className="text-gray-700 leading-relaxed">
                É um programa voltado para a prevenção de perdas auditivas relacionadas à exposição a níveis elevados de ruído no ambiente de trabalho. Ele é regulamentado no Brasil principalmente pela Norma Regulamentadora nº 7 (NR-7). O PCA tem como objetivo proteger a saúde auditiva dos trabalhadores expostos a ruídos ocupacionais e reduzir o impacto do ruído na saúde geral e no desempenho profissional. O PCA é essencial em ambientes industriais e outros setores onde o ruído é um risco ocupacional significativo.
              </p>
            </div>

            <div className="bg-gradient-to-br from-[#1A6690]/10 to-[#3F987C]/10 rounded-xl p-8 mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Perguntas Frequentes</h3>

              <div className="space-y-6">
                <div className="bg-white rounded-lg p-6">
                  <h4 className="font-bold text-gray-900 mb-3 text-lg">
                    Quem deve implementar o PCA?
                  </h4>
                  <p className="text-gray-700 leading-relaxed">
                    Empresas cujos trabalhadores estão expostos a níveis de pressão sonora acima dos limites de ação estabelecidos pelas normas regulamentadoras devem implementar o PCA para garantir a saúde auditiva de seus funcionários.
                  </p>
                </div>

                <div className="bg-white rounded-lg p-6">
                  <h4 className="font-bold text-gray-900 mb-3 text-lg">
                    Qual é o objetivo do PCA?
                  </h4>
                  <p className="text-gray-700 leading-relaxed">
                    O principal objetivo do PCA é prevenir ou estabilizar as perdas auditivas ocupacionais decorrentes da exposição a níveis elevados de ruído, garantindo a saúde auditiva dos colaboradores.
                  </p>
                </div>

                <div className="bg-white rounded-lg p-6">
                  <h4 className="font-bold text-gray-900 mb-3 text-lg">
                    Quais são as consequências da não implementação do PCA?
                  </h4>
                  <p className="text-gray-700 leading-relaxed">
                    A ausência de um PCA pode resultar em aumento de casos de perda auditiva ocupacional, redução da produtividade, elevação de custos com saúde e possíveis sanções legais para a empresa.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#1A6690] to-[#3F987C] rounded-xl p-8 text-center text-white">
              <h3 className="text-2xl font-bold mb-4">
                Precisa implementar o PCA na sua empresa?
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
