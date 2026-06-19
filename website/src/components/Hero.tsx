import { MessageCircle, ChevronDown } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center bg-[#1e3a5f] overflow-hidden">
      {/* Background pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, #fff 0, #fff 1px, transparent 0, transparent 50%)",
          backgroundSize: "20px 20px",
        }}
      />

      {/* Accent bar */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-[#f59e0b]" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 w-full">
        <div className="max-w-3xl">
          {/* Badge */}
          <span className="inline-block bg-[#f59e0b]/20 text-[#f59e0b] text-sm font-semibold px-4 py-1.5 rounded-full mb-6 border border-[#f59e0b]/30">
            Especialistas em Construção Civil
          </span>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
            Planejamento e Orçamentos{" "}
            <span className="text-[#f59e0b]">com Precisão</span>{" "}
            para Sua Obra
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-gray-300 mb-10 max-w-2xl leading-relaxed">
            Transformamos projetos em realidade com orçamentos detalhados,
            cronogramas eficientes e controle rigoroso de custos. Sua obra no
            prazo e dentro do orçamento.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="https://wa.me/5563999938103"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 bg-[#f59e0b] text-[#1e3a5f] font-bold px-8 py-4 rounded-xl text-lg hover:bg-amber-400 transition-all duration-200 shadow-lg hover:shadow-amber-500/25 hover:-translate-y-0.5"
            >
              <MessageCircle className="w-5 h-5" />
              Solicitar Orçamento
            </a>
            <a
              href="#servicos"
              className="inline-flex items-center justify-center gap-2 border-2 border-white/30 text-white font-semibold px-8 py-4 rounded-xl text-lg hover:bg-white/10 transition-all duration-200"
            >
              Ver Serviços
            </a>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-3 gap-6 sm:gap-10 border-t border-white/10 pt-10">
            {[
              { value: "10+", label: "Anos de Experiência" },
              { value: "200+", label: "Obras Orçadas" },
              { value: "98%", label: "Clientes Satisfeitos" },
            ].map((stat) => (
              <div key={stat.label} className="text-center sm:text-left">
                <div className="text-2xl sm:text-3xl font-extrabold text-[#f59e0b]">
                  {stat.value}
                </div>
                <div className="text-gray-400 text-xs sm:text-sm mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#servicos"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/40 hover:text-[#f59e0b] transition-colors animate-bounce"
        aria-label="Rolar para baixo"
      >
        <ChevronDown className="w-7 h-7" />
      </a>
    </section>
  );
}
