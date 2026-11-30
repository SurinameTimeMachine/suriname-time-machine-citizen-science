import Image from 'next/image';
import type { HomeLocale } from '../content/types';

// Nieuwsblok op de homepage: terugblik op de lancering van Sranan Story
// Collective (29 nov 2026), Geobuzz (17 nov) en de NDE-conferentie (26 nov).
// Het anker #ssc-lancering blijft bestaan zodat oude links blijven werken.

type NewsItem = {
  date: string;
  isoDate: string;
  title: string;
  text: string;
  linkLabel: string;
  href: string;
  photo?: { src: string; width: number; height: number; caption: string };
};

const newsCopy: Record<
  HomeLocale,
  {
    label: string;
    title: string;
    intro: string;
    sscLink: string;
    photos: { src: string; width: number; height: number; caption: string }[];
    earlierTitle: string;
    items: NewsItem[];
    allOutput: string;
    allOutputHref: string;
  }
> = {
  nl: {
    label: 'Nieuws · november 2026',
    title: 'Sranan Story Collective gelanceerd',
    intro:
      'Op zondag 29 november lanceerden Sranan Story Collective en de Suriname Time Machine samen het collectief, in het Zandkasteel in Amsterdam-Zuidoost. Bezoekers brachten een voorwerp mee dat hen met Suriname verbindt, en daarover ontstonden meteen gesprekken. Zulke voorwerpen en de verhalen erachter vullen het officiële koloniale archief aan. In de talkshow onder leiding van Dewi van Leeuwen Sastromedjo spraken Ragna Indra Heidweiler, Carlo Hoop, Jonathan Tjien Fooh en Uriël Sabajo over de gaten in dat archief, en dus ook in de Suriname Time Machine, en over manieren om ze te vullen: vooral met mondelinge geschiedenis, maar ook met bronnen als liederen, scheepsjournalen en hedendaagse kunst die reageert op het koloniale verleden. Sranan Story Collective gaat daar samen met gemeenschappen in Nederland en Suriname mee aan de slag. Sranan Story Collective en de Suriname Time Machine worden mogelijk gemaakt door het Huygens Instituut, de KNAW (Citizen Science Incubator), Stichting Pica en de KB Nationale Bibliotheek.',
    sscLink: 'Naar Sranan Story Collective',
    photos: [
      {
        src: '/images/ssc-lancering-2026/talkshow.webp',
        width: 1400,
        height: 686,
        caption:
          'Talkshow met (v.l.n.r.) Uriël Sabajo, Jonathan Tjien Fooh, Carlo Hoop en Ragna Indra Heidweiler, met rechts moderator Dewi van Leeuwen Sastromedjo.',
      },
      {
        src: '/images/ssc-lancering-2026/mingoen-djasmadi.webp',
        width: 1400,
        height: 1050,
        caption:
          'Hariëtte Mingoen (l), voorzitter van STICHJI, en Lisa Djasmadi. Hariëtte toont oorbellen van Surinaams goud, een erfstuk van haar moeder.',
      },
      {
        src: '/images/ssc-lancering-2026/brave-lalbahadoersing.webp',
        width: 1400,
        height: 1050,
        caption:
          'Ruben Brave (l) en Bikram Lalbahadoersing. Ruben toont een collage van zijn dochters met een pauwenbloem van Maria Sibylla Merian.',
      },
      {
        src: '/images/ssc-lancering-2026/badloe-sjaarda.webp',
        width: 1400,
        height: 870,
        caption:
          'Sharmila Badloe en Jan Sjaarda. Jan stelde een boek samen met foto’s die zijn vader in Suriname maakte in de jaren 1950 en 1960.',
      },
    ],
    earlierTitle: 'Eerder deze maand',
    items: [
      {
        date: '17 november 2026',
        isoDate: '2026-11-17',
        title: 'Samen kaarten lezen op Geobuzz 2026',
        text: 'Thunnis van Oort liet zien hoe de Suriname Time Machine bronnen over Suriname via plaatsen verbindt, wat dat opleverde op HackaLOD 2026, en hoe de annotatietool re:charted vanaf 2027 samen met gebruikers een citizen-sciencetool voor historische kaarten wordt.',
        linkLabel: 'Bekijk de dia’s',
        href: '/output/geobuzz-2026',
      },
      {
        date: '26 november 2026',
        isoDate: '2026-11-26',
        title: 'Erfgoed en onderzoek op de NDE-conferentie',
        text: 'Op de conferentie ‘Wie schrijft geschiedenis?’ van het Netwerk Digitaal Erfgoed in Utrecht sprak Thunnis van Oort met Julienne Fabias (Nationaal Archief Curaçao) en Lianne Leonora (Mongui Maduro Library). Zijn vraag: waar bewaren we wat onderzoekers en vrijwilligers aan erfgoed toevoegen, zoals koppelingen, transcripties en annotaties?',
        photo: {
          src: '/images/nde-2026-podium.webp',
          width: 1400,
          height: 1054,
          caption:
            'Thunnis van Oort op de NDE-conferentie in Utrecht, met de kaartviewer van de Suriname Time Machine: plantages langs de Commewijne.',
        },
        linkLabel: 'Programma van de conferentie',
        href: 'https://netwerkdigitaalerfgoed.nl/conferentie-wie-schrijft-geschiedenis/programma-26-november/',
      },
    ],
    allOutput: 'Alle presentaties, publicaties en activiteiten',
    allOutputHref: '/output',
  },
  en: {
    label: 'News · November 2026',
    title: 'Sranan Story Collective launched',
    intro:
      'On Sunday 29 November, Sranan Story Collective and the Suriname Time Machine launched the collective together at Zandkasteel in Amsterdam-Zuidoost. Visitors brought an object that connects them to Suriname, and conversations started straight away. Such objects and the stories behind them complement the official colonial archive. In the talk show hosted by Dewi van Leeuwen Sastromedjo, Ragna Indra Heidweiler, Carlo Hoop, Jonathan Tjien Fooh and Uriël Sabajo discussed the gaps in that archive, and therefore also in the Suriname Time Machine, and ways to fill them: above all through oral history, but also through sources such as songs, ship’s logs and contemporary art responding to the colonial past. Sranan Story Collective will take this up together with communities in the Netherlands and Suriname. Sranan Story Collective and the Suriname Time Machine are made possible by the Huygens Institute, the KNAW (Citizen Science Incubator), Stichting Pica and the KB National Library of the Netherlands.',
    sscLink: 'Visit Sranan Story Collective',
    photos: [
      {
        src: '/images/ssc-lancering-2026/talkshow.webp',
        width: 1400,
        height: 686,
        caption:
          'Talk show with (from left) Uriël Sabajo, Jonathan Tjien Fooh, Carlo Hoop and Ragna Indra Heidweiler, with host Dewi van Leeuwen Sastromedjo on the right.',
      },
      {
        src: '/images/ssc-lancering-2026/mingoen-djasmadi.webp',
        width: 1400,
        height: 1050,
        caption:
          'Hariëtte Mingoen (left), chair of STICHJI, and Lisa Djasmadi. Hariëtte shows earrings of Surinamese gold, an heirloom from her mother.',
      },
      {
        src: '/images/ssc-lancering-2026/brave-lalbahadoersing.webp',
        width: 1400,
        height: 1050,
        caption:
          'Ruben Brave (left) and Bikram Lalbahadoersing. Ruben shows a collage of his daughters with a peacock flower by Maria Sibylla Merian.',
      },
      {
        src: '/images/ssc-lancering-2026/badloe-sjaarda.webp',
        width: 1400,
        height: 870,
        caption:
          'Sharmila Badloe and Jan Sjaarda. Jan compiled a book of photographs his father took in Suriname in the 1950s and 1960s.',
      },
    ],
    earlierTitle: 'Earlier this month',
    items: [
      {
        date: '17 November 2026',
        isoDate: '2026-11-17',
        title: 'Reading maps together at Geobuzz 2026',
        text: 'Thunnis van Oort showed how the Suriname Time Machine connects sources on Suriname through places, what this produced at HackaLOD 2026, and how the annotation tool re:charted will become a citizen science tool for historical maps, built with its users from 2027 onwards.',
        linkLabel: 'View the slides (Dutch)',
        href: '/output/geobuzz-2026',
      },
      {
        date: '26 November 2026',
        isoDate: '2026-11-26',
        title: 'Heritage and research at the NDE conference',
        text: 'At the Dutch Digital Heritage Network conference ‘Who writes history?’ in Utrecht, Thunnis van Oort spoke with Julienne Fabias (National Archives of Curaçao) and Lianne Leonora (Mongui Maduro Library). His question: where do we keep what researchers and volunteers add to heritage, such as links, transcriptions and annotations?',
        photo: {
          src: '/images/nde-2026-podium.webp',
          width: 1400,
          height: 1054,
          caption:
            'Thunnis van Oort at the NDE conference in Utrecht, showing the Suriname Time Machine map viewer: plantations along the Commewijne river.',
        },
        linkLabel: 'Conference programme (Dutch)',
        href: 'https://netwerkdigitaalerfgoed.nl/conferentie-wie-schrijft-geschiedenis/programma-26-november/',
      },
    ],
    allOutput: 'All presentations, publications and activities',
    allOutputHref: '/en/output',
  },
};

