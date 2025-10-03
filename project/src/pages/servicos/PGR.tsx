import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function PGR() {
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
          <h1 className="text-4xl sm:text-5xl font-bold text-[#1A6690] mb-4">PGR</h1>
          <h2 className="text-xl sm:text-2xl font-semibold text-[#3F987C] uppercase tracking-wide mb-8">
            Programa de Gerenciamento de Riscos
          </h2>

          <div className="prose prose-lg max-w-none">
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Sobre o PGR</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Programa que identifica, avalia, controla e monitora os riscos ocupacionais no ambiente de trabalho.
              </p>
              <p className="text-gray-700 leading-relaxed">
                É uma exigência legal para empresas no Brasil, estabelecida pela Norma Regulamentadora nº 1 (NR-1). Ele tem como objetivo identificar, avaliar, controlar e monitorar os riscos ocupacionais no ambiente de trabalho, garantindo aos trabalhadores condições e ambientes de trabalho seguros e saudáveis.
              </p>
            </div>

            <div className="bg-gradient-to-br from-[#1A6690]/10 to-[#3F987C]/10 rounded-xl p-8 mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Perguntas Frequentes</h3>

              <div className="space-y-6">
                <div className="bg-white rounded-lg p-6">
                  <h4 className="font-bold text-gray-900 mb-3 text-lg">
                    Quem deve elaborar o PGR?
                  </h4>
                  <p className="text-gray-700 leading-relaxed">
                    A elaboração do PGR deve ser realizada por profissionais capacitados em segurança do trabalho, podendo ser um técnico ou engenheiro de segurança, dependendo da complexidade dos riscos envolvidos.
                  </p>
                </div>

                <div className="bg-white rounded-lg p-6">
                  <h4 className="font-bold text-gray-900 mb-3 text-lg">
                    Quais empresas estão obrigadas a implementar o PGR?
                  </h4>
                  <p className="text-gray-700 leading-relaxed">
                    Todas as empresas que possuam empregados regidos pela Consolidação das Leis do Trabalho (CLT) estão obrigadas a implementar o PGR, independentemente do porte ou ramo de atividade.
                  </p>
                </div>

                <div className="bg-white rounded-lg p-6">
                  <h4 className="font-bold text-gray-900 mb-3 text-lg">
                    Quais são as consequências para a empresa que não implementa o PGR?
                  </h4>
                  <p className="text-gray-700 leading-relaxed">
                    A não implementação do PGR pode resultar em multas e outras sanções previstas na legislação trabalhista, além de aumentar o risco de acidentes e doenças ocupacionais.
                  </p>
                </div>

                <div className="bg-white rounded-lg p-6">
                  <h4 className="font-bold text-gray-900 mb-3 text-lg">
                    O PGR substitui o LTCAT ou o PPP?
                  </h4>
                  <p className="text-gray-700 leading-relaxed">
                    Não, o PGR não substitui o Laudo Técnico das Condições Ambientais do Trabalho (LTCAT) nem o Perfil Profissiográfico Previdenciário (PPP), pois são documentos com finalidades distintas.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#1A6690] to-[#3F987C] rounded-xl p-8 text-center text-white">
              <h3 className="text-2xl font-bold mb-4">
                Precisa implementar o PGR na sua empresa?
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
