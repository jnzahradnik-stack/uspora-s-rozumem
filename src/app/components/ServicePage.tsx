import { Link } from "react-router";
import { Phone, ArrowRight, ChevronDown, ChevronUp, CheckCircle, Star } from "lucide-react";
import { useState } from "react";

// ── shared sub-components ──────────────────────────────────────────────────

export function FAQAccordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="space-y-2">
      {items.map((item, i) => (
        <div key={i} className="border border-border rounded-2xl overflow-hidden bg-white">
          <button
            onClick={() => setOpen(open === i ? null : i)}
            className="w-full flex items-center justify-between px-6 py-4 text-left font-medium text-foreground hover:bg-muted/40 transition-colors"
          >
            <span className="pr-4 text-sm md:text-base">{item.q}</span>
            {open === i
              ? <ChevronUp size={17} className="shrink-0 text-accent" />
              : <ChevronDown size={17} className="shrink-0 text-muted-foreground" />}
          </button>
          {open === i && (
            <div className="px-6 pb-5 pt-3 text-muted-foreground text-sm leading-relaxed border-t border-border">
              {item.a}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export function StatsStrip({ stats }: { stats: { value: string; label: string; sub?: string }[] }) {
  return (
    <section className="bg-background border-b border-border py-10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-0 divide-x divide-border">
          {stats.map((s, i) => (
            <div key={i} className="text-center px-6 first:pl-0 last:pr-0">
              <div className="text-2xl md:text-3xl font-bold text-foreground mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>
                {s.value}
              </div>
              <div className="text-xs font-semibold text-foreground/80 mb-0.5">{s.label}</div>
              {s.sub && <div className="text-xs text-muted-foreground leading-tight">{s.sub}</div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function QuoteStrip({ quote, attribution }: { quote: string; attribution: string }) {
  return (
    <section className="py-16" style={{ backgroundColor: "#e4f0ea" }}>
      <div className="max-w-3xl mx-auto px-6 text-center">
        <p className="text-foreground text-xl md:text-2xl font-medium leading-relaxed mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
          &ldquo;{quote}&rdquo;
        </p>
        <p className="text-muted-foreground text-sm">— {attribution}</p>
      </div>
    </section>
  );
}

export function ProcessSection({
  label = "POSTUP",
  title,
  steps,
}: {
  label?: string;
  title: string;
  steps: { title: string; text: string }[];
}) {
  return (
    <section className="bg-[#14233a] py-16 md:py-20">
      <div className="max-w-6xl mx-auto px-6">
        <span className="inline-block text-white/40 text-xs font-semibold tracking-widest uppercase mb-4">{label}</span>
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-12" style={{ fontFamily: "'Playfair Display', serif" }}>
          {title}
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <div key={i}>
              <div className="w-9 h-9 rounded-full border-2 border-white/30 flex items-center justify-center text-white/60 text-sm font-semibold mb-4">
                {i + 1}
              </div>
              <h3 className="font-semibold text-white mb-2 text-sm">{step.title}</h3>
              <p className="text-white/60 text-sm leading-relaxed">{step.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TestimonialSection({
  quote,
  name,
  detail,
}: {
  quote: string;
  name: string;
  detail: string;
}) {
  return (
    <section className="py-16" style={{ backgroundColor: "#e4f0ea" }}>
      <div className="max-w-2xl mx-auto px-6 text-center">
        <div className="flex justify-center gap-1 mb-5">
          {[...Array(5)].map((_, i) => <Star key={i} size={16} className="fill-amber-400 text-amber-400" />)}
        </div>
        <p className="text-foreground text-lg md:text-xl leading-relaxed mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
          &ldquo;{quote}&rdquo;
        </p>
        <p className="font-semibold text-foreground text-sm">{name}</p>
        <p className="text-muted-foreground text-xs mt-1">{detail}</p>
      </div>
    </section>
  );
}

export function ContactSection({
  title,
  text,
  placeholder = "Napište nám — rádi poradíme.",
  serviceDefault = "",
}: {
  title: string;
  text: string;
  placeholder?: string;
  serviceDefault?: string;
}) {
  return (
    <section className="py-16 md:py-20 bg-background">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
              {title}
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8">{text}</p>
            <div className="space-y-3">
              <a href="tel:+420606688288" className="flex items-center gap-2 text-foreground/80 hover:text-accent transition-colors text-sm">
                <Phone size={14} className="text-accent" /> +420 606 688 288
              </a>
              <a href="mailto:info@usporasrozumem.cz" className="flex items-center gap-2 text-foreground/80 hover:text-accent transition-colors text-sm">
                <span className="text-accent text-xs">✉</span> info@usporasrozumem.cz
              </a>
            </div>
          </div>
          <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-foreground/60 mb-1.5">Jméno *</label>
                <input type="text" placeholder="Jana Nováková" className="w-full bg-white border border-border rounded-xl px-4 py-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-colors" />
              </div>
              <div>
                <label className="block text-xs font-medium text-foreground/60 mb-1.5">Telefon</label>
                <input type="tel" placeholder="+420 777 888 999" className="w-full bg-white border border-border rounded-xl px-4 py-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-colors" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-foreground/60 mb-1.5">E-mail *</label>
              <input type="email" placeholder="jana@email.cz" className="w-full bg-white border border-border rounded-xl px-4 py-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-colors" />
            </div>
            <div>
              <label className="block text-xs font-medium text-foreground/60 mb-1.5">Vaše situace</label>
              <textarea rows={4} placeholder={placeholder} className="w-full bg-white border border-border rounded-xl px-4 py-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-colors resize-none" />
            </div>
            <button type="submit" className="w-full bg-accent text-white py-3.5 rounded-xl font-semibold text-sm hover:bg-accent/90 transition-colors flex items-center justify-center gap-2">
              Odeslat zprávu <ArrowRight size={15} />
            </button>
            <p className="text-center text-xs text-muted-foreground">Souhlasíte se zpracováním osobních údajů dle GDPR.</p>
          </form>
        </div>
      </div>
    </section>
  );
}

// ── Hero ────────────────────────────────────────────────────────────────────

interface HeroProps {
  category: string;
  line1: string;
  italic: string;
  subtitle: string;
  heroImage?: string;
  heroImageAlt?: string;
  ctaLabel?: string;
}

export function ServiceHero({ category, line1, italic, subtitle, heroImage, heroImageAlt, ctaLabel = "Konzultace zdarma" }: HeroProps) {
  const scrollToContact = () => document.querySelector("#kontakt")?.scrollIntoView({ behavior: "smooth" });
  return (
    <section className="relative bg-[#14233a] pt-16 overflow-hidden">
      {heroImage && (
        <>
          <img src={heroImage} alt={heroImageAlt || ""} className="absolute inset-0 w-full h-full object-cover opacity-15" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#14233a]/80 to-[#14233a]" />
        </>
      )}
      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-12 pb-16">
        <Link to="/" className="inline-flex items-center gap-1.5 text-white/40 text-sm mb-8 hover:text-white/70 transition-colors">
          ← Zpět na hlavní stránku
        </Link>
        <div className="max-w-2xl">
          <span className="inline-block text-white/40 text-xs font-semibold tracking-widest uppercase mb-5">{category}</span>
          <h1 className="font-bold text-white text-4xl md:text-6xl leading-tight mb-5" style={{ fontFamily: "'Playfair Display', serif", lineHeight: "1.1" }}>
            {line1}<br />
            <em className="not-italic" style={{ color: "#a8d5b8" }}>{italic}</em>
          </h1>
          <p className="text-white/70 text-lg leading-relaxed mb-8 max-w-xl">{subtitle}</p>
          <div className="flex flex-wrap gap-4">
            <button onClick={scrollToContact} className="flex items-center gap-2 bg-accent text-white px-7 py-3.5 rounded-full font-semibold text-sm hover:bg-accent/90 transition-colors whitespace-nowrap">
              {ctaLabel} <ArrowRight size={15} />
            </button>
            <a href="tel:+420606688288" className="flex items-center gap-2 border border-white/30 text-white px-7 py-3.5 rounded-full font-medium text-sm hover:bg-white/10 transition-colors whitespace-nowrap">
              <Phone size={14} /> Zavolejte mi
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