const linkClass =
  'inline-flex min-h-11 items-center underline decoration-teal-strong/60 underline-offset-4 hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink';

export function EventAnnouncement({ locale }: { locale: HomeLocale }) {
  const copy = newsCopy[locale];

  return (
    <section
      id="ssc-lancering"
      aria-labelledby="news-title"
      className="bg-(--cream) px-4 py-10 sm:px-6 sm:py-14 lg:px-10"
    >
      <div className="cut-corner mx-auto max-w-6xl border border-ink/15 bg-white p-5 sm:p-8 lg:p-10">
        <p className="flag-label text-ink/80">{copy.label}</p>
        <h2
          id="news-title"
          className="mt-3 text-2xl leading-tight font-semibold text-ink sm:text-3xl"
        >
          {copy.title}
        </h2>
        <p className="mt-3 max-w-3xl text-base leading-7 text-ink/85">
          {copy.intro}
        </p>
        <a
          href="https://srananstorycollective.com"
          className={`mt-2 ${linkClass}`}
        >
          {copy.sscLink}
          <span aria-hidden="true" className="ml-1">
            ↗
          </span>
        </a>

        <ul className="mt-6 grid gap-6 sm:grid-cols-2">
          {copy.photos.map((photo) => (
            <li key={photo.src} className="min-w-0">
              <figure>
                <Image
                  src={photo.src}
                  alt=""
                  width={photo.width}
                  height={photo.height}
                  sizes="(min-width: 640px) 50vw, 100vw"
                  className="h-auto w-full border border-ink/10"
                />
                <figcaption className="mt-2 text-sm leading-6 text-ink/80">
                  {photo.caption}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>

        <h3 className="mt-8 text-lg font-semibold text-ink">
          {copy.earlierTitle}
        </h3>
        <ul className="mt-4 grid items-start gap-6 md:grid-cols-2">
          {copy.items.map((item) => (
            <li
              key={item.isoDate}
              className="border-l-2 border-teal-bright pl-4 text-base leading-7"
            >
              <time
                dateTime={item.isoDate}
                className="block text-sm text-ink/80"
              >
                {item.date}
              </time>
              <span className="block font-semibold text-ink">{item.title}</span>
              <span className="mt-1 block text-ink/85">{item.text}</span>
              {item.photo ? (
                <figure className="mt-3">
                  <Image
                    src={item.photo.src}
                    alt=""
                    width={item.photo.width}
                    height={item.photo.height}
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="h-auto w-full border border-ink/10"
                  />
                  <figcaption className="mt-2 text-sm leading-6 text-ink/80">
                    {item.photo.caption}
                  </figcaption>
                </figure>
              ) : null}
              <a href={item.href} className={linkClass}>
                {item.linkLabel}
              </a>
            </li>
          ))}
        </ul>

        <a
          href={copy.allOutputHref}
          className="mt-8 inline-flex min-h-12 w-full items-center justify-center gap-3 bg-ink px-6 py-3 font-semibold text-white! transition-colors hover:bg-teal-strong focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink sm:w-auto"
        >
          {copy.allOutput}
        </a>
      </div>
    </section>
  );
}
