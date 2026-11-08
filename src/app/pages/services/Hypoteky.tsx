import { CheckCircle } from "lucide-react"
import {
  ServiceHero,
  StatsStrip,
  QuoteStrip,
  ProcessSection,
  TestimonialSection,
  FAQAccordion,
  ContactSection,
} from "../../components/ServicePage"

const FOR_WHOM = [
  {
    title: "Kupujete první nemovitost",
    text: "Nevíte, kde začít? Hypotéce se raději vyhýbáte? Martin vám vysvětlí vše srozumitelně a provede celý procesem bez zbytečného žargonu.",
  },
  {
    title: "Refinancujete stávající hypotéku",
    text: "Fixace končí nebo splácíte roky bez změny? S refinancováním ušetříte. Projdeme to a najdeme lepší sazbu.",
  },
  {
    title: "Kupujete investiční nemovitost",
    text: "Byt na pronájem nebo chalupa? Financování investiční nemovitosti má svá specifika. Martin je zná a pomůže nastavit strukturu tak, aby se nemovitost co nejlépe zaplatila.",
  },
  {
    title: "Potřebujete americkou hypotéku",
    text: "Refinancování dovolené nebo rychlá oprava nemovitosti? Americká hypotéka může být výhodná — není vázaná na konkrétní nemovitost. Spočítáme to společně.",
  },
]

const STEPS = [
  {
    title: "Bezplatná analýza situace",
    text: "Martin si nejprve na osobním setkání projde vaši situaci, záměry, plány a možnosti — aby vám mohl doporučit přesně to, co potřebujete.",
  },
  {
    title: "Srovnání 20+ bank",
    text: "Přehlídka bank, které vám přijdou do úvahy a podmínkám. Martin vám jasně představí všechny relevantní nabídky — abyste mohli vybrat.",
  },
  {
    title: "Příprava žádosti a podkladů",
    text: "Zkompletujeme všechny nutné dokumenty tak, aby bankovní schválení proběhlo hladce. Martin vše zařídí — vy jen podepíšete.",
  },
  {
    title: "Podpis a čerpání",
    text: "Zkontrolujeme smlouvy, pohlídáme podmínky. Budeme přítomni na každém kroku — vše skutečně zkontrolujeme ve váš prospěch.",
  },
]

const FAQ = [
  {
    q: "Je vaše zprostředkování skutečně zdarma?",
    a: "Ano. Martin je odměňován bankou po uzavření hypotéky — to je standardní model v ČR. Výše odměny nemá žádný vliv na sazbu, kterou vám banka nabídne. Pro vás je celá konzultace i zprostředkování zdarma.",
  },
  {
    q: "Jak dlouho trvá vyřízení hypotéky?",
    a: "Standardní hypotéka se vyřizuje 4–8 týdnů od první konzultace po čerpání. Refinancování bývá rychlejší — obvykle 3–5 týdnů. Záleží na rychlosti banky a úplnosti dokladů.",
  },
  {
    q: "Mohu refinancovat hypotéku dřív před koncem fixace?",
    a: "Ano, ale obvykle za poplatek za předčasné splacení. Existují výjimky — prodej nemovitosti nebo přechod na konci fixačního období. Vždy konkrétní situaci projdeme a spočítáme, zda se refinancování vyplatí.",
  },
  {
    q: "Musím mít čistý registr?",
    a: "Ne vždy — záleží na konkrétním záznamu a bance. Některé banky přijmou žadatele se záznamy za určitých podmínek. Martin ví, která banka je v tomto ohledu vstřícnější.",
  },
  {
    q: "Co je RPSN a proč nestačí sledovat sazbu?",
    a: "RPSN (roční procentní sazba nákladů) zahrnuje nejen úrokovou sazbu, ale i všechny poplatky spojené s úvěrem — vedení účtu, ocenění nemovitosti, pojistné. Nízká sazba s vysokými poplatky může být dražší než vyšší sazba bez poplatků.",
  },
  {
    q: "Pomůžete mi s odhadem nemovitosti?",
    a: "Ano. Většina bank vyžaduje ocenění nemovitosti certifikovaným odhadcem. Martin doporučí spolehlivého odhadce a zkontroluje, zda ocenění odpovídá tržní hodnotě.",
  },
]

