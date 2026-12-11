import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { ReactNode } from "react";

// ─── Contatos das Unidades ───────────────────────────────────────────────────

interface Contact {
  name: string;
  phone: string;
  phone2?: string;
}

const radioContacts: { area: Contact[]; specialized: Contact[] } = {
  area: [
    { name: "1º BPM - Asa Sul", phone: "556199693925" },
    { name: "3º BPM - Asa Norte", phone: "556196093709" },
    { name: "4º BPM - Guará", phone: "556182421233" },
    { name: "5º BPM - Lago Sul", phone: "556199709166" },
    { name: "6º BPM - Esplanada", phone: "556131900500" },
    { name: "7º BPM - Sudoeste/Cruzeiro", phone: "556191216891" },
    { name: "8º BPM - Ceilândia", phone: "556199689273" },
    { name: "9º BPM - Gama", phone: "556199689030" },
    { name: "10º BPM - Ceilândia", phone: "556199693150" },
    { name: "11º BPM - Samambaia", phone: "556199658526" },
    { name: "12º BPM - Judiciário", phone: "556182421622" },
    { name: "13º BPM - Sobradinho", phone: "556199179355" },
    { name: "14º BPM - Planaltina", phone: "556199689108" },
    { name: "15º BPM - Estrutural", phone: "556192010291" },
    { name: "16º BPM - Brazlândia", phone: "556193466894", phone2: "556199709174" },
    { name: "17º BPM - Águas Claras", phone: "556131900242" },
    { name: "19º BPM - Papuda", phone: "556199693762" },
    { name: "20º BPM - Paranoá", phone: "556199689256" },
    { name: "21º BPM - São Sebastião", phone: "556194273778" },
    { name: "24º BPM - Lago Norte/Varjão", phone: "556199693608" },
    { name: "25º BPM - Bandeirante", phone: "556199689280" },
    { name: "26º BPM - Santa Maria", phone: "556191353789" },
    { name: "27º BPM - Recanto das Emas", phone: "556199693186" },
    { name: "28º BPM - Riacho Fundo", phone: "556199692873" },
  ],
  specialized: [
    { name: "BAVOP - Helicóptero", phone: "556199692814" },
    { name: "BOPE", phone: "556199693833" },
    { name: "BPCHOQUE", phone: "556199688995" },
    { name: "BPCÃES", phone: "556199693008" },
    { name: "BPESC - Escolar", phone: "556199693802" },
    { name: "BPMA - Ambiental", phone: "556199688950" },
    { name: "BPRV - Rodovias", phone: "556199692972" },
    { name: "BP Rural", phone: "556199856080" },
    { name: "BPTRAN - Adjunto", phone: "556199693399" },
    { name: "BPTRAN - Perícia", phone: "556182130238" },
    { name: "ROTAM", phone: "556199693328" },
    { name: "RPMON", phone: "556199693297" },
  ],
};

// ─── WhatsApp SVG Icon ────────────────────────────────────────────────────────

const WhatsAppIcon = ({ size = 16 }: { size?: number }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    width={size}
    height={size}
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
  </svg>
);

// ─── WhatsApp Button ──────────────────────────────────────────────────────────

