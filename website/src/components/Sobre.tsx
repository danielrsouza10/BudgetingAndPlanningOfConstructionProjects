import { Award, CheckCircle, Users, TrendingUp } from "lucide-react";

const differentials = [
  "Profissional com registro no CREA — Tocantins",
  "Domínio do SINAPI, SICRO e composições de custos",
  "Utilização de software especializado (MS Project, Volare, Excel avançado)",
  "Atendimento personalizado e relatórios claros",
  "Comprometimento com prazo e qualidade",
  "Experiência em obras públicas e privadas",
];

const highlights = [
  { icon: Award, label: "Formação em Engenharia Civil", sub: "Especialização em Gestão de Obras" },
  { icon: Users, label: "Atendimento em todo o Brasil", sub: "Remoto e presencial no Tocantins" },
  { icon: TrendingUp, label: "Redução média de 15% nos custos", sub: "Através de planejamento eficiente" },
];

export default function Sobre() {
  return (
    <section id="sobre" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          {/* Left: text content */}
          <div>
            <span className="inline-block text-[#f59e0b] text-sm font-semibold uppercase tracking-widest mb-3">
              Quem somos
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1e3a5f] mb-6">
              Experiência e Precisão a Serviço da Sua Obra
            </h2>
            <p className="text-gray-500 leading-relaxed mb-5">
              A <strong className="text-[#1e3a5f]">BF Planejamento e Orçamentos de Obras</strong> é
              uma empresa especializada em gestão de custos e planejamento de projetos de construção
              civil, fundada por um engenheiro civil com mais de 10 anos de atuação no mercado.
            </p>
            <p className="text-gray-500 leading-relaxed mb-8">
              Nosso trabalho vai além de números: entregamos clareza, segurança e controle total
              sobre cada etapa da sua construção. Atendemos construtoras, incorporadoras, órgãos
              públicos e clientes pessoa física em obras de todos os portes — do projeto residencial
              ao empreendimento de grande escala.
            </p>

            {/* Differentials list */}
            <ul className="space-y-3">
              {differentials.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-[#f59e0b] flex-shrink-0 mt-0.5" />
                  <span className="text-gray-600 text-sm">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: highlight cards */}
          <div className="flex flex-col gap-6">
            {/* Big accent box */}
            <div className="bg-[#1e3a5f] rounded-2xl p-8 text-white">
              <div className="text-5xl font-extrabold text-[#f59e0b] mb-2">10+</div>
              <div className="text-xl font-bold mb-2">Anos de Experiência</div>
              <p className="text-gray-300 text-sm leading-relaxed">
                Uma década atuando em obras residenciais, comerciais e de infraestrutura,
                sempre com foco em eficiência e resultado para o cliente.
              </p>
            </div>

            {/* Smaller cards */}
            {highlights.map((h) => {
              const Icon = h.icon;
              return (
                <div
                  key={h.label}
                  className="flex items-center gap-5 bg-gray-50 rounded-xl p-5 border border-gray-100"
                >
                  <div className="w-12 h-12 bg-[#1e3a5f]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Icon className="w-6 h-6 text-[#1e3a5f]" />
                  </div>
                  <div>
                    <div className="font-bold text-[#1e3a5f] text-sm">{h.label}</div>
                    <div className="text-gray-400 text-xs mt-0.5">{h.sub}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
