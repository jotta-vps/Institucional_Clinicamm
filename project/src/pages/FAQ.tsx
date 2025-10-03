import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: 'O que é medicina do trabalho?',
      answer: 'Programas que definem os exames e suas periodicidades para cada função na empresa.'
    },
    {
      question: 'Quais serviços de medicina do trabalho a clínica oferece?',
      answer: 'Nossa clínica oferece exames admissionais, periódicos, de retorno ao trabalho, de mudança de função e demissionais, além de programas de controle médico de saúde ocupacional (PCMSO).'
    },
    {
      question: 'O que é engenharia do trabalho?',
      answer: 'Engenharia do trabalho é a área da engenharia que se dedica à prevenção de acidentes e doenças ocupacionais, através da análise e melhoria das condições de trabalho.'
    },
    {
      question: 'Quais serviços de engenharia do trabalho a clínica oferece?',
      answer: 'Oferecemos serviços de elaboração de programas de prevenção de riscos ambientais (PPRA), laudos técnicos, avaliações ergonômicas e treinamentos de segurança.'
    },
    {
      question: 'Quais treinamentos a clínica oferece?',
      answer: 'Oferecemos treinamentos em segurança do trabalho, primeiros socorros, combate a incêndios, uso de EPIs (Equipamentos de Proteção Individual), entre outros.'
    },
    {
      question: 'Como são realizados os treinamentos?',
      answer: 'Os treinamentos podem ser realizados presencialmente na nossa clínica, na empresa contratante ou de forma online, dependendo da necessidade do cliente.'
    },
    {
      question: 'Como consigo agendar um serviço com vocês?',
      answer: 'Para agendar um exame médico ocupacional, uma avaliação ergonômica e/ou um treinamento, entre em contato conosco por telefone, e-mail ou através do nosso site.'
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="pt-16 min-h-screen bg-gray-50">
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Perguntas Frequentes
            </h1>
            <p className="text-xl text-gray-600">
              Encontre respostas para as dúvidas mais comuns sobre nossos serviços
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-md overflow-hidden transition-all hover:shadow-lg"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
                >
                  <h3 className="text-lg font-semibold text-gray-900 pr-4">
                    {faq.question}
                  </h3>
                  {openIndex === index ? (
                    <ChevronUp className="w-5 h-5 text-[#1A6690] flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-[#1A6690] flex-shrink-0" />
                  )}
                </button>

                {openIndex === index && (
                  <div className="px-6 pb-5">
                    <p className="text-gray-700 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-16 bg-gradient-to-br from-[#1A6690] to-[#3F987C] rounded-2xl p-8 text-center text-white">
            <h2 className="text-2xl font-bold mb-4">
              Não encontrou sua resposta?
            </h2>
            <p className="mb-6 text-lg">
              Entre em contato conosco e teremos prazer em ajudá-lo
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
    </div>
  );
}
