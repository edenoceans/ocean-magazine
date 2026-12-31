import { useLanguage } from "../i18n/LanguageContext";
import coverJune2026 from "../assets/cover-june-2026.jpeg";
import coverJuly2026En from "../assets/cover-july-2026-en.jpeg";
import coverJuly2026Fr from "../assets/cover-july-2026-fr.jpeg";
import coverAugust2026En from "../assets/cover-august-2026-en.jpeg";
import coverAugust2026Fr from "../assets/cover-august-2026-fr.jpeg";
import coverAugust2026De from "../assets/cover-august-2026-de.jpg";
import coverSeptember2026En from "../assets/cover-september-2026-en.jpg";
import coverSeptember2026Fr from "../assets/cover-september-2026-fr.jpg";
import coverSeptember2026De from "../assets/cover-september-2026-de.jpg";
import coverOctober2026En from "../assets/cover-october-2026-en.jpg";
import coverOctober2026Fr from "../assets/cover-october-2026-fr.jpg";
import coverOctober2026De from "../assets/cover-october-2026-de.jpg";

const DownloadIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="w-[15px] h-[15px] flex-shrink-0"
  >
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
    <polyline points="7 10 12 15 17 10"></polyline>
    <line x1="12" y1="15" x2="12" y2="3"></line>
  </svg>
);

