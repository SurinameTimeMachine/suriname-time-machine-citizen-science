import type { OutputContent } from './types';

export const outputEn: OutputContent = {
  locale: 'en',
  seo: {
    title: 'Output | Suriname Time Machine',
    description:
      'Publications, presentations, datasets, events, and open-source code produced by the Suriname Time Machine project.',
    openGraphLocale: 'en_US',
  },
  ui: {
    navigation: {
      locationLabel: 'Output',
      projectCode: 'STM',
      projectSubtitle: 'Project Output',
      languageToggleLabel: 'NL',
      backToHome: 'Back to Home',
    },
    hero: {
      tagline: 'Suriname Time Machine',
      title: 'Project Output',
      lead: 'An overview of events, scientific publications, presentations, published datasets, open-source code, and media produced within the Suriname Time Machine project.',
    },
    categories: {
      events: 'Events',
      articles: 'Scientific Articles & Book Chapters',
      presentations: 'Scientific Presentations',
      data: 'Published Data',
      code: 'Published Code',
      media: 'Media & Commentary',
    },
    upcomingLabel: 'Upcoming',
    footer: {
      coordinatorLine: 'Project coordinator',
      organizationLabel: 'Huygens Institute',
    },
  },
  items: [
    // ── Events ──────────────────────────────────────────────────────────
    {
      id: 'ssc-lancering-2026',
      title: 'Sranan Story Collective launch',
      description:
        'Sranan Story Collective and the Suriname Time Machine launched the collective together, with a presentation on the Suriname Time Machine, conversations between visitors about an object that connects them to Suriname, a talk show and drinks.',
      href: 'https://srananstorycollective.com',
      category: 'events',
      date: '29 November 2026',
      isoDate: '2026-11-29',
      venue: 'Zandkasteel, Amsterdam-Zuidoost',
    },
    {
      id: 'hackalod-2026-i-was-here',
      title: 'HackaLOD 2026: I Was Here – ’s Lands Hospitaal × Zeeland',
      description:
        'At HackaLOD 2026 in Middelburg the Suriname Time Machine / Shadows of the Past team built, in 24 hours, a wall of names, a mobile web app for recording family stories and a 3D map of ’s Lands Hospitaal (the Military Hospital) in Paramaribo. The report, slides and five curated family stories (in Dutch) are on the Projects page.',
      href: '/projects/hackalod-2026',
      category: 'events',
      date: '31 October 2026',
      isoDate: '2026-10-31',
      speakers:
        'Jona Schlegel, Thunnis van Oort, Kay Pepping, Arthur van Schravendijk, Nisha Marapin, Martijn Arts',
      venue: 'HackaLOD 2026, Middelburg (Netherlands)',
    },
    {
      id: 'workshop-nas-paramaribo-2026',
      title:
        'Workshop Suriname Time Machine: Together bringing the past to the map!',
      description:
        'An interactive citizen science workshop where participants used their smartphones to match images from the National Archives Suriname Mediabank to historical locations on the map.',
      category: 'events',
      date: '30 September 2026',
      isoDate: '2026-09-30',
      speakers: 'Thunnis van Oort, Jona Schlegel',
      venue: 'National Archives Suriname (NAS), Paramaribo',
    },
    {
      id: 'stakeholder-consultatie-nigc-2026',
      title:
        'Suriname Time Machine & Sranan Story Collective: Stakeholder Consultation on Colonial Past',
      description:
        'Presentation and consultation evening with civil society organizations regarding expectations and perspectives on the design of the Suriname Time Machine digital infrastructure.',
      category: 'events',
      date: '1 October 2026',
      isoDate: '2026-10-01',
      speakers: 'Maurits Hassankhan, Thunnis van Oort, Gerhard de Kok',
      venue:
        'National Institute for History and Culture of Suriname (NIGC) in collaboration with Huygens Institute (Lalla Rookh building, Paramaribo)',
    },
    {
      id: 'mapathon-2026-03',
      title: 'Mapathon: Maps as a Source for Surinamese History',
      description:
        'Hands-on mapathon at the Bushuis / Oost-Indisch Huis in Amsterdam, where participants georeferenced historic maps, enriched Wikidata, and annotated archival sources.',
      href: '/en/participatory-science',
      category: 'events',
      date: '9 March 2026',
      isoDate: '2026-03-09',
      venue: 'Bushuis / Oost-Indisch Huis, Amsterdam',
    },
    {
      id: 'ecsa-2026',
      title:
        'Sranan Story Collective: Starting a Citizen Science Project on Surinamese Heritage',
      description:
        'Presentation at the European Citizen Science Association (ECSA) 2026 conference in Oulu, Finland, on the citizen science ambitions and methods of the Suriname Time Machine.',
      href: '/ecsa2026/',
      category: 'events',
      date: 'March 2026',
      isoDate: '2026-03-01',
      venue: 'ECSA 2026, Oulu, Finland',
    },

    // ── Scientific Articles & Book Chapters ─────────────────────────────
    {
      id: 'brill-lives-in-slavery-forced-to-move',
      title:
        'Forced to Move: a Historical Network Analysis of Enslaved Labour Transfers and the Modernisation of Surinamese Sugar Plantations (1851–1863)',
      description:
        'Book chapter on the forced transfer of enslaved people between Surinamese plantations and the modernisation of sugar plantations, using historical network analysis of the slave registers.',
      category: 'articles',
      date: 'Expected spring 2027',
      isoDate: '2027-03-01',
      authors: 'van Oort, T. & van Galen, C.',
      venue:
        'In: C. van Galen, M. Groenewoud, T. van Oort, B. Quanjer & M. Rosenbaum-Feldbrügge (eds.), Lives in Slavery: Exploring the Slave Registers of Suriname and the Dutch Caribbean, 1826-1863 (Brill)',
      upcoming: true,
    },
    {
      id: 'jsdp-enslaved-pico-forthcoming',
      title:
        'Modelling the enslaved as historical persons using the Persons in Context (PiCo) model: The development of “enslaved-PiCo”',
      description:
        'Article on enslaved-PiCo, an extension of the Persons in Context model for describing enslaved people as historical persons. Submitted to the Journal of Slavery and Data Preservation; the article is under peer review.',
      href: 'https://jsdp.enslaved.org/',
      category: 'articles',
      date: 'Forthcoming',
      isoDate: '2026-12-31',
      authors:
        'Mourits, R.J., Pepping, K., van Oort, T., Konings, P. & van Duijvenvoorde, B.',
      venue:
        'Journal of Slavery and Data Preservation (submitted, under peer review)',
      upcoming: true,
    },
    {
      id: 'dsh-curacao-entity-extraction',
      title:
        'Defeating the Haystack: lessons learned from extracting entities from Dutch Curaçao civil certificates, 1879–1949',
      description:
        'Article on a workflow for transforming unstructured historical civil records from Curaçao into a structured database using handwritten text recognition, regular expressions, large language models, and citizen-science validation.',
      href: 'https://academic.oup.com/dsh/advance-article/doi/10.1093/llc/fqag052/8666109',
      category: 'articles',
      date: 'May 2026',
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
        'Book chapter exploring how citizen science offers meaningful engagement with a painful colonial past, through the case of the Historical Database of Suriname and the Caribbean (HDSC).',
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
        'Article presenting the HDSC pipeline for creating open-access historical population databases across the Caribbean, discussing workflows, data linking, and an invitation to collaborate on a trans-Caribbean scale.',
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
        'Data article describing how the nineteenth-century population registers of Paramaribo were digitized and converted into a research database, with descriptive statistics for 1846.',
      href: 'https://tseg.nl/article/view/24540/26365',
      category: 'articles',
      date: '11 December 2025',
      isoDate: '2025-12-11',
      authors: 'van Oort, T.',
      venue:
        'TSEG – The Low Countries Journal of Social and Economic History 22(3), 97–122',
      doi: '10.52024/x5vgg810',
    },

    // ── Presentations ───────────────────────────────────────────────────
    {
      id: 'nde-conferentie-2026',
      title:
        'How do we preserve enrichments of digital heritage? Annotations on digital heritage material from the Suriname Time Machine (Dutch)',
      description:
        'Presentation in the break-out session ‘Heritage and research: a match made in heaven’ at the Dutch Digital Heritage Network (NDE) conference ‘Who writes history?’, with Julienne Fabias (National Archives of Curaçao) and Lianne Leonora (Mongui Maduro Library). Thunnis van Oort spoke from the research perspective: the Suriname Time Machine as a user of heritage sources, and where enrichments by researchers and volunteers can be kept when heritage institutions cannot store them themselves.',
      href: 'https://netwerkdigitaalerfgoed.nl/conferentie-wie-schrijft-geschiedenis/programma-26-november/',
      category: 'presentations',
      date: '26 November 2026',
      isoDate: '2026-11-26',
      speakers: 'Julienne Fabias, Lianne Leonora, Thunnis van Oort',
      venue: 'NDE conference 2026, Munthuys, Utrecht',
    },
    {
      id: 'geobuzz-2026',
      title:
        'Reading maps together: from Suriname Time Machine to a citizen science tool for historical maps (Dutch)',
      description:
        'Presentation on the Suriname Time Machine, the results of HackaLOD 2026 and the mapathon, and the new annotation tool re:charted, with which participants and Sranan Story Collective will read and annotate historical maps of Suriname together.',
      href: '/output/geobuzz-2026',
      category: 'presentations',
      date: '17 November 2026',
      isoDate: '2026-11-17',
      speakers: 'Thunnis van Oort',
      venue: 'Geobuzz 2026',
    },
    {
      id: 'adekuss-verbonden-geschiedenis-2026',
      title:
        'The Suriname Time Machine & Sranan Story Collective: Towards a Connected History of Surinamese Heritage',
      description:
        'Presentation on linking dispersed historical sources to locations, sharing initial results of the Suriname Time Machine, and introducing the Sranan Story Collective.',
      category: 'presentations',
      date: '2 October 2026',
      isoDate: '2026-10-02',
      speakers:
        'Thunnis van Oort, Jona Schlegel, Matthias Rosenbaum-Feldbrügge, Björn Quanjer',
      venue:
        'University Library Anton de Kom University of Suriname (AdeKUS) in collaboration with Huygens Institute',
    },
    {
      id: 'adekuss-summerschool-data-2026',
      title: 'Suriname Time Machine: Data Analysis and Visualization',
      description:
        'Lecture and demonstration on data analysis, visualization techniques, and digital humanities methods within the Suriname Time Machine project.',
      category: 'presentations',
      date: '2 October 2026',
      isoDate: '2026-10-02',
      venue:
        'Summer School Data Analysis (Anton de Kom University of Suriname)',
    },
    {
      id: 'stadsherstel-surinaamse-maanden-2026',
      title: 'Surinaamse Maanden: Presentatie Sranan Story Collective',
      description:
        'Presentation of the Sranan Story Collective at the closing benefit event of the Surinaamse Maanden (Surinamese Months).',
      category: 'presentations',
      date: '31 July 2026',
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
        'Online lecture for the Foundation for Surinamese Genealogy (Stichting voor Surinaamse Genealogie) on the Suriname Time Machine and the Sranan Story Collective.',
      category: 'presentations',
      date: '19 September 2026',
      isoDate: '2026-09-19',
      speakers: 'Thunnis van Oort, Angelique Hoogmoed',
      venue: 'Online lecture, Stichting voor Surinaamse Genealogie (SSG)',
    },
    {
      id: 'ssg-geletterdheid-2025-12',
      title:
        'Lezen en schrijven na de slavernij: geletterdheid in Paramaribo (1828-1921)',
      description:
        'Online lecture (in Dutch) for the Foundation for Surinamese Genealogy (Stichting voor Surinaamse Genealogie) on literacy in Paramaribo, based on the Suriname civil registry datasets. The meeting was attended by 70 participants in the Netherlands, Suriname and Curaçao.',
      category: 'presentations',
      date: '6 December 2025',
      isoDate: '2025-12-06',
      speakers: 'Thunnis van Oort, Matthias Rosenbaum-Feldbrügge',
      venue: 'Online meeting, Stichting voor Surinaamse Genealogie (SSG)',
    },
    {
      id: 'fugitives-from-slavery-copenhagen-2026',
      title:
        'The Suriname Time Machine. Digital Heritage Infrastructure for a Colonial Society',
      description:
        'Presentation on the Suriname Time Machine at the Fugitives from Slavery workshop (6–7 August 2026).',
      category: 'presentations',
      date: '6 August 2026',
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
        "Presentation at the participants' meeting of the Historical Database of Suriname and the Caribbean on how Suriname Time Machine and the Sranan Story Collective build on existing citizen-science work and connect datasets, places, and communities.",
      href: 'https://historische-database-suriname-curaao.email-provider.eu/web/vpcxivoaao/qxxhysntyp/mru3vpciy4/ksnzsonqvg?lp-t=1774452330',
      category: 'presentations',
      date: '8 May 2026',
      isoDate: '2026-05-08',
      venue:
        'Deelnemersbijeenkomst "Historische Database van Suriname en de Cariben", CBG Centrum voor Familiegeschiedenis, The Hague',
    },
    {
      id: 'ecsa-2026-presentation',
      title:
        'Sranan Story Collective: Starting a Citizen Science Project on Surinamese Heritage',
      description:
        'Presentation at ECSA 2026 on how the Suriname Time Machine engages communities in citizen science around Surinamese heritage, combining georeferencing, Wikidata editing, and map annotation.',
      href: '/ecsa2026/',
      category: 'presentations',
      date: 'March 2026',
      isoDate: '2026-03-01',
      venue: 'ECSA 2026, Oulu, Finland',
    },
    {
      id: 'dhbenelux-poster-2026',
      title:
        'Linking Surinamese Heritage Data: Building a Community-Focused Platform',
      description:
        'Poster presented at Digital Humanities Benelux 2026 on linking Surinamese heritage data in a community-focused platform approach.',
      href: 'https://zenodo.org/records/20139428',
      category: 'presentations',
      date: '4 June 2026',
      isoDate: '2026-06-04',
      authors: 'Jona Schlegel & Thunnis van Oort',
      venue: 'Digital Humanities Benelux 2026, Maastricht',
    },
    {
      id: 'mauritius-poster-2026',
      title:
        'Bridging the Archive Gap: Suriname Time Machine (STM). Linked Open Data for Humanising Colonial Archives',
      description:
        'Poster presented at The Indentured Labour Route at the Crossroads conference on STM and linked open data for humanising colonial archives.',
      href: 'https://zenodo.org/records/20284156',
      category: 'presentations',
      date: '14 May 2026',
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
        'Zenodo publication of the presentation delivered at the 57th Annual Conference of the Association of Caribbean Historians (ACH).',
      href: 'https://zenodo.org/records/20809454',
      category: 'presentations',
      date: '23 June 2026',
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
        'Workshop at DH Benelux 2026 featuring Suriname Time Machine as one of the case studies. Jona Schlegel was part of the organizing team together with Federica Di Biase and Kelly Gillikin Schoueri.',
      href: 'https://jonaschlegel.github.io/storytellers-by-design/',
      category: 'presentations',
      date: '2 June 2026 · 14:00-17:00',
      isoDate: '2026-06-02',
      authors: 'Federica Di Biase, Jona Schlegel & Kelly Gillikin Schoueri',
      venue: 'Digital Humanities Benelux 2026, Maastricht',
    },
    {
      id: 'dhbenelux-workshop-case-study-2026',
      title: 'Peperpot Case Study (Storytellers by Design Workshop Materials)',
      description:
        'Workshop case-study material used during DH Benelux 2026, including a Suriname Time Machine case from Peperpot.',
      href: 'https://jonaschlegel.github.io/storytellers-by-design/materials/case-studies/peperpot-case-study.pdf',
      category: 'presentations',
      date: '2 June 2026',
      isoDate: '2026-06-02',
      venue: 'Digital Humanities Benelux 2026, Maastricht',
    },
    {
      id: 'ach-reparative-infrastructure-2026',
      title:
        "A Reparative Digital Infrastructure for Suriname's Past: Adapting the Time Machine Paradigm for a Postcolonial Context",
      description:
        'Conference presentation at the Annual Meeting of the Association of Caribbean Historians.',
      href: 'https://associationofcaribbeanhistorians.org/annual-meeting-2/',
      category: 'presentations',
      date: '28 May 2026',
      isoDate: '2026-05-28',
      authors: 'Thunnis van Oort & Jona Schlegel',
      venue: 'Association of Caribbean Historians, Annual Meeting',
    },
    {
      id: 'rijksmuseum-visual-heritage-2026',
      title: 'The Suriname Time Machine: Mapping Visual Heritage',
      description:
        'Presentation in the Rijksmuseum lecture and symposium program on 2D and 3D photography.',
      href: 'https://www.rijksmuseum.nl/en/whats-on/lectures-symposiums/2and3d-photography',
      category: 'presentations',
      date: '20 May 2026',
      isoDate: '2026-05-20',
      authors: 'Thunnis van Oort & Jona Schlegel',
      venue: 'Rijksmuseum',
    },
    {
      id: 'dhbenelux-pico-2025',
      title:
        'Modelling the Enslaved as Historical Persons: Extending the Persons in Context (PiCo) Model to Fit Enslaved Individuals',
      description:
        'Conference abstract presented at Digital Humanities Benelux 2025 on extending the PiCo data model to represent enslaved individuals as historical persons using Linked Open Data.',
      href: 'https://doi.org/10.5281/zenodo.15586904',
      category: 'presentations',
      date: 'June 2025',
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
        'Academic talk on modelling enslaved people as historical persons within the PiCo framework.',
      href: 'https://pure.knaw.nl/portal/en/activities/modelling-the-enslaved-as-historical-persons/',
      category: 'presentations',
      date: '20 November 2025',
      isoDate: '2025-11-20',
      authors:
        'Mourits, R., van Oort, T., Pepping, K., Konings, P. & van Duijvenvoorde, B.',
      venue: 'Social Science History Association (SSHA), Chicago, United States',
    },
    {
      id: 'slave-demography-2025',
      title: 'New Findings in the Slave Demography of Suriname',
      description:
        'Academic presentation discussing new demographic findings from the Suriname slave registers, presented by a multi-institutional team of researchers.',
      href: 'https://pure.knaw.nl/portal/en/activities/new-findings-in-the-slave-demography-of-suriname/',
      category: 'presentations',
      date: '17 September 2025',
      isoDate: '2025-09-17',
      authors:
        'Kok, J., Quanjer, B., Rosenbaum-Feldbrügge, M., van Oort, T., Van Galen, C., MacDonald, A. & Mourits, R.',
      venue:
        'IX Simpósio Nacional de História das Populações: Demografia Histórica e História das Populações na Era das Humanidades Digitais, Campinas, Brazil (presented by J. Kok on behalf of the team)',
    },

    // ── Published Data ──────────────────────────────────────────────────
    {
      id: 'gis-plantages-kaart-van-suriname-1930',
      title:
        'Vectorization of the Kaart van Suriname (Bakhuis and De Quant, 1930)',
      description:
        'GIS dataset with a vectorization of the Kaart van Suriname (Map of Suriname) by L.A. Bakhuis and W. de Quant (1930): a vector layer of the Surinamese plantation landscape. Published in the HDSC collection on DataverseNL under CC BY-NC-SA 4.0.',
      href: 'https://doi.org/10.34894/TE6FXN',
      category: 'data',
      date: '27 July 2026',
      isoDate: '2026-07-27',
      authors: 'van Oort, T., van der Werf, H. & van Galen, C.',
      venue: 'DataverseNL',
      doi: '10.34894/TE6FXN',
    },
    {
      id: 'locatiepunten-paramaribo-1885',
      title: 'Paramaribo historical address locations, 1885',
      description:
        'Open dataset of 3,105 location points in Paramaribo (3,005 with an address) after A.J. Meyer’s Figurative map (1885), placed on the 1916–1917 survey map, with the streets of 1885 and 1916 and the 1885 ward boundaries. Published in the HDSC collection on DataverseNL under CC BY 4.0.',
      href: 'https://doi.org/10.34894/UNFLPK',
      category: 'data',
      date: '13 November 2026',
      isoDate: '2026-11-13',
      authors: 'van Oort, T.',
      venue: 'DataverseNL',
      doi: '10.34894/UNFLPK',
    },
    {
      id: 'historische-kaarten-suriname-v2',
      title:
        'Historical Maps of Surinam: metadata and georeferences (version 2)',
      description:
        'Reference list of digitised historical maps of Suriname in Dutch and American collections, with Allmaps georeferences for part of the maps and a supplementary, uncurated list of further map material. To be released as an open dataset in the HDSC collection on DataverseNL.',
      href: 'https://dataverse.nl/dataverse/HDSC',
      category: 'data',
      date: 'Expected late 2026',
      isoDate: '2026-12-31',
      upcoming: true,
    },
    {
      id: 'plantations-almanakken',
      title: 'Plantations Surinaamse Almanakken',
      description:
        'Dataset of plantation records transcribed from the Surinaamsche Almanak (1818–1847) and the Almanak voor de Nederlandsche West-Indische bezittingen (1856–1861), linked to Wikidata entities.',
      href: 'https://hdl.handle.net/10622/4VOJYS',
      category: 'data',
      date: 'January 2025',
      isoDate: '2025-01-14',
      authors:
        'van Oort, T., Altink, N., Swaters, D., Smits, E., Pikulić, D., Rosenbaum-Feldbrügge, M., Quanjer, B. & Van Galen, C.',
    },
    {
      id: 'plantations-almanakken-v2-1',
      title: 'Plantations Surinaamse Almanakken (Version 2.1)',
      description:
        'Updated dataset release with improved data and metadata for the plantation records transcribed from the Surinaamsche Almanak (1818–1847) and the Almanak voor de Nederlandsche West-Indische bezittingen (1856–1861).',
      href: 'https://dataverse.nl/dataset.xhtml?persistentId=doi:10.34894/KQ6QCO',
      category: 'data',
      date: 'July 2026',
      isoDate: '2026-07-03',
      authors:
        'van Oort, T., Altink, N., Swaters, D., Smits, E., Pikulić, D., Rosenbaum-Feldbrügge, M., Quanjer, B., Mourits, R. & van Galen, C.',
      doi: '10.34894/KQ6QCO',
    },
    {
      id: 'iiif-maps-collection',
      title: 'IIIF Historic Maps of Suriname',
      description:
        'A curated IIIF collection of digitized historic maps of Suriname from the university libraries of Amsterdam and Leiden, available for georeferencing and annotation.',
      href: 'https://surinametimemachine.github.io/iiif-suriname/manifest.json',
      category: 'data',
      date: '2025',
      isoDate: '2025-01-01',
    },

    // ── Published Code ──────────────────────────────────────────────────
    {
      id: 'github-citizen-science',
      title: 'Suriname Time Machine: Citizen Science Website',
      description:
        'Open-source Next.js website for the Suriname Time Machine project: participatory science events, interactive project gallery, annotation dashboard, and bilingual content.',
      href: 'https://github.com/SurinameTimeMachine/suriname-time-machine-citizen-science',
      category: 'code',
      date: '2025–2026',
      isoDate: '2025-01-01',
    },
    {
      id: 'github-iiif-suriname',
      title: 'IIIF Suriname: Map Collection Pipeline',
      description:
        'Python scripts for generating and maintaining the IIIF manifest of digitized historic Suriname maps from multiple archives.',
      href: 'https://github.com/SurinameTimeMachine/iiif-suriname',
      category: 'code',
      date: '2025',
      isoDate: '2025-01-01',
    },

    // ── Media & Commentary ─────────────────────────────────────────────
    {
      id: 'huygens-juryprijs-hackalod-2026',
      title: 'Researchers Suriname Time Machine win HackaLOD 2026 jury prize',
      description:
        'News item from the Huygens Institute on the jury prize for the Suriname Time Machine team at HackaLOD 2026: an application where archives, descendants and volunteers can find each other.',
      href: 'https://www.huygens.knaw.nl/en/researchers-suriname-time-machine-win-hackalod-2026-jury-prize/',
      category: 'media',
      date: '16 November 2026',
      isoDate: '2026-11-16',
      venue: 'Huygens Institute',
      mediaType: 'News item',
    },
    {
      id: 'dwt-his-her-tori-2026',
      title:
        'Presentatie elfde editie ‘His/Her Tori’: Via bioscoopcultuur een inkijk in de Surinaamse samenleving (Dutch)',
      description:
        'Report in de Ware Tijd on the launch of His/HerTori 11, the special issue on cinema and film-going culture in Suriname, at the Institute for Social Research (IMWO) building in Paramaribo. The issue builds on research by Thunnis van Oort and Jerry Egger.',
      href: 'https://dwtonline.com/presentatie-elfde-editie-his-her-tori-via-bioscoopcultuur-een-inkijk-in-de-surinaamse-samenleving/',
      category: 'media',
      date: '8 October 2026',
      isoDate: '2026-10-08',
      venue: 'de Ware Tijd (Euritha Tjan A Way)',
      mediaType: 'Newspaper article',
    },
    {
      id: 'abc-suriname-workshop-2026',
      title: 'National Archives presents: Suriname Time Machine workshop',
      description:
        'TV and radio interview highlighting the citizen science project and the workshop at the National Archives Suriname.',
      href: 'https://www.youtube.com/watch?v=uYwIrPHf32E',
      category: 'media',
      date: '30 September 2026',
      isoDate: '2026-09-30',
      venue: 'ABC Suriname (ABC Actueel)',
      mediaType: 'TV / Radio interview',
    },
    {
      id: 'huc-mapathon-succes',
      title: 'First Suriname Workshop/Mapathon a Great Success',
      description:
        'Internal news article on the KNAW Humanities Cluster intranet reporting on the success of the first Suriname Time Machine mapathon workshop.',
      href: 'https://communicatie.huc.knaw.nl/nl/intranet/nieuws-evenementen/nieuws-detail/2026/03/19/eerste-workshop-mapathon-suriname-groot-succes',
      category: 'media',
      date: '19 March 2026',
      isoDate: '2026-03-19',
      venue: 'KNAW Humanities Cluster',
    },
    {
      id: 'uva-kaarten-verhalen-2026',
      title: 'A Web of Maps and Stories Brings the Past to Life',
      description:
        'Media article from the University of Amsterdam Faculty of Humanities about the Suriname Time Machine mapathon and collaborative historical mapping practices. Also published by the Amsterdam Humanities Hub.',
      href: 'https://www.uva.nl/nieuws/2026/een-web-van-kaarten-en-verhalen-brengt-het-verleden-tot-leven',
      category: 'media',
      date: 'March 2026',
      isoDate: '2026-03-18',
      venue: 'University of Amsterdam',
    },
    {
      id: 'curacao-nu-wijkregisters',
      title:
        'Paramaribo Ward Registers from the Slavery Era Converted into Research Database',
      description:
        "News article on curacao.nu reporting how researchers converted the Paramaribo ward registers (1828–1847) into a structured research database, making this important historical source on the population of Suriname's capital during slavery more accessible.",
      href: 'https://www.curacao.nu/nieuws/suriname/87125/wijkregisters-paramaribo-uit-slaventijd-omgezet-in-onderzoeksdatabase',
      category: 'media',
      date: '15 March 2026',
      isoDate: '2026-03-15',
      authors: 'Dick Drayer',
      venue: 'curacao.nu',
    },
    {
      id: 'isgeschiedenis-tijdmachine',
      title:
        'The Suriname Time Machine Makes Colonial History Accessible Down to the Smallest Details',
      description:
        'Article on isgeschiedenis.nl about how the Suriname Time Machine project at the Huygens Institute connects historical sources to make the colonial history of Suriname tangible and traceable for a broad audience.',
      href: 'https://isgeschiedenis.nl/nieuws/de-suriname-tijdmachine-maakt-koloniale-geschiedenis-tot-in-de-kleinste-details-toegankelijk',
      category: 'media',
      date: 'April 2026',
      isoDate: '2026-04-01',
      venue: 'isgeschiedenis.nl',
    },
  ],
};
