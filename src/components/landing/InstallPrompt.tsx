import { useState, useEffect } from 'react';
import { X, Download, Share, PlusSquare, MoreVertical } from 'lucide-react';
import { Button } from "@/components/ui/button";

export const InstallPrompt = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isIOS, setIsIOS] = useState(false);

  useEffect(() => {
    const isClosed = localStorage.getItem('installPromptClosed');
    const isStandalone = window.matchMedia('(display-mode: standalone)').matches || (window.navigator as any).standalone;
    
    if (!isClosed && !isStandalone) {
      const isIPad = navigator.userAgent.match(/iPad/i) != null;
      const isIPhone = navigator.userAgent.match(/iPhone/i) != null;
      setIsIOS(isIPad || isIPhone);
      setIsVisible(true);
    }
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    localStorage.setItem('installPromptClosed', 'true');
  };

  if (!isVisible) return null;

  return (
    <div className="fixed top-16 left-0 right-0 z-40 bg-blue-900/95 text-blue-50 px-4 py-3 shadow-md backdrop-blur-md border-b border-blue-800 animate-fade-in">
      <div className="container mx-auto max-w-6xl flex items-center justify-between gap-3">
        
        {/* Ícone e Texto */}
        <div className="flex items-center gap-3 flex-1">
          <div className="bg-blue-800 p-2 rounded-full hidden sm:block">
            <Download className="h-5 w-5 text-blue-300" />
          </div>
          <div className="text-sm">
            <p className="font-bold">Instale o App para acesso rápido!</p>
            <p className="text-blue-200 leading-tight mt-0.5">
              {isIOS ? (
                <>
                  Toque em <Share className="h-3 w-3 inline mx-0.5" /> e depois em "Adicionar à Tela de Início" <PlusSquare className="h-3 w-3 inline mx-0.5" />
                </>
              ) : (
                <>
                  Toque no menu <MoreVertical className="h-3 w-3 inline mx-0.5" /> e escolha "Instalar aplicativo" ou "Adicionar à tela inicial"
                </>
              )}
            </p>
          </div>
        </div>

        {/* Botão Fechar */}
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={handleClose}
          className="text-blue-300 hover:text-white hover:bg-blue-800 shrink-0"
        >
          <X className="h-5 w-5" />
        </Button>
      </div>
    </div>
  );
};
