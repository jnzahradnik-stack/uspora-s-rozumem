import { CheckCircle, Leaf, Zap, Home, Flame } from "lucide-react"
import {
  ServiceHero,
  StatsStrip,
  QuoteStrip,
  ProcessSection,
  TestimonialSection,
  FAQAccordion,
  ContactSection,
} from "../../components/ServicePage"

const PROGRAMS = [
  {
    icon: <Home size={18} className="text-accent" />,
    badge: "NZÚ",
    title: "Nová zelená úsporám",
    text: "Dotace na zateplení, okna, dveře a vzduchotechniku pro rodinné i bytové domy. Standardní program s nejvyšším objemem prostředků.",
  },
  {
    icon: <Zap size={18} className="text-accent" />,
    badge: "NZÚ Light",
    title: "Fotovoltaika a baterie",
    text: "Až 200 000 Kč na fotovoltaický systém s bateriovým úložištěm. Zjednodušená administrativa, rychlé vyřízení.",
  },
  {
    icon: <Flame size={18} className="text-accent" />,
    badge: "Kotlíkové dotace",
    title: "Výměna kotle na tuhá paliva",
    text: "Regionální kotlíkové dotace v Karlovarském kraji — výměna starého kotle za tepelné čerpadlo nebo kondenzační plynový kotel.",
  },
  {
    icon: <Leaf size={18} className="text-accent" />,
    badge: "OPŽP",
    title: "Bytové domy a SVJ",
    text: "Operační program Životní prostředí pro bytové domy a SVJ — zateplení, střechy a společné části budov.",
  },
]

const STEPS = [
  {
    title: "Posouzení záměru",
    text: "Přijedu k vám, prohlédneme záměr — zateplení, kotel, solár, tepelné čerpadlo. Zjistím, na které programy máte nárok a jaká je výše dostupné dotace.",
  },
  {
    title: "Výběr programu",
    text: "Porovnám dostupné dotační tituly a doporučím kombinaci, která maximalizuje podporu. NZÚ, NZÚ Light, OPŽP nebo krajské programy — vždy konkrétní čísla.",
  },
  {
    title: "Příprava žádosti",
    text: "Připravím kompletní žádost včetně příloh — energetický posudek, projektová dokumentace, čestná prohlášení. Zkontroluju, aby bylo vše v pořádku před podáním.",
  },
  {
    title: "Podání a sledování",
    text: "Podám žádost a budu sledovat její stav. V případě výzvy k doplnění dokumentů zareaguji okamžitě. Po realizaci pomohu se závěrečným vyúčtováním.",
  },
]

const FAQ = [
  {
    q: "Na co všechno lze dotaci získat?",
    a: "Nejčastěji: zateplení fasády a střechy, výměna oken a dveří, výměna kotle (plynový, tepelné čerpadlo), fotovoltaika s baterií, větrání s rekuperací. Programy se pravidelně aktualizují — ověřím pro vás aktuální podmínky.",
  },
  {
    q: "Musím mít projekt před podáním žádosti?",
    a: "Záleží na programu. U NZÚ Light stačí zjednodušená dokumentace. U OPŽP a větších projektů je potřeba energetický posudek a projektová dokumentace. Pomohu zajistit vše potřebné.",
  },
  {
    q: "Kdy se dočkám peněz?",
    a: "Dotace se obvykle vyplácí po realizaci akce a předložení závěrečného vyúčtování. U NZÚ to bývá 2–6 měsíců po dokončení. U OPŽP může být lhůta delší. Existují i zálohy — záleží na programu.",
  },
  {
    q: "Mohu na dotaci použít libovolného dodavatele?",
    a: "Ne vždy. Část programů vyžaduje odborného dodavatele s certifikací nebo registrací v systému NZÚ. Pomohu vybrat způsobilého dodavatele a zkontrolovat smlouvu.",
  },
  {
    q: "Kolik stojí vaše pomoc s dotací?",
    a: "Záleží na rozsahu záměru. U jednoduchých žádostí (NZÚ Light) je pomoc bezplatná. U větších projektů (OPŽP, komplexní renovace) se domlouváme individuálně. Vždy řeknu předem, co a za kolik.",
  },
  {
    q: "Lze kombinovat více dotačních programů?",
    a: "Ano, v určitých případech. Například NZÚ na zateplení a NZÚ Light na fotovoltaiku jsou dva samostatné tituly, které lze kombinovat. Podmínky jsou přesně definované — projdeme je spolu.",
  },
]

