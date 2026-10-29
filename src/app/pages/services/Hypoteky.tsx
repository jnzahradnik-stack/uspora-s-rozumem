import ServicePage from "../../components/ServicePage";

export default function Hypoteky() {
  return (
    <ServicePage
      title="Hypotéky"
      subtitle="Finanční poradenství"
      heroImage="https://images.unsplash.com/photo-1664463760781-f159dfe3af30?w=1400&h=700&fit=crop&auto=format"
      heroImageAlt="Pár podepisuje hypoteční smlouvu"
      tagline="Nová hypotéka nebo refinancování — pomůžu vám vybrat tu správnou z celého trhu."
      intro="Hypotéka je největší finanční závazek vašeho života. Přesto ji většina lidí řeší ve spěchu, u první banky, která jim nabídne schůzku. Já vám dám přehled celého trhu, vysvětlím rozdíly a pomohu vybrat — bez tlaku, bez spěchu."
      forWhom={[
        { title: "Kupujete první nemovitost", text: "Nerozumíte tomu, jak hypotéky fungují? Vysvětlím vám vše od základů — LTV, fixace, RPSN — srozumitelně a bez žargonu." },
        { title: "Chcete refinancovat", text: "Skončila vám fixace nebo chcete lepší podmínky? Provedu vás trhem a zjistím, zda a o kolik ušetříte přechodem k jiné bance." },
        { title: "Plánujete rekonstrukci", text: "Potřebujete navýšit hypotéku nebo vzít stavební spoření? Pomohu porovnat možnosti a vybrat nejvýhodnější kombinaci." },
        { title: "Máte složitější situaci", text: "Podnikáte, máte víc příjmů, nebo jste po rozvodu? Takové případy znám dobře — najdeme banku, která vám vyhoví." },
        { title: "Bojíte se zamítnutí", text: "Nejste si jistí schválením? Předem posoudím vaši bonitu a nastavíme žádost tak, aby měla co největší šanci." },
        { title: "Nemáte čas na banky", text: "Zařídím vše za vás — komunikaci s bankou, doklady, termíny. Vy se ukážete jen na podpis." },
      ]}
      problem="Banky nabízejí desítky různých produktů s různými sazbami, poplatky a podmínkami. Srovnat je objektivně je práce na celý den — a i pak nevíte, jestli vám banka skutečně nabídla nejlepší variantu. Já mám přehled trhu každý den, znám podmínky jednotlivých bank a vím, kde lze vyjednat lepší sazbu."
      steps={[
        { number: "1", title: "Bezplatná konzultace", text: "Zavoláte nebo napíšete. Přijedu za vámi, prodiskutujeme vaši situaci a já si udělám přehled o vašich potřebách, příjmech a plánech." },
        { number: "2", title: "Analýza a porovnání", text: "Provedu kalkulaci přes celý trh — ne jen u jedné nebo dvou bank. Připravím přehled nabídek s komentářem, co je pro vás výhodné a proč." },
        { number: "3", title: "Výběr a žádost", text: "Společně vybereme nejlepší variantu. Kompletně připravím žádost, shromáždím potřebné dokumenty a podám ji za vás." },
        { number: "4", title: "Podpis a čerpání", text: "Provedu vás celým procesem až k podpisu a čerpání. Vysvětlím vám každý dokument, nic vás nezaskočí." },
      ]}
      savings={[
        { name: "Rodina Procházkových", location: "Karlovy Vary", situation: "Refinancování hypotéky 3,2 mil. Kč — skončila jim 5letá fixace u původní banky.", result: "Přechod ke konkurenci, nová sazba 4,79 % vs. původních 5,99 %.", amount: "Úspora 38 400 Kč/rok" },
        { name: "Ondřej K.", location: "Cheb", situation: "Nová hypotéka 2,8 mil. Kč na rodinný dům. Původní nabídka banky: 5,49 %.", result: "Po porovnání trhu a vyjednání: 4,89 % s bezplatným vedením účtu.", amount: "Úspora 16 800 Kč/rok" },
        { name: "Lenka a Pavel M.", location: "Sokolov", situation: "Navýšení hypotéky o 800 tis. Kč na rekonstrukci. Banka odmítla z důvodu hodnoty zástavy.", result: "Nalezena alternativní banka s odlišným oceněním nemovitosti. Úvěr schválen.", amount: "Rekonstrukce za 0 penalizaci" },
      ]}
      faq={[
        { q: "Kolik stojí vaše služba?", a: "Konzultace i celé zprostředkování je pro klienta zdarma. Jsem odměňován bankou, u které hypotéku uzavřeme — to je standardní model zprostředkování v ČR. Výše mé odměny nemá vliv na sazbu, kterou vám banka nabídne." },
        { q: "Mohu refinancovat i před koncem fixace?", a: "Ano, ale obvykle to není výhodné — banka si účtuje poplatek za předčasné splacení. Existují ale výjimky (prodej nemovitosti, změna banky na konci fixace). Proberu s vámi konkrétní situaci." },
        { q: "Jak dlouho trvá celý proces?", a: "Od první konzultace po čerpání hypotéky obvykle 4–8 týdnů. Záleží na rychlosti banky a úplnosti dokladů. Refinancování je obvykle rychlejší — 3–5 týdnů." },
        { q: "Musím mít vlastní úspory?", a: "Banky dnes standardně financují 80–90 % hodnoty nemovitosti (LTV). Zbytek plus náklady na vklad a poplatky potřebujete z vlastních zdrojů. Při koupi za 3 mil. Kč to znamená cca 300–600 tis. Kč." },
        { q: "Pomůžete i lidem na mateřské nebo rodičovské dovolené?", a: "Ano. Mateřská/rodičovská se počítá jako příjem. Záleží na konkrétní výši a délce trvání. Porovnám banky, které k tomuto příjmu přistupují nejlépe." },
        { q: "Co když mám hypotéku i u jiné banky?", a: "Žádný problém. Při refinancování pracujeme s celkovou zadlužeností a výší příjmu. Výsledkem může být konsolidace nebo výběr nejlepší banky pro každý úvěr zvlášť." },
      ]}
      serviceDefault="Hypotéka (nová / refinancování)"
    />
  );
}
