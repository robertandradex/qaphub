import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export const Footer = () => {
  return (
    <footer className="bg-gray-950 text-gray-300">
      <div className="container mx-auto max-w-5xl px-4 py-16">
        
        {/* Support Section */}
        <div className="bg-slate-900 border border-slate-800 p-6 md:p-8 rounded-lg mb-12">
          <h3 className="text-2xl font-bold text-white mb-4 text-center">💙 Apoie o Axys</h3>
          <p className="text-gray-400 mb-6 max-w-2xl mx-auto text-center">
            O Axys é uma plataforma criada para facilitar o trabalho dos policiais. Para garantir que 
            continue no ar e cada vez mais eficiente, contamos com o apoio de todos.
          </p>
          <div className="text-left max-w-md mx-auto mb-6">
            <h4 className="font-semibold text-white mb-3">Como seu apoio ajuda:</h4>
            <ul className="list-disc list-inside space-y-2 text-gray-400 text-sm">
              <li>Manutenção dos servidores e hospedagem</li>
              <li>Desenvolvimento de novas funcionalidades</li>
              <li>Custos com ferramentas de IA (Delta Azul)</li>
              <li>Suporte técnico e atualizações contínuas</li>
            </ul>
          </div>
          <div className="text-center">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white" asChild>
              <a href="https://example.com/apoiar" target="_blank" rel="noopener noreferrer">
                Quero Apoiar o Axys
              </a>
            </Button>
          </div>
        </div>

        {/* Main Footer */}
        <div className="text-center mb-8">
          <h4 className="text-3xl font-bold text-white mb-4">◯ AXYS</h4>
          <p className="max-w-xl mx-auto text-gray-400 text-sm mb-4">
            Axys é uma iniciativa independente, sem fins lucrativos, voltada para apoiar a segurança 
            pública com tecnologia e inteligência artificial.
          </p>
          <p className="text-sm text-gray-500">
            Críticas e sugestões:{" "}
            <a href="mailto:projetodeltaazul@gmail.com" className="underline hover:text-white transition-colors">
              projetodeltaazul@gmail.com
            </a>
          </p>
        </div>

        {/* Aviso Importante Atualizado */}
        <div className="mt-12 border-t border-slate-800 pt-8">
          <div className="bg-slate-900 border border-yellow-900/30 rounded-lg p-6 text-center max-w-4xl mx-auto">
            <h5 className="font-semibold text-yellow-500 mb-3 flex items-center justify-center gap-2">
              <span>▲</span> Aviso Importante e Termos de Uso
            </h5>
            <div className="text-xs text-slate-400 space-y-3 leading-relaxed">
              <p>
                Este não é um sistema oficial da corporação e não substitui nenhum canal oficial de comunicação ou procedimento operacional. Trata-se apenas de um agregador de links para facilitar o acesso a sistemas já existentes.
              </p>
              <p className="font-bold text-yellow-600/90 uppercase border border-yellow-900/30 p-3 rounded bg-yellow-950/10">
                ATENÇÃO: AO USAR O DELTA AZUL (IA), JAMAIS INSIRA INFORMAÇÕES PESSOAIS REAIS (NOMES, CPF, ENDEREÇOS EXATOS) OU CONTEÚDO SENSÍVEL. UTILIZE SEMPRE DADOS FICTÍCIOS (EX: FULANO, CICLANO, LOCAL X, CPF 123...). A PLATAFORMA NÃO SE RESPONSABILIZA PELO USO INDEVIDO DE DADOS.
              </p>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
};
