import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ShieldCheck, SlidersHorizontal, Trash2 } from "lucide-react";
import { Navigation } from "@/components/landing/Navigation";
import { Footer } from "@/components/landing/Footer";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { clearAllLocalData, openConsentPreferences } from "@/lib/consent";
import { openFeedbackModal } from "@/components/landing/FeedbackModal";

const PrivacyPolicy = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleClearData = () => {
    clearAllLocalData();
    toast.success("Dados locais removidos", {
      description: "Escala, checklists e preferências salvos neste navegador foram apagados.",
    });
  };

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
            <ShieldCheck className="w-4 h-4" aria-hidden="true" />
            Conformidade LGPD • Lei nº 13.709/2018
          </div>
          <h1 className="text-2xl font-bold text-white tracking-wide uppercase">
            Política de Privacidade
          </h1>
          <p className="text-xs text-slate-400 font-mono">
            Última atualização: 10/12/2026 • Aplicação gratuita e independente
          </p>
        </header>

        <article className="rounded-2xl bg-[#0a0a0a] border border-white/10 p-6 space-y-6 text-sm text-slate-300 leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-base font-bold text-white uppercase tracking-wide">
              1. Responsável pelo Tratamento e Independência Institucional
            </h2>
            <p>
              O <strong>QAP Hub</strong> é uma ferramenta web pessoal, gratuita e mantida de forma independente pelo
              projeto <strong>QAP Hub</strong>. A plataforma <strong>não possui vínculo oficial</strong> com a Polícia
              Militar do Distrito Federal (PMDF), Governo do Distrito Federal (GDF), Ministério da Justiça e Segurança
              Pública (MJSP) ou quaisquer órgãos públicos.
            </p>
            <p>
              <strong>Canal de atendimento / LGPD (Art. 41):</strong> utilize a{" "}
              <button
                type="button"
                onClick={openFeedbackModal}
                className="text-cyan-300 underline underline-offset-2 hover:text-cyan-200 font-medium"
              >
                Central de Reportes
              </button>{" "}
              para enviar solicitações, dúvidas ou pedidos de exclusão.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-white uppercase tracking-wide">
              2. Dados Tratados e Finalidades
            </h2>
            <p>O QAP Hub adota o princípio da minimização de dados (Art. 6º, III da LGPD) e não exige cadastro ou login:</p>
            <ul className="list-disc pl-5 space-y-2 text-slate-300">
              <li>
                <strong>Armazenamento exclusivamente local (no seu navegador):</strong> configurações da sua escala de
                serviço, marcações de checklists operacionais e preferências de privacidade ficam gravadas apenas no{" "}
                <code className="font-mono text-cyan-300">localStorage</code> /{" "}
                <code className="font-mono text-cyan-300">sessionStorage</code> do seu dispositivo, sem envio para
                banco de dados próprio.
              </li>
              <li>
                <strong>Links Frequentes (mediante consentimento):</strong> caso você autorize no aviso de privacidade,
                os cliques nos atalhos são contabilizados localmente apenas para ordenar a seção{" "}
                <em>Frequentes</em>.
              </li>
              <li>
                <strong>Central de Reportes (envio voluntário mediante consentimento explícito — Art. 7º, I):</strong>{" "}
                ao enviar uma sugestão ou relato de erro, coletamos apenas o tipo de reporte, a mensagem e, caso você
                informe espontaneamente, seu contato para retorno. O envio é processado pela plataforma{" "}
                <strong>Formspree Inc.</strong> (servidores nos EUA — transferência internacional nos termos do Art. 33
                da LGPD).
              </li>
              <li>
                <strong>Feed QAP News (opcional e condicionado a consentimento):</strong> quando autorizado, o navegador
                realiza consulta pública ao serviço <code className="font-mono text-cyan-300">api.rss2json.com</code>{" "}
                para exibir manchetes públicas do Google News RSS, transmitindo apenas os cabeçalhos técnicos padrão da
                requisição HTTP (como endereço IP e User-Agent).
              </li>
              <li>
                <strong>Infraestrutura de Hospedagem:</strong> a aplicação estática é hospedada na{" "}
                <strong>Vercel Inc.</strong>, que pode registrar logs técnicos de acesso (endereço IP, data, hora e
                rota) para segurança, disponibilidade e cumprimento de obrigações legais (Marco Civil da Internet — Lei
                nº 12.965/2014).
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-white uppercase tracking-wide">
              3. O que NÃO Fazemos
            </h2>
            <p>
              Não utilizamos ferramentas de rastreamento publicitário (como Google Analytics ou Meta Pixel), não exibimos
              anúncios, não vendemos ou compartilhamos dados com terceiros para fins comerciais e não coletamos dados
              sensíveis em servidores próprios.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-white uppercase tracking-wide">
              4. Proibição de Dados Sensíveis e Sigilosos
            </h2>
            <p>
              Por sua segurança jurídica e operacional, <strong>nunca insira</strong> na Central de Reportes ou em
              ferramentas externas de Inteligência Artificial (como a Habilidade do Google Gemini) dados pessoais
              sensíveis, informações sigilosas, nomes completos de envolvidos, placas, documentos ou detalhes de
              ocorrências reais.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-bold text-white uppercase tracking-wide">
              5. Seus Direitos como Titular (Art. 18 da LGPD)
            </h2>
            <p>
              Você pode, a qualquer momento: confirmar a existência de tratamento, acessar, corrigir ou solicitar a
              eliminação de mensagens enviadas pela{" "}
              <button
                type="button"
                onClick={openFeedbackModal}
                className="text-cyan-300 underline underline-offset-2 hover:text-cyan-200 font-medium"
              >
                Central de Reportes
              </button>
              , bem como revogar consentimentos ou apagar diretamente todos os dados gravados no seu navegador pelos
              botões abaixo:
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Button
                type="button"
                onClick={openConsentPreferences}
                className="bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-300 border border-cyan-500/30"
              >
                <SlidersHorizontal className="w-4 h-4 mr-2" aria-hidden="true" />
                Gerenciar preferências de privacidade
              </Button>
              <Button
                type="button"
                onClick={handleClearData}
                className="bg-red-500/10 hover:bg-red-500/20 text-red-300 border border-red-500/30"
              >
                <Trash2 className="w-4 h-4 mr-2" aria-hidden="true" />
                Apagar todos os dados locais
              </Button>
            </div>
          </section>
        </article>
      </main>

      <Footer />
    </div>
  );
};

export default PrivacyPolicy;
