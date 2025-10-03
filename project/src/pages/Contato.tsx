import { Mail, Phone, MapPin } from 'lucide-react';
import { useState } from 'react';

export default function Contato() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{ type: 'success' | 'error', message: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/send-contact-email`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (response.ok) {
        setSubmitStatus({ type: 'success', message: 'Mensagem enviada com sucesso! Entraremos em contato em breve.' });
        setFormData({ name: '', email: '', message: '' });
      } else {
        setSubmitStatus({ type: 'error', message: data.error || 'Erro ao enviar mensagem. Tente novamente.' });
      }
    } catch (error) {
      setSubmitStatus({ type: 'error', message: 'Erro ao enviar mensagem. Tente novamente.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 min-h-screen bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Entre em Contato</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Estamos prontos para ajudar a transformar suas ideias em realidade
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Nome</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#1A6690] focus:border-transparent transition-all"
                  placeholder="Seu nome completo"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#1A6690] focus:border-transparent transition-all"
                  placeholder="seu@email.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Mensagem</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#1A6690] focus:border-transparent transition-all resize-none"
                  placeholder="Como podemos ajudar?"
                />
              </div>

              {submitStatus && (
                <div className={`p-4 rounded-lg ${submitStatus.type === 'success' ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'}`}>
                  {submitStatus.message}
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-[#1A6690] text-white px-8 py-3 rounded-lg hover:bg-[#3F987C] transition-colors font-medium text-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Enviando...' : 'Enviar Mensagem'}
              </button>
            </form>
          </div>

          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Fale Conosco</h2>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="font-bold text-lg text-[#1A6690] mb-3">UNIDADE PATOS DE MINAS/MG</h3>
                <div className="space-y-2">
                  <div className="flex gap-2">
                    <MapPin className="w-5 h-5 text-gray-600 flex-shrink-0 mt-0.5" />
                    <p className="text-gray-700">Rua Major Gote, 1529, Conego Getúlio</p>
                  </div>
                  <div className="flex gap-2">
                    <Phone className="w-5 h-5 text-gray-600 flex-shrink-0" />
                    <p className="text-gray-700">(34) 3825-7453</p>
                  </div>
                  <div className="flex gap-2">
                    <Mail className="w-5 h-5 text-gray-600 flex-shrink-0" />
                    <p className="text-gray-700">contatopatos@mmclinica.com</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-bold text-lg text-[#1A6690] mb-3">UNIDADE VAZANTE/MG</h3>
                <div className="space-y-2">
                  <div className="flex gap-2">
                    <MapPin className="w-5 h-5 text-gray-600 flex-shrink-0 mt-0.5" />
                    <p className="text-gray-700">Rua Machado Diniz, 430, Centro</p>
                  </div>
                  <div className="flex gap-2">
                    <Phone className="w-5 h-5 text-gray-600 flex-shrink-0" />
                    <p className="text-gray-700">(34) 3813-3774</p>
                  </div>
                  <div className="flex gap-2">
                    <Mail className="w-5 h-5 text-gray-600 flex-shrink-0" />
                    <p className="text-gray-700">contatovzt@mmclinica.com</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-bold text-lg text-[#1A6690] mb-3">UNIDADE SERRA DO SALITRE/MG</h3>
                <div className="space-y-2">
                  <div className="flex gap-2">
                    <MapPin className="w-5 h-5 text-gray-600 flex-shrink-0 mt-0.5" />
                    <p className="text-gray-700">Rua Prefeito Arnaldo Guimarães, 624, Centro</p>
                  </div>
                  <div className="flex gap-2">
                    <Phone className="w-5 h-5 text-gray-600 flex-shrink-0" />
                    <p className="text-gray-700">(34) 3475-0347</p>
                  </div>
                  <div className="flex gap-2">
                    <Mail className="w-5 h-5 text-gray-600 flex-shrink-0" />
                    <p className="text-gray-700">contatoserra@mmclinica.com</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
