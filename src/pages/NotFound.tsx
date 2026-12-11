import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import { Navigation } from "@/components/landing/Navigation";
import { Footer } from "@/components/landing/Footer";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-[#050505] text-slate-200 font-sans flex flex-col">
      <Navigation />
      <main
        id="conteudo-principal"
        className="flex-1 flex flex-col items-center justify-center px-4 pt-24 pb-12 text-center"
      >
        <p className="text-xs font-mono uppercase tracking-widest text-cyan-400 mb-2">
          Erro 404
        </p>
        <h1 className="mb-3 text-3xl font-bold text-white tracking-wider uppercase">
          Página não encontrada
        </h1>
        <p className="mb-6 text-sm text-slate-300 max-w-md">
          O endereço solicitado não existe ou foi movido.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/30 text-cyan-300 font-semibold text-xs uppercase tracking-wider transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Voltar ao Painel
        </Link>
      </main>
      <Footer />
    </div>
  );
};

export default NotFound;
