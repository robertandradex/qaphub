import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { MessageSquare, CheckCircle2, AlertTriangle, X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

// ─── Constants ────────────────────────────────────────────────────────────────

const FORMSPREE_URL = "https://formspree.io/f/xgorjlbe";
export const OPEN_FEEDBACK_EVENT = "qaphub-open-feedback";

export const openFeedbackModal = () => {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event(OPEN_FEEDBACK_EVENT));
};

const REPORT_TYPES = ["Sugestão", "Bug/Erro", "Outro"] as const;
type ReportType = (typeof REPORT_TYPES)[number];

// ─── Sub-components ───────────────────────────────────────────────────────────

const FieldLabel = ({
  htmlFor,
  children,
  optional,
}: {
  htmlFor: string;
  children: React.ReactNode;
  optional?: boolean;
}) => (
  <label
    htmlFor={htmlFor}
    className="block text-xs font-semibold tracking-widest text-slate-300 uppercase mb-1.5"
  >
    {children}
    {optional && (
      <span className="ml-1.5 normal-case tracking-normal text-slate-400 font-normal">
        (Opcional)
      </span>
    )}
  </label>
);

// ─── Main Component ───────────────────────────────────────────────────────────

export const FeedbackModal = () => {
  const [open, setOpen] = useState(false);
  const [reportType, setReportType] = useState<ReportType | "">("");
  const [message, setMessage] = useState("");
  const [contact, setContact] = useState("");
  const [consentAccepted, setConsentAccepted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    const handleOpen = () => setOpen(true);
    window.addEventListener(OPEN_FEEDBACK_EVENT, handleOpen);
    return () => window.removeEventListener(OPEN_FEEDBACK_EVENT, handleOpen);
  }, []);

  const resetForm = () => {
    setReportType("");
    setMessage("");
    setContact("");
    setConsentAccepted(false);
    setSuccess(false);
    setError(false);
    setIsSubmitting(false);
  };

  const handleOpenChange = (val: boolean) => {
    setOpen(val);
    if (!val) resetForm();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reportType || !message.trim() || !consentAccepted) return;

    setIsSubmitting(true);
    setError(false);

    // Minimização de dados: envia apenas o tipo, a mensagem e contato opcional se preenchido
    const payload: Record<string, string> = {
      tipo: reportType,
      mensagem: message.trim(),
    };
    if (contact.trim()) {
      payload.contato = contact.trim();
    }

    try {
      const response = await fetch(FORMSPREE_URL, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        setSuccess(true);
      } else {
        setError(true);
      }
    } catch {
      setError(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* ── Floating Trigger Button ────────────────────────────────────── */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Abrir Central de Reportes"
        className="
          fixed bottom-6 right-6 z-50
          w-12 h-12 rounded-full
          flex items-center justify-center
          bg-[#0f0f0f] hover:bg-[#1a1a1a]
          border border-white/15 hover:border-white/30
          text-slate-300 hover:text-white
          shadow-lg shadow-black/50
          transition-all duration-300
          hover:scale-110 active:scale-95
          group
        "
      >
        <MessageSquare className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" aria-hidden="true" />
        {/* Pulse ring */}
        <span className="absolute inset-0 rounded-full border border-white/10 animate-ping opacity-30 pointer-events-none" aria-hidden="true" />
      </button>

      {/* ── Dialog ────────────────────────────────────────────────────── */}
      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogContent
          className="
            max-w-sm w-[calc(100vw-2rem)]
            bg-[#0d0d0d] border border-white/10
            shadow-2xl shadow-black/70
            rounded-2xl p-0 gap-0 overflow-hidden
          "
        >
          {/* Header */}
          <DialogHeader className="px-5 pt-5 pb-4 border-b border-white/[0.08]">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-white/5 border border-white/10">
                <MessageSquare className="w-4 h-4 text-slate-300" aria-hidden="true" />
              </div>
              <DialogTitle className="text-base font-bold text-slate-100 tracking-wide">
                Central de Reportes
              </DialogTitle>
            </div>
          </DialogHeader>

          {/* Body */}
          <div className="px-5 py-5">
            {/* ── Success State ─────────────────────────────────────── */}
            {success ? (
              <div className="flex flex-col items-center gap-4 py-4 text-center">
                <div className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                  <CheckCircle2 className="w-7 h-7 text-emerald-400" aria-hidden="true" />
                </div>
                <p className="text-sm text-slate-300 leading-relaxed max-w-[240px]">
                  Mensagem enviada com sucesso. Obrigado por ajudar a melhorar o
                  sistema!
                </p>
                <button
                  type="button"
                  onClick={() => handleOpenChange(false)}
                  className="
                    mt-1 px-5 py-2 rounded-lg text-xs font-semibold tracking-widest uppercase
                    bg-white/5 hover:bg-white/10 border border-white/15 hover:border-white/25
                    text-slate-200 hover:text-white transition-all duration-200
                  "
                >
                  Fechar
                </button>
              </div>
            ) : (
              /* ── Form ──────────────────────────────────────────────── */
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                {/* Tipo de Reporte */}
                <fieldset>
                  <legend className="block text-xs font-semibold tracking-widest text-slate-300 uppercase mb-1.5">
                    Tipo de Reporte
                  </legend>
                  <div className="flex gap-2 flex-wrap">
                    {REPORT_TYPES.map((type) => (
                      <label
                        key={type}
                        className={`
                          flex items-center gap-1.5 px-3 py-1.5 rounded-lg cursor-pointer
                          border text-xs font-medium transition-all duration-150 select-none
                          focus-within:ring-2 focus-within:ring-cyan-400
                          ${
                            reportType === type
                              ? "bg-white/15 border-white/30 text-white"
                              : "bg-white/[0.03] border-white/[0.12] text-slate-300 hover:border-white/25 hover:text-white"
                          }
                        `}
                      >
                        <input
                          type="radio"
                          name="tipo"
                          value={type}
                          required
                          className="sr-only"
                          checked={reportType === type}
                          onChange={() => setReportType(type)}
                        />
                        {type}
                      </label>
                    ))}
                  </div>
                </fieldset>

                {/* Mensagem */}
                <div>
                  <FieldLabel htmlFor="mensagem">Mensagem</FieldLabel>
                  <textarea
                    id="mensagem"
                    name="mensagem"
                    required
                    rows={4}
                    placeholder="Descreva o que aconteceu ou sua sugestão..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="
                      w-full resize-none rounded-lg
                      bg-white/[0.04] hover:bg-white/[0.06] focus:bg-white/[0.06]
                      border border-white/[0.12] focus:border-cyan-400
                      text-sm text-slate-100 placeholder:text-slate-400
                      px-3 py-2.5 outline-none focus:ring-2 focus:ring-cyan-400
                      transition-all duration-200
                      font-mono leading-relaxed
                    "
                  />
                </div>

                {/* Contato */}
                <div>
                  <FieldLabel htmlFor="contato" optional>
                    Contato
                  </FieldLabel>
                  <input
                    id="contato"
                    name="contato"
                    type="text"
                    placeholder="Seu e-mail ou telefone"
                    aria-describedby="contato-hint"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    className="
                      w-full rounded-lg
                      bg-white/[0.04] hover:bg-white/[0.06] focus:bg-white/[0.06]
                      border border-white/[0.12] focus:border-cyan-400
                      text-sm text-slate-100 placeholder:text-slate-400
                      px-3 py-2.5 outline-none focus:ring-2 focus:ring-cyan-400
                      transition-all duration-200
                    "
                  />
                  <p id="contato-hint" className="mt-1 text-[11px] text-slate-400 leading-snug">
                    Informe apenas se desejar retorno. Não envie dados pessoais sensíveis ou sigilosos.
                  </p>
                </div>

                {/* Consentimento LGPD */}
                <label
                  htmlFor="feedback-consent"
                  className="flex items-start gap-2.5 rounded-lg bg-white/[0.03] border border-white/10 p-2.5 cursor-pointer"
                >
                  <input
                    id="feedback-consent"
                    type="checkbox"
                    required
                    checked={consentAccepted}
                    onChange={(e) => setConsentAccepted(e.target.checked)}
                    className="mt-0.5 h-4 w-4 rounded border-white/30 bg-[#111] text-cyan-400 focus:ring-2 focus:ring-cyan-400 flex-shrink-0"
                  />
                  <span className="text-[11px] text-slate-300 leading-snug">
                    Concordo com o envio destes dados via Formspree para análise do relato, conforme a{" "}
                    <Link
                      to="/privacidade"
                      onClick={() => setOpen(false)}
                      className="text-cyan-300 underline underline-offset-2 hover:text-cyan-200"
                    >
                      Política de Privacidade
                    </Link>
                    .
                  </span>
                </label>

                {/* Error Banner */}
                {error && (
                  <div
                    role="alert"
                    className="flex items-center gap-2 px-3 py-2.5 rounded-lg bg-red-500/10 border border-red-500/20 text-red-300 text-xs"
                  >
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Falha no envio. Tente novamente.</span>
                    <button
                      type="button"
                      onClick={() => setError(false)}
                      className="ml-auto opacity-80 hover:opacity-100"
                      aria-label="Fechar aviso de erro"
                    >
                      <X className="w-3 h-3" aria-hidden="true" />
                    </button>
                  </div>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  disabled={isSubmitting || !consentAccepted || !reportType || !message.trim()}
                  className="
                    w-full py-2.5 rounded-lg
                    text-xs font-bold tracking-widest uppercase
                    bg-white/10 hover:bg-white/15
                    border border-white/15 hover:border-white/30
                    text-slate-100 hover:text-white
                    disabled:opacity-40 disabled:pointer-events-none
                    transition-all duration-200 active:scale-[0.98]
                  "
                >
                  {isSubmitting ? "Enviando..." : "Enviar Reporte"}
                </button>
              </form>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};
