import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Shield, SlidersHorizontal, X } from "lucide-react";
import {
  CONSENT_UPDATED_EVENT,
  OPEN_CONSENT_EVENT,
  getPrivacyConsent,
  savePrivacyConsent,
} from "@/lib/consent";

export const PrivacyConsentBanner = () => {
  const [visible, setVisible] = useState(false);
  const [hasSavedChoice, setHasSavedChoice] = useState(false);
  const [showCustomize, setShowCustomize] = useState(false);
  const [localAnalytics, setLocalAnalytics] = useState(true);
  const [externalNews, setExternalNews] = useState(true);

  useEffect(() => {
    const syncState = () => {
      const existing = getPrivacyConsent();
      if (!existing) {
        setHasSavedChoice(false);
        setLocalAnalytics(true);
        setExternalNews(true);
        setVisible(true);
      } else {
        setHasSavedChoice(true);
        setLocalAnalytics(existing.localAnalytics);
        setExternalNews(existing.externalNews);
        setVisible(false);
      }
    };

    const handleOpen = () => {
      const existing = getPrivacyConsent();
      setHasSavedChoice(Boolean(existing));
      setLocalAnalytics(existing?.localAnalytics ?? true);
      setExternalNews(existing?.externalNews ?? true);
      setShowCustomize(true);
      setVisible(true);
    };

    syncState();
    window.addEventListener(OPEN_CONSENT_EVENT, handleOpen);
    window.addEventListener(CONSENT_UPDATED_EVENT, syncState);
    return () => {
      window.removeEventListener(OPEN_CONSENT_EVENT, handleOpen);
      window.removeEventListener(CONSENT_UPDATED_EVENT, syncState);
    };
  }, []);

  if (!visible) return null;

  const handleAcceptAll = () => {
    savePrivacyConsent({ localAnalytics: true, externalNews: true });
    setShowCustomize(false);
    setVisible(false);
  };

  const handleEssentialOnly = () => {
    savePrivacyConsent({ localAnalytics: false, externalNews: false });
    setShowCustomize(false);
    setVisible(false);
  };

  const handleSaveCustom = () => {
    savePrivacyConsent({ localAnalytics, externalNews });
    setShowCustomize(false);
    setVisible(false);
  };

  return (
    <aside
      role="region"
      aria-label="Aviso de privacidade e armazenamento local"
      className="fixed bottom-4 left-4 right-4 sm:right-20 max-w-2xl mx-auto z-40 rounded-2xl bg-[#0b0b0b] border border-white/15 p-4 sm:p-5 shadow-2xl shadow-black/80"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-cyan-500/10 border border-cyan-500/25 flex-shrink-0 mt-0.5">
            <Shield className="w-4 h-4 text-cyan-400" aria-hidden="true" />
          </div>
          <div className="space-y-1.5">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-100">
              Privacidade e Armazenamento Local (LGPD)
            </h2>
            <p className="text-xs text-slate-300 leading-relaxed">
              O QAP Hub não utiliza cookies de publicidade nem rastreadores comerciais. Recursos opcionais usam{" "}
              <code className="text-cyan-300 font-mono">localStorage</code> no seu navegador (seção{" "}
              <strong>Frequentes</strong>) e requisição externa via{" "}
              <code className="text-cyan-300 font-mono">api.rss2json.com</code> (feed <strong>QAP News</strong>). Leia a{" "}
              <Link to="/privacidade" className="underline underline-offset-2 text-cyan-300 hover:text-cyan-200">
                Política de Privacidade
              </Link>{" "}
              e a{" "}
              <Link to="/cookies" className="underline underline-offset-2 text-cyan-300 hover:text-cyan-200">
                Política de Cookies
              </Link>
              .
            </p>
          </div>
        </div>

        {hasSavedChoice && (
          <button
            type="button"
            onClick={() => setVisible(false)}
            aria-label="Fechar preferências de privacidade"
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors flex-shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        )}
      </div>

      {showCustomize && (
        <div className="mt-4 pt-3 border-t border-white/10 space-y-3">
          <div className="flex items-start justify-between gap-3 rounded-xl bg-white/[0.03] border border-white/10 p-3">
            <div>
              <p className="text-xs font-semibold text-slate-100">Armazenamento essencial (Escala e Checklists)</p>
              <p className="text-[11px] text-slate-400">
                Sempre ativo para manter sua escala, checklists e esta preferência salvos localmente.
              </p>
            </div>
            <span className="text-[10px] font-mono uppercase text-emerald-300 bg-emerald-500/10 border border-emerald-500/25 px-2 py-0.5 rounded-full flex-shrink-0">
              Sempre ativo
            </span>
          </div>

          <label
            htmlFor="consent-local-analytics"
            className="flex items-start justify-between gap-3 rounded-xl bg-white/[0.03] border border-white/10 p-3 cursor-pointer hover:border-white/20 transition-colors"
          >
            <div>
              <span className="block text-xs font-semibold text-slate-100">
                Links Frequentes (contagem local)
              </span>
              <span className="block text-[11px] text-slate-400">
                Registra os cliques apenas no seu dispositivo para exibir seus atalhos mais acessados.
              </span>
            </div>
            <input
              id="consent-local-analytics"
              type="checkbox"
              checked={localAnalytics}
              onChange={(e) => setLocalAnalytics(e.target.checked)}
              className="mt-1 h-4 w-4 rounded border-white/30 bg-[#111] text-cyan-500 focus:ring-2 focus:ring-cyan-400"
            />
          </label>

          <label
            htmlFor="consent-external-news"
            className="flex items-start justify-between gap-3 rounded-xl bg-white/[0.03] border border-white/10 p-3 cursor-pointer hover:border-white/20 transition-colors"
          >
            <div>
              <span className="block text-xs font-semibold text-slate-100">
                Feed QAP News (requisição externa via rss2json)
              </span>
              <span className="block text-[11px] text-slate-400">
                Consulta o serviço externo api.rss2json.com para exibir notícias públicas recentes.
              </span>
            </div>
            <input
              id="consent-external-news"
              type="checkbox"
              checked={externalNews}
              onChange={(e) => setExternalNews(e.target.checked)}
              className="mt-1 h-4 w-4 rounded border-white/30 bg-[#111] text-cyan-500 focus:ring-2 focus:ring-cyan-400"
            />
          </label>
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => setShowCustomize((prev) => !prev)}
          aria-expanded={showCustomize}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-slate-200 bg-white/5 hover:bg-white/10 border border-white/15 transition-colors"
        >
          <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
          {showCustomize ? "Ocultar opções" : "Personalizar"}
        </button>

        <button
          type="button"
          onClick={handleEssentialOnly}
          className="px-3.5 py-2 rounded-lg text-xs font-semibold text-slate-100 bg-white/5 hover:bg-white/10 border border-white/20 transition-colors"
        >
          Apenas essenciais
        </button>

        {showCustomize ? (
          <button
            type="button"
            onClick={handleSaveCustom}
            className="px-4 py-2 rounded-lg text-xs font-bold text-slate-950 bg-cyan-400 hover:bg-cyan-300 transition-colors"
          >
            Salvar preferências
          </button>
        ) : (
          <button
            type="button"
            onClick={handleAcceptAll}
            className="px-4 py-2 rounded-lg text-xs font-bold text-slate-950 bg-cyan-400 hover:bg-cyan-300 transition-colors"
          >
            Aceitar tudo
          </button>
        )}
      </div>
    </aside>
  );
};
