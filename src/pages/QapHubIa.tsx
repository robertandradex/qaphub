import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Check,
  Copy,
  ExternalLink,
  Info,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Navigation } from "@/components/landing/Navigation";
import { Footer } from "@/components/landing/Footer";
import { Button } from "@/components/ui/button";
import { QAP_HUB_IA_SKILL_URL } from "@/config/links";

const QapHubIa = () => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleCopyMention = async () => {
    try {
      await navigator.clipboard.writeText("@redacaopolicial ");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard indisponível no contexto atual
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-slate-200 font-sans selection:bg-cyan-500/30 flex flex-col">
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-cyan-950/30 via-[#050505] to-[#050505] pointer-events-none" />

      <Navigation />

      <main id="conteudo-principal" className="relative flex-1 pt-24 px-4 pb-12 max-w-xl mx-auto w-full flex flex-col gap-5">
        {/* Voltar */}
        <div>
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-300 hover:text-white transition-colors py-1"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Voltar ao Painel
          </Link>
        </div>

        {/* Cabeçalho */}
        <section className="relative overflow-hidden rounded-2xl bg-[#0a0a0a] border border-cyan-500/20 p-6 shadow-[0_0_40px_rgba(6,182,212,0.08)]">
          <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-cyan-500/70 to-transparent" aria-hidden="true" />

          <div className="flex items-start gap-4">
            <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-cyan-500/10 border border-cyan-500/25 flex-shrink-0">
              <Sparkles className="w-5 h-5 text-cyan-400" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <span className="inline-block text-[10px] font-mono font-semibold uppercase tracking-[0.18em] text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 px-2.5 py-0.5 rounded-full mb-2">
                Habilidade Gemini
              </span>
              <h1 className="text-xl font-bold text-white tracking-wider uppercase">
                REDAÇÃO POLICIAL
              </h1>
              <p className="text-xs text-slate-400 leading-relaxed mt-1.5">
                O Google Gemini substituiu os antigos <strong className="text-slate-200">Gems</strong> por{" "}
                <strong className="text-slate-200">Habilidades (Skills)</strong>. Agora você instala uma única vez e
                usa em qualquer conversa.
              </p>
            </div>
          </div>
        </section>

        {/* Passo a passo */}
        <section className="rounded-2xl bg-[#0a0a0a] border border-white/10 p-5 flex flex-col gap-4">
          <div className="flex items-center justify-between border-b border-white/5 pb-3">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-200">
              Como ativar e usar (3 passos)
            </h2>
            <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full">
              Configuração única
            </span>
          </div>

          <ol className="flex flex-col gap-4">
            {/* Passo 1 */}
            <li className="flex gap-3.5">
              <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 font-mono text-xs font-bold flex-shrink-0 mt-0.5">
                1
              </span>
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-bold text-slate-100">
                  Abra a habilidade no Gemini
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed mt-1">
                  Toque no botão abaixo. O link abrirá o app ou site do Gemini exibindo a habilidade{" "}
                  <strong className="text-slate-200">REDAÇÃO POLICIAL</strong> junto com todo o texto de instruções (prompt)
                  que a configura.
                </p>
                <div className="mt-2.5 flex items-start gap-2 rounded-xl bg-blue-500/8 border border-blue-500/20 px-3 py-2.5">
                  <Info className="w-3.5 h-3.5 text-blue-400 flex-shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="text-[11px] text-blue-200/90 leading-snug">
                    <strong className="text-blue-200">Isso é normal e esperado:</strong> o Gemini mostra as instruções
                    da habilidade para transparência antes de você adicioná-la.
                  </p>
                </div>
              </div>
            </li>

            {/* Passo 2 */}
            <li className="flex gap-3.5">
              <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 font-mono text-xs font-bold flex-shrink-0 mt-0.5">
                2
              </span>
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-bold text-slate-100">
                  Toque em{" "}
                  <span className="inline-block px-2 py-0.5 rounded bg-white/10 border border-white/15 font-mono text-[11px] text-white tracking-wide align-middle">
                    ADICIONAR HABILIDADE
                  </span>
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed mt-1">
                  O botão aparece no <strong className="text-slate-200">topo da tela</strong> (no app ou no site do
                  Gemini). Você só precisa fazer isso <strong className="text-slate-200">uma única vez</strong> — a
                  habilidade ficará instalada na sua conta.
                </p>
              </div>
            </li>

            {/* Passo 3 */}
            <li className="flex gap-3.5">
              <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 font-mono text-xs font-bold flex-shrink-0 mt-0.5">
                3
              </span>
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-bold text-slate-100">
                  Digite <span className="font-mono text-cyan-300">@redacaopolicial</span> em qualquer conversa
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed mt-1">
                  Depois de instalada, não depende mais de um chat específico. Em{" "}
                  <strong className="text-slate-200">qualquer conversa</strong> do Gemini, digite{" "}
                  <code className="font-mono text-cyan-300 bg-cyan-500/10 px-1.5 py-0.5 rounded">@redacaopolicial</code> e
                  descreva a ocorrência.
                </p>

                {/* Exemplo copiável */}
                <div className="mt-2.5 flex items-center justify-between gap-2 rounded-xl bg-[#111] border border-white/10 px-3 py-2.5">
                  <p className="text-xs font-mono text-slate-300 truncate">
                    <span className="text-cyan-400 font-bold">@redacaopolicial</span>{" "}
                    <span className="text-slate-400">descreva a ocorrência...</span>
                  </p>
                  <button
                    type="button"
                    onClick={handleCopyMention}
                    aria-label={copied ? "Comando @redacaopolicial copiado" : "Copiar comando @redacaopolicial"}
                    className={`
                      inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-mono font-semibold
                      border transition-all flex-shrink-0 active:scale-95
                      ${
                        copied
                          ? "bg-emerald-500/15 border-emerald-500/30 text-emerald-300"
                          : "bg-white/5 hover:bg-white/10 border-white/10 text-slate-300 hover:text-white"
                      }
                    `}
                  >
                    {copied ? (
                      <>
                        <Check className="w-3 h-3" aria-hidden="true" /> Copiado
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" aria-hidden="true" /> Copiar
                      </>
                    )}
                  </button>
                </div>
              </div>
            </li>
          </ol>
        </section>

        {/* CTA Principal */}
        <div className="flex flex-col gap-3">
          <Button
            asChild
            className="w-full h-14 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-sm uppercase tracking-widest shadow-[0_0_25px_rgba(6,182,212,0.25)] transition-all active:scale-[0.98]"
          >
            <a href={QAP_HUB_IA_SKILL_URL} target="_blank" rel="noopener noreferrer">
              <Sparkles className="w-4 h-4 mr-2" aria-hidden="true" />
              Abrir e Adicionar no Gemini
              <ExternalLink className="w-4 h-4 ml-2 opacity-80" aria-hidden="true" />
            </a>
          </Button>

          <a
            href="https://gemini.google.com/app"
            target="_blank"
            rel="noopener noreferrer"
            className="text-center text-xs text-slate-400 hover:text-slate-200 transition-colors py-1"
          >
            Já adicionou antes?{" "}
            <span className="underline underline-offset-4 text-slate-300 hover:text-white">
              Abrir o Gemini diretamente
            </span>
          </a>
        </div>

        {/* Nota de confiança */}
        <div className="flex items-center justify-center gap-2 rounded-xl bg-white/[0.02] border border-white/10 px-4 py-3 text-center">
          <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0" aria-hidden="true" />
          <p className="text-[11px] text-slate-300 leading-snug">
            Link oficial do QAP HUB no Google Gemini. Nunca insira dados pessoais sensíveis, nomes reais ou informações sigilosas de terceiros no relato.
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default QapHubIa;

