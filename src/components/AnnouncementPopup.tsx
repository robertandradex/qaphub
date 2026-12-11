import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { AlertCircle } from 'lucide-react';

export const AnnouncementPopup = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    try {
      const stored = localStorage.getItem('qaphub_announcement');
      const closed = sessionStorage.getItem('qaphub_announcement_closed');
      
      if (stored && !closed) {
        const data = JSON.parse(stored);
        if (data.active && data.message) {
          setMessage(data.message);
          setIsVisible(true);
        }
      }
    } catch (e) {
      console.error('Error parsing popup data', e);
    }
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    sessionStorage.setItem('qaphub_announcement_closed', 'true');
  };

  useEffect(() => {
    if (!isVisible) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="announcement-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-in fade-in zoom-in-95 duration-300"
    >
      <div className="relative w-full max-w-md bg-[#0a0a0a] border border-cyan-500/30 rounded-2xl shadow-[0_0_40px_rgba(6,182,212,0.15)] overflow-hidden">
        {/* Top border highlight */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-600 via-blue-500 to-cyan-600" aria-hidden="true"></div>
        
        <div className="p-6 sm:p-8">
          <div className="flex flex-col items-center text-center gap-4 mb-6">
            <div className="flex items-center justify-center w-16 h-16 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.2)]">
              <AlertCircle size={32} aria-hidden="true" />
            </div>
            <h2 id="announcement-title" className="text-xl sm:text-2xl font-bold text-white tracking-widest uppercase glow-text">
              Aviso da Operação
            </h2>
          </div>
          
          <div className="mb-8 max-h-[50vh] overflow-y-auto px-2 custom-scrollbar">
            <p className="text-slate-300 text-center whitespace-pre-wrap leading-relaxed">
              {message}
            </p>
          </div>
          
          <div className="flex justify-center">
            <Button 
              type="button"
              onClick={handleClose}
              className="w-full bg-[#0a0a0a] border-2 border-cyan-600 hover:bg-cyan-600/10 text-cyan-400 hover:text-cyan-300 font-bold py-6 rounded-xl transition-all uppercase tracking-widest active:scale-95"
            >
              Ciente
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
