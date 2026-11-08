import { CheckCircle, Zap, Flame, Sun } from "lucide-react"
import {
  ServiceHero,
  StatsStrip,
  QuoteStrip,
  ProcessSection,
  TestimonialSection,
  FAQAccordion,
  ContactSection,
} from "../../components/ServicePage"

const AREAS = [
  {
    icon: <Zap size={18} className="text-accent" />,
    title: "Elektřina",
    text: "Srovnám nabídky dodavatelů elektřiny a optimalizuji tarif podle vaší skutečné spotřeby. Přechod zařídím za vás — vy nic neřešíte.",
  },
  {
    icon: <Flame size={18} className="text-accent" />,
    title: "Plyn",
    text: "Tarify na plyn se liší výrazně dodavatel od dodavatele. Projdu faktury, navrhnu optimální tarif a zajistím přechod bez výpadku dodávky.",
  },
  {
    icon: <Sun size={18} className="text-accent" />,
    title: "Fotovoltaika a baterie",
    text: "Výběr dodavatele, projekt, dotace NZÚ Light až 200 000 Kč — kompletní servis od návrhu po vyúčtování dotace. Návratnost 5–8 let.",
  },
  {
    icon: <CheckCircle size={18} className="text-accent" />,
    title: "Tepelné čerpadlo",
    text: "Přechod z elektrokotle nebo plynu na tepelné čerpadlo — výběr výkonu, dodavatele a dotace z NZÚ nebo kotlíkového programu.",
  },
]

const STEPS = [
  {
    title: "Audit spotřeby",
    text: "Přijedu za vámi a projdeme faktury a smlouvy. Zjistím váš skutečný odběr, tarif a co za něj platíte — a kde jsou peníze navíc.",
  },
  {
    title: "Srovnání trhu",
    text: "Porovnám nabídky dodavatelů elektřiny a plynu. U fotovoltaiky nebo tepelného čerpadla projdu také dotační možnosti a návratnost investice.",
  },
  {
    title: "Doporučení a výběr",
    text: "Dostanete jasné číslo: kolik ušetříte a jak. Vždy vysvětlím, co a proč doporučuji. Nenutím k žádnému konkrétnímu dodavateli — vybíráme spolu.",
  },
  {
    title: "Přechod bez starostí",
    text: "Celý přechod zařídím za vás — od výpovědi stávající smlouvy po aktivaci nové nebo podání dotace. Vy nemusíte dělat nic.",
  },
]

const FAQ = [
  {
    q: "Je přechod dodavatele rizikový?",
    a: "Ne. Přechod je ze zákona regulovaný, distribuce elektřiny zůstává stejná, mění se jen obchodní dodavatel. V praxi se liší jen číslo faktury a výše zálohy. Fyzicky se na nic nesahá.",
  },
  {
    q: "Jak dlouho trvá přechod?",
    a: "Standardní přechod trvá 2–3 měsíce od podpisu smlouvy. Během té doby platíte starému dodavateli. Po skončení smlouvy se přechod dokončí automaticky.",
  },
  {
    q: "Vyplatí se dnes fotovoltaika?",
    a: "Záleží na domě, spotřebě a dostupné dotaci. Průměrně se investice vrátí za 6–10 let. S dotací Nová zelená úsporám (až 200 000 Kč) je návratnost kratší. Konkrétní propočet udělám zdarma.",
  },
  {
    q: "Mohu přejít, když mám pevnou smlouvu?",
    a: "Záleží na podmínkách smlouvy. Většina smluv má výpovědní lhůtu 3 měsíce nebo poplatek za předčasné ukončení. Projdu smlouvu a řeknu vám, co to obnáší.",
  },
  {
    q: "Pomůžete i s tepelným čerpadlem?",
    a: "Ano. Tepelná čerpadla jsou dnes součástí programu Nová zelená úsporám. Pomohu s výběrem typu (vzduch-voda, země-voda), dodavatele i podáním dotace.",
  },
  {
    q: "Platí se za konzultaci nebo srovnání?",
    a: "Ne. Audit spotřeby, srovnání trhu i přechod dodavatele jsou pro vás zdarma. Martin je odměňován dodavatelem nebo z projektové marže při větších zakázkách (solár, tepelné čerpadlo).",
  },
]

