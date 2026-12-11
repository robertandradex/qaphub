import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, FileText } from "lucide-react";
import { Navigation } from "@/components/landing/Navigation";
import { Footer } from "@/components/landing/Footer";
import { openFeedbackModal } from "@/components/landing/FeedbackModal";

const TermsOfUse = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#050505] text-slate-200 font-sans selection:bg-cyan-500/30 flex flex-col">
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900/40 via-[#050505] to-[#050505] pointer-events-none" />

      <Navigation />

      <main
        id="conteudo-principal"
        className="relative flex-1 pt-24 px-4 pb-12 max-w-2xl mx-auto w-full flex flex-col gap-6"
      >
        <div>
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-300 hover:text-white transition-colors py-1"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Voltar ao Painel
          </Link>
        </div>

        <header className="rounded-2xl bg-[#0a0a0a] border border-white/10 p-6 space-y-2">
          <div className="flex items-center gap-2 text-cyan-400 text-xs font-mono uppercase tracking-widest">
            <FileText className="w-4 h-4" aria-hidden="true" />
            Marco Civil da Internet • Lei nº 12.965/2014
          </div>
          <h1 className="text-2xl font-bold text-white tracking-wide uppercase">
            Termos de Uso
          </h1>
          <p className="text-xs text-slate-400 font-mono">
            Última atualização: 10/12/2026 • Uso pessoal e gratuito
          </p>
        </header>

        <article className="rounded-2xl bg-[#0a0a0a] border border-white/10 p-6 space-y-6 text-sm text-slate-300 leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-base font-bold text-white uppercase tracking-wide">
              1. Natureza Independente da Plataforma
            </h2>
            <p>
              O <strong>QAP Hub</strong> é um projeto independente e gratuito de apoio operacional. Não representa, não é
              mantido por e <strong>não possui vínculo institucional</strong> com a PMDF, GDF, MJSP, DETRAN-DF ou
              qualquer órgão público ou privado listado nos atalhos.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-white uppercase tracking-wide">
              2. Gratuidade e Política de Reembolso
            </h2>
            <p>
              O QAP Hub é <strong>100% gratuito</strong>, aberto para consulta sem cobrança de mensalidades,
              assinaturas, taxas ou vendas de produtos digitais. Por não haver qualquer transação financeira ou fluxo
              pago na plataforma, <strong>não se aplica cobrança nem política de reembolso</strong>.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-white uppercase tracking-wide">
              3. Caráter Auxiliar e Isenção de Responsabilidade
            </h2>
            <p>
              Os checklists operacionais, cálculos de escalas de serviço e atalhos disponibilizados têm caráter{" "}
              <strong>meramente auxiliar e informativo</strong>. Eles <strong>não substituem</strong> Procedimentos
              Operacionais Padrão (POPs), ordens de serviço, escalas oficiais publicadas pela unidade, portarias ou a
              legislação vigente. O usuário é integralmente responsável por conferir os dados oficiais antes de adotar
              qualquer medida operacional ou administrativa.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-white uppercase tracking-wide">
              4. Links Externos e Ferramentas de Inteligência Artificial
            </h2>
            <p>
              A plataforma redireciona para portais externos oficiais e de terceiros, bem como para a Habilidade{" "}
              <strong>REDAÇÃO POLICIAL</strong> no Google Gemini. Cada site externo possui seus próprios Termos de Uso e
              Política de Privacidade. É vedado inserir informações sigilosas ou dados pessoais sensíveis em ferramentas
              externas ou de IA.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-white uppercase tracking-wide">
              5. Propriedade Intelectual e Licenças
            </h2>
            <p>
              O código-fonte original do QAP Hub é disponibilizado sob a licença <strong>MIT</strong> (Copyright © 2026
              QAP Hub). Os ícones da interface são fornecidos pela biblioteca <strong>Lucide</strong> (licença ISC) e os
              componentes base utilizam <strong>Radix UI / shadcn/ui</strong> (licença MIT). Nomes, siglas e sistemas de
              órgãos públicos citados nos links pertencem exclusivamente às respectivas instituições, sendo utilizados de
              forma meramente referencial.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-white uppercase tracking-wide">
              6. Legislação Aplicável, Foro e Contato
            </h2>
            <p>
              Estes Termos são regidos pelas leis da República Federativa do Brasil, em especial pela Lei nº
              13.709/2018 (LGPD) e pela Lei nº 12.965/2014 (Marco Civil da Internet), elegendo-se o foro de
              Brasília/DF para dirimir eventuais controvérsias.
            </p>
            <p>
              <strong>Canal de contato:</strong> utilize a{" "}
              <button
                type="button"
                onClick={openFeedbackModal}
                className="text-cyan-300 underline underline-offset-2 hover:text-cyan-200 font-medium"
              >
                Central de Reportes
              </button>{" "}
              disponível no site para dúvidas, sugestões ou solicitações.
            </p>
          </section>
        </article>
      </main>

      <Footer />
    </div>
  );
};

export default TermsOfUse;
