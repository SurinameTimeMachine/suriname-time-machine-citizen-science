import type { OutputContent } from './types';

export const outputNl: OutputContent = {
  locale: 'nl',
  seo: {
    title: 'Output | Suriname Time Machine',
    description:
      'Publicaties, presentaties, datasets, evenementen en open-source code van het Suriname Time Machine-project.',
    openGraphLocale: 'nl_NL',
  },
  ui: {
    navigation: {
      locationLabel: 'Output',
      projectCode: 'STM',
      projectSubtitle: 'Projectoutput',
      languageToggleLabel: 'EN',
      backToHome: 'Terug naar Home',
    },
    hero: {
      tagline: 'Suriname Time Machine',
      title: 'Projectoutput',
      lead: 'Een overzicht van evenementen, wetenschappelijke publicaties, presentaties, gepubliceerde datasets, open-source code en media van het Suriname Time Machine-project.',
    },
    categories: {
      events: 'Evenementen',
      articles: 'Wetenschappelijke Artikelen & Boekhoofstukken',
      presentations: 'Wetenschappelijke Presentaties',
      data: 'Gepubliceerde Data',
      code: 'Gepubliceerde Code',
      media: 'Media & Commentaar',
    },
    upcomingLabel: 'Binnenkort',
    footer: {
      coordinatorLine: 'Projectcoördinator',
      organizationLabel: 'Huygens Instituut',
    },
  },
  items: [
    // ── Evenementen ─────────────────────────────────────────────────────
    {
      id: 'ssc-lancering-2026',
      title: 'Lancering Sranan Story Collective',
      description:
        'Sranan Story Collective en de Suriname Time Machine lanceerden samen het collectief, met een presentatie over de Suriname Time Machine, gesprekken tussen bezoekers over een voorwerp dat hen met Suriname verbindt, een talkshow en een borrel.',
      href: 'https://srananstorycollective.com',
      category: 'events',
      date: '29 november 2026',
      isoDate: '2026-11-29',
      venue: 'Zandkasteel, Amsterdam-Zuidoost',
    },
    {
      id: 'hackalod-2026-i-was-here',
      title: 'HackaLOD 2026: I Was Here – ’s Lands Hospitaal × Zeeland',
      description:
        'Op de HackaLOD 2026 in Middelburg bouwde het team Suriname Time Machine / Shadows of the Past in 24 uur een muur met namen, een mobiele webapp om verhalen in te spreken en een 3D-kaart van ’s Lands Hospitaal in Paramaribo. Rapportage, presentatie en vijf gecureerde familieverhalen staan bij Projecten.',
      href: '/projects/hackalod-2026',
      category: 'events',
      date: '31 oktober 2026',
      isoDate: '2026-10-31',
      speakers:
        'Jona Schlegel, Thunnis van Oort, Kay Pepping, Arthur van Schravendijk, Nisha Marapin, Martijn Arts',
      venue: 'HackaLOD 2026, Middelburg',
    },
    {
      id: 'workshop-nas-paramaribo-2026',
      title:
        'Workshop Suriname Time Machine: Samen brengen we het verleden op de kaart!',
      description:
        'Een interactieve burgerwetenschapsworkshop waarin deelnemers via hun smartphone afbeeldingen uit de Mediabank van het Nationaal Archief Suriname koppelden aan historische locaties op de kaart.',
      category: 'events',
      date: '30 september 2026',
      isoDate: '2026-09-30',
      speakers: 'Thunnis van Oort, Jona Schlegel',
      venue: 'Nationaal Archief Suriname (NAS), Paramaribo',
    },
    {
      id: 'stakeholder-consultatie-nigc-2026',
      title:
        'Suriname Time Machine & Sranan Story Collective: Consultatie stakeholders koloniaal verleden',
      description:
        'Presentatie- en consultatieavond met maatschappelijke organisaties over wensen en visies rond het ontwerp van de digitale infrastructuur Suriname Time Machine.',
      category: 'events',
      date: '1 oktober 2026',
      isoDate: '2026-10-01',
      speakers: 'Maurits Hassankhan, Thunnis van Oort, Gerhard de Kok',
      venue:
        'Nationaal Instituut voor Geschiedenis en Cultuur van Suriname (NIGC) i.s.m. Huygens Instituut (Lalla Rookh gebouw, Paramaribo)',
    },
    {
      id: 'mapathon-2026-03',
      title: 'Mapathon: Kaarten als Bron voor Surinaamse Geschiedenis',
      description:
        'Hands-on mapathon in het Bushuis / Oost-Indisch Huis in Amsterdam. Deelnemers georefereerden historische kaarten, verrijkten Wikidata en annoteerden archiefbronnen.',
      href: '/participatie',
      category: 'events',
      date: '9 maart 2026',
      isoDate: '2026-03-09',
      venue: 'Bushuis / Oost-Indisch Huis, Amsterdam',
    },
    {
      id: 'ecsa-2026',
      title:
        'Sranan Story Collective: Een Citizen Science Project starten over Surinaams Erfgoed',
      description:
        'Presentatie op de European Citizen Science Association (ECSA) 2026-conferentie in Oulu, Finland, over de citizen-science-ambities en -methoden van de Suriname Time Machine.',
      href: '/ecsa2026/',
      category: 'events',
      date: 'Maart 2026',
      isoDate: '2026-03-01',
      venue: 'ECSA 2026, Oulu, Finland',
    },

    // ── Wetenschappelijke Artikelen & Boekhoofstukken ───────────────────
    {
      id: 'brill-lives-in-slavery-forced-to-move',
      title:
        'Forced to Move: a Historical Network Analysis of Enslaved Labour Transfers and the Modernisation of Surinamese Sugar Plantations (1851–1863)',
      description:
        'Boekhoofdstuk over de gedwongen overplaatsing van tot slaaf gemaakte mensen tussen Surinaamse plantages en de modernisering van suikerplantages, met historische netwerkanalyse van de slavenregisters.',
      category: 'articles',
      date: 'Verwacht voorjaar 2027',
      isoDate: '2027-03-01',
      authors: 'van Oort, T. & van Galen, C.',
      venue:
        'In: C. van Galen, M. Groenewoud, T. van Oort, B. Quanjer & M. Rosenbaum-Feldbrügge (red.), Lives in Slavery: Exploring the Slave Registers of Suriname and the Dutch Caribbean, 1826-1863 (Brill)',
      upcoming: true,
    },
    {
      id: 'jsdp-enslaved-pico-forthcoming',
      title:
        'Modelling the enslaved as historical persons using the Persons in Context (PiCo) model: The development of “enslaved-PiCo”',
      description:
        'Artikel over enslaved-PiCo, een uitbreiding van het Persons in Context-model waarmee tot slaaf gemaakte mensen als historische personen worden beschreven. Ingediend bij de Journal of Slavery and Data Preservation; het artikel is nog in peer review.',
      href: 'https://jsdp.enslaved.org/',
      category: 'articles',
      date: 'Te verschijnen',
      isoDate: '2026-12-31',
      authors:
        'Mourits, R.J., Pepping, K., van Oort, T., Konings, P. & van Duijvenvoorde, B.',
      venue:
        'Journal of Slavery and Data Preservation (ingediend, in peer review)',
      upcoming: true,
    },
    {
      id: 'dsh-curacao-entity-extraction',
      title:
        'Defeating the Haystack: lessons learned from extracting entities from Dutch Curaçao civil certificates, 1879–1949',
      description:
        'Artikel over een workflow om ongestructureerde historische burgerlijke akten uit Curaçao om te zetten in een gestructureerde database met behulp van handschriftherkenning, reguliere expressies, large language models en citizen-science-validatie.',
      href: 'https://academic.oup.com/dsh/advance-article/doi/10.1093/llc/fqag052/8666109',
      category: 'articles',
      date: 'Mei 2026',
      isoDate: '2026-05-01',
      authors:
        'Hoek, L., Quanjer, B., van Oort, T., Tjong Kim Sang, E. & Rosenbaum-Feldbrügge, M.',
      venue: 'Digital Scholarship in the Humanities',
      doi: '10.1093/llc/fqag052',
    },
    {
      id: 'palgrave-citizen-science',
      title:
        'Citizen Science and Participatory Engagement with a Contentious Past: The Historical Database of Suriname and the Caribbean',
      description:
        'Boekhoofstuk dat onderzoekt hoe citizen science zinvolle betrokkenheid biedt bij een pijnlijk koloniaal verleden, aan de hand van de Historical Database of Suriname and the Caribbean (HDSC).',
      href: 'https://link.springer.com/rwe/10.1007/978-3-030-61493-5_319-1',
      category: 'articles',
      date: '2025',
      isoDate: '2025-01-01',
      authors: 'van Oort, T., Prats López, M., Ganzevoort, W. & van Galen, C.',
      venue:
        'The Palgrave Encyclopedia of Cultural Heritage and Conflict (Springer)',
    },
    {
      id: 'archipelagos-trans-caribbean',
      title:
        'An Invitation to a Trans-Caribbean Data Project: A Pipeline for Historical Caribbean Population Databases',
      description:
        'Artikel over de HDSC-pipeline voor het creëren van open-access historische bevolkingsdatabases in het Caribisch gebied, met workflows, datakoppeling en een uitnodiging tot trans-Caribische samenwerking.',
      href: 'https://doi.org/10.7916/ARCHIPELAGOS-WKX1-PD50',
      category: 'articles',
      date: 'April 2025',
      isoDate: '2025-04-08',
      authors:
        'Quanjer, B., van Oort, T., Rosenbaum-Feldbrügge, M., Van Galen, C., Hoek, L. & Tjong Kim Sang, E.',
      venue: 'archipelagos: a journal of Caribbean digital praxis, 2025(8)',
      doi: '10.7916/ARCHIPELAGOS-WKX1-PD50',
    },
    {
      id: 'tseg-wijkregisters',
      title:
        'The Paramaribo Ward Register Database: A Fine-grained View of an Urban Slave Society (1828-1847)',
      description:
        'Data-artikel over hoe de negentiende-eeuwse bevolkingsregistratie van Paramaribo is gedigitaliseerd en omgezet in een onderzoeksdatabase, met beschrijvende statistieken voor 1846.',
      href: 'https://tseg.nl/article/view/24540/26365',
      category: 'articles',
      date: '11 december 2025',
      isoDate: '2025-12-11',
      authors: 'van Oort, T.',
      venue:
        'TSEG – The Low Countries Journal of Social and Economic History 22(3), 97–122',
      doi: '10.52024/x5vgg810',
    },

    // ── Presentaties ────────────────────────────────────────────────────
    {
      id: 'nde-conferentie-2026',
      title:
        'Hoe bewaren we verrijkingen van digitaal erfgoed? Annotaties op digitale erfgoedmateriaal uit de Suriname Time Machine',
      description:
        'Presentatie in de deelsessie ‘Erfgoed en onderzoek: een droomhuwelijk’ op de NDE-conferentie ‘Wie schrijft geschiedenis?’, met Julienne Fabias (Nationaal Archief Curaçao) en Lianne Leonora (Mongui Maduro Library). Thunnis van Oort sprak vanuit het onderzoeksperspectief: de Suriname Time Machine als gebruiker van erfgoedbronnen, en de vraag waar verrijkingen van onderzoekers en vrijwilligers bewaard kunnen worden als de erfgoedinstelling dat zelf niet kan.',
      href: 'https://netwerkdigitaalerfgoed.nl/conferentie-wie-schrijft-geschiedenis/programma-26-november/',
      category: 'presentations',
      date: '26 november 2026',
      isoDate: '2026-11-26',
      speakers: 'Julienne Fabias, Lianne Leonora, Thunnis van Oort',
      venue: 'NDE-conferentie 2026, Munthuys, Utrecht',
    },
    {
      id: 'geobuzz-2026',
      title:
        'Samen kaarten lezen: van Suriname Time Machine naar een citizen-sciencetool voor historische kaarten',
      description:
        'Presentatie over de Suriname Time Machine, de resultaten van de HackaLOD 2026 en de mapathon, en de nieuwe annotatietool re:charted waarmee deelnemers samen met Sranan Story Collective historische kaarten van Suriname gaan lezen en annoteren.',
      href: '/output/geobuzz-2026',
      category: 'presentations',
      date: '17 november 2026',
      isoDate: '2026-11-17',
      speakers: 'Thunnis van Oort',
      venue: 'Geobuzz 2026',
    },
    {
      id: 'adekuss-verbonden-geschiedenis-2026',
      title:
        'De Suriname Time Machine & Sranan Story Collective: Naar een verbonden geschiedenis van Surinaams erfgoed',
      description:
        'Presentatie over het verbinden van verspreide historische bronnen aan locaties, de eerste resultaten van de Suriname Time Machine en de introductie van het Sranan Story Collective.',
      category: 'presentations',
      date: '2 oktober 2026',
      isoDate: '2026-10-02',
      speakers:
        'Thunnis van Oort, Jona Schlegel, Matthias Rosenbaum-Feldbrügge, Björn Quanjer',
      venue:
        'Universiteitsbibliotheek Anton de Kom Universiteit van Suriname (AdeKUS) i.s.m. Huygens Instituut',
    },
    {
      id: 'adekuss-summerschool-data-2026',
      title: 'Suriname Time Machine: data analyse en visualisatie',
      description:
        'Lezing en demonstratie over data-analyse, visualisatietechnieken en digitale methoden binnen het Suriname Time Machine project.',
      category: 'presentations',
      date: '2 oktober 2026',
      isoDate: '2026-10-02',
      venue:
        'Summer School Data Analyse (Anton de Kom Universiteit van Suriname)',
    },
    {
      id: 'stadsherstel-surinaamse-maanden-2026',
      title: 'Surinaamse Maanden: Presentatie Sranan Story Collective',
      description:
        'Presentatie van het Sranan Story Collective tijdens het afsluitende benefietevenement van de Surinaamse Maanden.',
      category: 'presentations',
      date: '31 juli 2026',
      isoDate: '2026-07-31',
      speakers: 'Thunnis van Oort, Angelique Hoogmoed, Sharmila Badloe',
      venue:
        'Surinaamse Maanden Closing Benefit Event, Stadsherstel Amsterdam (Vondelkerk)',
    },
    {
      id: 'ssg-lezing-2026-09',
      title:
        'Suriname Time Machine & Sranan Story Collective: naar een rijkere verbinding tussen digitaal erfgoed en gebruikersgemeenschappen',
      description:
        'Online lezing voor de Stichting voor Surinaamse Genealogie over de Suriname Time Machine en het Sranan Story Collective.',
      category: 'presentations',
      date: '19 september 2026',
      isoDate: '2026-09-19',
      speakers: 'Thunnis van Oort, Angelique Hoogmoed',
      venue: 'Online lezing Stichting voor Surinaamse Genealogie (SSG)',
    },
    {
      id: 'ssg-geletterdheid-2025-12',
      title:
        'Lezen en schrijven na de slavernij: geletterdheid in Paramaribo (1828-1921)',
      description:
        'Online lezing voor de Stichting voor Surinaamse Genealogie over geletterdheid in Paramaribo, op basis van de datasets van de Burgerlijke Stand van Suriname. De bijeenkomst werd gevolgd door 70 deelnemers in Nederland, Suriname en op Curaçao.',
      category: 'presentations',
      date: '6 december 2025',
      isoDate: '2025-12-06',
      speakers: 'Thunnis van Oort, Matthias Rosenbaum-Feldbrügge',
      venue: 'Online bijeenkomst Stichting voor Surinaamse Genealogie (SSG)',
    },
    {
      id: 'fugitives-from-slavery-copenhagen-2026',
      title:
        'The Suriname Time Machine. Digital Heritage Infrastructure for a Colonial Society',
      description:
        'Presentatie over de Suriname Time Machine op de workshop Fugitives from Slavery (6–7 augustus 2026).',
      category: 'presentations',
      date: '6 augustus 2026',
      isoDate: '2026-08-06',
      speakers: 'Thunnis van Oort',
      venue:
        'Fugitives from Slavery Workshop, Saxo Institute, University of Copenhagen',
    },
    {
      id: 'hdsc-deelnemersbijeenkomst-2026',
      title:
        'Suriname Time Machine & Sranan Story Collective: voortbouwen en verbinden',
      description:
        'Presentatie tijdens de deelnemersbijeenkomst van de Historische Database van Suriname en de Cariben over hoe Suriname Time Machine en de Sranan Story Collective voortbouwen op bestaand citizen-sciencewerk en datasets, plaatsen en gemeenschappen met elkaar verbinden.',
      href: 'https://historische-database-suriname-curaao.email-provider.eu/web/vpcxivoaao/qxxhysntyp/mru3vpciy4/ksnzsonqvg?lp-t=1774452330',
      category: 'presentations',
      date: '8 mei 2026',
      isoDate: '2026-05-08',
      venue:
        'Deelnemersbijeenkomst "Historische Database van Suriname en de Cariben", CBG Centrum voor Familiegeschiedenis, Den Haag',
    },
    {
      id: 'ecsa-2026-presentation',
      title:
        'Sranan Story Collective: Een Citizen Science Project starten over Surinaams Erfgoed',
      description:
        'Presentatie op ECSA 2026 over hoe de Suriname Time Machine gemeenschappen betrekt bij citizen science rond Surinaams erfgoed, met georeferencing, Wikidata-bewerking en kaartannotatie.',
      href: '/ecsa2026/',
      category: 'presentations',
      date: 'Maart 2026',
      isoDate: '2026-03-01',
      venue: 'ECSA 2026, Oulu, Finland',
    },
    {
      id: 'dhbenelux-poster-2026',
      title:
        'Linking Surinamese Heritage Data: Building a Community-Focused Platform',
      description:
        'Poster gepresenteerd op Digital Humanities Benelux 2026 over het koppelen van Surinaamse erfgoeddata in een communitygerichte platformaanpak.',
      href: 'https://zenodo.org/records/20139428',
      category: 'presentations',
      date: '4 juni 2026',
      isoDate: '2026-06-04',
      authors: 'Jona Schlegel & Thunnis van Oort',
      venue: 'Digital Humanities Benelux 2026, Maastricht',
    },
    {
      id: 'mauritius-poster-2026',
      title:
        'Bridging the Archive Gap: Suriname Time Machine (STM). Linked Open Data for Humanising Colonial Archives',
      description:
        'Poster gepresenteerd op de conferentie The Indentured Labour Route at the Crossroads over STM en linked open data voor het humaniseren van koloniale archieven.',
      href: 'https://zenodo.org/records/20284156',
      category: 'presentations',
      date: '14 mei 2026',
      isoDate: '2026-05-14',
      authors: 'Sharmila Badloe & Thunnis van Oort',
      venue:
        'The Indentured Labour Route at the Crossroads – Imagining New Futures for the Global Diaspora, Mauritius',
      doi: '10.5281/zenodo.20284156',
    },
    {
      id: 'ach-reparative-infrastructure-zenodo-2026',
      title: 'The Suriname Time Machine as a Reparative Digital Infrastructure',
      description:
        'Zenodo-publicatie van de presentatie gegeven op de 57e Annual Conference van de Association of Caribbean Historians (ACH).',
      href: 'https://zenodo.org/records/20809454',
      category: 'presentations',
      date: '23 juni 2026',
      isoDate: '2026-06-23',
      authors: 'Thunnis van Oort & Jona Schlegel',
      venue:
        '57th Annual Conference of the Association of Caribbean Historians (ACH), Jamaica',
      doi: '10.5281/zenodo.20809454',
    },
    {
      id: 'dhbenelux-workshop-2026',
      title:
        'Storytellers by Design Workshop (DH Benelux · Maastricht Edition)',
      description:
        'Workshop op DH Benelux 2026 waarin de Suriname Time Machine als een van de casestudies werd gebruikt. Jona Schlegel maakte deel uit van het organisatieteam samen met Federica Di Biase en Kelly Gillikin Schoueri.',
      href: 'https://jonaschlegel.github.io/storytellers-by-design/',
      category: 'presentations',
      date: '2 juni 2026 · 14:00-17:00',
      isoDate: '2026-06-02',
      authors: 'Federica Di Biase, Jona Schlegel & Kelly Gillikin Schoueri',
      venue: 'Digital Humanities Benelux 2026, Maastricht',
    },
    {
      id: 'dhbenelux-workshop-case-study-2026',
      title: 'Peperpot-casestudy (Storytellers by Design workshopmateriaal)',
      description:
        'Casestudymateriaal gebruikt tijdens DH Benelux 2026, met een Suriname Time Machine-case rond Peperpot.',
      href: 'https://jonaschlegel.github.io/storytellers-by-design/materials/case-studies/peperpot-case-study.pdf',
      category: 'presentations',
      date: '2 juni 2026',
      isoDate: '2026-06-02',
      venue: 'Digital Humanities Benelux 2026, Maastricht',
    },
    {
      id: 'ach-reparative-infrastructure-2026',
      title:
        "A Reparative Digital Infrastructure for Suriname's Past: Adapting the Time Machine Paradigm for a Postcolonial Context",
      description:
        'Conferentiepresentatie tijdens de Annual Meeting van de Association of Caribbean Historians.',
      href: 'https://associationofcaribbeanhistorians.org/annual-meeting-2/',
      category: 'presentations',
      date: '28 mei 2026',
      isoDate: '2026-05-28',
      authors: 'Thunnis van Oort & Jona Schlegel',
      venue: 'Association of Caribbean Historians, Annual Meeting',
    },
    {
      id: 'rijksmuseum-visual-heritage-2026',
      title: 'The Suriname Time Machine: Mapping Visual Heritage',
      description:
        'Presentatie binnen het lezingen- en symposiumprogramma van het Rijksmuseum over 2D- en 3D-fotografie.',
      href: 'https://www.rijksmuseum.nl/en/whats-on/lectures-symposiums/2and3d-photography',
      category: 'presentations',
      date: '20 mei 2026',
      isoDate: '2026-05-20',
      authors: 'Thunnis van Oort & Jona Schlegel',
      venue: 'Rijksmuseum',
    },
    {
      id: 'dhbenelux-pico-2025',
      title:
        'Modelling the Enslaved as Historical Persons: Extending the Persons in Context (PiCo) Model to Fit Enslaved Individuals',
      description:
        'Conferentie-abstract gepresenteerd op Digital Humanities Benelux 2025 over het uitbreiden van het PiCo-datamodel om tot slaaf gemaakte personen als historische personen te representeren met Linked Open Data.',
      href: 'https://doi.org/10.5281/zenodo.15586904',
      category: 'presentations',
      date: 'Juni 2025',
      isoDate: '2025-06-03',
      authors:
        'Mourits, R., Pepping, K., van Oort, T., Konings, P. & van Duijvenvoorde, B.',
      venue: 'Digital Humanities Benelux 2025, Amsterdam',
      doi: '10.5281/zenodo.15586904',
    },
    {
      id: 'enslaved-historical-persons-2025',
      title: 'Modelling the Enslaved as Historical Persons',
      description:
        'Academische lezing over het modelleren van tot slaaf gemaakte mensen als historische personen binnen het PiCo-framework.',
      href: 'https://pure.knaw.nl/portal/en/activities/modelling-the-enslaved-as-historical-persons/',
      category: 'presentations',
      date: '20 november 2025',
      isoDate: '2025-11-20',
      authors:
        'Mourits, R., van Oort, T., Pepping, K., Konings, P. & van Duijvenvoorde, B.',
      venue: 'Social Science History Association (SSHA), Chicago, Verenigde Staten',
    },
    {
      id: 'slave-demography-2025',
      title: 'New Findings in the Slave Demography of Suriname',
      description:
        'Academische presentatie over nieuwe demografische bevindingen uit de Surinaamse slavenregisters, gepresenteerd door een multi-institutioneel onderzoeksteam.',
      href: 'https://pure.knaw.nl/portal/en/activities/new-findings-in-the-slave-demography-of-suriname/',
      category: 'presentations',
      date: '17 september 2025',
      isoDate: '2025-09-17',
      authors:
        'Kok, J., Quanjer, B., Rosenbaum-Feldbrügge, M., van Oort, T., Van Galen, C., MacDonald, A. & Mourits, R.',
      venue:
        'IX Simpósio Nacional de História das Populações: Demografia Histórica e História das Populações na Era das Humanidades Digitais, Campinas, Brazilië (gepresenteerd door J. Kok namens het team)',
    },

    // ── Gepubliceerde Data ──────────────────────────────────────────────
    {
      id: 'gis-plantages-kaart-van-suriname-1930',
      title:
        'Vectorization of the Kaart van Suriname (Bakhuis and De Quant, 1930)',
      description:
        'GIS-dataset met een vectorisatie van de Kaart van Suriname van L.A. Bakhuis en W. de Quant (1930): een vectorlaag van het Surinaamse plantagelandschap. Gepubliceerd in de HDSC-collectie op DataverseNL onder CC BY-NC-SA 4.0.',
      href: 'https://doi.org/10.34894/TE6FXN',
      category: 'data',
      date: '27 juli 2026',
      isoDate: '2026-07-27',
      authors: 'van Oort, T., van der Werf, H. & van Galen, C.',
      venue: 'DataverseNL',
      doi: '10.34894/TE6FXN',
    },
    {
      id: 'locatiepunten-paramaribo-1885',
      title: 'Paramaribo historical address locations, 1885',
      description:
        'Open dataset met 3.105 locatiepunten in Paramaribo (3.005 met een adres) naar de Figuratieve plattegrond van A.J. Meyer (1885), geplaatst op de kaart van de Opnemingsdienst uit 1916–1917, met de straten van 1885 en 1916 en de wijkgrenzen van 1885. Gepubliceerd in de HDSC-collectie op DataverseNL onder CC BY 4.0.',
      href: 'https://doi.org/10.34894/UNFLPK',
      category: 'data',
      date: '13 november 2026',
      isoDate: '2026-11-13',
      authors: 'van Oort, T.',
      venue: 'DataverseNL',
      doi: '10.34894/UNFLPK',
    },
    {
      id: 'historische-kaarten-suriname-v2',
      title:
        'Historische kaarten van Suriname: metadata en georeferenties (versie 2)',
      description:
        'Referentielijst van gedigitaliseerde historische kaarten van Suriname in Nederlandse en Amerikaanse collecties, met georeferenties in Allmaps voor een deel van de kaarten en een aanvullende, nog niet gecureerde lijst kaartmateriaal. Verschijnt als open dataset in de HDSC-collectie op DataverseNL.',
      href: 'https://dataverse.nl/dataverse/HDSC',
      category: 'data',
      date: 'Verwacht eind 2026',
      isoDate: '2026-12-31',
      upcoming: true,
    },
    {
      id: 'plantations-almanakken',
      title: 'Plantations Surinaamse Almanakken',
      description:
        'Dataset van plantagegegevens getranscribeerd uit de Surinaamsche Almanak (1818–1847) en de Almanak voor de Nederlandsche West-Indische bezittingen (1856–1861), gekoppeld aan Wikidata-entiteiten.',
      href: 'https://hdl.handle.net/10622/4VOJYS',
      category: 'data',
      date: 'Januari 2025',
      isoDate: '2025-01-14',
      authors:
        'van Oort, T., Altink, N., Swaters, D., Smits, E., Pikulić, D., Rosenbaum-Feldbrügge, M., Quanjer, B. & Van Galen, C.',
    },
    {
      id: 'plantations-almanakken-v2-1',
      title: 'Plantations Surinaamse Almanakken (versie 2.1)',
      description:
        'Geactualiseerde datasetrelease met verbeterde data en metadata voor de plantagegegevens getranscribeerd uit de Surinaamsche Almanak (1818–1847) en de Almanak voor de Nederlandsche West-Indische bezittingen (1856–1861).',
      href: 'https://dataverse.nl/dataset.xhtml?persistentId=doi:10.34894/KQ6QCO',
      category: 'data',
      date: 'Juli 2026',
      isoDate: '2026-07-03',
      authors:
        'van Oort, T., Altink, N., Swaters, D., Smits, E., Pikulić, D., Rosenbaum-Feldbrügge, M., Quanjer, B., Mourits, R. & van Galen, C.',
      doi: '10.34894/KQ6QCO',
    },
    {
      id: 'iiif-maps-collection',
      title: 'IIIF Historische Kaarten van Suriname',
      description:
        'Een samengestelde IIIF-collectie van gedigitaliseerde historische kaarten van Suriname uit de universiteitsbibliotheken van Amsterdam en Leiden, beschikbaar voor georeferencing en annotatie.',
      href: 'https://surinametimemachine.github.io/iiif-suriname/manifest.json',
      category: 'data',
      date: '2025',
      isoDate: '2025-01-01',
    },

    // ── Gepubliceerde Code ──────────────────────────────────────────────
    {
      id: 'github-citizen-science',
      title: 'Suriname Time Machine: Citizen Science Website',
      description:
        'Open-source Next.js-website voor het Suriname Time Machine-project: participatieve wetenschapsevenementen, interactieve projectgalerij, annotatie-dashboard en tweetalige content.',
      href: 'https://github.com/SurinameTimeMachine/suriname-time-machine-citizen-science',
      category: 'code',
      date: '2025–2026',
      isoDate: '2025-01-01',
    },
    {
      id: 'github-iiif-suriname',
      title: 'IIIF Suriname: Kaartcollectie Pipeline',
      description:
        'Python-scripts voor het genereren en onderhouden van het IIIF-manifest van gedigitaliseerde historische Surinaamse kaarten uit meerdere archieven.',
      href: 'https://github.com/SurinameTimeMachine/iiif-suriname',
      category: 'code',
      date: '2025',
      isoDate: '2025-01-01',
    },

    // ── Media & Commentaar ──────────────────────────────────────────────
    {
      id: 'huygens-juryprijs-hackalod-2026',
      title: 'Onderzoekers Suriname Tijdmachine winnen juryprijs HackaLOD 2026',
      description:
        'Nieuwsbericht van het Huygens Instituut over de juryprijs voor het team van Suriname Time Machine op de HackaLOD 2026: een toepassing waar archieven, nazaten en vrijwilligers elkaar kunnen vinden.',
      href: 'https://www.huygens.knaw.nl/onderzoekers-van-suriname-tijdmachine-winnen-juryprijs-hackalod-2026/',
      category: 'media',
      date: '16 november 2026',
      isoDate: '2026-11-16',
      venue: 'Huygens Instituut',
      mediaType: 'Nieuwsbericht',
    },
    {
      id: 'dwt-his-her-tori-2026',
      title:
        'Presentatie elfde editie ‘His/Her Tori’: Via bioscoopcultuur een inkijk in de Surinaamse samenleving',
      description:
        'Verslag in de Ware Tijd van de presentatie van His/HerTori 11, het themanummer over cinema en bioscoopcultuur in Suriname, in het gebouw van het Instituut voor Maatschappijwetenschappelijk Onderzoek in Paramaribo. Het nummer bouwt voort op onderzoek van Thunnis van Oort en Jerry Egger.',
      href: 'https://dwtonline.com/presentatie-elfde-editie-his-her-tori-via-bioscoopcultuur-een-inkijk-in-de-surinaamse-samenleving/',
      category: 'media',
      date: '8 oktober 2026',
      isoDate: '2026-10-08',
      venue: 'de Ware Tijd (Euritha Tjan A Way)',
      mediaType: 'Krantenartikel',
    },
    {
      id: 'abc-suriname-workshop-2026',
      title: 'Nationaal Archief presenteert: workshop Suriname Time Machine',
      description:
        'TV- en radio-interview over het burgerwetenschapsproject en de workshop bij het Nationaal Archief Suriname.',
      href: 'https://www.youtube.com/watch?v=uYwIrPHf32E',
      category: 'media',
      date: '30 september 2026',
      isoDate: '2026-09-30',
      venue: 'ABC Suriname (ABC Actueel)',
      mediaType: 'TV- en radio-interview',
    },
    {
      id: 'huc-mapathon-succes',
      title: 'Eerste workshop/mapathon Suriname groot succes',
      description:
        'Intern nieuwsbericht op het KNAW Humanities Cluster-intranet over het succes van de eerste mapathon-workshop van de Suriname Time Machine.',
      href: 'https://communicatie.huc.knaw.nl/nl/intranet/nieuws-evenementen/nieuws-detail/2026/03/19/eerste-workshop-mapathon-suriname-groot-succes',
      category: 'media',
      date: '19 maart 2026',
      isoDate: '2026-03-19',
      venue: 'KNAW Humanities Cluster',
    },
    {
      id: 'uva-kaarten-verhalen-2026',
      title: 'Een web van kaarten en verhalen brengt het verleden tot leven',
      description:
        'Media-artikel van de Faculteit der Geesteswetenschappen van de UvA over de mapathon van de Suriname Time Machine en collaboratieve historische kaartpraktijken. Ook verschenen bij de Amsterdam Humanities Hub.',
      href: 'https://www.uva.nl/nieuws/2026/een-web-van-kaarten-en-verhalen-brengt-het-verleden-tot-leven',
      category: 'media',
      date: 'Maart 2026',
      isoDate: '2026-03-18',
      venue: 'Universiteit van Amsterdam',
    },
    {
      id: 'curacao-nu-wijkregisters',
      title:
        'Wijkregisters Paramaribo uit slaventijd omgezet in onderzoeksdatabase',
      description:
        'Nieuwsbericht op curacao.nu over hoe onderzoekers de wijkregisters van Paramaribo (1828–1847) hebben omgezet in een gestructureerde onderzoeksdatabase, waarmee een belangrijke historische bron over de bevolking van de Surinaamse hoofdstad toegankelijker wordt.',
      href: 'https://www.curacao.nu/nieuws/suriname/87125/wijkregisters-paramaribo-uit-slaventijd-omgezet-in-onderzoeksdatabase',
      category: 'media',
      date: '15 maart 2026',
      isoDate: '2026-03-15',
      authors: 'Dick Drayer',
      venue: 'curacao.nu',
    },
    {
      id: 'isgeschiedenis-tijdmachine',
      title:
        'De Suriname Tijdmachine maakt koloniale geschiedenis tot in de kleinste details toegankelijk',
      description:
        'Artikel op isgeschiedenis.nl over hoe het Suriname Time Machine-project bij het Huygens Instituut historische bronnen verbindt om de koloniale geschiedenis van Suriname tastbaar en traceerbaar te maken voor een breed publiek.',
      href: 'https://isgeschiedenis.nl/nieuws/de-suriname-tijdmachine-maakt-koloniale-geschiedenis-tot-in-de-kleinste-details-toegankelijk',
      category: 'media',
      date: 'April 2026',
      isoDate: '2026-04-01',
      venue: 'isgeschiedenis.nl',
    },
  ],
};
