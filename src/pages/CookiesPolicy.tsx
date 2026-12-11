import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Cookie, SlidersHorizontal } from "lucide-react";
import { Navigation } from "@/components/landing/Navigation";
import { Footer } from "@/components/landing/Footer";
import { Button } from "@/components/ui/button";
import { openConsentPreferences } from "@/lib/consent";

const STORAGE_ROWS = [
  {
    key: "qaphub_privacy_consent_v1",
    type: "localStorage",
    category: "Essencial",
    purpose: "Guarda sua escolha de consentimento sobre recursos opcionais (Links Frequentes e QAP News).",
    retention: "Persistente até limpeza pelo usuário",
  },
  {
    key: "qap_shift_config_v3",
    type: "localStorage",
    category: "Funcional / Essencial",
    purpose: "Armazena localmente a escala de serviço configurada pelo usuário (presets, ciclos e folgas).",
    retention: "Persistente até limpeza pelo usuário",
  },
  {
    key: "qaphub_procedimentos_v1",
    type: "localStorage",
    category: "Funcional / Essencial",
    purpose: "Salva o progresso marcado nos checklists operacionais do dispositivo.",
    retention: "Persistente até limpeza pelo usuário",
  },
  {
    key: "qaphub_proc_usage_v1",
    type: "localStorage",
    category: "Funcional",
    purpose: "Registra contagem e carimbo de tempo local para ordenação com cooldown de 1h nos checklists.",
    retention: "Persistente até limpeza pelo usuário",
  },
  {
    key: "axys_link_clicks",
    type: "localStorage",
    category: "Opcional (Consentimento)",
    purpose: "Contabiliza cliques nos links apenas localmente para montar a seção Frequentes.",
    retention: "Gravado somente se autorizado; removido ao recusar",
  },
  {
    key: "qaphub_announcement / qaphub_custom_links",
    type: "localStorage",
    category: "Funcional (Admin local)",
    purpose: "Armazena avisos e customizações locais definidas no painel administrativo (/admin).",
    retention: "Persistente até limpeza pelo usuário",
  },
  {
    key: "qaphub_announcement_closed",
    type: "sessionStorage",
    category: "Essencial de Sessão",
    purpose: "Evita reexibir o modal de aviso durante a mesma sessão após o usuário clicar em Ciente.",
    retention: "Expiração automática ao fechar a aba",
  },
];

const CookiesPolicy = () => {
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
            <Cookie className="w-4 h-4" aria-hidden="true" />
            Transparência de Armazenamento Local
          </div>
          <h1 className="text-2xl font-bold text-white tracking-wide uppercase">
            Política de Cookies e Armazenamento
          </h1>
          <p className="text-xs text-slate-400 font-mono">
            Última atualização: 10/12/2026 • Sem cookies de publicidade
          </p>
        </header>

        <article className="rounded-2xl bg-[#0a0a0a] border border-white/10 p-6 space-y-6 text-sm text-slate-300 leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-base font-bold text-white uppercase tracking-wide">
              1. Cookies HTTP vs. Armazenamento Local
            </h2>
            <p>
              O QAP Hub <strong>não define cookies HTTP</strong> de publicidade, perfilamento ou rastreamento de
              terceiros. Para manter funcionalidades práticas sem exigir cadastro ou servidor de banco de dados, a
              aplicação utiliza o armazenamento local do próprio navegador (
              <code className="font-mono text-cyan-300">localStorage</code> e{" "}
              <code className="font-mono text-cyan-300">sessionStorage</code>), sob controle direto do usuário.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-bold text-white uppercase tracking-wide">
              2. Chaves Utilizadas no Navegador
            </h2>

            <div className="overflow-x-auto rounded-xl border border-white/10">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-white/5 border-b border-white/10 text-slate-200">
                    <th scope="col" className="p-3 font-bold uppercase tracking-wider">
                      Chave
                    </th>
                    <th scope="col" className="p-3 font-bold uppercase tracking-wider">
                      Tipo / Categoria
                    </th>
                    <th scope="col" className="p-3 font-bold uppercase tracking-wider">
                      Finalidade
                    </th>
                    <th scope="col" className="p-3 font-bold uppercase tracking-wider">
                      Retenção
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {STORAGE_ROWS.map((row) => (
                    <tr key={row.key} className="align-top">
                      <td className="p-3 font-mono text-cyan-300 break-all">{row.key}</td>
                      <td className="p-3 text-slate-200">
                        <span className="block font-semibold">{row.category}</span>
                        <span className="text-[11px] text-slate-400 font-mono">{row.type}</span>
                      </td>
                      <td className="p-3 text-slate-300">{row.purpose}</td>
                      <td className="p-3 text-slate-400">{row.retention}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-white uppercase tracking-wide">
              3. Requisições Externas Condicionais
            </h2>
            <p>
              O feed <strong>QAP News</strong> utiliza o serviço externo{" "}
              <code className="font-mono text-cyan-300">api.rss2json.com</code> para converter o RSS público do Google
              News. Essa chamada externa só é executada após o seu consentimento explícito na opção{" "}
              <em>Feed QAP News</em>.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-bold text-white uppercase tracking-wide">
              4. Gerenciar ou Revogar Preferências
            </h2>
            <p>
              Você pode revisar, personalizar ou revogar suas preferências a qualquer momento pelo botão abaixo ou pelo
              rodapé de todas as páginas, bem como limpar o armazenamento diretamente nas configurações do seu navegador.
            </p>
            <div>
              <Button
                type="button"
                onClick={openConsentPreferences}
                className="bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-300 border border-cyan-500/30"
              >
                <SlidersHorizontal className="w-4 h-4 mr-2" aria-hidden="true" />
                Alterar preferências de privacidade
              </Button>
            </div>
          </section>
        </article>
      </main>

      <Footer />
    </div>
  );
};

export default CookiesPolicy;
