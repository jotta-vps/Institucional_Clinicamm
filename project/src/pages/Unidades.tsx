import { MapPin, Phone, Clock, Mail } from 'lucide-react';

export default function Unidades() {
  const unidades = [
    {
      cidade: 'Patos de Minas',
      endereco: 'Major Gote, 1529, Conego Getúlio',
      cidade_estado: 'Patos de Minas/MG',
      telefone: '(34) 3825-7453',
      email: 'contatopatos@mmclinica.com',
      horario: 'Segunda a Sexta-feira de 7h às 17h',
      mapsUrl: 'https://www.google.com/maps/place/R.+Maj.+Gote,+1529+-+Centro,+Patos+de+Minas+-+MG,+38700-207/data=!4m2!3m1!1s0x94ae8aca975fce6d:0xaef2bcee44efa574?sa=X&ved=1t:242&ictx=111'
    },
    {
      cidade: 'Vazante',
      endereco: 'Machado Diniz, 430, Centro',
      cidade_estado: 'Vazante/MG',
      telefone: '(34) 3813-3774',
      email: 'contatovzt@mmclinica.com',
      horario: 'Segunda a Sexta-feira de 7h às 17h',
      mapsUrl: 'https://www.google.com/maps/search/Rua+Machado+Diniz+430+Centro+Vazante+MG/@-17.989592,-46.9034141,15z?entry=s&sa=X&ved=1t%3A199789'
    },
    {
      cidade: 'Serra do Salitre',
      endereco: 'Prefeito Arnaldo Guimarães, 624, Centro',
      cidade_estado: 'Serra do Salitre/MG',
      telefone: '(34) 3475-0347',
      email: 'contatoserra@mmclinica.com',
      horario: 'Segunda a Sexta-feira de 7h às 17h',
      mapsUrl: 'https://www.google.com/maps?gs_lcrp=EgZjaHJvbWUyBggAEEUYOdIBBzY4NWowajSoAgCwAgA&um=1&ie=UTF-8&fb=1&gl=br&sa=X&geocode=KYEfmVjzMa6UMcdQHN8Ql3jF&daddr=Rua+Arnaldo+Guimar%C3%A3es,+624+-+Serra+do+Salitre,+MG,+38760-000'
    }
  ];

  return (
    <div className="pt-16 min-h-screen bg-gray-50">
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Nossas Unidades
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Estamos presentes em diferentes cidades para atender você com excelência
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {unidades.map((unidade, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow flex flex-col"
              >
                <div className="bg-gradient-to-br from-[#1A6690] to-[#3F987C] p-6">
                  <h3 className="text-2xl font-bold text-white mb-2">
                    {unidade.cidade}
                  </h3>
                </div>

                <div className="p-6 space-y-4 flex-grow flex flex-col">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#1A6690] flex-shrink-0 mt-1" />
                    <div>
                      <p className="text-gray-700">{unidade.endereco}</p>
                      <p className="text-gray-600 text-sm mt-1">{unidade.cidade_estado}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-[#1A6690] flex-shrink-0" />
                    <a
                      href={`tel:${unidade.telefone.replace(/\D/g, '')}`}
                      className="text-gray-700 hover:text-[#1A6690] transition-colors"
                    >
                      {unidade.telefone}
                    </a>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-[#1A6690] flex-shrink-0 mt-1" />
                    <a
                      href={`mailto:${unidade.email}`}
                      className="text-gray-700 hover:text-[#1A6690] transition-colors break-all"
                    >
                      {unidade.email}
                    </a>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-[#1A6690] flex-shrink-0 mt-1" />
                    <div>
                      <p className="text-gray-700 font-semibold text-sm">Horário de Funcionamento:</p>
                      <p className="text-gray-700">{unidade.horario}</p>
                    </div>
                  </div>

                  <div className="mt-auto pt-4">
                    <a
                      href={unidade.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 w-full bg-gradient-to-r from-[#1A6690] to-[#3F987C] text-white text-center px-6 py-3 rounded-lg hover:shadow-lg transition-all font-medium"
                    >
                      <MapPin className="w-5 h-5" />
                      Ver no Google Maps
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
