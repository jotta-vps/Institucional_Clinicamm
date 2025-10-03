import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function Servicos() {
  const services = [
    {
      title: 'PCMSO',
      subtitle: 'Programa de Controle Médico de Saúde Ocupacional',
      description: 'Programa obrigatório para promover e preservar a saúde dos trabalhadores através de ações preventivas e diagnósticos precoces.',
      link: '/servicos/pcmso'
    },
    {
      title: 'PCA',
      subtitle: 'Programa de Conservação Auditiva',
      description: 'Programa voltado para a prevenção de perdas auditivas relacionadas à exposição a níveis elevados de ruído no ambiente de trabalho.',
      link: '/servicos/pca'
    },
    {
      title: 'PGR',
      subtitle: 'Programa de Gerenciamento de Riscos',
      description: 'Programa que identifica, avalia, controla e monitora os riscos ocupacionais no ambiente de trabalho.',
      link: '/servicos/pgr'
    },
    {
      title: 'PPR',
      subtitle: 'Programa de Proteção Respiratória',
      description: 'Conjunto de medidas que visa proteger os funcionários de riscos respiratórios no ambiente de trabalho.',
      link: '/servicos/ppr'
    },
    {
      title: 'LTCAT',
      subtitle: 'Laudo Técnico das Condições Ambientais do Trabalho',
      description: 'Laudo que identifica a exposição a agentes nocivos e garante direitos previdenciários aos trabalhadores.',
      link: '/servicos/ltcat'
    },
    {
      title: 'Exames Clínicos',
      subtitle: 'Exames Ocupacionais Completos',
      description: 'Realizamos todos os exames clínicos obrigatórios da medicina ocupacional, desde admissão até desligamento.',
      link: '/servicos/exames-clinicos'
    },
    {
      title: 'Treinamentos',
      subtitle: 'Capacitação em Saúde e Segurança',
      description: 'A MM Clínica oferece todos os treinamentos na área de saúde e segurança do trabalho.',
      link: '/servicos/treinamentos'
    }
  ];


  return (
    <section className="pt-24 pb-20 bg-gray-50 px-4 sm:px-6 lg:px-8 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="relative text-center mb-12 py-16 px-4 rounded-2xl overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: 'url(https://images.pexels.com/photos/6457579/pexels-photo-6457579.jpeg?auto=compress&cs=tinysrgb&w=1200)',
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[#1A6690]/90 to-[#3F987C]/90"></div>
          </div>
          <div className="relative z-10">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">Nossos Serviços</h1>
            <p className="text-lg sm:text-xl text-white max-w-3xl mx-auto px-4">
              Soluções completas em Medicina e Segurança do Trabalho para sua empresa
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <Link
              key={index}
              to={service.link}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 group"
            >
              <div className="p-6 sm:p-8">
                <div className="mb-6">
                  <h3 className="text-2xl sm:text-3xl font-bold text-[#1A6690] mb-2 group-hover:text-[#3F987C] transition-colors">{service.title}</h3>
                  <h4 className="text-xs sm:text-sm font-semibold text-[#3F987C] uppercase tracking-wide mb-4">
                    {service.subtitle}
                  </h4>
                  <p className="text-gray-700 leading-relaxed text-sm sm:text-base">{service.description}</p>
                </div>

                <div className="flex items-center gap-2 text-[#1A6690] font-semibold group-hover:text-[#3F987C] transition-colors text-sm sm:text-base">
                  Saiba mais
                  <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-br from-[#1A6690] to-[#3F987C] rounded-2xl p-8 text-center text-white">
          <h2 className="text-2xl font-bold mb-4">
            Precisa de mais informações?
          </h2>
          <p className="mb-6 text-lg">
            Entre em contato conosco e nossa equipe terá prazer em atendê-lo
          </p>
          <a
            href="/contato"
            className="inline-block bg-white text-[#1A6690] px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors font-semibold"
          >
            Entrar em Contato
          </a>
        </div>
      </div>
    </section>
  );
}
