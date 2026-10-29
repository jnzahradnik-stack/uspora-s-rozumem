import { useState, useEffect, useRef } from "react";
import { Zap, Home, Shield, Phone, Mail, MapPin, ChevronRight, Menu, X, ArrowRight, CheckCircle, Star, TrendingDown, Users, Award, Clock } from "lucide-react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import martinPhoto from "@/imports/DSC_7690-1.jpg";

const NAV_LINKS = [
  { label: "Služby", href: "#sluzby" },
  { label: "O mně", href: "#o-mne" },
  { label: "Reference", href: "#reference" },
  { label: "Kontakt", href: "#kontakt" },
];

const SERVICES = [
  {
    icon: Zap,
    title: "Energie",
    subtitle: "Elektřina, plyn, tepelné čerpadlo",
    description:
      "Provedu vás džunglí energetických tarifů a najdeme společně řešení, které vám reálně sníží účty — bez příslibu, které nikdo nesplní.",
    bullets: ["Analýza aktuálního odběru", "Porovnání nabídek na trhu", "Přechod na zelené zdroje", "Solární systémy a dotace"],
    saving: "Průměrná roční úspora: 8 400 Kč",
  },
  {
    icon: Home,
    title: "Hypotéka",
    subtitle: "Nová i refinancování",
    description:
      "Hypotéka je největší finanční závazek vašeho života. Pomůžu vám najít tu správnou — s úrokovou sazbou, která odpovídá vaší situaci.",
    bullets: ["Porovnání nabídek bank", "Refinancování stávající hypotéky", "Fixace vs. variabilní sazba", "Státní programy a dotace"],
    saving: "Průměrná roční úspora: 24 000 Kč",
  },
  {
    icon: Shield,
    title: "Pojištění",
    subtitle: "Život, majetek, vozidlo",
    description:
      "Mnoho lidí platí za pojistky, které je ve skutečnosti nekryjí. Audit vašich smluv odhalí, kde přeplácíte nebo kde máte nebezpečné mezery.",
    bullets: ["Audit stávajících smluv", "Životní a úrazové pojištění", "Pojištění nemovitosti", "Povinné ručení a havarijní"],
    saving: "Průměrná roční úspora: 6 200 Kč",
  },
];

const STATS = [
  { value: "9+", label: "let zkušeností", icon: Clock },
  { value: "600+", label: "spokojených klientů", icon: Users },
  { value: "38 600 Kč", label: "průměrná roční úspora", icon: TrendingDown },
  { value: "4.9 / 5", label: "hodnocení klientů", icon: Star },
];

const TESTIMONIALS = [
  {
    name: "Markéta Horáčková",
    location: "Karlovy Vary",
    text: "Martin mi pomohl refinancovat hypotéku a přejít na výhodnější energetický tarif. Za rok jsem ušetřila přes 31 000 Kč. Nikdy bych to sama nezvládla tak rychle.",
    saving: "Ušetřila 31 200 Kč/rok",
    rating: 5,
  },
  {
    name: "Tomáš Bartoš",
    location: "Cheb",
    text: "Doporučil mě kamarád a nelituji. Martin je přímý, nezatěžuje vás zbytečnými detaily a rovnou navrhne řešení. Pojišťovny jsem měl předražené, teď platím o 4 800 Kč méně ročně.",
    saving: "Ušetřil 4 800 Kč/rok",
    rating: 5,
  },
  {
    name: "Jana Nováková",
    location: "Sokolov",
    text: "Hledala jsem pomoc se solárními panely a dotacemi. Martin celý proces koordinoval — od výběru dodavatele až po vyřízení žádosti. Profesionální přístup od začátku do konce.",
    saving: "Dotace 89 000 Kč",
    rating: 5,
  },
];

