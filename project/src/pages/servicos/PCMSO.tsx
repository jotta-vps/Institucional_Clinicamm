import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function PCMSO() {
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
          <h1 className="text-4xl sm:text-5xl font-bold text-[#1A6690] mb-4">PCMSO</h1>
          <h2 className="text-xl sm:text-2xl font-semibold text-[#3F987C] uppercase tracking-wide mb-8">
            Programa de Controle Médico de Saúde Ocupacional
          </h2>

          <div className="prose prose-lg max-w-none">
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Sobre o PCMSO</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Programa obrigatório para promover e preservar a saúde dos trabalhadores através de ações preventivas e diagnósticos precoces.
              </p>
              <p className="text-gray-700 leading-relaxed">
                É uma obrigação legal para empresas no Brasil, que contratam funcionários regidos pela CLT. É regulamentado pela Norma Regulamentadora nº 7 (NR-7) do Ministério do Trabalho. O objetivo do PCMSO é promover e preservar a saúde dos trabalhadores por meio de ações preventivas, diagnósticos precoces de doenças relacionadas ao trabalho e monitoramento da saúde ocupacional.
              </p>
            </div>

            <div className="bg-gradient-to-br from-[#1A6690]/10 to-[#3F987C]/10 rounded-xl p-8 mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Perguntas Frequentes</h3>

              <div className="space-y-6">
                <div className="bg-white rounded-lg p-6">
                  <h4 className="font-bold text-gray-900 mb-3 text-lg">
                    Quais são as consequências para a empresa que não implementa o PCMSO?
                  </h4>
                  <p className="text-gray-700 leading-relaxed">
                    A não implementação do PCMSO pode resultar em multas e outras sanções previstas na legislação trabalhista, além de aumentar o risco de ações judiciais e comprometimento da saúde dos trabalhadores.
                  </p>
                </div>

                <div className="bg-white rounded-lg p-6">
                  <h4 className="font-bold text-gray-900 mb-3 text-lg">
                    Quem deve implementar o PCMSO?
                  </h4>
                  <p className="text-gray-700 leading-relaxed">
                    Todas as empresas que admitam trabalhadores como empregados, independentemente do ramo de atividade ou número de funcionários, são obrigadas a elaborar e implementar o PCMSO.
                  </p>
                </div>

                <div className="bg-white rounded-lg p-6">
                  <h4 className="font-bold text-gray-900 mb-3 text-lg">
                    Qual é a finalidade do PCMSO?
                  </h4>
                  <p className="text-gray-700 leading-relaxed">
                    O programa tem como objetivo prevenir, rastrear e diagnosticar precocemente agravos à saúde relacionados ao trabalho, além de constatar a existência de doenças profissionais ou danos irreversíveis à saúde dos trabalhadores.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#1A6690] to-[#3F987C] rounded-xl p-8 text-center text-white">
              <h3 className="text-2xl font-bold mb-4">
                Precisa implementar o PCMSO na sua empresa?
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