export default function MagazineLibrary() {
  const { t } = useLanguage();

  const issues = [
    {
      key: "june-2026",
      quarterTag: "June 2026",
      cover: coverJune2026,
      coverAlt: "OCEANS Magazine June 2026 cover",
      vol: "June Edition",
      title: "The Secret to Happiness",
      body: "Slow travel, sailing to success, funding your next big idea, and the downsides of passion as a business model.",
      href: "https://drive.google.com/file/d/1CWtyZ098FRVvyqEzq8j70AA_F2WiAPz7/view?usp=sharing",
      downloadLabel: "Download PDF",
    },
    {
      key: "july-2026-en",
      quarterTag: "July 2026",
      langTag: "EN",
      cover: coverJuly2026En,
      coverAlt: "OCEANS Magazine July 2026 cover, English edition",
      vol: "July Edition · Vol. 03",
      title: "The Audacity to Rise",
      body: "Ndileka Mandela on wisdom and leadership, Africa-diaspora business synergy, and predators in the workplace.",
      href: "https://drive.google.com/file/d/1GQc3hBPQxiQkZ7dauanQkeJIX4Hbqu_X/view?usp=sharing",
      downloadLabel: "Download PDF",
    },
    {
      key: "july-2026-fr",
      quarterTag: "Juillet 2026",
      langTag: "FR",
      cover: coverJuly2026Fr,
      coverAlt:
        "Couverture du magazine OCEANS, Juillet 2026, édition française",
      vol: "Édition de Juillet · Vol. 03",
      title: "L'Audace de s'Élever",
      body: "Ndileka Mandela, la synergie affaires Afrique-Diaspora, et les prédateurs sur le lieu de travail.",
      href: "https://drive.google.com/file/d/1fVF4CUdF1b34bE3Qi0Z9MyOwzJwtQE9y/view?usp=sharing",
      downloadLabel: "Télécharger le PDF",
    },
    {
      key: "august-2026-en",
      quarterTag: "August 2026",
      langTag: "EN",
      cover: coverAugust2026En,
      coverAlt: "OCEANS Magazine August 2026 cover, English edition, Vol. 04",
      vol: "August Edition · Vol. 01, Issue 03",
      titleKey: "augustTitle",
      bodyKey: "augustBody",
      href: "https://forms.gle/cDXejgB4SV5wmZsm7",
      downloadKey: "downloadPdf",
    },
    {
      key: "august-2026-fr",
      quarterTag: "Août 2026",
      langTag: "FR",
      cover: coverAugust2026Fr,
      coverAlt:
        "Couverture du magazine OCEANS, Août 2026, édition française, Vol. 04",
      vol: "Édition d'Août · Vol. 01, Numéro 03",
      titleKey: "L'Avenir de l'Afrique est Vert",
      bodyKey:
        "Faire naître la renaissance agricole — ainsi que le parcours de Karen Hendrickson vers le Ghana, et bien plus dans ce numéro.",
      href: "https://forms.gle/aqGzcXxR8vCyKHt88",
      downloadKey: "Télécharger le PDF",
    },
    {
      key: "august-2026-fr",
      quarterTag: "August 2026",
      langTag: "DE",
      cover: coverAugust2026De,
      coverAlt:
        "OCEANS Magazin Cover August 2026, deutsche Ausgabe, Vol. 01 Ausgabe 03",
      vol: "August-Ausgabe · Vol. 01, Ausgabe 03",
      titleKey: "Afrikas Zukunft ist Grün",
      bodyKey:
        "Die landwirtschaftliche Renaissance einleiten — außerdem Karen Hendricksons Umzug nach Ghana und mehr in dieser Ausgabe.",
      href: "https://forms.gle/aqGzcXxR8vCyKHt88",
      downloadKey: "PDF herunterladen",
    },
    {
      key: "september-2026-en",
      quarterTag: "Septmber 2026",
      langTag: "EN",
      cover: coverSeptember2026En,
      coverAlt:
        "OCEANS Magazine September 2026 cover, English edition, Vol. 01 Issue 04",
      vol: "September Edition · Vol. 01, Issue 04",
      titleKey: "Exclusive: State Rep. Carol Kazeem",
      bodyKey:
        "Plus the injustice widows face across Africa, surviving a business-destroying fire, and the art of saying no.",
      href: "https://drive.google.com/file/d/1AXEIPFGCAgZX8z-KNyJdq12v2jRZ8oB6/view?usp=sharing",
      downloadKey: "downloadPdf",
      readHref: "/read?issue=september-en&page=1",
      readLabel: "📖 Read Online · Flipbook",
    },
    {
      key: "september-2026-fr",
      quarterTag: "Septmbre 2026",
      langTag: "FR",
      cover: coverSeptember2026Fr,
      coverAlt:
        "Couverture du magazine OCEANS, Septembre 2026, édition française, Vol. 01 Numéro 04",
      vol: "Édition de Septembre · Vol. 01, Numéro 04",
      titleKey: "Exclusif : Députée d'État Carol Kazeem",
      bodyKey:
        "Ainsi que l'injustice faite aux veuves en Afrique, survivre à un incendie dévastateur, et l'art de dire non.",
      href: "https://drive.google.com/file/d/1AEeMG_TahyBpx8z0goyEuDk4rS0RaOF-/view?usp=sharing",
      downloadKey: "Télécharger le PDF",
      readHref: "/read?issue=september-fr&page=1",
      readLabel: "📖 Lire en ligne · Feuilleter",
    },
    {
      key: "september-2026-de",
      quarterTag: "Septmber 2026",
      langTag: "DE",
      cover: coverSeptember2026De,
      coverAlt:
        "OCEANS Magazin Cover September 2026, deutsche Ausgabe, Vol. 01 Ausgabe 04",
      vol: "September-Ausgabe · Vol. 01, Ausgabe 04",
      titleKey: "Exklusiv: Staatsabgeordnete Carol Kazeem",
      bodyKey:
        "Außerdem die Ungerechtigkeit gegenüber Witwen in Afrika, das Überleben eines verheerenden Feuers, und die Kunst, Nein zu sagen.",
      href: "https://rebrand.ly/ky7xw8m",
      downloadKey: "PDF herunterladen",
    },
    {
      key: "october-2026-en",
      quarterTag: "October 2026",
      langTag: "EN",
      cover: coverOctober2026En,
      coverAlt:
        "OCEANS Magazine October 2026 cover, English edition, Vol. 02 Issue 01",
      vol: "October Edition · Vol. 02, Issue 01",
      titleKey: "Special Feature: Dr. Olapeju Simoyan",
      bodyKey:
        "An insightful conversation on addiction, authorship & music therapy — plus the highest paying jobs in Africa & the Caribbean, and five investor-ready businesses to start before 2027.",
      href: "https://drive.google.com/file/d/1ozpWD7B_fgYuHTePW6mb09YdumQYD4Gk/view?usp=sharing",
      downloadKey: "Download PDF",
      readHref: "/read?issue=october-en&page=1",
      readLabel: "📖 Read Online · Flipbook",
    },
    {
      key: "october-2026-fr",
      quarterTag: "Octobre 2026",
      langTag: "FR",
      cover: coverOctober2026Fr,
      coverAlt:
        "Couverture du magazine OCEANS, Octobre 2026, édition française, Vol. 02 Numéro 01",
      vol: "Édition d'Octobre · Vol. 02, Numéro 01",
      titleKey: "Entretien Spécial : Dr Olapeju Simoyan",
      bodyKey:
        "Une conversation enrichissante sur la dépendance, l'autorité et la musicothérapie — ainsi que les emplois les mieux payés en Afrique et dans les Caraïbes, et cinq entreprises prêtes pour les investisseurs à lancer avant 2027.",
      href: "https://drive.google.com/file/d/1SGNxaeOXGU8RxrYfUzuuv46T5zUlNJQA/view?usp=sharing",
      downloadKey: "Télécharger le PDF",
      readHref: "/read?issue=october-fr&page=1",
      readLabel: "📖 Lire en ligne · Feuilleter",
    },
    {
      key: "october-2026-de",
      quarterTag: "Oktober 2026",
      langTag: "DE",
      cover: coverOctober2026De,
      coverAlt:
        "OCEANS Magazin Cover Oktober 2026, deutsche Ausgabe, Vol. 02 Ausgabe 01",
      vol: "Oktober-Ausgabe · Vol. 02, Ausgabe 01",
      titleKey: "Spezial-Interview: Dr. Olapeju Simoyan",
      bodyKey:
        "Ein aufschlussreiches Gespräch über Sucht, Autorität und Musiktherapie — außerdem die bestbezahlten Jobs in Afrika und der Karibik, und fünf investorenreife Geschäftsideen, die man vor 2027 starten kann.",
      href: "https://drive.google.com/file/d/1M58IOmNs8jbZzh_VgfzKsEmcwgg4sGV9/view?usp=sharing",
      downloadKey: "PDF herunterladen",
    },
    {
      key: "november-2026-en",
      quarterTag: "November 2026",
      langTag: "EN",
      cover: "/covers/november-2026-en.png",
      coverAlt: "OCEANS Magazine November 2026 English cover, Vol. 02 Issue 02",
      vol: "November Edition · Vol. 02, Issue 02",
      title: "A Thanksgiving Story",
      body: "Dealing with heartbreak, overcoming phobias, job interview strategies, smart investing in 2027, and creative businesses around the world.",
      href: "https://forms.gle/ciTrm7oDaEwqyuEB7",
      downloadLabel: "Access November Edition",
      readHref: "/read?issue=november-en&page=1",
      readLabel: "📖 Read Online · Flipbook",
    },
    {
      key: "november-2026-fr",
      quarterTag: "Novembre 2026",
      langTag: "FR",
      cover: "/covers/november-2026-fr.png",
      coverAlt: "Couverture OCEANS Novembre 2026, Vol. 02 Numéro 02",
      vol: "Édition de Novembre · Vol. 02, Numéro 02",
      title: "Une Histoire de Gratitude",
      body: "Surmonter les chagrins d’amour, vaincre les phobies courantes, réussir un entretien d’embauche et investir intelligemment en 2027.",
      href: "https://forms.gle/Batfu5pq6bu6t3yT9",
      downloadLabel: "Accéder au numéro de novembre",
      readHref: "/read?issue=november-fr&page=1",
      readLabel: "📖 Lire en ligne · Feuilleter",
    },
    {
      key: "november-2026-de",
      quarterTag: "November 2026",
      langTag: "DE",
      cover: "/covers/november-2026-de.png",
      coverAlt: "OCEANS Magazin November 2026, Vol. 02 Ausgabe 02",
      vol: "November-Ausgabe · Vol. 02, Ausgabe 02",
      title: "Eine Geschichte des Dankes",
      body: "Mit Liebeskummer umgehen, häufige Phobien überwinden, Vorstellungsgespräche meistern und klug investieren im Jahr 2027.",
      href: "https://forms.gle/bK8U6A8KnFExERE7A",
      downloadLabel: "November-Ausgabe öffnen",
    },
    {
      key: "december-2026-en",
      quarterTag: "December 2026",
      langTag: "EN",
      cover: "/covers/december-2026-en.webp",
      coverAlt: "OCEANS Magazine December 2026 corrected English Christmas cover",
      vol: "December Edition · Vol. 02, Issue 03",
      title: "Christmas, Celebration & Impact",
      body: "Women of the Year 2026, festive fashion, Christmas gift ideas, wellness, relationships and a special holiday message. Read the corrected 146-page edition online.",
      readHref: "/read?issue=december-en&page=1",
      readLabel: "📖 Read December · Flipbook",
      href: "https://forms.gle/CYv6BgEiWHZCSRED9",
      downloadLabel: "Subscribe · December English",
    },
    {
      key: "december-2026-fr",
      quarterTag: "Décembre 2026",
      langTag: "FR",
      cover: "/covers/december-2026-fr.webp",
      coverAlt: "OCEANS Magazine December 2026 French Christmas cover",
      vol: "Édition de décembre · Vol. 02, n° 03",
      title: "Joyeux Noël · OCEANS",
      body: "Femmes d’OCEANS de l’année 2026, mode festive, bien-être et histoires inspirantes. Lisez les 146 pages en ligne.",
      readHref: "/read?issue=december-fr&page=1",
      readLabel: "📖 Lire décembre · Flipbook",
    },
    {
      key: "december-2026-de",
      quarterTag: "Dezember 2026",
      langTag: "DE",
      cover: "/covers/december-2026-de.webp",
      coverAlt: "OCEANS Magazine December 2026 German Christmas cover",
      vol: "Dezember-Ausgabe · Vol. 02, Ausgabe 03",
      title: "Frohe Weihnachten · OCEANS",
      body: "Frauen des Jahres 2026, festlicher Lifestyle, Wohlbefinden und inspirierende Geschichten. Lesen Sie alle 146 Seiten online.",
      readHref: "/read?issue=december-de&page=1",
      readLabel: "📖 Dezember lesen · Flipbook",
      href: "https://forms.gle/ywXSDcSdMU3X1rSv7",
      downloadLabel: "Abonnieren · Dezember Deutsch",
    },
    {
      key: "january-2027-en",
      quarterTag: "January 2027",
      langTag: "EN",
      cover: "/covers/january-2027-en.webp",
      coverAlt: "OCEANS Magazine January 2027 English cover, Opulence in a Kaftan",
      vol: "January Edition · Vol. 02, Issue 04",
      title: "Opulence in a Kaftan",
      body: "Grow your business in 2027, build profitable cross-border partnerships, explore fashion and identity, and discover new perspectives on wellness and family life. Read all 147 pages online.",
      readHref: "/read?issue=january-en&page=1",
      readLabel: "📖 Read January · Flipbook",
      href: "https://drive.google.com/file/d/1hNaayb0v2fHKw7M_TyijaJqy7YJtb21-/view?usp=sharing",
      downloadLabel: "Download January PDF",
    },
    {
      key: "january-2027-fr",
      quarterTag: "Janvier 2027",
      langTag: "FR",
      cover: "/covers/january-2027-fr.webp",
      coverAlt: "Couverture du magazine OCEANS, janvier 2027, édition française, Le faste du caftan",
      vol: "Édition de janvier · Vol. 02, n° 04",
      title: "Le faste du caftan",
      body: "Développer son entreprise en 2027, créer des partenariats internationaux, explorer la mode et le bien-être. Découvrez les 147 pages en ligne.",
      readHref: "/read?issue=january-fr&page=1",
      readLabel: "📖 Lire janvier · Feuilleter",
      href: "https://drive.google.com/file/d/1J_YTtyWkUWVA0JuxDiPvZRASj45L5tBI/view?usp=sharing",
      downloadLabel: "Télécharger le PDF de janvier",
    },
    {
      key: "january-2027-de",
      quarterTag: "Januar 2027",
      langTag: "DE",
      cover: "/covers/january-2027-de.webp",
      coverAlt: "OCEANS Magazin Januar 2027, deutsche Ausgabe, Opulenz im Kaftan",
      vol: "Januar-Ausgabe · Vol. 02, Ausgabe 04",
      title: "Opulenz im Kaftan",
      body: "Unternehmenswachstum, grenzüberschreitende Partnerschaften, Mode, Wellness und Familienleben im neuen Jahr. Lesen Sie alle 147 Seiten online.",
      readHref: "/read?issue=january-de&page=1",
      readLabel: "📖 Januar lesen · Blätterbuch",
      href: "https://drive.google.com/file/d/19AOTkJBgBEMxjRrp6AgeK12FVM0SW1qL/view?usp=sharing",
      downloadLabel: "Januar-PDF herunterladen",
    },
  ];

  return (
    <section
      className="max-w-[1180px] mx-auto px-4 py-14 sm:px-6 sm:py-[90px]"
      id="issues"
    >
      <div className="flex justify-between items-end gap-6 mb-11 flex-wrap">
        <h2
          className="text-navy-deep"
          style={{ fontSize: "clamp(26px, 3.4vw, 34px)" }}
        >
          {t("issuesHeading")}
        </h2>
        <span className="text-[13px] tracking-[0.14em] uppercase text-teal font-medium pb-1.5 whitespace-nowrap">
          {t("issuesCount")}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {issues.map((issue) => (
          <article
            key={issue.key}
            className="bg-white rounded-[4px] overflow-hidden shadow-[0_1px_2px_rgba(10,30,46,0.06),0_18px_40px_-20px_rgba(10,30,46,0.25)] flex flex-col relative group transition-transform duration-[350ms] ease-[cubic-bezier(0.2,0.7,0.3,1)] hover:-translate-y-1.5 hover:shadow-[0_1px_2px_rgba(10,30,46,0.08),0_30px_54px_-22px_rgba(10,30,46,0.35)]"
          >
            <div
              className="relative overflow-hidden bg-navy-deep"
              style={{ aspectRatio: "3 / 4" }}
            >
              <span className="absolute top-3.5 left-3.5 max-w-[calc(100%-90px)] bg-navy-deep/70 backdrop-blur-sm text-gold-light text-[11px] tracking-[0.1em] uppercase py-1.5 px-[11px] rounded-[2px] font-medium whitespace-nowrap overflow-hidden text-ellipsis">
                {issue.quarterTag}
              </span>
              {issue.langTag && (
                <span className="absolute top-3.5 right-3.5 bg-gold text-navy-deep text-[11px] tracking-[0.08em] uppercase py-1.5 px-2.5 rounded-[2px] font-semibold whitespace-nowrap">
                  {issue.langTag}
                </span>
              )}
              {issue.cover ? (
                <img
                  src={issue.cover}
                  alt={issue.coverAlt}
                  className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.035]"
                />
              ) : (
                <div className="h-full w-full flex flex-col items-center justify-center bg-gradient-to-br from-[#08192d] via-[#14344f] to-[#08202e] text-center px-5">
                  <span className="text-[#eac984] tracking-[0.2em] uppercase text-xs">OCEANS Magazine</span>
                  <span className="mt-6 text-white text-3xl font-serif leading-tight">December<br/>2026</span>
                  <span className="mt-4 text-[#eac984] text-sm tracking-[0.18em]">DEUTSCHE AUSGABE</span>
                </div>
              )}
            </div>
            <div className="p-[22px] pt-[22px] pb-6 flex flex-col gap-1 flex-1">
              <span className="text-xs text-teal tracking-[0.08em] uppercase font-semibold break-words">
                {issue.vol}
              </span>
              <h3 className="text-[21px] text-navy-deep my-1 mb-2 break-words">
                {issue.titleKey ? t(issue.titleKey) : issue.title}
              </h3>
              <p className="text-sm text-[#55636B] flex-1 mb-[18px] break-words">
                {issue.bodyKey ? t(issue.bodyKey) : issue.body}
              </p>
              {issue.readHref && (
                <a
                  className="inline-flex items-center justify-center gap-2 bg-gold text-navy-deep no-underline font-sans text-sm font-semibold tracking-[0.02em] py-[13px] px-[18px] rounded-[2px] transition-colors duration-250 border border-gold whitespace-normal text-center mb-[9px] hover:bg-gold-light hover:border-gold-light"
                  href={issue.readHref}
                >
                  {issue.readLabel}
                </a>
              )}
              {issue.href && (
                <a
                  className="inline-flex items-center justify-center gap-2 bg-navy-deep text-cream no-underline font-sans text-sm font-semibold tracking-[0.02em] py-[13px] px-[18px] rounded-[2px] transition-colors duration-250 border border-navy-deep whitespace-normal text-center hover:bg-gold hover:border-gold hover:text-navy-deep"
                  href={issue.href}
                  target="_blank"
                  rel="noopener"
                >
                  <DownloadIcon />
                  {issue.downloadKey ? t(issue.downloadKey) : issue.downloadLabel}
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
