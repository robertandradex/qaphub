import { Bug } from "lucide-react";
import { toast } from "sonner";

export const Footer = () => {
  const handleReportBug = () => {
    navigator.clipboard.writeText("hubqap@gmail.com");
    toast.success("E-mail copiado!", {
      description: "Envie seu relato para hubqap@gmail.com"
    });
  };

  return (
    <footer className="bg-gray-950 py-6 text-center border-t border-slate-900 mt-auto">
      <div className="container mx-auto px-4">
        
        {/* Botão de Reportar Bug */}
        <button 
          onClick={handleReportBug}
          className="inline-flex items-center gap-2 mb-4 px-4 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 rounded-lg transition-all duration-200 active:scale-95"
        >
          <Bug className="w-4 h-4 text-red-400" />
          <span className="text-xs text-slate-400 font-medium">Reportar Problema</span>
        </button>

        <div className="space-y-2">
          <p className="text-[10px] text-slate-600 uppercase tracking-widest font-semibold">
            Uso Pessoal • Ferramenta de Apoio
          </p>
          <p className="text-[10px] text-slate-700 max-w-xs mx-auto leading-relaxed">
            Os dados inseridos nos links externos são de responsabilidade do usuário. 
            Não insira dados reais sensíveis em ferramentas de IA.
          </p>
          <p className="text-[10px] text-neutral-600 font-mono tracking-wide mt-2">
            Última atualização do sistema: 29/05/2026
          </p>
        </div>
      </div>
    </footer>
  );
};
