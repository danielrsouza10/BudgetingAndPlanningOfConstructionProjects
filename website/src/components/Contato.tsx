import { MessageCircle, Phone, MapPin, Clock } from "lucide-react";

const contactInfo = [
  {
    icon: Phone,
    label: "WhatsApp / Telefone",
    value: "(63) 9 9993-8103",
    href: "https://wa.me/5563999938103",
  },
  {
    icon: MapPin,
    label: "Localização",
    value: "Goiânia — Atendimento em todo o Brasil",
    href: null,
  },
  {
    icon: Clock,
    label: "Horário de Atendimento",
    value: "Segunda a Sexta: 8h às 18h",
    href: null,
  },
];

export default function Contato() {
  return (
    <section id="contato" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-block text-[#f59e0b] text-sm font-semibold uppercase tracking-widest mb-3">
            Fale conosco
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1e3a5f] mb-4">
            Vamos conversar sobre sua obra?
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto text-lg">
            Entre em contato agora mesmo pelo WhatsApp. Respondemos rapidamente
            e oferecemos uma avaliação inicial sem compromisso.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch">
          {/* WhatsApp CTA card */}
          <div className="bg-[#1e3a5f] rounded-2xl p-10 text-center text-white flex flex-col items-center justify-center gap-6 shadow-xl h-full">
            <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center shadow-lg">
              <MessageCircle className="w-10 h-10 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-2">Falar pelo WhatsApp</h3>
              <p className="text-gray-300 text-sm mb-6 leading-relaxed">
                Clique abaixo para iniciar uma conversa. Descreva sua obra e
                receba uma proposta personalizada.
              </p>
              <a
                href="https://wa.me/5563999938103"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-green-500 hover:bg-green-400 text-white font-bold px-8 py-4 rounded-xl text-lg transition-all duration-200 shadow-md hover:shadow-green-500/30 hover:-translate-y-0.5"
              >
                <MessageCircle className="w-5 h-5" />
                Enviar mensagem
              </a>
            </div>
            <p className="text-gray-400 text-xs">(63) 9 9993-8103</p>
          </div>

          {/* Contact info cards */}
          <div className="flex flex-col gap-5 h-full">
            {contactInfo.map((info) => {
              const Icon = info.icon;
              const content = (
                <div className="flex items-center gap-5 bg-white rounded-xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-200 h-full">
                  <div className="w-12 h-12 bg-[#1e3a5f]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Icon className="w-6 h-6 text-[#1e3a5f]" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-400 uppercase tracking-wide font-semibold mb-1">
                      {info.label}
                    </div>
                    <div className="text-[#1e3a5f] font-semibold">{info.value}</div>
                  </div>
                </div>
              );

              return info.href ? (
                <a
                  key={info.label}
                  href={info.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 block hover:-translate-y-0.5 transition-transform duration-200"
                >
                  {content}
                </a>
              ) : (
                <div key={info.label} className="flex-1">{content}</div>
              );
            })}

          </div>
        </div>
      </div>
    </section>
  );
}
