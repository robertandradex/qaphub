export const Navigation = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 h-16 flex items-center justify-center border-b border-white/5 bg-[#050505]/80 backdrop-blur-xl">
      <div className="flex items-center gap-2">
        {/* Ícone de status (ponto verde tático) */}
        <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)] animate-pulse"></div>
        <span className="text-xl font-bold text-white tracking-widest uppercase font-mono">
          QAP HUB
        </span>
      </div>
    </nav>
  );
};
