import ServicePage from "../../components/ServicePage";

export default function Dotace() {
  return (
    <ServicePage
      title="Dotace"
      subtitle="Dotační poradenství"
      heroImage="https://images.unsplash.com/photo-1707242450695-c7eda0178ec3?w=1400&h=700&fit=crop&auto=format"
      heroImageAlt="Rekonstrukce rodinného domu"
      tagline="Nová zelená úsporám, OPŽP a další dotační programy — vyřídíme žádost od A do Z."
      intro="Stát každý rok vyplácí stovky milionů korun na renovace domů, zateplení, výměnu kotlů, fotovoltaiku a tepelná čerpadla. Přesto většina vlastníků nemovitostí o žádné dotace nežádá — buď o nich nevědí, nebo se jim zdá administrativa příliš složitá. Já se v dotačním prostředí orientuji a celý proces zařídím za vás."
      forWhom={[
        { title: "Vlastníte rodinný dům", text: "Program Nová zelená úsporám je primárně pro majitele rodinných domů. Dotace na zateplení, okna, kotle, tepelná čerpadla i fotovoltaiku." },
        { title: "Vlastníte bytový dům", text: "Na bytové domy se vztahuje OPŽP (Operační program Životní prostředí) a SVJ mohou žádat o dotace na společné části budovy." },
        { title: "Chystáte rekonstrukci nebo výstavbu", text: "Dotace je třeba plánovat před zahájením prací, ne po nich. Pomohu začlenit dotační možnosti do vašeho záměru od začátku." },
        { title: "Chcete vyměnit kotel na tuhá paliva", text: "Kotlíkové dotace mají regionální programy — v Karlovarském kraji jsou stále dostupné prostředky. Ověřím aktuální podmínky." },
        { title: "Uvažujete o fotovoltaice", text: "NZÚ Light nabízí dotaci na fotovoltaiku a bateriový systém až 200 000 Kč. Kombinace se zelenou elektřinou přináší rychlou návratnost." },
        { title: "Máte nízký příjem", text: "Program NZÚ Oprav dům po babičce je určen pro nízkopříjmové domácnosti s dotací až 95 % způsobilých výdajů." },
      ]}
      problem="Dotační systém v ČR je roztříštěný do desítek programů s různými podmínkami, termíny, formuláři a požadavky na dokumentaci. Chyba v žádosti nebo špatně zvolený program může znamenat zamítnutí nebo vrácení dotace. Já v dotační adminstrativě pracuji pravidelně a vím, kde jsou nejčastější chyby a jak se jim vyhnout."
      steps={[
        { number: "1", title: "Posouzení záměru", text: "Přijedu k vám, prohlédneme záměr (zateplení, kotel, solár…) a zjistím, na které programy máte nárok a jaká je výše dostupné dotace." },
        { number: "2", title: "Výběr programu", text: "Porovnám dostupné dotační tituly — NZÚ, NZÚ Light, OPŽP, krajské programy. Doporučím kombinaci, která maximalizuje podporu." },
        { number: "3", title: "Příprava žádosti", text: "Připravím kompletní žádost včetně příloh — energetický posudek, projektová dokumentace, čestná prohlášení. Zkontroluju, aby bylo vše v pořádku." },
        { number: "4", title: "Podání a sledování", text: "Podám žádost a budu sledovat její stav. V případě výzvy k doplnění dokumentů zareaguji okamžitě. Po realizaci pomohu s závěrečným vyúčtováním." },
      ]}
      savings={[
        { name: "Jana N.", location: "Sokolov", situation: "Instalace fotovoltaiky 8 kWp na rodinném domě z roku 1985. Dotace z programu NZÚ Light.", result: "Dotace 89 000 Kč schválena a vyplacena. Instalace provedena do 3 měsíců od schválení.", amount: "Dotace 89 000 Kč" },
        { name: "SVJ Mánesova 12", location: "Karlovy Vary", situation: "Zateplení bytového domu (8 bytů), výměna oken a dveří, nová střecha. Program OPŽP.", result: "Celková dotace 640 000 Kč. Snížení energetické třídy z D na B.", amount: "Dotace 640 000 Kč" },
        { name: "Petr a Eva K.", location: "Ostrov", situation: "Výměna kotle na tuhá paliva za tepelné čerpadlo vzduch-voda. Kotlíková dotace Karlovarský kraj.", result: "Dotace 95 000 Kč ze 180 000 Kč celkové investice. Roční úspora na vytápění 18 000 Kč.", amount: "Dotace 95 000 Kč" },
      ]}
      faq={[
        { q: "Na co všechno lze dotaci získat?", a: "Nejčastěji: zateplení fasády a střechy, výměna oken a dveří, výměna kotle (plynový, tepelné čerpadlo), fotovoltaika s baterií, větrání s rekuperací. Programy se pravidelně aktualizují — ověřím pro vás aktuální podmínky." },
        { q: "Musím mít projekt před podáním žádosti?", a: "Záleží na programu. U NZÚ Light stačí zjednodušená dokumentace. U OPŽP a větších projektů je potřeba energetický posudek a projektová dokumentace. Pomohu zajistit vše potřebné." },
        { q: "Kdy se dočkám peněz?", a: "Dotace se obvykle vyplácí po realizaci akce a předložení závěrečného vyúčtování. U NZÚ to bývá 2–6 měsíců po dokončení. U OPŽP může být lhůta delší. Existují i zálohy — záleží na programu." },
        { q: "Mohu na dotaci použít libovolného dodavatele?", a: "Ne vždy. Část programů vyžaduje odborného dodavatele s certifikací nebo registrací v systému NZÚ. Pomohu vybrat způsobilého dodavatele a zkontrolovat smlouvu." },
        { q: "Kolik stojí vaše pomoc s dotací?", a: "Záleží na rozsahu záměru. U jednoduchých žádostí (NZÚ Light) je pomoc bezplatná. U větších projektů (OPŽP, komplexní renovace) se domlouváme individuálně. Vždy řeknu předem, co a za kolik." },
      ]}
      serviceDefault="Dotace (Nová zelená úsporám, OPŽP…)"
    />
  );
}
