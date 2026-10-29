import ServicePage from "../../components/ServicePage";

export default function Vorwerk() {
  return (
    <ServicePage
      title="Vorwerk / Thermomix"
      subtitle="Chytrá domácnost"
      heroImage="https://images.unsplash.com/photo-1484154218962-a197022b5858?w=1400&h=700&fit=crop&auto=format"
      heroImageAlt="Moderní kuchyň s chytrými spotřebiči"
      tagline="Thermomix TM7 — kuchyňský pomocník, který vaří za vás, šetří čas i peníze za potraviny."
      intro="Thermomix je víc než robot. Je to kompletní kuchyňský systém, který vás provede přes tisíce receptů krok za krokem — vaří, míchá, váží, hněte, mele, šlehá, sterilizuje, sous-vide. Pomáhám rodinám v Karlovarském kraji Thermomix vyzkoušet, vybrat a pořídit — s osobní prezentací u vás doma."
      forWhom={[
        { title: "Nemáte čas vařit", text: "Thermomix zvládne uvařit celé jídlo za dobu, kdy vy děláte cokoliv jiného. Výsledek je vždy konzistentní a kvalitní." },
        { title: "Chcete vařit zdravěji", text: "Přes 80 000 receptů na platformě Cookidoo® pokrývá diety, alergie, výživové cíle. Víte přesně, co jíte." },
        { title: "Chcete ušetřit za potraviny", text: "Domácí vaření místo polotovarů a restaurací šetří průměrně 3 000–6 000 Kč měsíčně. Thermomix vaření zjednodušuje natolik, že ho skutečně děláte." },
        { title: "Máte malé děti", text: "Příkrmy, zdravé svačiny, polévky — Thermomix je oblíbený u rodin s dětmi pro rychlou přípravu zdravého jídla." },
        { title: "Pečete nebo se zajímáte o gastronomii", text: "Kynuté těsto, sous-vide, fermentace, cukroví — Thermomix zvládne i pokročilé techniky, které jsou jinak časově náročné." },
        { title: "Hledáte dárek pro rodinu", text: "TM7 je investice do kvality života. Jako konzultant mohu domluvit prezentaci a předvést ho u vás doma." },
      ]}
      problem="Příprava jídla zabírá průměrné domácnosti 1–2 hodiny denně. Polotovary a restaurace jsou pohodlné, ale drahé a méně zdravé. Thermomix TM7 tuto rovnici obrací — vaření je rychlé, výsledek předvídatelný a náklady na jídlo klesají. Zároveň je to spotřebič, který musíte vidět v akci, abyste pochopili, co umí. Proto dělám osobní prezentace."
      steps={[
        { number: "1", title: "Bezplatná prezentace u vás doma", text: "Přijedu k vám, uvařím jídlo přímo před vámi a ukážu, co TM7 umí. Žádný závazek, jen ochutnávka a informace." },
        { number: "2", title: "Dotazy a porovnání modelů", text: "Odpovím na všechny otázky, porovnám TM7 s TM6 a vysvětlím rozdíly. Pomohu vybrat správný model pro vaši domácnost." },
        { number: "3", title: "Objednávka a financování", text: "TM7 je dostupný za jednorázovou platbu nebo v měsíčním předplatném. Pomohu vybrat možnost, která vám finančně sedí." },
        { number: "4", title: "Předání a zapracování", text: "Po dodání vám Thermomix předám osobně, ukážu základní funkce a předplatné Cookidoo®. Jsem dostupný na dotazy i po nákupu." },
      ]}
      savings={[
        { name: "Rodina Horáčkových", location: "Karlovy Vary", situation: "4-členná rodina, dříve 4–5× týdně polotovary nebo jídlo z restaurace. Po pořízení TM7 vaří doma 6× týdně.", result: "Odhadem 4 200 Kč měsíčně méně za stravování při stejné nebo lepší kvalitě jídla.", amount: "4 200 Kč/měsíc" },
        { name: "Petra M.", location: "Cheb", situation: "Alergie na lepek v rodině. Hledala způsob, jak vařit bezlepkově bez kompromisů na chuti a čase.", result: "Thermomix + Cookidoo® s filtrem bezlepkových receptů. Vaření rychlejší, rozmanitější.", amount: "Zdravější stravování" },
        { name: "Marek a Klára D.", location: "Sokolov", situation: "Oba pracují na plný úvazek, malé dítě. Vaření zabíralo příliš mnoho času večer.", result: "TM7 připraví večeři za 20–30 minut s minimální aktivní prací. Více času pro rodinu.", amount: "1–1,5 hod./den" },
      ]}
      faq={[
        { q: "Kolik stojí Thermomix TM7?", a: "TM7 je dostupný za jednorázovou cenu nebo v předplatném (měsíční splátky). Přesné aktuální ceny sdělím na prezentaci nebo po telefonu — ceny se mohou měnit s promocemi." },
        { q: "Co je Cookidoo® a musím ho platit?", a: "Cookidoo® je online platforma s více než 80 000 receptů — krok za krokem, s nutričními hodnotami a možností filtrace. Předplatné je součástí koupě TM7 na určitou dobu, pak se platí ročně. I bez Cookidoo® TM7 funguje, ale přijdete o guided cooking." },
        { q: "Jak se liší TM7 od TM6?", a: "TM7 je nejnovější model (2024) s větším dotykovým displejem, rychlejším procesorem a novými funkcemi (automatická teplota, sous-vide bez příslušenství). TM6 je stále výborný stroj za nižší cenu — pomůžu porovnat." },
        { q: "Je to vhodné pro začátečníky v kuchyni?", a: "Ano, přesně pro ně. Recepty na Cookidoo® vedou vás krok za krokem — Thermomix váží ingredience, říká, kdy co přidat, a hlídá teplotu i čas. Není potřeba mít zkušenosti s vařením." },
        { q: "Kde mohu Thermomix vyzkoušet?", a: "Přímo u vás doma! Přijedu za vámi s Thermomixem, uvařím ukázkové jídlo a zodpovím všechny dotazy. Prezentace je bezplatná a nezávazná." },
      ]}
      serviceDefault="Vorwerk / Thermomix"
    />
  );
}
