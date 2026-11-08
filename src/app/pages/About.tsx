import { Link } from "react-router"
import {
  CheckCircle,
  ArrowRight,
  Phone,
  Award,
  Heart,
  Eye,
  Users,
} from "lucide-react"
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback"
import martinPhoto from "@/imports/DSC_7690-1.jpg"
import ContactForm from "../components/ContactForm"

const VALUES = [
  {
    icon: Eye,
    title: "Transparentnost",
    text: "Říkám na rovinu, jak jsem odměňován, co mohu a co nemohu ovlivnit. Klient má vždy celý obraz — ne jen ten, který se mi hodí prezentovat.",
  },
  {
    icon: Heart,
    title: "Lidský přístup",
    text: "Finance jsou osobní téma. Neřeším čísla — řeším situaci konkrétního člověka s konkrétními obavami a cíli. Každý klient dostává pozornost, ne šablonu.",
  },
  {
    icon: Users,
    title: "Žádné skryté provize",
    text: "Jsem vázaný zprostředkovatel — ze zákona musím jednat v zájmu klienta. Výběr produktu nikdy není ovlivněn výší provize pro mě.",
  },
  {
    icon: CheckCircle,
    title: "Výsledky, ne sliby",
    text: "Každou spolupráci zakončíme konkrétním číslem. Ušetříte tolik a tolik — ne přibližně, ale přesně. A já za tím číslem stojím.",
  },
]

const TIMELINE = [
  {
    year: "2009",
    title: "Hypotéky a finanční poradenství",
    text: "Začal jsem pomáhat klientům s hypotékami — jedním z největších finančních rozhodnutí v životě. Od začátku pro mě bylo důležité vysvětlovat vše srozumitelně a hledat řešení pro celou rodinu.",
  },
  {
    year: "2014",
    title: "Rozšíření o pojištění",
    text: "Přidal jsem pojišťovnictví. Kontrola pojistných smluv klientů ukázala, jak často lidé platí zbytečně nebo naopak nemají dostatečné krytí.",
  },
  {
    year: "2023",
    title: "Energetika",
    text: "Rozšířil jsem služby o elektřinu, plyn a moderní technologie. Klientům pomáhám najít vhodný tarif, snížit zálohy a zorientovat se v nabídkách na trhu.",
  },
  {
    year: "2024",
    title: "Dotace",
    text: "Začal jsem klientům pomáhat také s dotačními programy, například OPŽP a RES+. Od prvního posouzení až po vyřízení žádosti.",
  },
  {
    year: "2025",
    title: "Vorwerk / Thermomix a Kobold",
    text: "Jako konzultant Vorwerk pomáhám rodinám s chytrými pomocníky pro vaření i úklid. Úspora totiž nemusí být vždy jen o penězích, ale také o čase.",
  },
]

const CERTIFICATIONS = [
  "Vázaný pojišťovací zprostředkovatel — Broker Trust a.s.",
  "Vázaný zprostředkovatel spotřebitelských úvěrů — GOLEM FINANCE s.r.o.",
  "Certifikát Vorwerk — poradce pro Thermomix",
  "Registrace ČNB (Česká národní banka)",
]

