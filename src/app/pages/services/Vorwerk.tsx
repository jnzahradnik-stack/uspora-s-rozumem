import { CheckCircle, Utensils, Snowflake, Wind, Droplets, Sparkles } from "lucide-react";
import { ServiceHero, StatsStrip, QuoteStrip, ProcessSection, TestimonialSection, FAQAccordion, ContactSection } from "../../components/ServicePage";

const FEATURES = [
  { icon: <Utensils size={18} className="text-accent" />, title: "Vaří, míchá, váží", text: "Thermomix TM7 nahradí více než 20 kuchyňských spotřebičů. Vaří, míchá, váží, hněte, mele, šlehá — vše v jednom přístroji." },
  { icon: <Sparkles size={18} className="text-accent" />, title: "Guided cooking", text: "Cookidoo® — přes 80 000 receptů krok za krokem. Přístroj vás provede celým procesem a hlídá teplotu i čas." },
  { icon: <Snowflake size={18} className="text-accent" />, title: "Sous-vide vaření", text: "Přesná kontrola teploty pod 100 °C umožňuje sous-vide techniku bez speciálního příslušenství — restaurační výsledky doma." },
  { icon: <Wind size={18} className="text-accent" />, title: "Vaření v páře", text: "Přiložená Varoma nádoba umožňuje zdravé vaření v páře — zelenina, ryby i celá jídla se připravují šetrně a rychle." },
  { icon: <Droplets size={18} className="text-accent" />, title: "Dětská výživa a alergie", text: "Příkrmy, bezlepkové recepty, nízkokalorická jídla — Cookidoo® umožňuje filtrovat podle alergií a výživových cílů." },
  { icon: <CheckCircle size={18} className="text-accent" />, title: "10 let životnosti", text: "Thermomix je investice na roky. Vorwerk nabízí záruční i pozáruční servis a zpětnou kompatibilitu příslušenství." },
];

const TM_STEPS = [
  { title: "Bezplatná prezentace u vás doma", text: "Martin přijede za vámi, uvaří jídlo přímo před vámi a ukáže, co TM7 umí v praxi. Žádný závazek — jen ochutnávka a informace." },
  { title: "Dotazy a porovnání modelů", text: "Odpovím na všechny otázky, porovná TM7 s TM6 a vysvětlí rozdíly. Pomůže vybrat správný model pro vaši domácnost a způsob vaření." },
  { title: "Objednávka a financování", text: "TM7 je dostupný za jednorázovou platbu nebo v měsíčním předplatném. Martin pomůže vybrat možnost, která vám finančně sedí." },
];

const KOBOLD_PRODUCTS = [
  { name: "VR7", desc: "Robotický vysavač s mopem — automaticky vysává a mopuje celou plochu bez zásahu." },
  { name: "VK7", desc: "Bezdrátový vysavač s turbokartáčem — pro rychlý úklid celého domu." },
  { name: "SP7", desc: "Robotický vysavač s přesnou navigací a mapováním místností." },
  { name: "FP7", desc: "Podlahový čistič s dvojitou akcí — mytí i sušení v jednom průchodu." },
  { name: "EB350", desc: "Akumulátorový vysavač s dlouhou výdrží pro větší plochy." },
];

const FAQ = [
  { q: "Kolik stojí Thermomix TM7?", a: "TM7 je dostupný za jednorázovou cenu nebo v předplatném (měsíční splátky). Přesné aktuální ceny sdělím na prezentaci nebo po telefonu — ceny se mohou měnit s promocemi." },
  { q: "Co je Cookidoo® a musím ho platit?", a: "Cookidoo® je online platforma s více než 80 000 receptů. Předplatné je součástí koupě TM7 na určitou dobu, pak se platí ročně. I bez Cookidoo® TM7 funguje, ale přijdete o guided cooking." },
  { q: "Jak se liší TM7 od TM6?", a: "TM7 je nejnovější model s větším dotykovým displejem, rychlejším procesorem a novými funkcemi (automatická teplota, sous-vide bez příslušenství). TM6 je stále výborný stroj za nižší cenu — pomůžu porovnat oba modely." },
  { q: "Je Thermomix vhodný pro začátečníky v kuchyni?", a: "Ano, přesně pro ně. Recepty na Cookidoo® vedou vás krok za krokem — Thermomix váží ingredience, říká, kdy co přidat, a hlídá teplotu i čas. Není potřeba mít zkušenosti s vařením." },
  { q: "Kde mohu Thermomix vyzkoušet?", a: "Přímo u vás doma. Martin přijede za vámi s Thermomixem, uvaří ukázkové jídlo a zodpoví všechny dotazy. Prezentace je bezplatná a nezávazná." },
];