export default function Dotace() {
  return (
    <div>
      <ServiceHero
        category="DOTACE A STÁTNÍ PODPORA"
        line1="Dotace, na které"
        italic="máte nárok."
        subtitle="Stát ročně vyplácí stovky milionů na renovace domů, fotovoltaiku a tepelná čerpadla. Martin vyřídí celou žádost od A do Z — vy se staráte jen o realizaci."
        heroImage="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1400&h=600&fit=crop&auto=format"
        heroImageAlt="Rekonstrukce rodinného domu"
      />

      <StatsStrip
        stats={[
          {
            value: "50%",
            label: "průměrná výše dotace",
            sub: "z celkových způsobilých nákladů",
          },
          {
            value: "185 000 Kč",
            label: "průměrná výše dotace",
            sub: "na kompletní renovaci rodinného domu",
          },
          {
            value: "5–7 let",
            label: "návratnost investice",
            sub: "fotovoltaika s dotací NZÚ Light",
          },
          {
            value: "0 Kč",
            label: "cena prvního poradenství",
            sub: "zjistěte nárok zdarma",
          },
        ]}
      />

      {/* PROGRAMY */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <span className="inline-block text-accent text-xs font-semibold tracking-widest uppercase mb-4">
            DOSTUPNÉ PROGRAMY
          </span>
          <h2
            className="text-3xl md:text-4xl font-bold text-foreground mb-3"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Dotace, se kterými Martin pracuje
          </h2>
          <p className="text-muted-foreground text-lg mb-10 max-w-2xl">
            Orientujeme se ve všech hlavních dotačních programech a vybereme ten
            správný pro váš záměr.
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            {PROGRAMS.map((item, i) => (
              <div
                key={i}
                className="bg-background rounded-2xl border border-border p-6 flex gap-4"
              >
                <div className="shrink-0 w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                  {item.icon}
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1.5">
                    <h3 className="font-semibold text-foreground">
                      {item.title}
                    </h3>
                    <span className="text-xs font-semibold text-accent bg-accent/10 px-2 py-0.5 rounded-full">
                      {item.badge}
                    </span>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <QuoteStrip
        quote="Většina majitelů domů o dotacích ví, ale nikdo jim neřekl, jak na ně dosáhnout. Přitom peníze tam jsou — stačí podat správnou žádost."
        attribution="Martin Jindra, dotační poradce"
      />

      <ProcessSection
        label="OD NÁPADU PO PENÍZE NA ÚČTĚ"
        title="Jak dotaci skutečně získáte"
        steps={STEPS}
      />

      {/* CASE STUDY */}
      <section className="py-16 md:py-20 bg-background">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block text-accent text-xs font-semibold tracking-widest uppercase mb-4">
                PŘÍKLAD Z PRAXE
              </span>
              <h2
                className="text-3xl md:text-4xl font-bold text-foreground mb-6"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Fotovoltaika, financování a dotace
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Alžběta Košková hledala řešení pro své podnikání i rodinné
                bydlení. Doma chtěla vyrábět vlastní elektřinu, ale potřebovala
                propojit vhodnou technologii, financování a dotační podporu.
              </p>
              <div className="space-y-3">
                {[
                  "Návrh fotovoltaické elektrárny pro vlastní výrobu elektřiny",
                  "Výhodné financování celého projektu",
                  "Koordinace postupu od prvních návrhů",
                  "Dotažení administrativy až po vyplacení dotace",
                ].map((item, i) => (
                  <div key={i} className="flex gap-3">
                    <CheckCircle
                      size={16}
                      className="text-accent shrink-0 mt-0.5"
                    />
                    <span className="text-sm text-foreground/80">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-3xl overflow-hidden bg-muted aspect-[4/3]">
              <img
                src="https://images.unsplash.com/photo-1509391366360-2e959784a276?w=700&h=525&fit=crop&auto=format"
                alt="Solární panely na rodinném domě"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <TestimonialSection
        quote="Doma jsme instalovali fotovoltaickou elektrárnu, která zajistí vlastní výrobu elektřiny. Vše proběhlo podle prvotní domluvy — od počátečních návrhů až po vyplacení dotace."
        name="Alžběta Košková — Koberovy"
        detail="Fotovoltaika, financování a dotace"
      />

      <section id="faq" className="py-16 md:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <span className="inline-block text-accent text-xs font-semibold tracking-widest uppercase mb-4">
            ČASTÉ OTÁZKY
          </span>
          <h2
            className="text-3xl md:text-4xl font-bold text-foreground mb-10"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Na co se klienti ptají nejčastěji
          </h2>
          <FAQAccordion items={FAQ} />
        </div>
      </section>

      <section id="kontakt">
        <ContactSection
          title="Zjistěte, na co máte nárok."
          text="Napište nebo zavolejte. Martin přijede za vámi, prohlédne záměr a sdělí, jakou výši dotace můžete čekat."
          placeholder="Napište, co plánujete — zateplení, fotovoltaiku, tepelné čerpadlo, nebo cokoliv jiného."
          serviceDefault="Dotace — posouzení záměru"
        />
      </section>
    </div>
  )
}