export default function Energie() {
  return (
    <div>
      <ServiceHero
        category="ENERGIE A ÚSPORY"
        line1="Energie levněji"
        italic="a bez starostí."
        subtitle="Elektřina, plyn, fotovoltaika nebo tepelné čerpadlo — Martin porovná trh, zařídí přechod a vyřídí dotaci. Průměrná úspora domácnosti je 8 000–12 000 Kč ročně."
        heroImage="https://images.unsplash.com/flagged/photo-1566838616631-f2618f74a6a2?w=1400&h=600&fit=crop&auto=format"
        heroImageAlt="Rodinný dům se solárními panely"
      />

      <StatsStrip
        stats={[
          {
            value: "9 200 Kč",
            label: "průměrná roční úspora",
            sub: "při optimalizaci tarifu a dodavatele",
          },
          {
            value: "6–10 let",
            label: "návratnost fotovoltaiky",
            sub: "s dotací NZÚ Light ještě kratší",
          },
          {
            value: "200 000 Kč",
            label: "max. dotace NZÚ Light",
            sub: "na fotovoltaiku s baterií",
          },
          {
            value: "0 Kč",
            label: "cena konzultace",
            sub: "audit spotřeby a srovnání zdarma",
          },
        ]}
      />

      {/* OBLASTI */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <span className="inline-block text-accent text-xs font-semibold tracking-widest uppercase mb-4">
            OBLASTI
          </span>
          <h2
            className="text-3xl md:text-4xl font-bold text-foreground mb-3"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            S čím konkrétně Martin pomůže
          </h2>
          <p className="text-muted-foreground text-lg mb-10 max-w-2xl">
            Od srovnání tarifů po kompletní realizaci solárního systému — vždy s
            důrazem na reálnou úsporu.
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            {AREAS.map((item, i) => (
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
        quote="Energetický trh je záměrně nepřehledný. Většina domácností přeplácí — ne proto, že nechtějí šetřit, ale proto, že nemají čas to řešit."
        attribution="Martin Jindra, energetický poradce"
      />

      <ProcessSection title="Jak Martin postupuje" steps={STEPS} />

      {/* PŘÍPAD Z PRAXE */}
      <section className="py-16 md:py-20 bg-background">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block text-accent text-xs font-semibold tracking-widest uppercase mb-4">
                PŘÍKLADY Z PRAXE
              </span>
              <h2
                className="text-3xl md:text-4xl font-bold text-foreground mb-8"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Úspora energie v podnikání i doma
              </h2>
              <div className="space-y-6">
                {[
                  {
                    title: "Pekárna — změna dodavatele elektřiny",
                    text: "Po porovnání možností změnila Alžběta Košková dodavatele elektřiny. Podle její reference tím ušetří přes 20 % stávajících nákladů.",
                  },
                  {
                    title: "Rodinný dům — vlastní výroba elektřiny",
                    text: "Současně doma instalovala fotovoltaickou elektrárnu. Martin pomohl s návrhem řešení, financováním i celým postupem.",
                  },
                  {
                    title: "Od návrhu až po vyplacení dotace",
                    text: "Spolupráce zahrnovala celý proces, takže klientka nemusela jednotlivé dodavatele, financování a administrativu koordinovat sama.",
                  },
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <CheckCircle
                      size={17}
                      className="text-accent shrink-0 mt-0.5"
                    />
                    <div>
                      <h3 className="font-semibold text-foreground text-sm mb-1">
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
                src="https://images.unsplash.com/photo-1509391366360-2e959784a276?w=700&h=525&fit=crop&auto=format"
                alt="Solární panely na střeše"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <TestimonialSection
        quote="V turnovské pekárně jsme dokázali změnit dodavatele elektřiny, což mi ušetří přes 20 % stávajících nákladů. Vše proběhlo podle prvotní domluvy."
        name="Alžběta Košková — Koberovy"
        detail="Změna dodavatele elektřiny"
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
          title="Zjistěte, kde přeplácíte."
          text="Napište nebo zavolejte. Martin přijede za vámi a projde faktury přímo u vás."
          placeholder="Napište, co chcete řešit — elektřina, plyn, fotovoltaika nebo tepelné čerpadlo."
          serviceDefault="Energie — audit spotřeby"
        />
      </section>
    </div>
  )
}
