export type Testimonial = {
  name: string
  location: string
  service: string
  quote: string
  heroQuote: string
  highlight?: string
}

// Skutečné reference zveřejněné na usporasrozumem.cz/reference/.
export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Alžběta Košková",
    location: "Koberovy",
    service: "Energie, fotovoltaika a financování",
    quote:
      "S panem Jindrou jsem řešila varianty úspor jak v rámci svého podnikání, tak i rodinného bydlení. V turnovské pekárně jsme změnou dodavatele elektřiny ušetřili přes 20 % stávajících nákladů a doma jsme instalovali fotovoltaickou elektrárnu. Pan Jindra mi dokázal nabídnout i výhodné financování celého projektu. Vše proběhlo podle prvotní domluvy — od počátečních návrhů až po vyplacení dotace.",
    heroQuote: "Změnou dodavatele elektřiny jsme ušetřili přes 20 % nákladů.",
    highlight: "úspora přes 20 %",
  },
  {
    name: "Natálie a Jan Nowakovi",
    location: "Cheb",
    service: "Hypotéka",
    quote:
      "Chtěli bychom moc poděkovat panu Jindrovi za vyřízení hypotéky. Vždy byl trpělivý, ochotný a neskutečně rychlý. Pokaždé nám udělal srovnání více možností a ochotně odpověděl na všechny naše dotazy. Profesionální přístup, který se dnes jen tak nevidí. Do budoucna při řešení financí jedině s panem Jindrou!",
    heroQuote: "Při řešení financí jedině s panem Jindrou.",
  },
  {
    name: "Petr Macák",
    location: "Chodov",
    service: "Hypotéka",
    quote:
      "Chci moc poděkovat panu Martinovi za skvělou spolupráci při vyřizování hypotéky. Po celou dobu byl profesionální, ochotný a vždy měl odpovědi na všechny moje otázky. Oceňuji jeho lidský přístup, trpělivost a schopnost rychle reagovat, i když se objevily komplikace. Celý proces díky němu proběhl hladce.",
    heroQuote: "Celý proces hypotéky díky Martinovi proběhl hladce.",
  },
  {
    name: "Martina Dimová a Matěj Horvát",
    location: "Karlovy Vary",
    service: "První hypotéka",
    quote:
      "Jako mladý pár jsme hledali někoho, kdo by nám pomohl s hypotékou na naši první společnou nemovitost. Martin Jindra byl skvělou volbou. Vše nám srozumitelně vysvětlil a provedl nás krok za krokem celým procesem. Jeho přátelský a zároveň profesionální přístup nám dodal potřebný klid.",
    heroQuote: "Vše nám srozumitelně vysvětlil a dodal nám potřebný klid.",
  },
  {
    name: "Jaroslav Herza",
    location: "Loučky",
    service: "Konsolidace a hypotéka",
    quote:
      "Pana Martina Jindru jsem poznal před mnoha lety, kdy jsem potřeboval pomoci s konsolidací půjček a vyřízením hypotéky na nový dům. S hypotékou to nebylo jednoduché, ale pan Jindra odpověď ne ze strany banky nepřijímá a vyčerpá další možnosti, které by jiného ani nenapadly. Z celého srdce doporučuji.",
    heroQuote: "Martin vyčerpá i možnosti, které by jiného ani nenapadly.",
  },
  {
    name: "Vladimír a Asel Kucov",
    location: "Karlovy Vary",
    service: "Hypotéka a konsolidace",
    quote:
      "Martin nám nesmírně pomohl v situaci, kdy jsme potřebovali vyřešit několik finančních záležitostí najednou. Našel komplexní řešení, které zahrnovalo výhodnou hypotéku, konsolidaci našich závazků a prostředky na rekonstrukci. Jeho profesionální a zároveň lidský přístup nám ušetřil spoustu starostí a času.",
    heroQuote: "Díky Martinovi jsme si splnili sen o vlastním domově.",
  },
  {
    name: "Jiří Folvarčík a Miroslava Pavelková",
    location: "Loučky",
    service: "Refinancování hypotéky",
    quote:
      "Martin nám pomohl s refinancováním stávající hypotéky a ušetřil nám tak nemalé peníze na měsíčních splátkách. Jeho znalosti trhu a individuální přístup byly klíčové. Oceňujeme jeho trpělivost a ochotu odpovědět na všechny naše dotazy. Díky němu máme lepší podmínky a větší finanční jistotu.",
    heroQuote: "Máme lepší podmínky a větší finanční jistotu.",
  },
]
