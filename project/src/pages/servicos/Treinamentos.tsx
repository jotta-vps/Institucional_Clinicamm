import { Link } from 'react-router-dom';
import { ArrowLeft, GraduationCap } from 'lucide-react';

export default function Treinamentos() {
  const trainings = [
    {
      nr: 'NR1',
      title: 'Disposições Gerais e Gerenciamento de Riscos Ocupacionais'
    },
    {
      nr: 'NR5',
      title: 'Comissão Interna de Prevenção de Acidentes'
    },
    {
      nr: 'NR6',
      title: 'Treinamento para o uso de Equipamentos de Proteção Individual (EPI)'
    },
    {
      nr: 'NR7',
      title: 'Programa de Controle Médico de Saúde Ocupacional'
    },
    {
      nr: 'NR10',
      title: 'Treinamento para Segurança em Instalações e Serviços Elétricos'
    },
    {
      nr: 'NR11',
      title: 'Treinamento para Transporte, Movimentação, Armazenagem e Manuseio de Materiais'
    },
    {
      nr: 'NR12',
      title: 'Treinamento de Segurança no Trabalho em Máquinas e Equipamentos'
    },
    {
      nr: 'NR13',
      title: 'Treinamento para Caldeira, Vasos de Pressão e Tubulação'
    },
    {
      nr: 'NR18',
      title: 'Treinamento para Condições e Meio Ambiente de Trabalho na Indústria da Construção'
    },
    {
      nr: 'NR20',
      title: 'Treinamento para Segurança e Saúde no Trabalho com Inflamáveis e Combustíveis'
    },
    {
      nr: 'NR23',
      title: 'Treinamento para Proteção Contra Incêndios'
    },
    {
      nr: 'NR33',
      title: 'Treinamento para Segurança e Saúde nos Trabalhos em Espaços Confinados'
    },
    {
      nr: 'NR35',
      title: 'Treinamento para Trabalhos em Altura'
    },
    {
      nr: 'NR36',
      title: 'Treinamento para Segurança e Saúde no Trabalho em Empresas de Abate e Processamento de Carnes e Derivados'
    }
  ];

  return (
    <section className="pt-24 pb-20 bg-gray-50 px-4 sm:px-6 lg:px-8 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <Link
          to="/servicos"
          className="inline-flex items-center gap-2 text-[#1A6690] hover:text-[#3F987C] transition-colors mb-8 font-semibold"
        >
          <ArrowLeft className="w-5 h-5" />
          Voltar para Serviços
        </Link>

        <div className="bg-white rounded-2xl shadow-lg p-8 sm:p-12 mb-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="bg-gradient-to-br from-[#1A6690] to-[#3F987C] p-4 rounded-xl">
              <GraduationCap className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl sm:text-5xl font-bold text-[#1A6690]">Treinamentos</h1>
              <h2 className="text-xl sm:text-2xl font-semibold text-[#3F987C] uppercase tracking-wide mt-2">
                Capacitação em Saúde e Segurança
              </h2>
            </div>
          </div>

          <p className="text-gray-700 leading-relaxed text-lg mb-8">
            A MM Clínica oferece todos os treinamentos na área de saúde e segurança do trabalho, garantindo que sua equipe esteja capacitada e em conformidade com as normas regulamentadoras.
          </p>
        </div>

        <div className="mb-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Nossos Treinamentos</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {trainings.map((training, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-6 border-l-4 border-[#1A6690] hover:border-[#3F987C] group"
            >
              <div className="flex items-start gap-4">
                <div className="bg-gradient-to-br from-[#1A6690] to-[#3F987C] text-white font-bold text-lg px-4 py-2 rounded-lg flex-shrink-0">
                  {training.nr}
                </div>
                <div className="flex-1">
                  <h4 className="text-gray-900 font-semibold leading-relaxed group-hover:text-[#1A6690] transition-colors">
                    {training.title}
                  </h4>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-gradient-to-br from-[#1A6690] to-[#3F987C] rounded-2xl p-8 text-center text-white">
          <h3 className="text-2xl font-bold mb-4">
            Precisa de treinamento para sua equipe?
          </h3>
          <p className="mb-6 text-lg">
            Entre em contato conosco e nossa equipe especializada irá ajudá-lo a escolher os treinamentos adequados
          </p>
          <Link
            to="/contato"
            className="inline-block bg-white text-[#1A6690] px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors font-semibold"
          >
            Entrar em Contato
          </Link>
        </div>
      </div>
    </section>
  );
}
