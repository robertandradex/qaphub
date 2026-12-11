import { Link } from "react-router-dom";
import { Bug } from "lucide-react";
import { toast } from "sonner";
import { openConsentPreferences } from "@/lib/consent";

export const Footer = () => {
  const handleReportBug = () => {
    navigator.clipboard?.writeText("hubqap@gmail.com");
    toast.success("E-mail copiado!", {
      description: "Envie seu relato ou solicitação LGPD para hubqap@gmail.com",
    });
  };

  return (
    <footer className="bg-gray-950 py-8 text-center border-t border-slate-900 mt-auto">
      <div className="container mx-auto px-4 space-y-5">
        {/* Links legais */}
        <nav
          aria-label="Links legais"
          className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-slate-300"
        >
          <Link to="/privacidade" className="hover:text-cyan-300 underline underline-offset-4 transition-colors">
            Privacidade
          </Link>
          <span aria-hidden="true" className="text-slate-600">•</span>
          <Link to="/termos" className="hover:text-cyan-300 underline underline-offset-4 transition-colors">
            Termos de Uso
          </Link>
          <span aria-hidden="true" className="text-slate-600">•</span>
          <Link to="/cookies" className="hover:text-cyan-300 underline underline-offset-4 transition-colors">
            Cookies
          </Link>
          <span aria-hidden="true" className="text-slate-600">•</span>
          <button
            type="button"
            onClick={openConsentPreferences}
            className="hover:text-cyan-300 underline underline-offset-4 transition-colors"
          >
            Preferências de Privacidade
          </button>
        </nav>

        {/* Botão de Reportar Bug */}
        <div>
          <button
            type="button"
            onClick={handleReportBug}
            className="inline-flex items-center gap-2 px-4 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-slate-500 rounded-lg transition-all duration-200 active:scale-95"
          >
            <Bug className="w-4 h-4 text-red-400" aria-hidden="true" />
            <span className="text-xs text-slate-200 font-medium">Reportar Problema</span>
          </button>
        </div>

        {/* Avisos legais e identificação do responsável */}
        <div className="space-y-2 max-w-md mx-auto">
          <p className="text-[11px] text-slate-300 uppercase tracking-widest font-semibold">
            Uso Pessoal • Ferramenta de Apoio Gratuita
          </p>
          <p className="text-[11px] text-slate-400 leading-relaxed">
            Projeto independente, sem vínculo oficial com a PMDF ou órgãos públicos. Não insira dados pessoais
            sensíveis ou sigilosos em ferramentas externas ou de IA.
          </p>
          <p className="text-[11px] text-slate-300 leading-relaxed">
            Responsável: <strong>Robert Andrade</strong> • Contato / Canal LGPD:{" "}
            <a
              href="mailto:hubqap@gmail.com"
              className="text-cyan-300 underline underline-offset-2 hover:text-cyan-200"
            >
              hubqap@gmail.com
            </a>
          </p>
          <p className="text-[11px] text-slate-400 font-mono tracking-wide pt-1">
            Última atualização do sistema: 10/12/2026
          </p>
        </div>
      </div>
    </footer>
  );
};
