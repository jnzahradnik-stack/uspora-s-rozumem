import { MapPin, Star, CheckCircle, Phone, ArrowRight } from "lucide-react";
import ContactForm from "../components/ContactForm";

const STORIES = [
  {
    initials: "MH",
    name: "Markéta H.",
    location: "Karlovy Vary",
    service: "Hypotéka + Energie",
    year: "2024",
    situation: "Refinancování hypotéky 2,9 mil. Kč — skončila fixace a banka nabídla prodloužení za 5,89 %. Zároveň platila elektřinu od původního dodavatele bez změny 6 let.",
    process: "Martin porovnal trh hypotéky u 8 bank, vyjednal přestup s novou sazbou 4,79 %. Paralelně přešla na výhodnější tarif elektřiny s přechodem zajištěným kompletně Martinem.",
    result: "Hypotéka: úspora 3 200 Kč/měsíc. Elektřina: úspora 680 Kč/měsíc. Celkem 46 560 Kč ročně.",
    highlight: "46 560 Kč/rok",
    quote: "Nikdy bych si nemyslela, že to půjde tak rychle. Martin všechno vyřídil, já se ukázala jen na podpis. A čísla hovoří sama za sebe.",
    rating: 5,
  },
  {
    initials: "TB",
    name: "Tomáš B.",
    location: "Cheb",
    service: "Pojištění",
    year: "2024",
    situation: "Tři pojistné smlouvy u tří různých pojišťoven — životní, domácnost a vozidlo. Uzavírané postupně od roku 2016, nikdy revidované.",
    process: "Audit odhalil duplicitní krytí domácnosti (platil dvakrát za stejné riziko) a předražené povinné ručení. Martin navrhl nové portfolio u dvou pojišťoven s lepším krytím.",
    result: "Roční pojistné sníženo z 18 400 Kč na 13 600 Kč. Krytí majetku navíc navýšeno o 800 000 Kč.",
    highlight: "4 800 Kč/rok",
    quote: "Vůbec jsem netušil, že platím za pojistku dvakrát. Martin to odhalil za hodinu. A výsledek? Platím méně a jsem lépe pojištěný.",
    rating: 5,
  },
  {
    initials: "JN",
    name: "Jana N.",
    location: "Sokolov",
    service: "Dotace + Energie",
    year: "2023",
    situation: "Rodinný dům z roku 1978, plánovaná instalace fotovoltaiky 8 kWp + baterie 10 kWh. Chtěla využít dotaci NZÚ, ale papírování ji děsilo.",
    process: "Martin koordinoval výběr dodavatele (porovnal 4 firmy), připravil žádost NZÚ Light včetně příloh a podal ji kompletně za Janu. Po realizaci zpracoval závěrečné vyúčtování.",
    result: "Dotace NZÚ Light 89 000 Kč schválena a vyplacena. Roční úspora na elektřině 22 000 Kč. Návratnost investice 6,8 roku.",
    highlight: "Dotace 89 000 Kč",
    quote: "Vůbec jsem si neuměla představit, jak to celé zvládnu sama. Martin byl v kontaktu celou dobu — od výběru firmy až po obdržení dotace. Profesionální přístup od začátku do konce.",
    rating: 5,
  },
  {
    initials: "OK",
    name: "Ondřej K.",
    location: "Cheb",
    service: "Hypotéka",
    year: "2024",
    situation: "Nová hypotéka 2,8 mil. Kč na rodinný dům. Původní nabídka banky, kde má Ondřej účet: 5,49 % p.a. Neměl tušení, jestli je to výhodné.",
    process: "Martin porovnal nabídky 9 bank. U dvou vyjednal lepší podmínky. Výsledek: 4,89 % p.a. s bezplatným vedením účtu a bezplatným oceněním nemovitosti.",
    result: "Rozdíl 0,6 % p.a. na 30 letech = úspora 16 800 Kč ročně, celkem přes 500 000 Kč za celou dobu splácení.",
    highlight: "16 800 Kč/rok",
    quote: "Myslel jsem, že banka, kde mám účet, mi dá nejlepší podmínky. Martin mi ukázal, že to tak nefunguje. Ten rozdíl v sazbě mě opravdu překvapil.",
    rating: 5,
  },
  {
    initials: "LM",
    name: "Lenka a Pavel M.",
    location: "Karlovy Vary",
    service: "Pojištění nemovitosti",
    year: "2023",
    situation: "Pojištění rodinného domu uzavřené v roce 2017 na pojistnou částku 3,5 mil. Kč. Po rekonstrukci v roce 2021 se hodnota domu zvýšila na odhadovaných 5,2 mil. Kč.",
    process: "Audit odhalil podpojištění o 1,7 mil. Kč — při totální škodě by pojišťovna vyplatila jen 67 % náhrady. Martin zajistil navýšení krytí a porovnal podmínky trhu.",
    result: "Pojistná částka navýšena na 5,3 mil. Kč za nárůst pojistného o 1 400 Kč ročně. Reálné krytí navýšeno o 1,7 mil. Kč.",
    highlight: "+1 700 000 Kč krytí",
    quote: "Tenhle audit byl nejdůležitější věc, co jsem pro náš dům udělal. Kdybychom měli škodu, přišli bychom o třetinu náhrady a ani nevěděli proč.",
    rating: 5,
  },
  {
    initials: "PK",
    name: "Petr a Eva K.",
    location: "Ostrov",
    service: "Dotace + Tepelné čerpadlo",
    year: "2023",
    situation: "Výměna kotle na tuhá paliva za tepelné čerpadlo vzduch-voda. Celková investice 180 000 Kč. Chtěli využít kotlíkovou dotaci Karlovarského kraje.",
    process: "Martin ověřil dostupnost programu, připravil žádost a koordinoval výběr instalační firmy. Zajistil splnění všech podmínek pro schválení dotace.",
    result: "Dotace 95 000 Kč schválena. Roční úspora na vytápění 18 000 Kč oproti původnímu kotli. Návratnost zbývající investice 4,7 roku.",
    highlight: "Dotace 95 000 Kč",
    quote: "Bez Martina bychom na kotlíkovou dotaci nikdy nenašli. Administrace je složitá a termíny přísné. On to vzal jako svoji věc a dotáhl to.",
    rating: 5,
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={13} className="fill-amber-400 text-amber-400" />
      ))}
    </div>
  );
}