export default function Hypoteky() {
  return (
    <div>
      <ServiceHero
        category="HYPOTÉKY A REFINANCOVÁNÍ"
        line1="Hypotéka, která vám"
        italic="skutečně sedí."
        subtitle="Porovnám nabídky 20+ bank a sjednám hypotéku na míru — s lepšími podmínkami, než jaké vám nabídne přepážka. Provedu vás od první schůzky po klíče od bytu."
        heroImage="https://images.unsplash.com/photo-1664463760781-f159dfe3af30?w=1400&h=600&fit=crop&auto=format"
        heroImageAlt="Podpis hypoteční smlouvy"
      />

      <StatsStrip
        stats={[
          {
            value: "2 400 Kč",
            label: "průměrná měsíční úspora",
            sub: "při refinancování nebo nové hypotéce",
          },
          {
            value: "12 dní",
            label: "průměrná doba vyřízení",
            sub: "hypotéky za standardních podmínek",
          },
          {
            value: "20+",
            label: "bank v nabídce",
            sub: "sjednání hypotéky na míru",
          },
          {
            value: "0 Kč",
            label: "cena konzultace",
            sub: "pro vás vždy zdarma",
          },
        ]}
      />

      {/* PRO KOHO */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <span className="inline-block text-accent text-xs font-semibold tracking-widest uppercase mb-4">
            PRO KOHO
          </span>
          <h2
            className="text-3xl md:text-4xl font-bold text-foreground mb-3"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Poznáváte se v tom?
          </h2>
          <p className="text-muted-foreground text-lg mb-10 max-w-2xl">
            Ať kupujete poprvé nebo refinancujete, jsme tu pro vás.
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            {FOR_WHOM.map((item, i) => (
              <div
                key={i}
                className="bg-background rounded-2xl border border-border p-6 flex gap-4"
              >
                <CheckCircle
                  size={18}
                  className="text-accent shrink-0 mt-0.5"
                />
                <div>
                  <h3 className="font-semibold text-foreground mb-1.5">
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
      </section>

      <QuoteStrip
        quote="Lidé si vezmou hypotéku, co nabídla banka, kde mají účet — aniž by věděli, že jinde by zaplatili o tisíce korun méně každý měsíc."
        attribution="Martin Jindra, po 15 letech praxe a stovkách klientů"
      />

      <ProcessSection title="Jak konkrétně Martin pomůže" steps={STEPS} />

      {/* NEJEN SAZBA ROZHODUJE */}
      <section className="py-16 md:py-20 bg-background">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block text-accent text-xs font-semibold tracking-widest uppercase mb-4">
                CO ROZHODUJE
              </span>
              <h2
                className="text-3xl md:text-4xl font-bold text-foreground mb-8"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Nejen sazba rozhoduje
              </h2>
              <div className="space-y-6">
                {[
                  {
                    title: "Skutečné RPSN",
                    text: "Nízká sazba nestačí — RPSN zahrnuje i poplatky, pojistné a vedení účtu. Hypotéka s 0,2 % nižší sazbou, ale vyššími poplatky, může být dražší.",
                  },
                  {
                    title: "Délka fixace",
                    text: "5 let nebo každé dva roky? Každá situace je jiná. Martin posoudí vaši situaci a doporučí fixaci, která odpovídá vašim plánům.",
                  },
                  {
                    title: "Podmínky předčasného splacení",
                    text: "Finance se zlepší nebo budete chtít prodat? Flexibilita ve smlouvě je klíčová. Podmínky bank se liší — pohlídáme to za vás.",
                  },
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <CheckCircle
                      size={17}
                      className="text-accent shrink-0 mt-0.5"
                    />
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">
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
            <div className="rounded-3xl overflow-hidden bg-muted aspect-[4/3]">
              <img
                src="https://images.unsplash.com/photo-1603796846097-bee99e4a601f?w=700&h=525&fit=crop&auto=format"
                alt="Dokumenty a kalkulačka"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <TestimonialSection
        quote="Vždy byl trpělivý, ochotný a neskutečně rychlý. Pokaždé nám udělal srovnání více možností a ochotně odpověděl na všechny naše dotazy. Profesionální přístup, který se dnes jen tak nevidí."
        name="Natálie a Jan Nowakovi — Cheb"
        detail="Vyřízení hypotéky"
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
          title="Nezávazná konzultace zdarma."
          text="Napište nebo zavolejte. Martin přijede za vámi nebo se potkáme online — záleží na vás."
          placeholder="Kupujete, refinancujete nebo chcete zkrátit splátky — napište, co vás napadne."
          serviceDefault="Hypotéka (nová / refinancování)"
        />
      </section>
    </div>
  )
}
