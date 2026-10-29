import ServicePage from "../../components/ServicePage";

export default function Energie() {
  return (
    <ServicePage
      title="Energie"
      subtitle="Energetické poradenství"
      heroImage="https://images.unsplash.com/flagged/photo-1566838616631-f2618f74a6a2?w=1400&h=700&fit=crop&auto=format"
      heroImageAlt="Rodinný dům se solárními panely"
      tagline="Elektřina, plyn, solár — snížíme vaše zálohy a najdeme tarif, který vám skutečně sedí."
      intro="Energie jsou pro průměrnou domácnost výdaj 30–60 000 Kč ročně. Přitom většina domácností platí o 20–40 % více, než by musela — buď proto, že nikdy nepřešly k levnějšímu dodavateli, nebo proto, že mají nevhodný tarif. Já vám ukážu, kde jsou peníze a jak je dostat zpět."
      forWhom={[
        { title: "Přeplácíte za elektřinu nebo plyn", text: "Máte pocit, že vaše zálohy jsou vysoké, ale nevíte proč? Projdu s vámi faktury a zjistím, kde je problém." },
        { title: "Chcete přejít na jiného dodavatele", text: "Přechod dodavatele je jednodušší, než si myslíte — a může ušetřit tisíce. Porovnám nabídky za vás." },
        { title: "Uvažujete o solárních panelech", text: "Fotovoltaika se dnes vrátí za 6–10 let a kombinuje se s dotacemi. Pomůžu vybrat dodavatele a vyřídit vše od A do Z." },
        { title: "Chcete tepelné čerpadlo", text: "Přechod z plynu nebo elektrokotle na tepelné čerpadlo je velká investice. Spočítám vám návratnost a pomohu s dotací." },
        { title: "Máte firmu nebo pronajímáte", text: "Firemní odběry i pronajaté nemovitosti mají jiné tarify a jiný potenciál úspor. Mám s nimi zkušenosti." },
        { title: "Stěhujete se", text: "Nová smlouva od začátku — postarám se, abyste dostali hned od prvního dne výhodné podmínky." },
      ]}
      problem="Energetický trh je záměrně nepřehledný. Desítky dodavatelů, stovky tarifů, skryté poplatky a podmínky psané drobným písmem. Naprostá většina domácností setrvává u původního dodavatele roky — ne proto, že je nejlevnější, ale proto, že nemají čas to řešit. Já tento trh sleduji každý den."
      steps={[
        { number: "1", title: "Audit spotřeby", text: "Přijedu za vámi a projdeme vaše faktury a smlouvy. Zjistím váš skutečný odběr, tarif a co za něj platíte." },
        { number: "2", title: "Porovnání trhu", text: "Porovnám nabídky na trhu — elektřina, plyn, případně kombinace s tepelným čerpadlem nebo solárními panely." },
        { number: "3", title: "Doporučení a výběr", text: "Dostanete jasné číslo: kolik ušetříte a jak. Nenutím k žádnému konkrétnímu dodavateli — vybíráme spolu." },
        { number: "4", title: "Přechod bez starostí", text: "Celý přechod zařídím za vás — od výpovědi stávající smlouvy po aktivaci nové. Vy nemusíte dělat nic." },
      ]}
      savings={[
        { name: "Vladimír a Hana K.", location: "Karlovy Vary", situation: "Rodinný dům 200 m², tarif D25d, odběr 9 800 kWh/rok. Stávající dodavatel od roku 2019 bez změny.", result: "Přechod k výhodnějšímu dodavateli + optimalizace tarifu.", amount: "Úspora 9 200 Kč/rok" },
        { name: "Michal T.", location: "Mariánské Lázně", situation: "Instalace fotovoltaiky 8 kWp + baterie 10 kWh na rodinném domě. Kombinace s dotací NZÚ.", result: "Dotace 85 000 Kč, roční úspora na energiích 22 000 Kč. Návratnost 6,5 roku.", amount: "Dotace + 22 000 Kč/rok" },
        { name: "Jana S.", location: "Ostrov", situation: "Bytový dům, přechod ze sdružené dodávky na individuální smlouvy pro každý byt.", result: "Přechod k dodavateli s pevnou cenou. Každý nájemník ušetřil průměrně 3 400 Kč ročně.", amount: "3 400 Kč/byt/rok" },
      ]}
      faq={[
        { q: "Je přechod dodavatele rizikový?", a: "Ne. Přechod je ze zákona regulovaný, distribuce elektřiny zůstává stejná, mění se jen obchodní dodavatel. V praxi se liší jen číslo faktury a výše zálohy. Fyzicky se na nic nesahá." },
        { q: "Jak dlouho trvá přechod?", a: "Standardní přechod trvá 2–3 měsíce od podpisu smlouvy. Během té doby platíte starému dodavateli. Po skončení smlouvy se přechod dokončí automaticky." },
        { q: "Vyplatí se dnes fotovoltaika?", a: "Záleží na domě, spotřebě a dostupné dotaci. Průměrně se investice vrátí za 6–10 let. S dotací Nová zelená úsporám (až 200 000 Kč na fotovoltaiku) je návratnost kratší. Konkrétní propočet udělám zdarma." },
        { q: "Mohu přejít, když mám pevnou smlouvu?", a: "Záleží na podmínkách smlouvy. Většina smluv má výpovědní lhůtu 3 měsíce nebo poplatek za předčasné ukončení. Projdu smlouvu a řeknu vám, co to obnáší." },
        { q: "Pomůžete i s tepelným čerpadlem?", a: "Ano. Tepelná čerpadla jsou dnes součástí programu Nová zelená úsporám. Pomohu s výběrem typu (vzduch-voda, země-voda), dodavatele i podáním dotace." },
      ]}
      serviceDefault="Energie (elektřina, plyn, solár)"
    />
  );
}