const SERVICE_COLORS: Record<string, string> = {
  "Hypotéka + Energie": "bg-blue-50 text-blue-700",
  "Pojištění": "bg-emerald-50 text-emerald-700",
  "Dotace + Energie": "bg-green-50 text-green-700",
  "Hypotéka": "bg-blue-50 text-blue-700",
  "Pojištění nemovitosti": "bg-emerald-50 text-emerald-700",
  "Dotace + Tepelné čerpadlo": "bg-green-50 text-green-700",
};

export default function References() {
  return (
    <div>
      {/* ── HERO ── */}
      <section className="bg-[#14233a] pt-24 pb-16 px-6">
        <div className="max-w-6xl mx-auto">
          <span className="inline-block text-white/50 text-xs font-semibold tracking-widest uppercase mb-6 border border-white/20 px-3 py-1 rounded-full">
            Reference
          </span>
          <h1 className="text-white text-4xl md:text-6xl font-bold mb-5" style={{ fontFamily: "'Playfair Display', serif" }}>
            Konkrétní příběhy,<br />
            <em className="not-italic" style={{ color: "#a8d5b8" }}>konkrétní čísla.</em>
          </h1>
          <p className="text-white/70 text-xl max-w-2xl">
            Ne obecné citáty, ale skutečné situace — co klienta trápilo, co jsme udělali a kolik ušetřil.
          </p>
          <div className="flex gap-8 mt-10 pt-10 border-t border-white/10">
            {[
              { value: "600+", label: "klientů" },
              { value: "4.9 / 5", label: "průměrné hodnocení" },
              { value: "38 600 Kč", label: "průměrná roční úspora" },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-white text-2xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>{s.value}</div>
                <div className="text-white/50 text-sm">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── STORIES ── */}
      <section className="py-20 bg-background">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-8">
            {STORIES.map((s, i) => (
              <div key={i} className="bg-white rounded-3xl border border-border overflow-hidden flex flex-col shadow-sm">
                {/* Header */}
                <div className="p-7 border-b border-border">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-full bg-accent/15 flex items-center justify-center text-accent font-bold">
                        {s.initials}
                      </div>
                      <div>
                        <div className="font-semibold text-foreground">{s.name}</div>
                        <div className="text-xs text-muted-foreground flex items-center gap-1"><MapPin size={10} />{s.location} · {s.year}</div>
                      </div>
                    </div>
                    <span className={`text-xs font-semibold px-3 py-1 rounded-full ${SERVICE_COLORS[s.service] || "bg-muted text-foreground"}`}>
                      {s.service}
                    </span>
                  </div>
                  <StarRating count={s.rating} />
                </div>

                {/* Body */}
                <div className="p-7 flex-1 space-y-4">
                  <div>
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">Situace</p>
                    <p className="text-foreground/80 text-sm leading-relaxed">{s.situation}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">Co jsme udělali</p>
                    <p className="text-foreground/80 text-sm leading-relaxed">{s.process}</p>
                  </div>
                  <div className="bg-accent/5 rounded-xl p-4 border border-accent/15">
                    <p className="text-xs font-semibold text-accent uppercase tracking-wider mb-1.5">Výsledek</p>
                    <p className="text-foreground/80 text-sm leading-relaxed">{s.result}</p>
                  </div>
                </div>

                {/* Quote + Highlight */}
                <div className="px-7 pb-7">
                  <div className="border-t border-border pt-5 mt-2">
                    <div className="flex items-start justify-between gap-4">
                      <p className="text-foreground/70 text-sm italic leading-relaxed flex-1">&ldquo;{s.quote}&rdquo;</p>
                      <div className="shrink-0 text-right">
                        <div className="text-accent font-bold text-lg whitespace-nowrap" style={{ fontFamily: "'Playfair Display', serif" }}>
                          {s.highlight}
                        </div>
                        <div className="text-muted-foreground text-xs">výsledek</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TRUST NUMBERS ── */}
      <section className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
            Čísla, která hovoří sama za sebe
          </h2>
          <p className="text-muted-foreground mb-12">Ze skutečných případů klientů z Karlovarského kraje a okolí.</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { value: "600+", label: "spokojených klientů", sub: "od roku 2015" },
              { value: "38 600 Kč", label: "průměrná roční úspora", sub: "napříč všemi službami" },
              { value: "4.9 / 5", label: "hodnocení klientů", sub: "z ověřených recenzí" },
              { value: "15+ let", label: "v oboru", sub: "nepřetržitě od 2009" },
            ].map((s) => (
              <div key={s.label} className="bg-background rounded-2xl p-6 border border-border">
                <div className="text-3xl font-bold text-foreground mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>{s.value}</div>
                <div className="text-foreground/80 text-sm font-medium mb-1">{s.label}</div>
                <div className="text-muted-foreground text-xs">{s.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section className="py-20 bg-background">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <span className="inline-block text-accent text-xs font-semibold tracking-widest uppercase mb-4">Chcete být dalším příběhem?</span>
              <h2 className="text-4xl font-bold text-foreground mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
                Začněte konzultací zdarma
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                Přijedu za vámi, projdeme vaši situaci a řeknu vám na rovinu, kde a o kolik můžete ušetřit. Bez závazků.
              </p>
              <a href="tel:+420606688288" className="inline-flex items-center gap-3 group mb-6">
                <div className="w-11 h-11 rounded-xl bg-accent/10 flex items-center justify-center group-hover:bg-accent transition-colors">
                  <Phone size={17} className="text-accent group-hover:text-white transition-colors" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wider">Zavolat přímo</div>
                  <div className="font-semibold text-foreground text-lg">+420 606 688 288</div>
                </div>
              </a>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
