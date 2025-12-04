import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { Wifi, Battery, Signal, Menu, Mic, Copy, MessageCircle, Check } from "lucide-react";

type Scene = "home" | "deltaAzul" | "recording" | "response" | "rap";

const DemoAnimation = () => {
  const [scene, setScene] = useState<Scene>("home");
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [showCursor, setShowCursor] = useState(false);
  const [typedText, setTypedText] = useState("");
  const [showCopied, setShowCopied] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [rapText, setRapText] = useState("");
  const [showSaved, setShowSaved] = useState(false);

  const fullResponse = "A guarnição da RP [prefixo], em patrulhamento na região conhecida como Taubaté, Recanto das Emas, visualizou um indivíduo que, ao perceber a aproximação da viatura, lançou ao solo uma sacola e adentrou rapidamente em sua residência...";

  useEffect(() => {
    const runAnimation = async () => {
      // Reset states
      setScrollY(0);
      setRapText("");
      setShowSaved(false);
      
      // Cena A: Home
      setScene("home");
      await delay(2000);
      
      // Move cursor para ChatGPT e clica
      setShowCursor(true);
      await animateCursor(170, 200);
      await delay(500);
      setShowCursor(false);
      
      // Cena B: Delta Azul
      setScene("deltaAzul");
      await delay(2000);
      
      // Clica no microfone
      setShowCursor(true);
      await animateCursor(170, 580);
      await delay(500);
      setShowCursor(false);
      
      // Cena C: Recording
      setScene("recording");
      await delay(3000);
      
      // Cena D: Response
      setScene("response");
      setTypedText("");
      await typeText(fullResponse, 30);
      await delay(1000);
      
      // Clica em copiar
      setShowCursor(true);
      await animateCursor(170, 500);
      await delay(300);
      setShowCopied(true);
      await delay(800);
      setShowCopied(false);
      setShowCursor(false);
      
      // Cena E: RAP (Sistema Policial)
      setScene("rap");
      await delay(1500);
      
      // Scroll down
      for (let i = 0; i <= 250; i += 10) {
        setScrollY(i);
        await delay(30);
      }
      await delay(500);
      
      // Clica no campo
      setShowCursor(true);
      await animateCursor(170, 400);
      await delay(300);
      setShowCursor(false);
      
      // Texto aparece
      setRapText(fullResponse);
      await delay(1000);
      
      // Clica em salvar
      setShowCursor(true);
      await animateCursor(270, 550);
      await delay(300);
      setShowSaved(true);
      await delay(1500);
      setShowCursor(false);
      
      await delay(1500);
      
      // Loop
      runAnimation();
    };

    runAnimation();
  }, []);

  const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

  const animateCursor = async (x: number, y: number) => {
    setCursorPos({ x, y });
    await delay(800);
  };

  const typeText = async (text: string, speed: number) => {
    for (let i = 0; i <= text.length; i++) {
      setTypedText(text.slice(0, i));
      await delay(speed);
    }
  };

  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary via-yellow-400 to-primary bg-clip-text text-transparent">
            Veja em Ação
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Simples, rápido e profissional. Do atendimento à redação em segundos.
          </p>
        </motion.div>

        <div className="flex justify-center">
          <div className="relative">
            {/* Smartphone Container */}
            <div className="relative w-[340px] h-[680px] bg-black rounded-[2.5rem] border-8 border-gray-900 shadow-2xl overflow-hidden">
              {/* Status Bar */}
              <div className="absolute top-0 left-0 right-0 h-8 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-between px-6 text-white text-xs">
                <span>9:41</span>
                <div className="flex gap-1 items-center">
                  <Signal className="w-3 h-3" />
                  <Wifi className="w-3 h-3" />
                  <Battery className="w-3 h-3" />
                </div>
              </div>

              {/* Screen Content */}
              <div className="absolute inset-0 pt-8">
                <AnimatePresence mode="wait">
                  {/* Cena A: Home */}
                  {scene === "home" && (
                    <motion.div
                      key="home"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="w-full h-full bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900 p-8"
                    >
                      <div className="grid grid-cols-4 gap-6 pt-20">
                        {[...Array(12)].map((_, i) => (
                          <div key={i} className="flex flex-col items-center gap-2">
                            <div className="w-14 h-14 bg-white/10 rounded-2xl" />
                            <div className="w-10 h-2 bg-white/20 rounded" />
                          </div>
                        ))}
                        {/* ChatGPT Icon */}
                        <div className="flex flex-col items-center gap-2">
                          <div className="w-14 h-14 bg-black rounded-2xl flex items-center justify-center border-2 border-white/20">
                            <MessageCircle className="w-8 h-8 text-white" />
                          </div>
                          <div className="text-[10px] text-white">ChatGPT</div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* Cena B: Delta Azul */}
                  {scene === "deltaAzul" && (
                    <motion.div
                      key="deltaAzul"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="w-full h-full bg-black flex flex-col"
                    >
                      {/* Header */}
                      <div className="h-14 border-b border-white/10 flex items-center px-4">
                        <Menu className="w-6 h-6 text-white" />
                        <span className="flex-1 text-center text-white font-semibold">Delta Azul</span>
                        <div className="w-6" />
                      </div>

                      {/* Avatar Section */}
                      <div className="flex-1 flex flex-col items-center justify-center px-6">
                        <div className="w-32 h-32 rounded-full bg-[#F5A524] flex items-center justify-center mb-4 shadow-lg">
                          <div className="text-6xl">🕵️</div>
                        </div>
                        <h3 className="text-white text-xl font-bold mb-2">Delta Azul</h3>
                        <p className="text-gray-400 text-sm text-center">
                          Modelo de IA para pesquisa em redação técnica policial
                        </p>
                      </div>

                      {/* Footer */}
                      <div className="p-4 border-t border-white/10">
                        <div className="flex items-center gap-2">
                          <input
                            type="text"
                            placeholder="Mensagem Delta Azul"
                            className="flex-1 bg-gray-900 text-white rounded-full px-4 py-2 text-sm"
                            readOnly
                          />
                          <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                            <Mic className="w-5 h-5 text-black" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* Cena C: Recording */}
                  {scene === "recording" && (
                    <motion.div
                      key="recording"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="w-full h-full bg-black flex flex-col"
                    >
                      <div className="h-14 border-b border-white/10 flex items-center px-4">
                        <span className="flex-1 text-center text-white font-semibold">Delta Azul</span>
                      </div>

                      <div className="flex-1 flex flex-col items-center justify-center px-6">
                        {/* Sound Waves */}
                        <div className="flex gap-1 items-end h-20 mb-8">
                          {[...Array(20)].map((_, i) => (
                            <motion.div
                              key={i}
                              className="w-1 bg-gradient-to-t from-primary to-yellow-400 rounded-full"
                              animate={{
                                height: [10, 60, 10],
                              }}
                              transition={{
                                duration: 0.8,
                                repeat: Infinity,
                                delay: i * 0.05,
                              }}
                            />
                          ))}
                        </div>

                        {/* User Speech Bubble */}
                        <div className="bg-gray-900 rounded-2xl p-4 max-w-[280px]">
                          <p className="text-white text-sm leading-relaxed">
                            "Me ajuda com uma ocorrência. A gente tava patrulhando no Taubaté, no Recanto das Emas, aí o cara jogou uma sacola no chão e entrou em casa..."
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* Cena D: Response */}
                  {scene === "response" && (
                    <motion.div
                      key="response"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="w-full h-full bg-black flex flex-col overflow-hidden"
                    >
                      <div className="h-14 border-b border-white/10 flex items-center px-4">
                        <span className="flex-1 text-center text-white font-semibold">Delta Azul</span>
                      </div>

                      <div className="flex-1 overflow-y-auto p-4 space-y-4">
                        {/* User Message */}
                        <div className="flex justify-end">
                          <div className="bg-blue-600 rounded-2xl rounded-tr-sm p-3 max-w-[240px]">
                            <p className="text-white text-xs">
                              Me ajuda com uma ocorrência. Tava patrulhando...
                            </p>
                          </div>
                        </div>

                        {/* AI Response */}
                        <div className="flex gap-2">
                          <div className="w-8 h-8 rounded-full bg-[#F5A524] flex items-center justify-center text-lg flex-shrink-0">
                            🕵️
                          </div>
                          <div className="flex-1">
                            <div className="bg-gray-900 rounded-2xl rounded-tl-sm p-3">
                              <p className="text-white text-xs leading-relaxed">
                                {typedText}
                              </p>
                            </div>
                            {typedText === fullResponse && (
                              <motion.button
                                initial={{ opacity: 0, y: -5 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="mt-2 flex items-center gap-1 text-xs text-gray-400 hover:text-white"
                              >
                                <Copy className="w-3 h-3" />
                                Copiar
                              </motion.button>
                            )}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* Cena E: RAP (Sistema Policial) */}
                  {scene === "rap" && (
                    <motion.div
                      key="rap"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="w-full h-full bg-gray-100 flex flex-col overflow-hidden"
                    >
                      {/* Header */}
                      <div className="h-14 bg-blue-900 flex items-center justify-center gap-2 px-4 flex-shrink-0">
                        <div className="w-8 h-8 rounded-full bg-yellow-400 flex items-center justify-center text-xs font-bold">
                          PM
                        </div>
                        <span className="text-white font-bold text-lg">RAP</span>
                      </div>

                      {/* Form Content (Scrollable) */}
                      <div className="flex-1 overflow-hidden relative">
                        <motion.div
                          className="absolute inset-0 overflow-y-auto"
                          animate={{ y: -scrollY }}
                          transition={{ duration: 0.3 }}
                        >
                          <div className="p-4 space-y-4">
                            {/* Top Fields */}
                            <div className="bg-white rounded p-3 space-y-2">
                              <div>
                                <label className="text-xs text-gray-600">Tipo de Atendimento</label>
                                <div className="mt-1 text-sm text-gray-800">Ocorrência Policial</div>
                              </div>
                              <div>
                                <label className="text-xs text-gray-600">Endereço</label>
                                <div className="mt-1 text-sm text-gray-800">Taubaté, Recanto das Emas</div>
                              </div>
                            </div>

                            {/* Spacer fields */}
                            <div className="bg-white rounded p-3">
                              <label className="text-xs text-gray-600">Data/Hora</label>
                              <div className="mt-1 text-sm text-gray-800">26/11/2025 - 14:30</div>
                            </div>

                            <div className="bg-white rounded p-3">
                              <label className="text-xs text-gray-600">Viatura</label>
                              <div className="mt-1 text-sm text-gray-800">RP-1234</div>
                            </div>

                            {/* Main Field - Histórico Policial */}
                            <div className="bg-white rounded p-3">
                              <label className="text-xs text-gray-600 font-semibold mb-2 block">
                                Histórico Policial
                              </label>
                              <textarea
                                className="w-full h-40 p-2 text-xs text-gray-800 border border-gray-300 rounded resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
                                value={rapText}
                                readOnly
                                placeholder="Descreva os fatos..."
                              />
                            </div>

                            {/* Save Button */}
                            <div className="flex justify-end pt-2 pb-4">
                              <button className="bg-blue-900 text-white px-6 py-2 rounded font-semibold text-sm flex items-center gap-2">
                                {showSaved ? (
                                  <>
                                    <Check className="w-4 h-4" />
                                    Salvo
                                  </>
                                ) : (
                                  'Salvar'
                                )}
                              </button>
                            </div>
                          </div>
                        </motion.div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Cursor */}
              {showCursor && (
                <motion.div
                  className="absolute w-12 h-12 rounded-full bg-white/30 border-2 border-white/60 pointer-events-none z-50"
                  animate={{
                    x: cursorPos.x - 24,
                    y: cursorPos.y - 24,
                  }}
                  transition={{ duration: 0.8, ease: "easeInOut" }}
                />
              )}

              {/* Toast Copied */}
              <AnimatePresence>
                {showCopied && (
                  <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 50 }}
                    className="absolute bottom-20 left-1/2 -translate-x-1/2 bg-gray-900 text-white px-4 py-2 rounded-full text-sm z-50"
                  >
                    ✓ Copiado!
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DemoAnimation;