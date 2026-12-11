import { Link } from "react-router-dom";

export const Navigation = () => {
  return (
    <header>
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-cyan-400 focus:text-slate-950 focus:font-bold focus:text-xs focus:uppercase focus:tracking-wider"
      >
        Pular para o conteúdo principal
      </a>
      <nav
        aria-label="Navegação principal"
        className="fixed top-0 left-0 right-0 z-50 h-16 flex items-center justify-center border-b border-white/5 bg-[#050505]/80 backdrop-blur-xl"
      >
        <Link
          to="/"
          aria-label="QAP Hub — Página inicial"
          className="flex items-center gap-2 rounded-lg px-2 py-1 hover:opacity-90 transition-opacity"
        >
          {/* Ícone de status (ponto verde tático) */}
          <div
            className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)] animate-pulse"
            aria-hidden="true"
          />
          <span className="text-xl font-bold text-white tracking-widest uppercase font-mono">
            QAP HUB
          </span>
        </Link>
      </nav>
    </header>
  );
};
