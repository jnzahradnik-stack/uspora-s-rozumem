import { Shield, HeartPulse, Car, Home } from "lucide-react"
import {
  ServiceHero,
  StatsStrip,
  QuoteStrip,
  ProcessSection,
  TestimonialSection,
  FAQAccordion,
  ContactSection,
} from "../../components/ServicePage"

const INSURANCE_TYPES = [
  {
    icon: <HeartPulse size={20} className="text-accent" />,
    title: "Životní pojištění",
    text: "Chrání vaši rodinu, pokud by se vám stalo něco vážného. Martin nastaví krytí přesně podle vašeho příjmu a životní situace — ne jen proto, aby vám pojišťovna zaplatila provizi.",
  },
  {
    icon: <Shield size={20} className="text-accent" />,
    title: "Pojištění majetku",
    text: "Dům, byt nebo chalupa — pojistná hodnota musí odpovídat realitě. Podpojistění je nejčastější chyba. Martin zkontroluje, zda máte pojistné nastaveno správně.",
  },
  {
    icon: <Car size={20} className="text-accent" />,
    title: "Pojištění vozidla",
    text: "Povinné ručení i havarijní pojištění — Martin srovná nabídky desítek pojišťoven a doporučí nejlepší poměr ceny a krytí pro váš vůz a způsob využití.",
  },
  {
    icon: <Home size={20} className="text-accent" />,
    title: "Podnikatelské pojištění",
    text: "OSVČ i firmy — pojištění odpovědnosti, přerušení provozu nebo vybavení. Podnikatelské riziko je jiné než osobní. Martin ho zná a nastaví ochranu na míru.",
  },
]

const STEPS = [
  {
    title: "Analýza stávajících smluv",
    text: "Martin projde všechny vaše stávající smlouvy a upozorní na mezery, duplicity nebo předražené produkty. Bezplatně, bez závazku.",
  },
  {
    title: "Návrh optimálního krytí",
    text: "Na základě vaší situace navrhne konkrétní pojistné produkty s parametry. Vždy vysvětlí, co kryjete a co ne.",
  },
  {
    title: "Srovnání pojišťoven",
    text: "Martin pracuje s nabídkami všech hlavních pojišťoven na českém trhu. Vybere tu, která nabízí nejlepší krytí za váš rozpočet.",
  },
  {
    title: "Vyřízení a servis",
    text: "Smlouvu sjednáme rychle — a Martin zůstává po boku i v případě pojistné události. Víte, na koho se obrátit, ne jen na call centrum.",
  },
]

const FAQ = [
  {
    q: "Platí se za revizi smluv nebo konzultaci?",
    a: "Ne. Kompletní revize stávajících pojistných smluv i konzultace jsou zdarma. Martin je odměňován pojišťovnou při sjednání — pro vás jsou služby bez poplatku.",
  },
  {
    q: "Jak poznám, že jsem podpojistěný/á?",
    a: "Podpojistění znamená, že pojistná hodnota ve smlouvě je nižší než skutečná hodnota majetku. V případě pojistné události pak pojišťovna krátí plnění. Martin zkontroluje vaši smlouvu a upozorní na případná rizika.",
  },
  {
    q: "Jak funguje pojišťovací zprostředkovatel — je to pro mě výhodné?",
    a: "Zprostředkovatel jako Martin srovnává nabídky více pojišťoven najednou. Na rozdíl od pojišťovacího agenta konkrétní pojišťovny není vázán jedinou nabídkou. To znamená lepší podmínky pro vás.",
  },
  {
    q: "Co dělám, když mám pojistnou událost?",
    a: "Zavolejte Martinovi — pomůže s nahlášením, vyplněním formulářů a komunikací s pojišťovnou. Nejste na to sami. Tento servis je součástí spolupráce.",
  },
  {
    q: "Jak rychle dostanu novou smlouvu?",
    a: "Standardně do 24 hodin od schválení. U pojišťoven, se kterými Martin pravidelně pracuje, je proces velmi rychlý — zejména u pojištění majetku nebo vozidla.",
  },
  {
    q: "Mohu přejít k jiné pojišťovně v průběhu pojistného roku?",
    a: "U většiny produktů lze smlouvu vypovědět k výročnímu datu. U povinného ručení jsou možnosti flexibilnější. Martin zkontroluje vaši aktuální situaci a doporučí optimální postup.",
  },
]

