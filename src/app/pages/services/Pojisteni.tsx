import ServicePage from "../../components/ServicePage";

export default function Pojisteni() {
  return (
    <ServicePage
      title="Pojištění"
      subtitle="Pojišťovací poradenství"
      heroImage="https://images.unsplash.com/photo-1713942590368-09cfc6ae94ce?w=1400&h=700&fit=crop&crop=top&auto=format"
      heroImageAlt="Rodina — ochrana a jistota"
      tagline="Audit smluv, který odhalí přeplácení i nebezpečné mezery v krytí vašeho majetku a zdraví."
      intro="Průměrná česká domácnost platí ročně 40–80 000 Kč na pojistném. Přitom velká část z toho jsou duplicity, zastaralé produkty nebo krytí, které v případě škody stejně nevyplatí to, co čekáte. Dělám audit pojistného portfolia — a výsledkem je vždy buď úspora, nebo lepší ochrana za stejné peníze."
      forWhom={[
        { title: "Nevíte, co máte pojištěné", text: "Máte smlouvy od různých pojišťoven a nevíte, co přesně kryjí? Udělám z toho přehled a řeknu vám, kde jsou mezery." },
        { title: "Platíte pojistky roky bez revize", text: "Pojistky uzavřené před 5–10 lety dnes neodpovídají hodnotě majetku ani životní situaci. Revize odhalí, kde přeplácíte." },
        { title: "Zakládáte rodinu nebo kupujete nemovitost", text: "Nová situace = nové potřeby. Pomohu nastavit ochranu pro celou rodinu — rizikové životní, nemovitost, vozidlo." },
        { title: "Chcete levnější povinné ručení", text: "Porovnám nabídky pojišťoven na trhu. Rozdíly v ceně povinného ručení za stejné vozidlo mohou být 3 000–6 000 Kč ročně." },
        { title: "Máte firmu nebo podnikáte", text: "Pojištění odpovědnosti, majetku nebo vozového parku — firemní pojistky mají jiná pravidla a větší prostor pro optimalizaci." },
        { title: "Chcete jistotu pro případ nemoci nebo úrazu", text: "Úrazové a životní pojištění má smysl, jen pokud je nastaveno správně. Projdeme podmínky a případně nastavíme lépe." },
      ]}
      problem="Pojišťovnictví je obor, kde klienti obvykle zjistí problém až ve chvíli škodné události — a tehdy bývá pozdě. Smlouvy jsou psány složitým jazykem, výluky jsou zakopány hluboko v pojistných podmínkách a pojišťovací poradci mají tendenci prodávat produkty s nejvyšší provizí, ne s nejlepším krytím. Já pracuji pro klienta, ne pro pojišťovnu."
      steps={[
        { number: "1", title: "Sběr smluv a audit", text: "Shromáždíme všechny vaše pojistné smlouvy. Projdu každou z nich — co kryje, co nekryje, jaká je výše krytí a jak odpovídá aktuální hodnotě majetku." },
        { number: "2", title: "Identifikace problémů", text: "Hledám duplicity (stejné riziko pojištěné dvakrát), mezery (riziko bez krytí) a předražení (platíte víc, než odpovídá tržní ceně)." },
        { number: "3", title: "Porovnání trhu", text: "Pro každou oblast porovnám nabídky pojišťoven. Hledám optimální poměr ceny a rozsahu krytí — ne jen nejlevnější variantu." },
        { number: "4", title: "Nové smlouvy a přechod", text: "Připravím nové smlouvy, vysvětlím každý dokument a zařídím přechod nebo ukončení stávajících smluv bez výpadku krytí." },
      ]}
      savings={[
        { name: "Tomáš B.", location: "Cheb", situation: "3 pojistné smlouvy u 3 různých pojišťoven uzavřené v různých obdobích. Duplicitní krytí domácnosti a vozidla.", result: "Konsolidace na 2 smlouvy, odstranění duplicit, přechod k výhodnější pojišťovně.", amount: "Úspora 4 800 Kč/rok" },
        { name: "Martina a Lukáš V.", location: "Karlovy Vary", situation: "Pojištění nemovitosti na 3,5 mil. Kč, skutečná pojistná hodnota po rekonstrukci 5,2 mil. Kč. Podpojištění odhaleno při auditu.", result: "Navýšení krytí o 1,7 mil. Kč za navýšení pojistného o 1 400 Kč/rok.", amount: "Ochrana za 1 400 Kč navíc" },
        { name: "Jan H.", location: "Sokolov", situation: "Povinné ručení + havarijní u původní pojišťovny od roku 2018. Cena každý rok rostla.", result: "Přechod k jiné pojišťovně, stejné nebo lepší podmínky.", amount: "Úspora 5 200 Kč/rok" },
      ]}
      faq={[
        { q: "Kolik stojí audit pojistného portfolia?", a: "Audit je pro vás zdarma. Jsem vázaný zprostředkovatel Broker Trust a.s. — odměnu dostávám od pojišťovny při uzavření nebo převodu smlouvy. Vaše pojistné se tím nezvyšuje." },
        { q: "Mohu ukončit pojistku před koncem pojistného roku?", a: "Ano, zákon dává klientovi právo smlouvu vypovědět ke konci pojistného roku s výpovědní lhůtou 6 týdnů. Existují i jiné zákonné důvody pro okamžité ukončení (zdražení pojistného, škodná událost). Konkrétní situaci projdeme." },
        { q: "Co je podpojištění a proč je nebezpečné?", a: "Podpojištění nastane, když pojistná částka je nižší než skutečná hodnota majetku. V případě škody pak pojišťovna vyplatí jen poměrnou část náhrady. U nemovitostí je to velmi časté — hodnoty rostou, smlouvy ne." },
        { q: "Jak vybíráte pojišťovnu?", a: "Porovnávám nabídky z celého trhu podle rozsahu krytí, výše pojistného a kvality likvidace škod (jak rychle a ochotně pojišťovna platí). Nejlevnější varianta není vždy nejlepší." },
        { q: "Pomůžete i s pojištěním pro firmu?", a: "Ano. Firemní pojišťovnictví zahrnuje pojištění odpovědnosti za škodu, majetku, vozového parku nebo přerušení provozu. Každá firma má jiné potřeby — proberu s vámi konkrétní situaci." },
      ]}
      serviceDefault="Pojištění"
    />
  );
}
