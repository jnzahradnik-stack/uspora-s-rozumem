import { useState, useEffect } from "react"
import { Link } from "react-router"
import {
  Phone,
  ArrowRight,
  CheckCircle,
  Star,
  TrendingDown,
  Users,
  Clock,
  Zap,
  Home as HomeIcon,
  Shield,
  Leaf,
  ChefHat,
  PhoneCall,
  MapPin,
  Mail,
} from "lucide-react"
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback"
import martinPhoto from "@/imports/DSC_7690-1.jpg"
import martinClientPhoto from "@/imports/martin-u-klienta.jpg"
import ContactForm from "../components/ContactForm"
import { TESTIMONIALS } from "../data/testimonials"

const STATS = [
  { value: "600+", label: "spokojených klientů", icon: Users },
  { value: "1,2 mld. Kč", label: "objem realizovaných úvěrů", icon: HomeIcon },
  { value: "15+ let", label: "zkušeností v oboru", icon: Clock },
  { value: "38 600 Kč", label: "průměrná roční úspora", icon: TrendingDown },
  { value: "4.9 / 5", label: "hodnocení klientů", icon: Star },
]

const SERVICES = [
  {
    icon: HomeIcon,
    title: "Hypotéky",
    text: "Nová hypotéka nebo refinancování — pomůžu vám vybrat nejvýhodnější nabídku na trhu.",
    saving: "Sazba nemusí být to nejdůležitější",
    href: "/sluzby/hypoteky",
    color: "bg-blue-50 text-blue-700",
  },
  {
    icon: Zap,
    title: "Energie",
    text: "Elektřina, plyn, technologie.",
    saving: "Najdeme nejlepší tarif a snížíme vaše zálohy",
    href: "/sluzby/energie",
    color: "bg-amber-50 text-amber-700",
  },
  {
    icon: Shield,
    title: "Pojištění",
    text: "Audit stávajících smluv — odhalíme přeplácení nebo nebezpečné mezery v krytí.",
    saving: "Průměrná úspora 6 200 Kč/rok",
    href: "/sluzby/pojisteni",
    color: "bg-emerald-50 text-emerald-700",
  },
  {
    icon: Leaf,
    title: "Dotace",
    text: "OPŽP, RES+ a další programy.",
    saving: "Dotace není sprosté slovo",
    href: "/sluzby/dotace",
    color: "bg-green-50 text-green-700",
  },
  {
    icon: ChefHat,
    title: "Vorwerk / Thermomix a Kobold",
    text: "Chytrý pomocník do vaší domácnosti.",
    saving: "Úspora nemusí být vždy o penězích",
    href: "/sluzby/vorwerk",
    color: "bg-rose-50 text-rose-700",
  },
]

const HOW_IT_WORKS = [
  {
    step: "01",
    icon: PhoneCall,
    title: "Zavoláte nebo napíšete",
    text: "Stačí krátký telefonát nebo zpráva. Domluvíme termín — přijedu za vámi v čas, který vám vyhovuje.",
  },
  {
    step: "02",
    icon: MapPin,
    title: "Přijedeme za vámi",
    text: "Přijedu k vám domů nebo do kanceláře. Projdeme vaše smlouvy, faktury a situaci u stolu — srozumitelně.",
  },
  {
    step: "03",
    icon: CheckCircle,
    title: "Ušetříte",
    text: "Dostanete konkrétní čísla a doporučení. Vše zařídím já — přechody, papírování, vyjednávání s dodavateli.",
  },
]

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={13} className="fill-amber-400 text-amber-400" />
      ))}
    </div>
  )
}