export default function Pojisteni() {
  return (
    <div>
      <ServiceHero
        category="POJIŠTĚNÍ"
        line1="Pojištění, které"
        italic="skutečně chrání."
        subtitle="Přineste smlouvy — projdeme je spolu. Martin odhalí mezery, duplicity i přeplacené produkty. Pak nastaví ochranu přesně na míru vaší situace."
        heroImage="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1400&h=600&fit=crop&auto=format"
        heroImageAlt="Pojistné dokumenty na stole"
      />

      <StatsStrip
        stats={[
          {
            value: "3 200 Kč",
            label: "průměrná roční úspora",
            sub: "při přechodu na optimálnější smlouvy",
          },
          {
            value: "100%",
            label: "klientů dostalo návrh",
            sub: "revize smluv vždy přinesla doporučení",
          },
          {
            value: "24 h",
            label: "doba vyřízení smlouvy",
            sub: "od schválení po platnou smlouvu",
          },
          {
            value: "0 Kč",
            label: "cena konzultace",
            sub: "revize i sjednání vždy zdarma",
          },
        ]}
      />

      {/* TYPY POJIŠTĚNÍ */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <span className="inline-block text-accent text-xs font-semibold tracking-widest uppercase mb-4">
            OBLASTI
          </span>
          <h2
            className="text-3xl md:text-4xl font-bold text-foreground mb-3"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Pojišťujeme, co je pro vás důležité
          </h2>
          <p className="text-muted-foreground text-lg mb-10 max-w-2xl">
            Životní, majetkové i podnikatelské pojištění — vždy s důrazem na
            skutečnou ochranu, ne jen na papír.
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            {INSURANCE_TYPES.map((item, i) => (
              <div
                key={i}
                className="bg-background rounded-2xl border border-border p-6 flex gap-4"
              >
                <div className="shrink-0 w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                  {item.icon}
                </div>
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
        quote="Většina lidí si myslí, že pojištění je výdaj. Správně nastavené pojištění je jistota — pro vás i vaši rodinu."
        attribution="Martin Jindra, finanční poradce"
      />

      <ProcessSection title="Jak spolupráce probíhá" steps={STEPS} />

      {/* DONESTE SMLOUVY */}
      <section className="py-16 md:py-20 bg-background">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="rounded-3xl overflow-hidden bg-muted aspect-[4/3] order-last md:order-first">
              <img
                src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=700&h=525&fit=crop&auto=format"
                alt="Pojistné smlouvy"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <span className="inline-block text-accent text-xs font-semibold tracking-widest uppercase mb-4">
                REVIZE SMLUV
              </span>
              <h2
                className="text-3xl md:text-4xl font-bold text-foreground mb-6"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Doneste smlouvy.
                <br />
                Projdeme je spolu.
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Mnoho klientů přijde s pojistkami, které uzavřeli před lety a
                nikdy nerevidovali. Zjistí pak, že platili za dvě podobné
                pojistky, nebo naopak měli mezery v krytí, které by je stály
                desetitisíce.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Martin projde každou smlouvu, porovná podmínky a navrhne
                konkrétní kroky. Celé zdarma — a bez tlaku na změnu.
              </p>
            </div>
          </div>
        </div>
      </section>

      <TestimonialSection
        quote="Po celou dobu byl profesionální, ochotný a vždy měl odpovědi na všechny moje otázky. Oceňuji jeho lidský přístup, trpělivost a schopnost rychle reagovat, i když se objevily nějaké komplikace."
        name="Petr Macák — Chodov"
        detail="Zkušenost se spoluprací s Martinem"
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
          title="Doneste smlouvy. Projdeme je spolu."
          text="Napište nebo zavolejte. Martin přijede za vámi nebo se potkáme online — záleží na vás."
          placeholder="Napište, jaké pojistky máte nebo co chcete pojistit."
          serviceDefault="Pojištění — revize smluv"
        />
      </section>
    </div>
  )
}
