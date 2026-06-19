import { HardHat, MessageCircle } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#162d4a] text-gray-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <HardHat className="text-[#f59e0b] w-7 h-7" />
              <div className="leading-tight">
                <span className="text-white font-bold text-sm block">BF Planejamento</span>
                <span className="text-[#f59e0b] text-xs">e Orçamentos de Obras</span>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Especialistas em orçamentos, planejamento e controle de custos para
              obras de construção civil em todo o Brasil.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wide">
              Navegação
            </h4>
            <ul className="space-y-2">
              {[
                { label: "Serviços", href: "#servicos" },
                { label: "Sobre", href: "#sobre" },
                { label: "Contato", href: "#contato" },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-[#f59e0b] text-sm transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wide">
              Contato
            </h4>
            <a
              href="https://wa.me/5563999938103"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-gray-400 hover:text-green-400 text-sm transition-colors duration-200 mb-2"
            >
              <MessageCircle className="w-4 h-4" />
              (63) 9 9993-8103
            </a>
            <p className="text-gray-500 text-xs mt-3">
              Tocantins — Atendimento em todo o Brasil
            </p>
          </div>
        </div>

        {/* Divider + copyright */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-gray-500 text-xs text-center">
            &copy; {year} BF Planejamento e Orçamentos de Obras. Todos os direitos reservados.
          </p>
          <p className="text-gray-600 text-xs">
            Engenharia Civil · CREA-TO
          </p>
        </div>
      </div>
    </footer>
  );
}
