import { ArrowRight } from "lucide-react"

interface Props {
  serviceDefault?: string
  dark?: boolean
}

const SERVICES_OPTIONS = [
  "Hypotéka (nová / refinancování)",
  "Energie (elektřina, plyn, solár)",
  "Pojištění",
  "Dotace (Nová zelená úsporám, OPŽP…)",
  "Vorwerk / Thermomix a Kobold",
  "Komplexní audit výdajů",
]

export default function ContactForm({ serviceDefault, dark = false }: Props) {
  const bg = dark ? "bg-white/5 border-white/10" : "bg-white border-border"
  const inputBg = dark
    ? "bg-white/10 border-white/20 text-white placeholder:text-white/40 focus:border-white/50"
    : "bg-background border-border text-foreground placeholder:text-muted-foreground focus:border-accent"
  const labelColor = dark ? "text-white/50" : "text-foreground/50"
  const selectTextColor = dark ? "text-white" : "text-foreground"

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className={`rounded-3xl p-8 border ${bg}`}
    >
      <h3
        className={`font-semibold text-xl mb-6 ${
          dark ? "text-white" : "text-foreground"
        }`}
      >
        Napište mi — odpovím do 24 hodin
      </h3>
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label
              className={`block text-xs font-medium uppercase tracking-wider mb-2 ${labelColor}`}
            >
              Jméno
            </label>
            <input
              type="text"
              placeholder="Vaše jméno"
              className={`w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent/30 transition-colors ${inputBg}`}
            />
          </div>
          <div>
            <label
              className={`block text-xs font-medium uppercase tracking-wider mb-2 ${labelColor}`}
            >
              Telefon
            </label>
            <input
              type="tel"
              placeholder="+420 xxx xxx xxx"
              className={`w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent/30 transition-colors ${inputBg}`}
            />
          </div>
        </div>
        <div>
          <label
            className={`block text-xs font-medium uppercase tracking-wider mb-2 ${labelColor}`}
          >
            E-mail
          </label>
          <input
            type="email"
            placeholder="vas@email.cz"
            className={`w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent/30 transition-colors ${inputBg}`}
          />
        </div>
        <div>
          <label
            className={`block text-xs font-medium uppercase tracking-wider mb-2 ${labelColor}`}
          >
            Zájem o
          </label>
          <select
            defaultValue={serviceDefault || ""}
            className={`w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent/30 transition-colors ${inputBg} ${selectTextColor}`}
          >
            <option value="">Vyberte službu…</option>
            {SERVICES_OPTIONS.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </div>
        <div>
          <label
            className={`block text-xs font-medium uppercase tracking-wider mb-2 ${labelColor}`}
          >
            Zpráva (nepovinné)
          </label>
          <textarea
            rows={3}
            placeholder="Krátce popište vaši situaci…"
            className={`w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent/30 transition-colors resize-none ${inputBg}`}
          />
        </div>
        <button
          type="submit"
          className="w-full bg-accent text-white py-3.5 rounded-xl font-semibold text-sm hover:bg-accent/90 transition-colors flex items-center justify-center gap-2"
        >
          Odeslat — konzultace zdarma <ArrowRight size={16} />
        </button>
        <p
          className={`text-center text-xs ${
            dark ? "text-white/40" : "text-muted-foreground"
          }`}
        >
          Přijedu za vámi. Bez závazků.
        </p>
      </div>
    </form>
  )
}
