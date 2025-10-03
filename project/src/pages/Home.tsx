import { Users, Award } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {

  return (
    <>
      <section id="home" className="relative h-screen pt-16">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="https://images.pexels.com/photos/4173239/pexels-photo-4173239.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Clínica MM - Médicos Realizando Exames"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>

        <div className="relative z-10 h-full flex items-center justify-center px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight drop-shadow-lg">
              Cuidando do seu maior patrimônio: as pessoas.
            </h1>
            <div className="flex flex-wrap gap-4 justify-center mt-8">
              <Link
                to="/contato"
                className="bg-[#1A6690] text-white px-8 py-3 rounded-lg hover:bg-[#3F987C] transition-colors text-lg font-medium shadow-lg"
              >
                Agende sua Consulta
              </Link>
              <a
                href="#sobre"
                className="border-2 border-white text-white px-8 py-3 rounded-lg hover:bg-white hover:text-[#1A6690] transition-colors text-lg font-medium shadow-lg"
              >
                Saiba Mais
              </a>
            </div>
          </div>
        </div>

      </section>

      <section id="sobre" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Sobre Nós</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Proporcionamos um ambiente organizado e preparado para atender às necessidades de cada pessoa.
            </p>
          </div>

          <div className="max-w-5xl mx-auto mb-16">
            <h3 className="text-3xl font-bold text-[#1A6690] mb-6">História MM Clínica:</h3>
            <div className="space-y-4 text-gray-700 leading-relaxed text-lg">
              <p>
                A MM CLÍNICA foi fundada no ano de 2000 pelo médico do trabalho Dr. Milo Santos Junior, na cidade de Vazante/MG. Com paciência, honestidade e profissionalismo imensuráveis, ele não apenas praticou a medicina ocupacional, mas a revolucionou, conferindo-lhe a importância que ela merece, sempre colocando o ser humano em primeiro lugar.
              </p>
              <p>
                Em 2017, uma nova sede da MM Clínica foi inaugurada na cidade de Serra do Salitre-MG, vislumbrando, naquela cidade, um grande potencial devido a forte agricultura, pecuária e mineração daquela região.
              </p>
              <p>
                No ano de 2022 a MM CLÍNICA MEDICINA OCUPACIONAL passou a ser MM CLÍNICA MEDICINA E SEGURANÇA DO TRABALHO, e ganhou uma nova sede, na cidade de Patos de Minas-MG.
              </p>
              <p>
                Atualmente, a MM Clínica conta com equipamentos de excelência e com uma equipe completa, a qual preza pela qualidade e eficiência na prestação dos serviços.
              </p>
            </div>
          </div>

        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#1A6690]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Serviços e Soluções Personalizadas
            </h2>
            <div className="max-w-4xl mx-auto space-y-4">
              <p className="text-white/95 text-lg leading-relaxed">
                Na MM Clínica, oferecemos soluções completas para garantir a saúde, segurança e bem-estar no ambiente de trabalho.
              </p>
              <p className="text-white/95 text-lg leading-relaxed">
                Nosso portfólio é desenhado para atender as necessidades de empresas de todos os portes, com tecnologia, humanização e um compromisso inabalável com a excelência.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/20">
              <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center mb-6">
                <Users className="w-7 h-7 text-[#1A6690]" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Missão</h3>
              <p className="text-white/90 leading-relaxed">
                Apoiar empresas e líderes que buscam soluções e melhorias na área de Saúde e Segurança Ocupacional para seus colaboradores.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/20">
              <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center mb-6">
                <Award className="w-7 h-7 text-[#1A6690]" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Visão</h3>
              <p className="text-white/90 leading-relaxed">
                Ser referência de gestão integrada em Saúde e Segurança Ocupacional.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/20">
              <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center mb-6">
                <Award className="w-7 h-7 text-[#1A6690]" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Valores</h3>
              <ul className="text-white/90 leading-relaxed space-y-2">
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-white rounded-full"></span>
                  Eficiência
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-white rounded-full"></span>
                  Compromisso
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-white rounded-full"></span>
                  Cooperação
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-white rounded-full"></span>
                  Confiança
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-white rounded-full"></span>
                  Comunicação
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Cursos em Destaque
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Capacitação profissional com excelência e segurança
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src="https://images.pexels.com/photos/2760243/pexels-photo-2760243.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Trabalho em Altura"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-[#1A6690] mb-4">
                  Curso – Trabalho em Altura
                </h3>
                <p className="text-sm font-semibold text-[#3F987C] mb-3">
                  Norma Regulamentadora NR 35
                </p>
                <p className="text-gray-700 leading-relaxed mb-6">
                  Estabelece os requisitos e as medidas de prevenção para o trabalho em altura, envolvendo o planejamento, a organização e a execução, de forma a garantir a segurança e a saúde dos trabalhadores envolvidos direta ou indiretamente com esta atividade.
                </p>
                <div className="flex gap-4">
                  <Link
                    to="/servicos"
                    className="flex-1 bg-[#1A6690] text-white px-6 py-3 rounded-lg hover:bg-[#3F987C] transition-colors text-center font-medium"
                  >
                    Saiba Mais
                  </Link>
                  <Link
                    to="/contato"
                    className="flex-1 border-2 border-[#1A6690] text-[#1A6690] px-6 py-3 rounded-lg hover:bg-[#1A6690] hover:text-white transition-colors text-center font-medium"
                  >
                    Solicitar Orçamento
                  </Link>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src="https://images.pexels.com/photos/162568/pipe-pipeline-construction-industry-162568.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Espaço Confinado"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-[#1A6690] mb-4">
                  Curso - Espaço Confinado
                </h3>
                <p className="text-sm font-semibold text-[#3F987C] mb-3">
                  Norma Regulamentadora NR 33
                </p>
                <p className="text-gray-700 leading-relaxed mb-6">
                  Estabelece os requisitos para a caracterização dos espaços confinados, os critérios para o gerenciamento de riscos ocupacionais em espaços confinados e as medidas de prevenção, de forma a garantir a segurança e a saúde dos trabalhadores que interagem direta ou indiretamente com estes espaços.
                </p>
                <div className="flex gap-4">
                  <Link
                    to="/servicos"
                    className="flex-1 bg-[#1A6690] text-white px-6 py-3 rounded-lg hover:bg-[#3F987C] transition-colors text-center font-medium"
                  >
                    Saiba Mais
                  </Link>
                  <Link
                    to="/contato"
                    className="flex-1 border-2 border-[#1A6690] text-[#1A6690] px-6 py-3 rounded-lg hover:bg-[#1A6690] hover:text-white transition-colors text-center font-medium"
                  >
                    Solicitar Orçamento
                  </Link>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src="https://images.pexels.com/photos/7551665/pexels-photo-7551665.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Primeiros Socorros"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-[#1A6690] mb-4">
                  Curso - Primeiros Socorros
                </h3>
                <p className="text-sm font-semibold text-[#3F987C] mb-3">
                  Atendimento Emergencial
                </p>
                <p className="text-gray-700 leading-relaxed mb-6">
                  Fornece os conhecimentos e técnicas essenciais para a prestação imediata de cuidados em situações de emergência, capacitando os participantes a agir com rapidez e segurança para preservar vidas e reduzir impactos decorrentes de acidentes ou traumas.
                </p>
                <div className="flex gap-4">
                  <Link
                    to="/servicos"
                    className="flex-1 bg-[#1A6690] text-white px-6 py-3 rounded-lg hover:bg-[#3F987C] transition-colors text-center font-medium"
                  >
                    Saiba Mais
                  </Link>
                  <Link
                    to="/contato"
                    className="flex-1 border-2 border-[#1A6690] text-[#1A6690] px-6 py-3 rounded-lg hover:bg-[#1A6690] hover:text-white transition-colors text-center font-medium"
                  >
                    Solicitar Orçamento
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-[#1A6690] to-[#3F987C]">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <h2 className="text-5xl md:text-6xl font-bold mb-6">
                MM CREDENCIAMENTO
              </h2>
              <p className="text-2xl md:text-3xl mb-8 font-light">
                Atendimento em todo<br />o território nacional.
              </p>
              <Link
                to="/contato"
                className="inline-block bg-white text-[#1A6690] px-8 py-4 rounded-lg hover:bg-gray-100 transition-colors text-lg font-semibold"
              >
                Fale com um Consultor
              </Link>
            </div>

            <div className="flex justify-center items-center">
              <img
                src="https://i.ibb.co/4gtTbwj6/Chat-GPT-Image-3-de-out-de-2025-10-39-27.png"
                alt="Mapa do Brasil"
                className="w-full max-w-md"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="mt-16">
            <h3 className="text-3xl font-bold text-gray-900 text-center mb-12">Nossa Equipe</h3>
            <div className="grid md:grid-cols-4 gap-8">
              <div className="text-center group">
                <div className="aspect-square bg-[#CACFD5]/30 rounded-2xl mb-4 overflow-hidden">
                  <img
                    src="https://images.pexels.com/photos/5452293/pexels-photo-5452293.jpeg?auto=compress&cs=tinysrgb&w=800"
                    alt="Médico 1"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h4 className="font-bold text-gray-900 text-lg">Dr. Nome Sobrenome</h4>
                <p className="text-[#1A6690]">Medicina do Trabalho</p>
              </div>

              <div className="text-center group">
                <div className="aspect-square bg-[#CACFD5]/30 rounded-2xl mb-4 overflow-hidden">
                  <img
                    src="https://images.pexels.com/photos/5452201/pexels-photo-5452201.jpeg?auto=compress&cs=tinysrgb&w=800"
                    alt="Médico 2"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h4 className="font-bold text-gray-900 text-lg">Dra. Nome Sobrenome</h4>
                <p className="text-[#1A6690]">Clínica Geral</p>
              </div>

              <div className="text-center group">
                <div className="aspect-square bg-[#CACFD5]/30 rounded-2xl mb-4 overflow-hidden">
                  <img
                    src="https://images.pexels.com/photos/5327585/pexels-photo-5327585.jpeg?auto=compress&cs=tinysrgb&w=800"
                    alt="Médico 3"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h4 className="font-bold text-gray-900 text-lg">Dr. Nome Sobrenome</h4>
                <p className="text-[#1A6690]">Segurança do Trabalho</p>
              </div>

              <div className="text-center group">
                <div className="aspect-square bg-[#CACFD5]/30 rounded-2xl mb-4 overflow-hidden">
                  <img
                    src="https://images.pexels.com/photos/4173251/pexels-photo-4173251.jpeg?auto=compress&cs=tinysrgb&w=800"
                    alt="Médico 4"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h4 className="font-bold text-gray-900 text-lg">Dra. Nome Sobrenome</h4>
                <p className="text-[#1A6690]">Enfermagem</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