export default function Vorwerk() {
  return (
    <div>
      <ServiceHero
        category="THERMOMIX & KOBOLD"
        line1="Thermomix TM7."
        italic="Kuchyň, která vaří za vás."
        subtitle="Martin je certifikovaný konzultant Vorwerk pro Karlovarský kraj. Přijede za vámi, uvaří ukázkové jídlo a ukáže, co Thermomix TM7 skutečně umí."
        heroImage="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1400&h=600&fit=crop&auto=format"
        heroImageAlt="Moderní kuchyň"
        ctaLabel="Domluvit prezentaci"
      />

      {/* INTRO + STATS */}
      <section className="py-16 md:py-20 bg-background">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <span className="inline-block text-accent text-xs font-semibold tracking-widest uppercase mb-4">JEDEN PŘÍSTROJ</span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
                Celá kuchyň.
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Thermomix TM7 nahradí mixér, hrnce, váhu, soufflé pánev, sous-vide přístroj, sekáčku na zeleninu a parní hrnec. Jeden přístroj, tisíce receptů, méně úklidu.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Průměrná rodina s Thermomixem vaří doma o 30–40 % více než bez něj — protože vaření je rychlejší, výsledek předvídatelný a receptů je dost na celý rok.
              </p>
            </div>
            <div className="rounded-3xl overflow-hidden bg-muted aspect-[4/3]">
              <img
                src="https://images.unsplash.com/photo-1484154218962-a197022b5858?w=700&h=525&fit=crop&auto=format"
                alt="Thermomix v moderní kuchyni"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* 3 STATS */}
          <div className="grid grid-cols-3 gap-6 border-t border-border pt-12">
            {[
              { value: "80 000+", label: "receptů na Cookidoo®", sub: "celosvětová online platforma" },
              { value: "3–6 tis.", label: "Kč úspora měsíčně", sub: "méně polotovarů a restaurací" },
              { value: "20+", label: "funkcí v jednom", sub: "vaření, míchání, vážení, sous-vide..." },
            ].map((s, i) => (
              <div key={i} className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-foreground mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>{s.value}</div>
                <div className="text-xs font-semibold text-foreground/80 mb-0.5">{s.label}</div>
                <div className="text-xs text-muted-foreground">{s.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <span className="inline-block text-accent text-xs font-semibold tracking-widest uppercase mb-4">CO THERMOMIX UMÍ</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-10" style={{ fontFamily: "'Playfair Display', serif" }}>
            Klíčové funkce a vlastnosti
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {FEATURES.map((f, i) => (
              <div key={i} className="bg-background rounded-2xl border border-border p-5 flex gap-3">
                <div className="shrink-0 w-9 h-9 rounded-xl bg-accent/10 flex items-center justify-center">{f.icon}</div>
                <div>
                  <h3 className="font-semibold text-foreground text-sm mb-1">{f.title}</h3>
                  <p className="text-muted-foreground text-xs leading-relaxed">{f.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <QuoteStrip
        quote="Thermomix se nekoupí v obchodě — vyzkoušíte ho u sebe doma, v reálné kuchyni, s reálným jídlem. Teprve pak se rozhodnete."
        attribution="Martin Jindra, konzultant Vorwerk"
      />

      <ProcessSection
        label="JAK TO FUNGUJE"
        title="Thermomix se nekupuje v obchodě"
        steps={TM_STEPS}
      />

      {/* KOBOLD */}
      <section className="py-16 md:py-20 bg-background">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <span className="inline-block text-accent text-xs font-semibold tracking-widest uppercase mb-4">KOBOLD</span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
                Úklid, který doma udělá Kobold.
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Kobold je prémiová řada chytrých vysavačů a podlahových čističů od Vorwerku. Modulární systém pokryje celý dům — od robotického vysavače po ruční akumulátorový přístroj.
              </p>
              <div className="space-y-3">
                {KOBOLD_PRODUCTS.map((p, i) => (
                  <div key={i} className="flex gap-3 items-start">
                    <span className="inline-block mt-0.5 bg-accent text-white text-xs font-bold px-2 py-0.5 rounded shrink-0">{p.name}</span>
                    <p className="text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-3xl overflow-hidden bg-muted aspect-[4/3]">
              <img
                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=700&h=525&fit=crop&auto=format"
                alt="Chytrý robotický vysavač"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <TestimonialSection
        quote="Prezentace trvala hodinu, Martin uvařil risotto a zeleninu v páře. Objednali jsme hned — a od té doby vaříme doma každý den. Změnilo nám to přístup k jídlu i rodinný rozpočet."
        name="Alena F. — Karlovy Vary"
        detail="Thermomix TM7, 2024"
      />

      <section id="faq" className="py-16 md:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <span className="inline-block text-accent text-xs font-semibold tracking-widest uppercase mb-4">ČASTÉ OTÁZKY</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-10" style={{ fontFamily: "'Playfair Display', serif" }}>
            Na co se klienti ptají nejčastěji
          </h2>
          <FAQAccordion items={FAQ} />
        </div>
      </section>

      <section id="kontakt">
        <ContactSection
          title="Chcete Thermomix vyzkoušet?"
          text="Napište nebo zavolejte. Martin přijede za vámi a uvaří ukázkové jídlo přímo u vás doma — bez závazku."
          placeholder="Napište, kde jste a kdy by se vám prezentace hodila."
          serviceDefault="Thermomix — prezentace"
        />
      </section>
    </div>
  );
}