export default function About() {
  return (
    <div>
      {/* ── HERO ── */}
      <section className="relative pt-16 bg-[#14233a] overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-block text-white/50 text-xs font-semibold tracking-widest uppercase mb-6 border border-white/20 px-3 py-1 rounded-full">
              O Martinovi
            </span>
            <h1
              className="text-white text-4xl md:text-6xl font-bold mb-6"
              style={{
                fontFamily: "'Playfair Display', serif",
                lineHeight: "1.1",
              }}
            >
              Průvodce,
              <br />
              <em className="not-italic" style={{ color: "#a8d5b8" }}>
                ne poradce.
              </em>
            </h1>
            <p className="text-white/70 text-lg leading-relaxed mb-8">
              Přijedu k vám domů, projdeme vaše finance u stolu a řeknu vám na
              rovinu, kde zbytečně platíte. Srozumitelně, bez tlaku a bez
              skrytých háčků.
            </p>
            <a
              href="tel:+420606688288"
              className="inline-flex items-center gap-2 bg-accent text-white px-7 py-3.5 rounded-full font-semibold hover:bg-accent/90 transition-colors whitespace-nowrap"
            >
              <Phone size={16} /> Zavolat Martinovi
            </a>
          </div>
          <div className="relative">
            <div className="aspect-[3/4] rounded-3xl overflow-hidden bg-[#1e3050]">
              <ImageWithFallback
                src={martinPhoto}
                alt="Martin Jindra"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-xl px-5 py-4">
              <div
                className="text-2xl font-bold text-foreground"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                600+
              </div>
              <div className="text-muted-foreground text-xs">
                spokojených klientů
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── PERSONAL STORY ── */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <span className="inline-block text-accent text-xs font-semibold tracking-widest uppercase mb-6">
            Osobní příběh
          </span>
          <h2
            className="text-4xl font-bold text-foreground mb-8"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Proč to dělám
          </h2>
          <div className="prose-like space-y-5 text-muted-foreground text-lg leading-relaxed">
            <p>
              Začínal jsem v roce 2009 u hypoték — ne proto, že bych měl vizi
              vybudovat firmu, ale proto, že jsem viděl, jak těžké je pro běžnou
              rodinu zorientovat se v nabídkách bank a podmínkách úvěru. Lidé
              nepotřebovali další složité pojmy, ale někoho, kdo jim vše
              vysvětlí a provede je celým procesem.
            </p>
            <p>
              Postupně jsem přidal pojištění, energetiku, dotace a služby
              Vorwerk. Každý obor měl stejný jmenovatel: lidé přeplácejí nebo
              vybírají bez dostatku informací, protože jim chybí jeden člověk,
              který jim vše srozumitelně vysvětlí a pomůže vyřešit.
            </p>
            <p>
              Dnes pracuji jako nezávislý poradce pro rodiny v celé České
              republice. Nejsem zaměstnanec banky ani pojišťovny — nikdo mi
              nestanoví prodejní cíle na konkrétní produkty. Moje odměna závisí
              na spokojenosti klienta, ne na objemu prodeje určité pojišťovny.
            </p>
            <p>
              Co mě motivuje? Konkrétní příběhy. Rodina, která refinancuje
              hypotéku a ušetří 30 000 Kč ročně. Majitel domu, který dostane
              dotaci na tepelné čerpadlo a za rok se mu vytápění zlevní o
              třetinu. Člověk, který měl tři předražené pojistky a já mu z nich
              udělal jednu lepší za méně peněz.
            </p>
            <p className="font-medium text-foreground">
              Tohle je ta práce. Přijdu, projdu to s vámi, řeknu vám čísla a
              pomohu je změnit.
            </p>
          </div>
        </div>
      </section>

      {/* ── TIMELINE ── */}
      <section className="py-20 bg-background">
        <div className="max-w-6xl mx-auto px-6">
          <span className="inline-block text-accent text-xs font-semibold tracking-widest uppercase mb-6">
            Cesta
          </span>
          <h2
            className="text-4xl font-bold text-foreground mb-12"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Jak to začalo
          </h2>
          <div className="relative">
            <div className="hidden md:block absolute left-20 top-0 bottom-0 w-px bg-border" />
            <div className="space-y-8">
              {TIMELINE.map((item, i) => (
                <div key={i} className="flex gap-8 items-start">
                  <div className="w-16 shrink-0 text-right">
                    <span
                      className="text-accent font-bold text-sm"
                      style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                      {item.year}
                    </span>
                  </div>
                  <div className="hidden md:flex w-8 shrink-0 justify-center pt-1.5">
                    <div className="w-3 h-3 rounded-full bg-accent border-2 border-white shadow" />
                  </div>
                  <div className="flex-1 bg-white rounded-2xl p-6 border border-border">
                    <h3 className="font-semibold text-foreground mb-2">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── VALUES ── */}
      <section className="py-20 bg-[#14233a]">
        <div className="max-w-6xl mx-auto px-6">
          <span className="inline-block text-white/40 text-xs font-semibold tracking-widest uppercase mb-6">
            Hodnoty
          </span>
          <h2
            className="text-4xl font-bold text-white mb-12"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Na čem stavím
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((v) => (
              <div
                key={v.title}
                className="bg-white/5 rounded-2xl p-6 border border-white/10 hover:bg-white/8 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center mb-5">
                  <v.icon size={18} style={{ color: "#a8d5b8" }} />
                </div>
                <h3 className="font-semibold text-white mb-3">{v.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed">
                  {v.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WORKING PHOTO STRIP ── */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-muted">
              <img
                src="https://images.unsplash.com/photo-1603796846097-bee99e4a601f?w=600&h=450&fit=crop&auto=format"
                alt="Martin při konzultaci s klientem"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-muted">
              <img
                src="https://images.unsplash.com/photo-1664463760781-f159dfe3af30?w=600&h=450&fit=crop&auto=format"
                alt="Podepisování smlouvy u klienta"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-muted">
              <img
                src="https://images.unsplash.com/photo-1622790410882-c1f00a56083e?w=600&h=450&fit=crop&auto=format"
                alt="Konzultace u klienta doma"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <p className="text-center text-muted-foreground text-sm mt-4">
            Práce u klienta — takto konzultace vypadají v praxi
          </p>
        </div>
      </section>

      {/* ── CERTIFICATIONS ── */}
      <section className="py-16 bg-background">
        <div className="max-w-6xl mx-auto px-6">
          <span className="inline-block text-accent text-xs font-semibold tracking-widest uppercase mb-6">
            Kvalifikace
          </span>
          <h2
            className="text-3xl font-bold text-foreground mb-8"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Certifikace a registrace
          </h2>
          <div className="grid sm:grid-cols-2 gap-4 max-w-2xl">
            {CERTIFICATIONS.map((c) => (
              <div
                key={c}
                className="flex items-start gap-3 bg-white rounded-xl p-4 border border-border"
              >
                <Award size={16} className="text-accent mt-0.5 shrink-0" />
                <span className="text-foreground/80 text-sm">{c}</span>
              </div>
            ))}
          </div>
          <p className="text-muted-foreground text-sm mt-6 max-w-xl">
            IČ: 74976991. Registraci lze ověřit v registru ČNB na adrese
            apl.cnb.cz/apljerrsdad/JERRS.WEB20.ENTRY_PAGE.
          </p>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <span className="inline-block text-accent text-xs font-semibold tracking-widest uppercase mb-4">
                Kontakt
              </span>
              <h2
                className="text-4xl font-bold text-foreground mb-4"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Pojďme se potkat
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                Rád za vámi přijedu a vše s vámi projdu osobně. Konzultace je
                vždy zdarma, bez závazků.
              </p>
              <div className="flex flex-col gap-4">
                <a
                  href="tel:+420606688288"
                  className="flex items-center gap-3 group"
                >
                  <div className="w-11 h-11 rounded-xl bg-accent/10 flex items-center justify-center group-hover:bg-accent transition-colors">
                    <Phone
                      size={17}
                      className="text-accent group-hover:text-white transition-colors"
                    />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground uppercase tracking-wider">
                      Telefon
                    </div>
                    <div className="font-semibold text-foreground">
                      +420 606 688 288
                    </div>
                  </div>
                </a>
                <Link
                  to="/reference"
                  className="inline-flex items-center gap-2 text-accent font-medium mt-4 hover:gap-3 transition-all"
                >
                  Přečíst reference klientů <ArrowRight size={15} />
                </Link>
              </div>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  )
}
