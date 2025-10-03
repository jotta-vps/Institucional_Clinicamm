import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function ExamesClinicos() {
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
          <h1 className="text-4xl sm:text-5xl font-bold text-[#1A6690] mb-4">Exames Clínicos</h1>
          <h2 className="text-xl sm:text-2xl font-semibold text-[#3F987C] uppercase tracking-wide mb-8">
            Exames Ocupacionais Completos
          </h2>

          <div className="prose prose-lg max-w-none">
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Sobre os Exames Clínicos</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Realizamos todos os exames clínicos obrigatórios da medicina ocupacional, desde admissão até desligamento.
              </p>
              <p className="text-gray-700 leading-relaxed mb-6">
                Os exames clínicos realizados na medicina ocupacional são essenciais para garantir a saúde e segurança dos trabalhadores.
              </p>

              <h4 className="text-xl font-bold text-gray-900 mb-4">Tipos de Exames Ocupacionais</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                <div className="bg-gradient-to-br from-[#1A6690]/5 to-[#3F987C]/5 rounded-lg p-5 border-l-4 border-[#1A6690]">
                  <h5 className="font-bold text-gray-900 mb-2">Admissional</h5>
                  <p className="text-gray-700 text-sm">Exame realizado quando o colaborador entra na empresa.</p>
                </div>

                <div className="bg-gradient-to-br from-[#1A6690]/5 to-[#3F987C]/5 rounded-lg p-5 border-l-4 border-[#1A6690]">
                  <h5 className="font-bold text-gray-900 mb-2">Periódico</h5>
                  <p className="text-gray-700 text-sm">Exame realizado periodicamente para avaliar o estado de saúde do colaborador.</p>
                </div>

                <div className="bg-gradient-to-br from-[#1A6690]/5 to-[#3F987C]/5 rounded-lg p-5 border-l-4 border-[#3F987C]">
                  <h5 className="font-bold text-gray-900 mb-2">Demissional</h5>
                  <p className="text-gray-700 text-sm">Exame realizado quando o colaborador encerra suas atividades na empresa.</p>
                </div>

                <div className="bg-gradient-to-br from-[#1A6690]/5 to-[#3F987C]/5 rounded-lg p-5 border-l-4 border-[#3F987C]">
                  <h5 className="font-bold text-gray-900 mb-2">Retorno ao Trabalho</h5>
                  <p className="text-gray-700 text-sm">Exame realizado quando o colaborador fica afastado das suas atividades.</p>
                </div>

                <div className="bg-gradient-to-br from-[#1A6690]/5 to-[#3F987C]/5 rounded-lg p-5 border-l-4 border-[#1A6690] md:col-span-2">
                  <h5 className="font-bold text-gray-900 mb-2">Mudança de Riscos Ocupacionais</h5>
                  <p className="text-gray-700 text-sm">Exame realizado quando o colaborador passa a exercer funções com riscos diferentes daquelas que ele exerce.</p>
                </div>
              </div>

              <h4 className="text-xl font-bold text-gray-900 mb-4">Exames Realizados na MM Clínica</h4>
              <div className="bg-gradient-to-br from-[#1A6690]/10 to-[#3F987C]/10 rounded-xl p-6 mb-8">
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-gray-700">
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-[#1A6690] rounded-full"></span>
                    Audiometria
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-[#1A6690] rounded-full"></span>
                    Acuidade Visual
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-[#3F987C] rounded-full"></span>
                    Avaliação Psicossocial
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-[#3F987C] rounded-full"></span>
                    Eletrocardiograma
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-[#1A6690] rounded-full"></span>
                    Eletroencefalograma
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-[#1A6690] rounded-full"></span>
                    Fit Teste (Vedação de máscara)
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-[#3F987C] rounded-full"></span>
                    Escala de Epworth
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-[#3F987C] rounded-full"></span>
                    Teste de Romberg
                  </li>
                  <li className="flex items-center gap-2 md:col-span-2">
                    <span className="w-2 h-2 bg-[#1A6690] rounded-full"></span>
                    Raio X de tórax (Laudo OIT)
                  </li>
                </ul>
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#1A6690]/10 to-[#3F987C]/10 rounded-xl p-8 mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Perguntas Frequentes</h3>

              <div className="space-y-6">
                <div className="bg-white rounded-lg p-6">
                  <h4 className="font-bold text-gray-900 mb-3 text-lg">
                    Quais exames ocupacionais são realizados na MM?
                  </h4>
                  <p className="text-gray-700 leading-relaxed">
                    Realizamos: Audiometria, Acuidade Visual, Avaliação Psicossocial, Eletrocardiograma, Eletroencefalograma, Fit Teste (Vedação de máscara), Escala de Epworth, Teste de Romberg e Raio X de tórax (Laudo OIT).
                  </p>
                </div>

                <div className="bg-white rounded-lg p-6">
                  <h4 className="font-bold text-gray-900 mb-3 text-lg">
                    Quando o exame admissional deve ser realizado?
                  </h4>
                  <p className="text-gray-700 leading-relaxed">
                    O exame admissional deve ser realizado antes que o trabalhador inicie suas atividades na empresa, conforme estabelecido pela NR-7.
                  </p>
                </div>

                <div className="bg-white rounded-lg p-6">
                  <h4 className="font-bold text-gray-900 mb-3 text-lg">
                    Qual a periodicidade dos exames periódicos?
                  </h4>
                  <p className="text-gray-700 leading-relaxed">
                    A periodicidade varia conforme os riscos ocupacionais identificados no PCMSO e pode ser anual, semestral ou em intervalos menores, dependendo da atividade exercida e dos agentes de risco presentes no ambiente de trabalho.
                  </p>
                </div>

                <div className="bg-white rounded-lg p-6">
                  <h4 className="font-bold text-gray-900 mb-3 text-lg">
                    O que é o exame de mudança de riscos ocupacionais?
                  </h4>
                  <p className="text-gray-700 leading-relaxed">
                    É um exame realizado quando o colaborador muda de função e passa a estar exposto a riscos diferentes dos anteriores, garantindo que ele está apto para as novas atividades.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#1A6690] to-[#3F987C] rounded-xl p-8 text-center text-white">
              <h3 className="text-2xl font-bold mb-4">
                Precisa agendar exames ocupacionais?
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