const WHY_ITEMS = [
  { icon: Users, title: "Osobní", subtitle: "Jeden člověk, jedna tvář, jedna zodpovědnost.", text: "Martinova tvář je jeho značka. Ne logo, ne abstraktní agentura. Víte přesně, komu věříte svěřujete své finance." },
  { icon: Home, title: "Komplexní", subtitle: "Všechny finance rodiny na jednom místě.", text: "Martin neřeší jen hypotéky nebo jen energie. Řeší celý rodinný rozpočet — nemusíte obcházet tři různé lidi." },
  { icon: CheckCircle, title: "Transparentní", subtitle: "Žádné skryté háčky, žádný tlak.", text: "První konzultace zdarma, jasné vysvětlení odměny, žádné agresivní taktiky. V tomto oboru je otevřenost sama o sobě výjimkou." },
  { icon: TrendingDown, title: "Měřitelný výsledek", subtitle: "Místo slibů vám ukážeme čísla.", text: "Každou konzultaci zakončíme konkrétní částkou — o kolik ušetříte a kdy se to projeví na vašem účtu." },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={14} className="fill-amber-400 text-amber-400" />
      ))}
    </div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeService, setActiveService] = useState(0);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen bg-background text-foreground" style={{ fontFamily: "'DM Sans', sans-serif" }}>

      {/* ── NAV ── */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-border" : "bg-transparent"
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center">
              <TrendingDown size={16} className="text-white" />
            </div>
            <span
              className={`font-semibold text-sm tracking-wide ${scrolled ? "text-foreground" : "text-white"}`}
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Úspora s rozumem
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((l) => (
              <button
                key={l.href}
                onClick={() => scrollTo(l.href)}
                className={`text-sm font-medium transition-colors hover:text-accent ${
                  scrolled ? "text-foreground/70" : "text-white/80"
                }`}
              >
                {l.label}
              </button>
            ))}
            <a
              href="tel:+420606688288"
              className="ml-2 flex items-center gap-2 bg-accent text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-accent/90 transition-colors"
            >
              <Phone size={14} />
              <span>606 688 288</span>
            </a>
          </nav>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className={`md:hidden p-2 rounded-lg transition-colors ${scrolled ? "text-foreground" : "text-white"}`}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* mobile menu */}
        {menuOpen && (
          <div className="md:hidden bg-white border-b border-border px-6 py-4 flex flex-col gap-4">
            {NAV_LINKS.map((l) => (
              <button key={l.href} onClick={() => scrollTo(l.href)} className="text-left text-foreground/80 font-medium py-1">
                {l.label}
              </button>
            ))}
            <a href="tel:+420606688288" className="flex items-center gap-2 text-accent font-semibold mt-2">
              <Phone size={16} />
              606 688 288
            </a>
          </div>
        )}
      </header>

      {/* ── HERO ── */}
      <section ref={heroRef} className="relative min-h-screen flex items-stretch overflow-hidden">
        {/* Left — dark navy panel */}
        <div className="relative z-10 w-full md:w-[55%] bg-[#14233a] flex flex-col justify-center px-8 md:px-16 lg:px-20 pt-24 pb-16">
          <div className="max-w-xl">
            <span className="inline-block text-white/60 text-xs font-semibold tracking-widest uppercase mb-6 border border-white/20 px-3 py-1.5 rounded-full">
              Martin Jindra — nezávislý poradce
            </span>
            <h1
              className="text-white text-4xl md:text-5xl lg:text-[52px] font-bold leading-tight mb-6"
              style={{ fontFamily: "'Playfair Display', serif", lineHeight: "1.15" }}
            >
              Zbavíme vás nejistoty<br />
              a ukážeme vám,<br />
              <em className="not-italic" style={{ color: "#a8d5b8" }}>kde zbytečně přeplácíte.</em>
            </h1>
            <div className="flex flex-wrap gap-x-5 gap-y-2 mb-8">
              {["Bez žargonu", "Bez tlaku", "Konzultace zdarma"].map((t) => (
                <span key={t} className="flex items-center gap-1.5 text-white/60 text-sm">
                  <CheckCircle size={13} className="text-accent/80" />
                  {t}
                </span>
              ))}
            </div>
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <button
                onClick={() => scrollTo("#kontakt")}
                className="flex items-center justify-center gap-2 bg-accent text-white px-7 py-4 rounded-full font-semibold text-base hover:bg-accent/90 transition-all hover:gap-3 whitespace-nowrap"
              >
                Konzultace zdarma — přijedu za vámi
                <ArrowRight size={18} />
              </button>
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
                { value: "9 let", label: "zkušeností" },
                { value: "38 600 Kč", label: "prům. roční úspora" },
              ].map((s) => (
                <div key={s.label}>
                  <div className="text-white font-bold text-xl" style={{ fontFamily: "'Playfair Display', serif" }}>
                    {s.value}
                  </div>
                  <div className="text-white/50 text-xs mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right — photo panel */}
        <div className="hidden md:block md:w-[45%] relative bg-[#0f1c2e]">
          <ImageWithFallback
            src={martinPhoto}
            alt="Martin Jindra — finanční a energetický poradce"
            className="absolute inset-0 w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#14233a] via-[#14233a]/20 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#14233a]/60 via-transparent to-transparent" />
          {/* floating card */}
          <div className="absolute bottom-12 right-8 bg-white rounded-2xl shadow-2xl px-6 py-5 max-w-[240px]">
            <div className="flex items-center gap-1 mb-2">
              <StarRating count={5} />
            </div>
            <p className="text-foreground/80 text-sm leading-snug mb-3">
              "Díky Martinovi jsem ušetřila přes 30 000 Kč ročně."
            </p>
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-accent/20 flex items-center justify-center text-accent text-xs font-bold">M</div>
              <span className="text-xs text-foreground/60 font-medium">Markéta H., Karlovy Vary</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── ABOUT / MARTIN ── */}
      <section id="o-mne" className="py-20 md:py-28 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="aspect-[4/5] rounded-3xl overflow-hidden bg-muted">
                <ImageWithFallback
                  src={martinPhoto}
                  alt="Martin Jindra"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              {/* accent block */}
              <div className="absolute -bottom-6 -right-6 bg-accent text-white rounded-2xl px-5 py-4 shadow-xl">
                <div className="text-2xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>9+</div>
                <div className="text-white/80 text-xs mt-0.5">let v oboru</div>
              </div>
            </div>

            <div>
              <span className="inline-block text-accent text-xs font-semibold tracking-widest uppercase mb-4">O mně</span>
              <h2
                className="text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Martin Jindra
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-4">
                Nejsem „další finanční poradce". Jsem průvodce, který za vámi přijede domů na kávu, projde s vámi složku papírů a řekne vám, kde zbytečně platíte. Přes energie, hypotéku i pojištění — celý rodinný rozpočet na jednom místě, s jedním člověkem.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                Za devět let v oboru jsem pomohl přes 600 rodinám v Karlovarském kraji. Nejsem svázán s žádnou bankou ani pojišťovnou — vybírám vždy to nejlepší pro klienta, ne pro mě. A první konzultace je vždy zdarma, bez závazků.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-8">
                {[
                  "Dojíždím ke klientům osobně po Karlovarském kraji",
                  "Vázaný agent Broker Trust a GOLEM FINANCE",
                  "První konzultace zdarma, bez závazků",
                  "Bez žargonu — vysvětlím vše srozumitelně",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-2.5">
                    <CheckCircle size={16} className="text-accent mt-0.5 shrink-0" />
                    <span className="text-sm text-foreground/80">{item}</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => scrollTo("#kontakt")}
                  className="flex items-center justify-center gap-2 bg-foreground text-white px-6 py-3.5 rounded-full font-medium hover:bg-foreground/90 transition-colors"
                >
                  Konzultace zdarma — přijedu za vámi
                  <ChevronRight size={16} />
                </button>
                <a
                  href="tel:+420606688288"
                  className="flex items-center justify-center gap-2 border border-border text-foreground px-6 py-3.5 rounded-full font-medium hover:bg-muted transition-colors whitespace-nowrap"
                >
                  <Phone size={15} />
                  606 688 288
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS BANNER ── */}
      <section className="bg-[#14233a] py-14">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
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

      {/* ── SERVICES ── */}
      <section id="sluzby" className="py-20 md:py-28 bg-background">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="inline-block text-accent text-xs font-semibold tracking-widest uppercase mb-4">Služby</span>
            <h2
              className="text-4xl md:text-5xl font-bold text-foreground mb-4"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Kde pomůžu nejvíc
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Tři oblasti, kde české domácnosti průměrně přeplácejí desítky tisíc korun ročně.
            </p>
          </div>

          {/* tab switcher */}
          <div className="flex gap-2 justify-center mb-10">
            {SERVICES.map((s, i) => (
              <button
                key={s.title}
                onClick={() => setActiveService(i)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                  activeService === i
                    ? "bg-foreground text-white shadow-lg"
                    : "bg-white border border-border text-foreground/70 hover:border-foreground/30"
                }`}
              >
                <s.icon size={15} />
                {s.title}
              </button>
            ))}
          </div>

          {/* active service card */}
          {SERVICES.map((s, i) => (
            <div
              key={s.title}
              className={`transition-all duration-300 ${activeService === i ? "block" : "hidden"}`}
            >
              <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-border grid md:grid-cols-2">
                <div className="p-8 md:p-12">
                  <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center mb-6">
                    <s.icon size={22} className="text-accent" />
                  </div>
                  <h3
                    className="text-3xl font-bold text-foreground mb-2"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {s.title}
                  </h3>
                  <p className="text-accent text-sm font-medium mb-5">{s.subtitle}</p>
                  <p className="text-muted-foreground text-base leading-relaxed mb-8">{s.description}</p>
                  <button
                    onClick={() => scrollTo("#kontakt")}
                    className="flex items-center gap-2 bg-accent text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-accent/90 transition-colors"
                  >
                    Chci konzultaci zdarma
                    <ArrowRight size={15} />
                  </button>
                </div>
                <div className="bg-secondary/50 p-8 md:p-12 flex flex-col justify-between">
                  <div>
                    <h4 className="text-sm font-semibold text-foreground/50 uppercase tracking-wider mb-6">Co konkrétně řešíme</h4>
                    <ul className="space-y-4">
                      {s.bullets.map((b) => (
                        <li key={b} className="flex items-center gap-3">
                          <div className="w-5 h-5 rounded-full bg-accent/15 flex items-center justify-center shrink-0">
                            <CheckCircle size={11} className="text-accent" />
                          </div>
                          <span className="text-foreground/80 text-sm">{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-8 pt-8 border-t border-border">
                    <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Průměrný výsledek</div>
                    <div
                      className="text-2xl font-bold text-accent"
                      style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                      {s.saving.replace("Průměrná roční úspora: ", "")}
                    </div>
                    <div className="text-muted-foreground text-xs mt-0.5">průměrná roční úspora</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── WHY MARTIN ── */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="inline-block text-accent text-xs font-semibold tracking-widest uppercase mb-4">Proč Martin</span>
            <h2
              className="text-4xl md:text-5xl font-bold text-foreground mb-4"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Osobní. Komplexní. Transparentní.
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">Tři pilíře, na kterých stojí každá naše spolupráce.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_ITEMS.map((item) => (
              <div key={item.title} className="bg-background rounded-2xl p-6 border border-border hover:border-accent/30 transition-colors group">
                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center mb-5 group-hover:bg-accent transition-colors">
                  <item.icon size={18} className="text-accent group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
                <p className="text-accent text-xs font-medium mb-3 italic">{item.subtitle}</p>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section id="reference" className="py-20 md:py-28 bg-background">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="inline-block text-accent text-xs font-semibold tracking-widest uppercase mb-4">Reference</span>
            <h2
              className="text-4xl md:text-5xl font-bold text-foreground mb-4"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Říkají to sami klienti
            </h2>
            <p className="text-muted-foreground text-lg max-w-lg mx-auto">
              Ne sliby, ale konkrétní čísla a skutečné příběhy.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="bg-white rounded-3xl p-7 border border-border flex flex-col shadow-sm">
                <div className="flex items-start justify-between mb-5">
                  <StarRating count={t.rating} />
                  <span className="text-xs font-semibold text-accent bg-accent/10 px-3 py-1 rounded-full">
                    {t.saving}
                  </span>
                </div>
                <p className="text-foreground/80 text-sm leading-relaxed flex-1 mb-6">
                  &ldquo;{t.text}&rdquo;
                </p>
                <div className="flex items-center gap-3 pt-5 border-t border-border">
                  <div className="w-9 h-9 rounded-full bg-accent/15 flex items-center justify-center text-accent font-bold text-sm">
                    {t.name[0]}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-foreground">{t.name}</div>
                    <div className="text-xs text-muted-foreground flex items-center gap-1">
                      <MapPin size={10} />
                      {t.location}
                    </div>
                  </div>
                </div>
              </div>
            ))}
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
            Přijedu za vámi.<br />Projdeme to spolu. Ušetříte.
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto">
            První konzultace je vždy zdarma a bez závazků. Zavolejte nebo napište — já se ozvu do 24 hodin.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+420606688288"
              className="flex items-center justify-center gap-2 bg-white text-accent px-8 py-4 rounded-full font-semibold text-base hover:bg-white/90 transition-colors"
            >
              <Phone size={17} />
              606 688 288
            </a>
            <button
              onClick={() => scrollTo("#kontakt")}
              className="flex items-center justify-center gap-2 border-2 border-white/60 text-white px-8 py-4 rounded-full font-semibold text-base hover:bg-white/10 transition-colors"
            >
              Napsat zprávu
              <ArrowRight size={17} />
            </button>
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="kontakt" className="py-20 md:py-28 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <span className="inline-block text-accent text-xs font-semibold tracking-widest uppercase mb-4">Kontakt</span>
              <h2
                className="text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Spojte se se mnou
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-10">
                Nejrychlejší cesta je telefon. Rád za vámi přijedu — v Karlovarském kraji a okolí dojíždím
                ke klientům osobně. Konzultace je vždy zdarma a bez jakýchkoliv závazků.
              </p>
              <div className="space-y-5">
                <a
                  href="tel:+420606688288"
                  className="flex items-center gap-4 group"
                >
                  <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center group-hover:bg-accent transition-colors">
                    <Phone size={18} className="text-accent group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground uppercase tracking-wider mb-0.5">Telefon</div>
                    <div className="text-foreground font-semibold text-lg">+420 606 688 288</div>
                  </div>
                </a>
                <a
                  href="mailto:martin.jindra@usporasrozumem.cz"
                  className="flex items-center gap-4 group"
                >
                  <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center group-hover:bg-accent transition-colors">
                    <Mail size={18} className="text-accent group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground uppercase tracking-wider mb-0.5">E-mail</div>
                    <div className="text-foreground font-semibold">martin.jindra@usporasrozumem.cz</div>
                  </div>
                </a>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center">
                    <MapPin size={18} className="text-accent" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground uppercase tracking-wider mb-0.5">Sídlo</div>
                    <div className="text-foreground font-semibold">Závodu Míru 241/70</div>
                    <div className="text-muted-foreground text-sm">360 17 Karlovy Vary</div>
                  </div>
                </div>
              </div>
            </div>

            {/* contact form */}
            <div className="bg-background rounded-3xl p-8 border border-border">
              <h3 className="font-semibold text-foreground text-xl mb-6">Napište mi</h3>
              <form
                onSubmit={(e) => { e.preventDefault(); }}
                className="space-y-4"
              >
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-foreground/60 uppercase tracking-wider mb-2">Jméno</label>
                    <input
                      type="text"
                      placeholder="Vaše jméno"
                      className="w-full bg-white border border-border rounded-xl px-4 py-3 text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-foreground/60 uppercase tracking-wider mb-2">Telefon</label>
                    <input
                      type="tel"
                      placeholder="+420 xxx xxx xxx"
                      className="w-full bg-white border border-border rounded-xl px-4 py-3 text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-colors"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-foreground/60 uppercase tracking-wider mb-2">E-mail</label>
                  <input
                    type="email"
                    placeholder="vas@email.cz"
                    className="w-full bg-white border border-border rounded-xl px-4 py-3 text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-foreground/60 uppercase tracking-wider mb-2">O co máte zájem</label>
                  <select className="w-full bg-white border border-border rounded-xl px-4 py-3 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-colors">
                    <option value="">Vyberte oblast...</option>
                    <option>Energie (elektřina, plyn)</option>
                    <option>Hypotéka</option>
                    <option>Pojištění</option>
                    <option>Kompletní audit</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-foreground/60 uppercase tracking-wider mb-2">Zpráva (nepovinné)</label>
                  <textarea
                    rows={3}
                    placeholder="Krátce popište vaši situaci..."
                    className="w-full bg-white border border-border rounded-xl px-4 py-3 text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-accent text-white py-3.5 rounded-xl font-semibold text-sm hover:bg-accent/90 transition-colors flex items-center justify-center gap-2"
                >
                  Odeslat zprávu
                  <ArrowRight size={16} />
                </button>
                <p className="text-center text-xs text-muted-foreground">
                  Konzultace je zdarma, bez závazků. Přijedu za vámi. Odpovím do 24 hodin.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-[#14233a] text-white py-10">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div>
              <div className="flex items-center gap-2.5 mb-3">
                <div className="w-7 h-7 rounded-full bg-accent flex items-center justify-center">
                  <TrendingDown size={14} className="text-white" />
                </div>
                <span className="font-semibold text-sm tracking-wide">Úspora s rozumem</span>
              </div>
              <p className="text-white/50 text-xs max-w-xs leading-relaxed">
                Martin Jindra — vázaný zprostředkovatel pojištění (Broker Trust a.s.) a úvěrů (GOLEM FINANCE s.r.o.).
                IČ: 74976991
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-6 text-sm">
              {NAV_LINKS.map((l) => (
                <button
                  key={l.href}
                  onClick={() => scrollTo(l.href)}
                  className="text-white/60 hover:text-white transition-colors text-left"
                >
                  {l.label}
                </button>
              ))}
            </div>
            <div className="flex flex-col gap-2">
              <a href="tel:+420606688288" className="flex items-center gap-2 text-white/70 hover:text-white transition-colors text-sm">
                <Phone size={13} />
                +420 606 688 288
              </a>
              <a href="mailto:martin.jindra@usporasrozumem.cz" className="flex items-center gap-2 text-white/70 hover:text-white transition-colors text-sm">
                <Mail size={13} />
                martin.jindra@usporasrozumem.cz
              </a>
            </div>
          </div>
          <div className="mt-8 pt-6 border-t border-white/10 text-center text-white/30 text-xs">
            © {new Date().getFullYear()} Úspora s rozumem — Martin Jindra. Všechna práva vyhrazena.
          </div>
        </div>
      </footer>
    </div>
  );
}
