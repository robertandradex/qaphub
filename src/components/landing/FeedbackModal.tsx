import { useState } from "react";
import { MessageSquare, CheckCircle2, AlertTriangle, X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

// ─── Constants ────────────────────────────────────────────────────────────────

const FORMSPREE_URL = "https://formspree.io/f/xgorjlbe";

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
    className="block text-xs font-semibold tracking-widest text-slate-400 uppercase mb-1.5"
  >
    {children}
    {optional && (
      <span className="ml-1.5 normal-case tracking-normal text-slate-600 font-normal">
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
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(false);

  const resetForm = () => {
    setReportType("");
    setMessage("");
    setContact("");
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
    setIsSubmitting(true);
    setError(false);

    const formData = new FormData(e.target as HTMLFormElement);
    const data = Object.fromEntries(formData);

    try {
      const response = await fetch(FORMSPREE_URL, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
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
          border border-white/10 hover:border-white/25
          text-slate-400 hover:text-slate-200
          shadow-lg shadow-black/50
          transition-all duration-300
          hover:scale-110 active:scale-95
          group
        "
      >
        <MessageSquare className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" />
        {/* Pulse ring */}
        <span className="absolute inset-0 rounded-full border border-white/10 animate-ping opacity-30 pointer-events-none" />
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
                <MessageSquare className="w-4 h-4 text-slate-300" />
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
                  <CheckCircle2 className="w-7 h-7 text-emerald-400" />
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
                    bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20
                    text-slate-300 hover:text-white transition-all duration-200
                  "
                >
                  Fechar
                </button>
              </div>
            ) : (
              /* ── Form ──────────────────────────────────────────────── */
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                {/* Tipo de Reporte */}
                <div>
                  <FieldLabel htmlFor="reportType">Tipo de Reporte</FieldLabel>
                  <div className="flex gap-2 flex-wrap">
                    {REPORT_TYPES.map((type) => (
                      <label
                        key={type}
                        className={`
                          flex items-center gap-1.5 px-3 py-1.5 rounded-lg cursor-pointer
                          border text-xs font-medium transition-all duration-150 select-none
                          ${
                            reportType === type
                              ? "bg-white/10 border-white/25 text-white"
                              : "bg-white/[0.03] border-white/[0.08] text-slate-400 hover:border-white/15 hover:text-slate-300"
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
                </div>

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
                      border border-white/[0.08] focus:border-white/20
                      text-sm text-slate-200 placeholder:text-slate-600
                      px-3 py-2.5 outline-none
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
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    className="
                      w-full rounded-lg
                      bg-white/[0.04] hover:bg-white/[0.06] focus:bg-white/[0.06]
                      border border-white/[0.08] focus:border-white/20
                      text-sm text-slate-200 placeholder:text-slate-600
                      px-3 py-2.5 outline-none
                      transition-all duration-200
                    "
                  />
                </div>

                {/* Error Banner */}
                {error && (
                  <div className="flex items-center gap-2 px-3 py-2.5 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-xs">
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                    <span>Falha no envio. Tente novamente.</span>
                    <button
                      type="button"
                      onClick={() => setError(false)}
                      className="ml-auto opacity-60 hover:opacity-100"
                      aria-label="Fechar aviso de erro"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="
                    w-full py-2.5 rounded-lg
                    text-xs font-bold tracking-widest uppercase
                    bg-white/8 hover:bg-white/12
                    border border-white/10 hover:border-white/25
                    text-slate-200 hover:text-white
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