const WhatsAppButton = ({ phone, label }: { phone: string; label?: string }) => (
  <a
    href={`https://wa.me/${phone}`}
    target="_blank"
    rel="noopener noreferrer"
    className="
      inline-flex items-center gap-1.5
      px-2.5 py-1.5
      rounded-lg
      bg-[#25D366]/10 hover:bg-[#25D366]/20
      text-[#25D366] hover:text-[#1ebe5d]
      border border-[#25D366]/20 hover:border-[#25D366]/40
      text-xs font-medium
      transition-all duration-200
      active:scale-95
      select-none
      whitespace-nowrap
    "
    aria-label={`Abrir WhatsApp para ${label ?? phone}`}
  >
    <WhatsAppIcon size={14} />
    {label && <span>{label}</span>}
  </a>
);

// ─── Section Header ───────────────────────────────────────────────────────────

const SectionHeader = ({ children }: { children: ReactNode }) => (
  <div className="flex items-center gap-2 mb-3 mt-1">
    <div className="h-px flex-1 bg-white/10" />
    <span className="text-[10px] font-bold tracking-widest text-slate-400 uppercase px-2">
      {children}
    </span>
    <div className="h-px flex-1 bg-white/10" />
  </div>
);

// ─── Contact Row ──────────────────────────────────────────────────────────────

const ContactRow = ({ contact }: { contact: Contact }) => (
  <div className="
    flex items-center justify-between
    px-3 py-2.5
    rounded-lg
    bg-white/[0.03] hover:bg-white/[0.06]
    border border-white/[0.05]
    transition-colors duration-150
    gap-3
  ">
    <span className="text-sm text-slate-200 font-medium leading-snug flex-1 min-w-0 truncate">
      {contact.name}
    </span>
    <div className="flex items-center gap-1.5 shrink-0">
      <WhatsAppButton phone={contact.phone} label={contact.phone2 ? "Nº 1" : undefined} />
      {contact.phone2 && (
        <WhatsAppButton phone={contact.phone2} label="Nº 2" />
      )}
    </div>
  </div>
);

// ─── Trigger Button (exported for external use) ───────────────────────────────

export const RadioContactsTriggerButton = ({ onClick }: { onClick?: () => void }) => (
  <button
    type="button"
    onClick={onClick}
    className="
      relative group overflow-hidden
      h-auto min-h-[72px] w-full
      flex flex-col items-start justify-center
      px-5 py-3
      bg-[#0f0f0f] hover:bg-[#1a1a1a]
      border border-white/5 hover:border-white/20
      rounded-xl transition-all duration-300
      active:scale-[0.98]
      text-left
    "
  >
    {/* Glow accent */}
    <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-[#25D366]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
    <span className="font-bold text-sm text-slate-100 mb-1 tracking-wide group-hover:text-white transition-colors">
      Contatos RO
    </span>
    <span className="text-[10px] text-slate-400 font-mono leading-tight group-hover:text-slate-300">
      Telefones e WhatsApp das Unidades
    </span>
  </button>
);

// ─── Main Modal Component ─────────────────────────────────────────────────────

export const RadioContactsModal = () => (
  <Dialog>
    <DialogTrigger asChild>
      <RadioContactsTriggerButton />
    </DialogTrigger>

    <DialogContent
      className="
        max-w-md w-[calc(100vw-2rem)]
        bg-[#0d0d0d] border border-white/10
        shadow-2xl shadow-black/60
        rounded-2xl
        p-0 gap-0
        overflow-hidden
      "
    >
      {/* Header */}
      <DialogHeader className="px-5 pt-5 pb-4 border-b border-white/[0.08]">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-[#25D366]/10 border border-[#25D366]/20">
            <WhatsAppIcon size={16} />
          </div>
          <DialogTitle className="text-base font-bold text-slate-100 tracking-wide">
            Contatos Rádio Operadores
          </DialogTitle>
        </div>
      </DialogHeader>

      {/* Scrollable body */}
      <ScrollArea className="h-[65vh] max-h-[520px]">
        <div className="px-4 py-4 flex flex-col gap-1.5">
          {/* Batalhões de Área */}
          <SectionHeader>Batalhões de Área</SectionHeader>
          {radioContacts.area.map((contact) => (
            <ContactRow key={contact.name} contact={contact} />
          ))}

          {/* Especializados */}
          <div className="mt-4">
            <SectionHeader>Especializados</SectionHeader>
            {radioContacts.specialized.map((contact) => (
              <ContactRow key={contact.name} contact={contact} />
            ))}
          </div>
        </div>
      </ScrollArea>

      {/* Nota informativa */}
      <div className="px-4 py-2.5 border-t border-white/[0.08] bg-white/[0.02] text-center">
        <p className="text-[10px] text-slate-400 leading-snug">
          Canais funcionais de atendimento das unidades. Para solicitar atualização ou remoção, contate{" "}
          <a href="mailto:hubqap@gmail.com" className="text-cyan-300 underline underline-offset-2">
            hubqap@gmail.com
          </a>
          .
        </p>
      </div>
    </DialogContent>
  </Dialog>
);