export default function Home() {
  const [heroTestimonial, setHeroTestimonial] = useState(TESTIMONIALS[0])

  useEffect(() => {
    setHeroTestimonial(
      TESTIMONIALS[Math.floor(Math.random() * TESTIMONIALS.length)],
    )
  }, [])

  return (
    <div>
      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-stretch overflow-hidden">
        <div className="relative z-10 w-full md:w-[55%] bg-[#14233a] flex flex-col justify-center px-8 md:px-16 lg:px-20 pt-24 pb-16">
          <div className="max-w-xl">
            <span className="inline-block text-white/60 text-xs font-semibold tracking-widest uppercase mb-6 border border-white/20 px-3 py-1.5 rounded-full">
              Martin Jindra — nezávislý poradce
            </span>
            <h1
              className="text-white text-4xl md:text-5xl lg:text-[52px] font-bold mb-7"
              style={{
                fontFamily: "'Playfair Display', serif",
                lineHeight: "1.15",
              }}
            >
              Zbavíme vás nejistoty
              <br />a ukážeme vám,
              <br />
              <em className="not-italic" style={{ color: "#a8d5b8" }}>
                kde zbytečně přeplácíte.
              </em>
            </h1>
            <div className="flex flex-wrap gap-x-5 gap-y-2 mb-8">
              {["Srozumitelně", "Bez tlaku", "Konzultace zdarma"].map((t) => (
                <span
                  key={t}
                  className="flex items-center gap-1.5 text-white/60 text-sm"
                >
                  <CheckCircle size={13} className="text-accent/80" />
                  {t}
                </span>
              ))}
            </div>
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <a
                href="#kontakt"
                onClick={(e) => {
                  e.preventDefault()
                  document
                    .querySelector("#kontakt")
                    ?.scrollIntoView({ behavior: "smooth" })
                }}
                className="flex items-center justify-center gap-2 bg-accent text-white px-7 py-4 rounded-full font-semibold text-base hover:bg-accent/90 transition-all whitespace-nowrap"
              >
                Konzultace zdarma — přijedu za vámi
                <ArrowRight size={18} />
              </a>
              <a
                href="tel:+420606688288"
                className="flex items-center justify-center gap-2 border border-white/30 text-white px-7 py-4 rounded-full font-medium text-base hover:bg-white/10 transition-colors whitespace-nowrap"
              >
                <Phone size={16} />
                606 688 288
              </a>
            </div>
            <div className="flex items-center gap-6 pt-6 border-t border-white/10">
              {[
                { value: "600+", label: "klientů" },
                { value: "15+ let", label: "zkušeností" },
                { value: "38 600 Kč", label: "prům. roční úspora" },
              ].map((s) => (
                <div key={s.label}>
                  <div
                    className="text-white font-bold text-xl"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {s.value}
                  </div>
                  <div className="text-white/50 text-xs mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="hidden md:block md:w-[45%] relative bg-[#0f1c2e]">
          <ImageWithFallback
            src={martinPhoto}
            alt="Martin Jindra — finanční a energetický poradce"
            className="absolute inset-0 w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#14233a] via-[#14233a]/20 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#14233a]/60 via-transparent to-transparent" />
          <div className="absolute bottom-12 right-8 bg-white rounded-2xl shadow-2xl px-6 py-5 max-w-[240px]">
            <div className="flex items-center gap-1 mb-2">
              <StarRating count={5} />
            </div>
            <p className="text-foreground/80 text-sm leading-snug mb-3">
              &ldquo;{heroTestimonial.heroQuote}&rdquo;
            </p>
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-accent/20 flex items-center justify-center text-accent text-xs font-bold">
                {heroTestimonial.name[0]}
              </div>
              <span className="text-xs text-foreground/60 font-medium">
                {heroTestimonial.name}, {heroTestimonial.location}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ── TRUST STRIP ── */}
      <section className="bg-[#14233a] py-14">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
            {STATS.map((s) => (
              <div key={s.label} className="text-center">
                <div
                  className="text-white text-3xl md:text-4xl font-bold mb-1"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {s.value}
                </div>
                <div className="text-white/50 text-sm">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── S ČÍM POMŮŽEME ── */}
      <section id="sluzby" className="py-20 md:py-28 bg-background">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="inline-block text-accent text-xs font-semibold tracking-widest uppercase mb-4">
              Služby
            </span>
            <h2
              className="text-4xl md:text-5xl font-bold text-foreground mb-4"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              S čím pomůžeme
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Pět oblastí, kde vám Martin pomůže ušetřit — nebo zjednodušit —
              rodinné finance.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICES.map((s) => (
              <Link
                key={s.title}
                to={s.href}
                className="group bg-white rounded-3xl p-7 border border-border hover:border-accent/30 hover:shadow-md transition-all flex flex-col"
              >
                <div
                  className={`w-11 h-11 rounded-2xl flex items-center justify-center mb-5 ${s.color}`}
                >
                  <s.icon size={20} />
                </div>
                <h3 className="font-semibold text-foreground text-lg mb-2 group-hover:text-accent transition-colors">
                  {s.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed flex-1 mb-5">
                  {s.text}
                </p>
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <span className="text-xs font-semibold text-accent">
                    {s.saving}
                  </span>
                  <ArrowRight
                    size={16}
                    className="text-muted-foreground group-hover:text-accent transition-colors"
                  />
                </div>
              </Link>
            ))}
            {/* 6th cell — CTA */}
            <div className="bg-[#14233a] rounded-3xl p-7 flex flex-col justify-between">
              <div>
                <h3
                  className="font-semibold text-white text-lg mb-3"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  Nevíte, kde začít?
                </h3>
                <p className="text-white/60 text-sm leading-relaxed">
                  Zavolejte mi. Řeknete mi, co vás trápí, a já vám řeknu, kde má
                  smysl začít.
                </p>
              </div>
              <a
                href="tel:+420606688288"
                className="mt-6 flex items-center gap-2 font-semibold text-sm transition-colors"
                style={{ color: "#a8d5b8" }}
              >
                <Phone size={15} /> 606 688 288
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── JAK TO PROBÍHÁ ── */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="inline-block text-accent text-xs font-semibold tracking-widest uppercase mb-4">
              Postup
            </span>
            <h2
              className="text-4xl md:text-5xl font-bold text-foreground"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Jak to probíhá
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8 relative">
            <div className="hidden md:block absolute top-10 left-1/4 right-1/4 h-px bg-border" />
            {HOW_IT_WORKS.map((step, i) => (
              <div key={i} className="text-center relative">
                <div className="w-20 h-20 rounded-full bg-[#14233a] flex flex-col items-center justify-center mx-auto mb-6 shadow-lg">
                  <step.icon size={22} className="text-white" />
                </div>
                <div className="text-accent text-xs font-bold tracking-widest uppercase mb-2">
                  {step.step}
                </div>
                <h3 className="font-semibold text-foreground text-lg mb-3">
                  {step.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed max-w-xs mx-auto">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── O MARTINOVI preview ── */}
      <section className="py-20 bg-background">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="aspect-[4/5] rounded-3xl overflow-hidden bg-muted">
                <ImageWithFallback
                  src={martinClientPhoto}
                  alt="Martin Jindra při cestě za klienty"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-accent text-white rounded-2xl px-5 py-4 shadow-xl">
                <div
                  className="text-2xl font-bold"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  15+
                </div>
                <div className="text-white/80 text-xs mt-0.5">let v oboru</div>
              </div>
            </div>
            <div>
              <span className="inline-block text-accent text-xs font-semibold tracking-widest uppercase mb-4">
                O Martinovi
              </span>
              <h2
                className="text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Martin Jindra
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-4">
                Nejsem „další finanční poradce". Jsem průvodce, který za vámi
                přijede domů, projde s vámi složku papírů a řekne vám, kde
                zbytečně platíte. Energie, hypotéka, pojištění — celý rodinný
                rozpočet s jedním člověkem.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                Za více než 15 let v oboru jsem pomohl přes 600 rodinám v České
                republice. Nejsem svázán s žádnou bankou ani pojišťovnou.
              </p>
              <div className="grid grid-cols-2 gap-3 mb-8">
                {[
                  "Dojíždím ke klientům osobně",
                  "Vázaný agent Broker Trust a GOLEM FINANCE",
                  "První konzultace zdarma",
                  "Vše vysvětlím srozumitelně",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-2.5">
                    <CheckCircle
                      size={15}
                      className="text-accent mt-0.5 shrink-0"
                    />
                    <span className="text-sm text-foreground/80">{item}</span>
                  </div>
                ))}
              </div>
              <Link
                to="/o-martinovi"
                className="inline-flex items-center gap-2 bg-foreground text-white px-6 py-3.5 rounded-full font-medium hover:bg-foreground/90 transition-colors"
              >
                Přečíst příběh <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── REFERENCE ── */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-end justify-between mb-12">
            <div>
              <span className="inline-block text-accent text-xs font-semibold tracking-widest uppercase mb-4">
                Reference
              </span>
              <h2
                className="text-4xl md:text-5xl font-bold text-foreground"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Říkají to sami klienti
              </h2>
            </div>
            <Link
              to="/reference"
              className="hidden md:flex items-center gap-2 text-accent font-medium text-sm hover:gap-3 transition-all"
            >
              Všechny reference <ArrowRight size={15} />
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.slice(0, 3).map((t) => (
              <div
                key={t.name}
                className="bg-background rounded-3xl p-7 border border-border flex flex-col"
              >
                <div className="flex items-start justify-between mb-5">
                  <StarRating count={5} />
                  <span className="text-xs font-semibold text-accent bg-accent/10 px-3 py-1 rounded-full">
                    {t.service}
                  </span>
                </div>
                <p className="text-foreground/80 text-sm leading-relaxed flex-1 mb-6">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="flex items-center gap-3 pt-5 border-t border-border">
                  <div className="w-9 h-9 rounded-full bg-accent/15 flex items-center justify-center text-accent font-bold text-sm">
                    {t.name[0]}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-foreground">
                      {t.name}
                    </div>
                    <div className="text-xs text-muted-foreground flex items-center gap-1">
                      <MapPin size={10} />
                      {t.location}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8 md:hidden">
            <Link
              to="/reference"
              className="inline-flex items-center gap-2 text-accent font-medium"
            >
              Všechny reference <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── CTA BAND ── */}
      <section className="bg-accent py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2
            className="text-white text-3xl md:text-5xl font-bold mb-5 leading-tight"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Přijedu za vámi.
            <br />
            Projdeme to spolu. Ušetříte.
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto">
            První konzultace je vždy zdarma a bez závazků.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+420606688288"
              className="flex items-center justify-center gap-2 bg-white text-accent px-8 py-4 rounded-full font-semibold text-base hover:bg-white/90 transition-colors"
            >
              <Phone size={17} /> 606 688 288
            </a>
            <a
              href="#kontakt"
              onClick={(e) => {
                e.preventDefault()
                document
                  .querySelector("#kontakt")
                  ?.scrollIntoView({ behavior: "smooth" })
              }}
              className="flex items-center justify-center gap-2 border-2 border-white/60 text-white px-8 py-4 rounded-full font-semibold text-base hover:bg-white/10 transition-colors"
            >
              Napsat zprávu <ArrowRight size={17} />
            </a>
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="kontakt" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <span className="inline-block text-accent text-xs font-semibold tracking-widest uppercase mb-4">
                Kontakt
              </span>
              <h2
                className="text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Spojte se se mnou
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-10">
                Rád za vámi přijedu a vše s vámi projdu osobně. Konzultace je
                vždy zdarma a bez jakýchkoliv závazků.
              </p>
              <div className="space-y-5">
                {[
                  {
                    icon: Phone,
                    label: "Telefon",
                    value: "+420 606 688 288",
                    href: "tel:+420606688288",
                  },
                  {
                    icon: Mail,
                    label: "E-mail",
                    value: "martin.jindra@usporasrozumem.cz",
                    href: "mailto:martin.jindra@usporasrozumem.cz",
                  },
                ].map((c) => (
                  <a
                    key={c.label}
                    href={c.href}
                    className="flex items-center gap-4 group"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center group-hover:bg-accent transition-colors">
                      <c.icon
                        size={18}
                        className="text-accent group-hover:text-white transition-colors"
                      />
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground uppercase tracking-wider mb-0.5">
                        {c.label}
                      </div>
                      <div className="text-foreground font-semibold">
                        {c.value}
                      </div>
                    </div>
                  </a>
                ))}
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center">
                    <MapPin size={18} className="text-accent" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground uppercase tracking-wider mb-0.5">
                      Kancelář
                    </div>
                    <div className="text-foreground font-semibold">
                      Závodu Míru 241/70, 360 17 Karlovy Vary
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  )
}
