import { Link } from "react-router";
import { CheckCircle, ArrowRight, ChevronDown, ChevronUp, Phone } from "lucide-react";
import { useState } from "react";
import ContactForm from "./ContactForm";

export interface ServiceStep {
  number: string;
  title: string;
  text: string;
}

export interface SavingExample {
  name: string;
  location: string;
  situation: string;
  result: string;
  amount: string;
}

export interface FAQItem {
  q: string;
  a: string;
}

export interface ServicePageProps {
  title: string;
  subtitle: string;
  heroImage: string;
  heroImageAlt: string;
  tagline: string;
  intro: string;
  forWhom: { title: string; text: string }[];
  problem: string;
  steps: ServiceStep[];
  savings: SavingExample[];
  faq: FAQItem[];
  serviceDefault: string;
  accentColor?: string;
}

function FAQAccordion({ items }: { items: FAQItem[] }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="space-y-3">
      {items.map((item, i) => (
        <div key={i} className="bg-white rounded-2xl border border-border overflow-hidden">
          <button
            onClick={() => setOpen(open === i ? null : i)}
            className="w-full flex items-center justify-between px-6 py-4 text-left text-foreground font-medium hover:bg-muted/50 transition-colors"
          >
            <span className="pr-4">{item.q}</span>
            {open === i ? <ChevronUp size={18} className="shrink-0 text-accent" /> : <ChevronDown size={18} className="shrink-0 text-muted-foreground" />}
          </button>
          {open === i && (
            <div className="px-6 pb-5 text-muted-foreground text-sm leading-relaxed border-t border-border pt-4">
              {item.a}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default function ServicePage({
  title, subtitle, heroImage, heroImageAlt, tagline, intro,
  forWhom, problem, steps, savings, faq, serviceDefault,
}: ServicePageProps) {
  return (
    <div>
      {/* ── HERO ── */}
      <section className="relative pt-16 min-h-[60vh] flex items-end overflow-hidden bg-[#14233a]">
        <img src={heroImage} alt={heroImageAlt} className="absolute inset-0 w-full h-full object-cover opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#14233a] via-[#14233a]/60 to-[#14233a]/20" />
        <div className="relative z-10 max-w-6xl mx-auto px-6 pb-16 pt-20">
          <Link to="/" className="inline-flex items-center gap-1.5 text-white/50 text-sm mb-6 hover:text-white/80 transition-colors">
            ← Zpět na úvod
          </Link>
          <div className="max-w-2xl">
            <span className="inline-block text-white/50 text-xs font-semibold tracking-widest uppercase mb-4 border border-white/20 px-3 py-1 rounded-full">
              {subtitle}
            </span>
            <h1 className="text-white text-4xl md:text-6xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
              {title}
            </h1>
            <p className="text-white/70 text-xl mb-8">{tagline}</p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#kontakt" onClick={(e) => { e.preventDefault(); document.querySelector("#kontakt")?.scrollIntoView({ behavior: "smooth" }); }}
                className="flex items-center justify-center gap-2 bg-accent text-white px-7 py-3.5 rounded-full font-semibold hover:bg-accent/90 transition-colors whitespace-nowrap">
                Konzultace zdarma <ArrowRight size={16} />
              </a>
              <a href="tel:+420606688288" className="flex items-center justify-center gap-2 border border-white/30 text-white px-7 py-3.5 rounded-full font-medium hover:bg-white/10 transition-colors whitespace-nowrap">
                <Phone size={15} /> 606 688 288
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── INTRO ── */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-3xl">
            <p className="text-foreground/80 text-xl leading-relaxed">{intro}</p>
          </div>
        </div>
      </section>

      {/* ── PRO KOHO ── */}
      <section className="py-16 bg-background">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-10" style={{ fontFamily: "'Playfair Display', serif" }}>
            Pro koho je tato služba?
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {forWhom.map((item, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 border border-border">
                <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center text-accent font-bold text-sm mb-4">{i + 1}</div>
                <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROBLEM ── */}
      <section className="py-16 bg-[#14233a]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-3xl">
            <span className="inline-block text-accent/80 text-xs font-semibold tracking-widest uppercase mb-4">Proč to řeším</span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
              Jaký problém řeší?
            </h2>
            <p className="text-white/70 text-lg leading-relaxed">{problem}</p>
          </div>
        </div>
      </section>

      {/* ── STEPS ── */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12" style={{ fontFamily: "'Playfair Display', serif" }}>
            Jak konkrétně Martin pomůže
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {steps.map((step, i) => (
              <div key={i} className="flex gap-5">
                <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center shrink-0">
                  <span className="text-accent font-bold text-lg" style={{ fontFamily: "'Playfair Display', serif" }}>{step.number}</span>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1.5">{step.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{step.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SAVINGS ── */}
      <section className="py-16 bg-background">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-10" style={{ fontFamily: "'Playfair Display', serif" }}>
            Příklady úspor
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {savings.map((s, i) => (
              <div key={i} className="bg-white rounded-3xl p-6 border border-border flex flex-col">
                <div className="inline-flex items-center gap-2 bg-accent/10 text-accent text-sm font-semibold px-3 py-1.5 rounded-full mb-5 self-start">
                  {s.amount}
                </div>
                <h3 className="font-semibold text-foreground mb-1">{s.name}</h3>
                <p className="text-muted-foreground text-xs mb-3">{s.location}</p>
                <p className="text-foreground/70 text-sm leading-relaxed flex-1">{s.situation}</p>
                <div className="mt-4 pt-4 border-t border-border flex items-start gap-2">
                  <CheckCircle size={15} className="text-accent mt-0.5 shrink-0" />
                  <span className="text-sm text-foreground/80">{s.result}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-10" style={{ fontFamily: "'Playfair Display', serif" }}>
            Nejčastější otázky
          </h2>
          <FAQAccordion items={faq} />
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="kontakt" className="py-16 bg-background">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <span className="inline-block text-accent text-xs font-semibold tracking-widest uppercase mb-4">Kontakt</span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
                Začněme konzultací zdarma
              </h2>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                Přijedu za vámi, projdeme vaše dokumenty a řeknu vám na rovinu, co pro vás mohu udělat. Bez závazků, bez poplatků.
              </p>
              <a href="tel:+420606688288" className="flex items-center gap-3 group mb-4">
                <div className="w-11 h-11 rounded-xl bg-accent/10 flex items-center justify-center group-hover:bg-accent transition-colors">
                  <Phone size={17} className="text-accent group-hover:text-white transition-colors" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wider mb-0.5">Zavolejte přímo</div>
                  <div className="font-semibold text-foreground text-lg">+420 606 688 288</div>
                </div>
              </a>
            </div>
            <ContactForm serviceDefault={serviceDefault} />
          </div>
        </div>
      </section>
    </div>
  );
}
