import { Calculator, CalendarClock, BarChart3, Lightbulb } from "lucide-react";

const services = [
  {
    icon: Calculator,
    title: "Orçamento de Obras",
    description:
      "Elaboração de orçamentos detalhados e precisos com composições de custos unitários, planilhas de quantitativos e memória de cálculo completa. Baseados em tabelas de referência como SINAPI e SICRO.",
    highlights: ["Planilha orçamentária completa", "Composição de preços", "Cotação de materiais"],
  },
  {
    icon: CalendarClock,
    title: "Planejamento e Cronograma",
    description:
      "Desenvolvimento de cronogramas físico-financeiros utilizando técnicas de gestão de projetos, garantindo a sequência lógica das atividades e o cumprimento dos prazos estabelecidos.",
    highlights: ["Cronograma físico-financeiro", "Gráfico de Gantt", "Linha de balanço"],
  },
  {
    icon: BarChart3,
    title: "Controle de Custos",
    description:
      "Acompanhamento e controle sistemático dos custos durante a execução da obra, com relatórios periódicos de desempenho e análise de desvios em relação ao orçamento aprovado.",
    highlights: ["Relatórios de desempenho", "Curva S", "Análise de desvios"],
  },
  {
    icon: Lightbulb,
    title: "Consultoria Técnica",
    description:
      "Assessoria especializada em projetos de construção civil, revisão de orçamentos existentes, análise de viabilidade econômica e orientação técnica para tomada de decisões estratégicas.",
    highlights: ["Revisão de orçamentos", "Análise de viabilidade", "Assessoria técnica"],
  },
];

export default function Servicos() {
  return (
    <section id="servicos" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-14">
          <span className="inline-block text-[#f59e0b] text-sm font-semibold uppercase tracking-widest mb-3">
            O que oferecemos
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1e3a5f] mb-4">
            Nossos Serviços
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            Soluções completas em planejamento e gestão de custos para obras residenciais,
            comerciais e industriais em todo o Brasil.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-md hover:-translate-y-1 transition-all duration-200 group"
              >
                <div className="w-14 h-14 bg-[#1e3a5f]/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-[#1e3a5f] transition-colors duration-200">
                  <Icon className="w-7 h-7 text-[#1e3a5f] group-hover:text-[#f59e0b] transition-colors duration-200" />
                </div>
                <h3 className="text-xl font-bold text-[#1e3a5f] mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-500 leading-relaxed mb-5">
                  {service.description}
                </p>
                <ul className="space-y-2">
                  {service.highlights.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-gray-600">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#f59e0b] flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <a
            href="https://wa.me/5563999938103"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#1e3a5f] text-white font-bold px-8 py-4 rounded-xl hover:bg-[#162d4a] transition-colors duration-200 shadow-md"
          >
            Solicite uma proposta personalizada
          </a>
        </div>
      </div>
    </section>
  );
}
