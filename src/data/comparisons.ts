import type { Comparison } from "./types";

/**
 * Editorial comparisons for Mykonos Shore Excursions.
 * Flagship: compare-mykonos-shore-excursions — Island Highlights vs Town vs Delos vs Beach/Sailing vs Private.
 * best-way-to-see-mykonos-in-one-day lives as an editorial guide only (not duplicated here).
 */

export const comparisons: Comparison[] = [
  {
    slug: "compare-mykonos-shore-excursions",
    title: "Compare Mykonos Shore Excursions",
    seoTitle: "Best Mykonos Shore Excursions Compared for Cruise Passengers",
    metaDescription:
      "Compare Mykonos shore excursions: island highlights, Town walking, Ancient Delos, beach or sailing days, and private touring — matched to your hours in port.",
    kind: "guide",
    summary:
      "Mykonos offers five genuinely different cruise-day paths: an island highlights overview, a short Town walking focus, Ancient Delos, a beach or sailing day, and private touring. The right choice follows your usable hours, walking tolerance and whether you care more about Chora, archaeology, swimming or personal pace.",
    verdict:
      "Choose an island highlights tour for the strongest first-time overview. Choose the Town Walking Discovery for a shorter call. Choose Ancient Delos for archaeology and mythology. Choose a beach or sailing excursion when the ship schedule allows a longer day. Choose private touring for a personal pace and greater control.",
    overview: [
      "Cruise planning on Mykonos works best when you refuse a false abundance of near-identical cards. Start by choosing the kind of day you want, then pick the product that fits your hours ashore.",
      "Exclusive Mykonos Old and New remains our Editor’s Choice for many first visits because it balances postcard Chora with inland island context in about four hours.",
      "Town Walking Discovery is Best Short Port Call. Ancient Delos is Best History when boat timings align. Southern beach sailings and related coastal products suit longer, warmer calls. Private island-and-walking formats suit parties who want control more than a shared itinerary.",
      "Several half-day island tours look similar on paper. Use the product comparison table below — and the dedicated Authentic versus Highlights page — before treating them as interchangeable.",
    ],
    comparisonTable: [
      {
        category: "Best for",
        optionA: "Island highlights — first visits wanting town + inland context",
        optionB: "Town walking — short calls; Delos — archaeology; Beach/sailing — longer water days; Private — personal pace",
      },
      {
        category: "Duration",
        optionA: "Island highlights ~4h; Town walking ~2h",
        optionB: "Delos ~5h; southern sailing ~6h; private half-day ~3.5–4h",
      },
      {
        category: "History",
        optionA: "Light cultural context in town and Ano Mera",
        optionB: "Delos is the dedicated archaeology day",
      },
      {
        category: "Scenery",
        optionA: "Windmills, Little Venice, inland viewpoints, beach photo stops on many island tours",
        optionB: "Coastal sailings emphasise Aegean water and beach stops; Delos emphasises ancient ruins",
      },
      {
        category: "Swimming",
        optionA: "Not the focus of highlights or Town walking",
        optionB: "Central on beach sailings and some Rhenia combinations when conditions allow",
      },
      {
        category: "Food",
        optionA: "Snack on Exclusive Old and New; otherwise plan independently or choose a cooking/farm product",
        optionB: "Lunch often included on longer sailings and cooking classes — check each product",
      },
      {
        category: "Walking",
        optionA: "Moderate in Chora lanes on highlights and walking tours",
        optionB: "Delos: uneven archaeological terrain; sailings: boarding and swim access matter more than hiking",
      },
      {
        category: "Weather sensitivity",
        optionA: "Heat, wind and crowds in town; road touring usually continues",
        optionB: "High for boat products — sea state can change routing or cancel under supplier terms",
      },
      {
        category: "Fixed departure",
        optionA: "Island coach tours have organised timing but no open-water sailing clock",
        optionB: "Delos and beach cruises require meeting published boat check-in windows",
      },
      {
        category: "Flexibility",
        optionA: "Private formats highest; shared island tours moderate",
        optionB: "Fixed boat days lowest flexibility once booked",
      },
      {
        category: "Travel time from landing",
        optionA: "Town walking stays closest once you reach Chora",
        optionB: "Island circuits and boat departures add transfer and check-in time — confirm for your call",
      },
      {
        category: "Suitability for short calls",
        optionA: "Town Walking Discovery strongest; some private half-days workable",
        optionB: "Delos and six-hour sailings often too long",
      },
      {
        category: "First-time suitability",
        optionA: "Island highlights strongest broad introduction",
        optionB: "Town-only if hours are tight; Delos if archaeology leads",
      },
      {
        category: "Repeat-visitor suitability",
        optionA: "Authentic, farm, food and private formats often stronger",
        optionB: "Delos or a full beach sailing if not done before",
      },
      {
        category: "Key cruise-planning concern",
        optionA: "Confirm how you reach Chora from New Port or tender landing",
        optionB: "For boats: confirm departure, return and all-aboard margin before booking",
      },
    ],
    guideItems: [
      {
        name: "Island Highlights",
        slug: "exclusive-mykonos-old-and-new",
        href: "/excursions/exclusive-mykonos-old-and-new",
        reason:
          "Strongest broad first-time overview — Chora icons plus inland Mykonos in about four hours.",
        topExcursion: "Exclusive Mykonos Old and New",
        returnConfidence: "High on many standard port calls",
        walkingDifficulty: "Moderate; uneven town lanes and scenic stops",
      },
      {
        name: "Mykonos Town",
        slug: "mykonos-town-walking-discovery",
        href: "/excursions/mykonos-town-walking-discovery",
        reason:
          "Best short-call guided option — stays in Chora without a full island circuit.",
        topExcursion: "Mykonos Town Walking Discovery",
        returnConfidence: "Very high — shortest featured guided format",
        walkingDifficulty: "Moderate; pedestrian lanes, steps, limited shade",
      },
      {
        name: "Ancient Delos",
        slug: "ancient-delos",
        href: "/excursions/ancient-delos",
        reason:
          "Clearest archaeology-led day when boat schedules and return timing fit.",
        topExcursion: "Ancient Delos",
        returnConfidence: "Good on longer calls after confirming the sailing",
        walkingDifficulty: "Moderate; uneven archaeological terrain, limited shade",
      },
      {
        name: "Beach or Sailing Day",
        slug: "southern-beaches-cruise",
        href: "/excursions/southern-beaches-cruise",
        reason:
          "Best full water-and-beach day when the port call is long enough.",
        topExcursion: "Cruise to the Southern Beaches of Mykonos",
        returnConfidence: "Requires a suitably long call and confirmed return",
        walkingDifficulty: "Easy overall; swimming ability matters at boat stops",
      },
      {
        name: "Private Touring",
        slug: "private-mykonos-island-and-walking",
        href: "/excursions/private-mykonos-island-and-walking",
        reason:
          "Best private half-day balance of inland Mykonos and a guided Chora walk.",
        topExcursion: "Private Mykonos Island and Walking Tour",
        returnConfidence: "High when pickup and all-aboard are shared with the operator",
        walkingDifficulty: "Moderate in town; private pacing helps",
      },
    ],
    faqs: [
      {
        question: "What is the best Mykonos shore excursion overall?",
        answer:
          "For a first visit on a typical call, Exclusive Mykonos Old and New is our strongest all-round recommendation. Town Walking Discovery, Ancient Delos, a beach sailing or a private tour can be better when hours, archaeology, swimming or personal pace clearly lead.",
      },
      {
        question: "How do I choose among similar island tours?",
        answer:
          "Compare food inclusions, whether the tour returns to the pier or ends in town, how much Chora walking is included, and whether farm or beach photo stops matter. See Authentic Mykonos versus Highlights for a closer half-day comparison.",
      },
      {
        question: "Do you sell a Signature Tour on Mykonos?",
        answer:
          "No. Live products are affiliate shore excursions without a Signature Tour badge. Future Signature Tour architecture remains disabled research only.",
      },
    ],
    relatedSlugs: [
      "mykonos-town-vs-island-tour",
      "mykonos-vs-delos-for-cruise-passengers",
      "authentic-mykonos-vs-highlights-tour",
      "mykonos-island-tours-compared",
      "best-mykonos-shore-excursions",
    ],
    imageKey: "compare",
  },
  {
    slug: "mykonos-island-tours-compared",
    title: "Mykonos Island Tours Compared",
    seoTitle: "Mykonos Island Tours Compared — Exclusive, Highlights, Authentic, Grand & Private",
    metaDescription:
      "Compare Exclusive Mykonos Old and New, Highlights of Mykonos, Authentic Mykonos, Grand Tour and private half-day options for a cruise port call.",
    kind: "guide",
    summary:
      "Several Mykonos half-day island tours share similar durations and broad scenic aims. The useful differences are food inclusion, how much time you spend in Chora, whether farm or quieter inland stops lead, how the tour ends, and whether the format is shared or private.",
    verdict:
      "Choose Exclusive Old and New for the strongest first-time balance with a snack included and a return toward the pier. Choose Highlights for a scenery-led overview that may end in town. Choose Authentic for a quieter, more traditional inland emphasis. Choose Grand Tour only on a longer call that can absorb about six hours with lunch. Choose a private half-day when pacing control matters more than a shared itinerary.",
    overview: [
      "Do not invent itinerary differences that suppliers do not publish. Where products remain close, decide on food inclusion, ending point, walking load and private versus shared format.",
      "Exclusive Mykonos Old and New is our Editor’s Choice among shared island overviews. Highlights of Mykonos is a strong alternative when you prioritise viewpoints and recognisable stops without needing the included snack.",
      "Authentic Mykonos leans inland and traditional, with less Chora walking emphasis. Grand Tour of Mykonos stretches the day with lunch — better for longer calls. Private half-day products trade shared storytelling for personal pacing.",
    ],
    comparisonTable: [
      {
        category: "Best for",
        optionA: "Exclusive Old and New — broad first-time overview with snack",
        optionB: "Highlights — scenery; Authentic — quieter inland; Grand — longer day; Private — personal pace",
      },
      {
        category: "Duration",
        optionA: "Exclusive / Highlights / Authentic ~4h",
        optionB: "Grand ~6h; Private Island & Walking ~3.5h; Private vehicle/guide formats ~4h",
      },
      {
        category: "Mykonos Town",
        optionA: "Exclusive includes a Chora walk (harbour, Paraportiani, Little Venice, windmills)",
        optionB: "Highlights includes Chora; Authentic less Chora walking; Private walking product includes guided Chora time",
      },
      {
        category: "Countryside",
        optionA: "All shared island tours include inland driving and viewpoints",
        optionB: "Authentic and farm-leaning stops emphasise quieter traditional landscape",
      },
      {
        category: "Ano Mera",
        optionA: "Featured on Exclusive, Highlights, Authentic and many private drives",
        optionB: "Grand Tour also includes inland stops — confirm lunch timing on the product page",
      },
      {
        category: "Beaches",
        optionA: "Exclusive: northern beach photo stop / Agia Anna context; Highlights: Kalafatis toe-dip",
        optionB: "Authentic: beach photo stops; Grand: beach elements within a longer day — not a swimming cruise",
      },
      {
        category: "Viewpoints",
        optionA: "Agios Ioannis / Delos views appear on Highlights and several private formats",
        optionB: "Windmills and Little Venice remain the signature town viewpoints",
      },
      {
        category: "Food",
        optionA: "Exclusive: snacks and beverages included",
        optionB: "Highlights/Authentic: not included (optional farm purchase may be offered on Authentic); Grand: lunch included; Private: typically not included",
      },
      {
        category: "Walking",
        optionA: "Moderate on Exclusive and Highlights Chora segments",
        optionB: "Authentic lower Chora walking load; Private walking tour moderate in town",
      },
      {
        category: "Group format",
        optionA: "Exclusive, Highlights, Authentic, Grand — standard shared excursions",
        optionB: "Private Island & Walking / private vehicle / private guide — private party",
      },
      {
        category: "Free time",
        optionA: "Limited structured free time on shared coach circuits",
        optionB: "Private formats and tours that end in town leave more independent residual time",
      },
      {
        category: "First-time suitability",
        optionA: "Exclusive strongest; Highlights close second",
        optionB: "Authentic better for visitors who already know the waterfront; Grand needs a longer call",
      },
      {
        category: "Key difference",
        optionA: "Exclusive returns toward pier/tender pier with snack included",
        optionB: "Highlights may end at Mykonos Town waterfront; Authentic leans farm/traditional; Grand is the long shared day; private is pacing control",
      },
      {
        category: "Planning caveat",
        optionA: "Confirm pickup relative to New Port or tender landing",
        optionB: "If a tour ends in town, plan your own return to the ship with conservative margin",
      },
    ],
    faqs: [
      {
        question: "Are Exclusive Old and New and Highlights of Mykonos the same tour?",
        answer:
          "No. They share a half-day island overview shape, but differ in food inclusion, some beach stops and how the tour ends. Exclusive includes a snack and is positioned to return toward the pier; Highlights has no included food and may end at the town waterfront.",
      },
      {
        question: "When should I choose Authentic Mykonos instead?",
        answer:
          "When you want a quieter, more traditional inland emphasis — including farm-related stops — and care less about maximising Chora walking time.",
      },
      {
        question: "Is Grand Tour worth it on a cruise call?",
        answer:
          "Only when your usable hours comfortably cover about six hours plus return buffer. On a standard call, a four-hour overview usually leaves more margin.",
      },
    ],
    relatedSlugs: [
      "compare-mykonos-shore-excursions",
      "authentic-mykonos-vs-highlights-tour",
      "mykonos-private-vs-group-tour",
      "best-mykonos-shore-excursions",
    ],
    imageKey: "countryside",
  },
  {
    slug: "mykonos-town-vs-island-tour",
    title: "Mykonos Town or Island Tour?",
    seoTitle: "Mykonos Town vs Island Tour — Cruise Shore Excursion Guide",
    metaDescription:
      "Compare staying in Mykonos Town with a half-day island highlights tour — walking, Ano Mera, timing and which fits your cruise call.",
    kind: "versus",
    optionA: "Mykonos Town focus",
    optionB: "Island highlights tour",
    summary:
      "The central short-versus-standard call decision on Mykonos is whether to stay inside Chora or take a shared island circuit that reaches Ano Mera, viewpoints and beach photo stops before returning to town landmarks.",
    verdict:
      "Choose a Mykonos Town focus — guided Walking Discovery or independent Chora time — when hours are limited or you want to remain close to the waterfront. Choose an island highlights tour when you want inland Mykonos and a broader first-visit overview in one organised half-day.",
    overview: [
      "Mykonos Town delivers the luminous postcard: windmills, Little Venice, Paraportiani and pedestrian lanes. It is photogenic, crowded in peak season, and largely walked rather than driven.",
      "An island highlights tour adds countryside, Ano Mera and monastery context that independent town walking does not easily reach within a controlled cruise window.",
      "They are complementary, not rivals. Many four-hour island products still include a Chora segment — the question is whether inland time is worth the longer commitment.",
    ],
    comparisonTable: [
      {
        category: "Best for",
        optionA: "Short calls, independent explorers, stay-close preference",
        optionB: "First visits wanting town plus inland island life",
      },
      {
        category: "Duration",
        optionA: "About 2 hours guided, or flexible independent time",
        optionB: "About 4 hours on typical shared highlights products",
      },
      {
        category: "Ano Mera & monastery",
        optionA: "Not included unless you arrange separate transport",
        optionB: "Commonly included on Exclusive, Highlights and Authentic circuits",
      },
      {
        category: "Walking",
        optionA: "Continuous pedestrian lanes and steps",
        optionB: "Coach segments plus a concentrated Chora walk",
      },
      {
        category: "Crowds",
        optionA: "Highest at famous waterfront corners mid-day",
        optionB: "Spreads time across inland stops; town segment still busy in season",
      },
      {
        category: "Return planning",
        optionA: "Simpler once you are already in town",
        optionB: "Must account for circuit timing and whether the tour ends at pier or waterfront",
      },
    ],
    faqs: [
      {
        question: "Can I see the windmills without an island tour?",
        answer:
          "Yes. The Kato Mili windmills sit within Mykonos Town’s pedestrian area. An island tour is for wider context, not for access to the windmills alone.",
      },
      {
        question: "Is Ano Mera worth leaving town for?",
        answer:
          "For many first-time cruise visitors, yes — it shows a quieter village square and monastery setting that balances the famous waterfront. If hours are tight, prioritise Chora.",
      },
      {
        question: "What if I want both?",
        answer:
          "A four-hour Exclusive or Highlights-style tour is designed to combine inland stops with a Chora walk. On a short call, do town well rather than rushing both.",
      },
    ],
    relatedSlugs: [
      "mykonos-town",
      "ano-mera",
      "compare-mykonos-shore-excursions",
      "mykonos-short-port-call",
    ],
    imageKey: "mykonos-town",
  },
  {
    slug: "mykonos-vs-delos-for-cruise-passengers",
    title: "Mykonos or Delos?",
    seoTitle: "Mykonos vs Delos for Cruise Passengers — Which Day Ashore?",
    metaDescription:
      "Compare a Mykonos Town or island day with Ancient Delos for cruise passengers — boat schedules, walking, shade and return-to-ship planning.",
    kind: "versus",
    optionA: "Mykonos (town or island)",
    optionB: "Ancient Delos",
    summary:
      "Mykonos and Delos are neighbouring experiences with different clocks. Mykonos offers whitewashed lanes and island touring from your landing; Delos requires a boat, accepts weather risk, and asks for archaeological walking in limited shade.",
    verdict:
      "Choose Mykonos town or island touring for the strongest first Cycladic postcard day and greater schedule flexibility. Choose Ancient Delos when archaeology and mythology are the purpose of the call and published boat return times clearly fit your ship.",
    overview: [
      "Delos is not a suburb of Mykonos Town. It is a separate sacred island reached by boat, with site rules, admission arrangements that vary by product, and terrain that is uneven and exposed.",
      "A Mykonos highlights day keeps you on the same island as your ship, which usually simplifies return planning — especially on tender calls.",
      "Trying to do a full Delos visit and a thorough Chora circuit in one call usually dilutes both. Pick the story you want this voyage to tell.",
    ],
    comparisonTable: [
      {
        category: "How you get there",
        optionA: "From your Mykonos landing into town or onto an island coach circuit",
        optionB: "Boat required from Mykonos",
      },
      {
        category: "Character",
        optionA: "Living Cycladic town, windmills, beaches, inland villages",
        optionB: "Open-air archaeological sanctuary and museum context",
      },
      {
        category: "Shade",
        optionA: "Limited in lanes, but cafés and lanes offer intermittent relief",
        optionB: "Limited across the site — sun protection is essential",
      },
      {
        category: "Weather sensitivity",
        optionA: "Heat and wind; road touring usually continues",
        optionB: "High — sailings and site access can be affected by sea conditions",
      },
      {
        category: "Typical duration",
        optionA: "2–4 hours for town or highlights formats",
        optionB: "About 5 hours for the principal shared Delos product",
      },
      {
        category: "Admissions & guides",
        optionA: "Town walking needs no archaeological ticket",
        optionB: "Entrance fees and guide/Whisper arrangements vary by product — check inclusions",
      },
      {
        category: "First-time default",
        optionA: "Usually stronger if you have not yet seen Chora",
        optionB: "Stronger if archaeology leads and timings fit",
      },
    ],
    faqs: [
      {
        question: "Can I visit Delos independently during a cruise call?",
        answer:
          "Independent travellers still need a boat and must clear the same timing and weather constraints. Organised excursions reduce coordination risk for most cruise passengers.",
      },
      {
        question: "Does every Delos tour include admission and a guide?",
        answer:
          "No. Inclusions vary. Some products list entrance fees and Whisper systems as payable separately; at least one Delos-and-Rhenia sailing states a guide is not provided on Delos. Read the product page carefully.",
      },
      {
        question: "What if the sea is rough?",
        answer:
          "Boat operations may delay, reroute or cancel under supplier terms. Have a Mykonos town or island backup in mind if Delos is weather-sensitive on your date.",
      },
    ],
    relatedSlugs: [
      "delos-from-mykonos",
      "delos-tour-vs-delos-and-rhenia",
      "mykonos-boat-tour-planning",
      "compare-mykonos-shore-excursions",
    ],
    imageKey: "delos",
  },
  {
    slug: "delos-tour-vs-delos-and-rhenia",
    title: "Delos Tour or Delos and Rhenia?",
    seoTitle: "Ancient Delos vs Delos and Rhenia Island by Boat",
    metaDescription:
      "Compare a focused Ancient Delos excursion with the longer Delos and Rhenia sailing — archaeology time, swimming, lunch and cruise-day fit.",
    kind: "versus",
    optionA: "Ancient Delos",
    optionB: "Delos and Rhenia by boat",
    summary:
      "Both days begin with the sacred island, but they are not the same product. Ancient Delos centres on guided archaeology; Delos and Rhenia stretches into a fuller Aegean sailing with swimming and lunch, at the cost of more hours and different on-site arrangements.",
    verdict:
      "Choose Ancient Delos when archaeology is the priority and you want a clearer guided site focus within about five hours. Choose Delos and Rhenia when you want swimming and a longer boat day, your call can absorb about six and a half hours, and you accept that Delos time and guide arrangements differ by product.",
    overview: [
      "Ancient Delos is the cleaner history choice for cruise passengers who came for the sanctuary and museum context.",
      "Delos and Rhenia adds a Rhenia swim stop and onboard lunch, making it a hybrid archaeology-and-sailing day rather than a pure site visit.",
      "Supplier details matter: admission fees, Whisper systems and whether a guide is provided on Delos are not identical across products. Do not assume inclusions transfer from one booking to another.",
    ],
    comparisonTable: [
      {
        category: "Best for",
        optionA: "Archaeology-led travellers on a standard-to-long call",
        optionB: "Longer calls wanting ruins plus swimming and lunch",
      },
      {
        category: "Duration",
        optionA: "Approximately 5 hours",
        optionB: "Approximately 6 hours 30 minutes",
      },
      {
        category: "Delos focus",
        optionA: "Guided site time and museum visit listed on the product",
        optionB: "Exploration time on Delos; supplier states guide not provided on this product",
      },
      {
        category: "Swimming",
        optionA: "Not the focus",
        optionB: "Rhenia swim — jumping from the boat; swimming ability required",
      },
      {
        category: "Food",
        optionA: "Not included",
        optionB: "Lunch and beverages included as listed by supplier",
      },
      {
        category: "Activity feel",
        optionA: "Moderate archaeological walking",
        optionB: "Listed easier overall, but swim confidence matters",
      },
      {
        category: "Cruise-day fit",
        optionA: "Easier to fit than the longer combination on many calls",
        optionB: "Uses most of the port day — confirm return carefully",
      },
    ],
    faqs: [
      {
        question: "Which is better for first-time Delos visitors?",
        answer:
          "Ancient Delos is usually the clearer archaeology introduction because guided site time is central. Choose the Rhenia combination when swimming and a longer boat day matter as much as the ruins.",
      },
      {
        question: "Are entrance fees included?",
        answer:
          "Often not. Supplier pages have listed separate cash admission amounts that can change. Confirm current inclusions for your booking date.",
      },
      {
        question: "Can I do either on a short port call?",
        answer:
          "Usually not comfortably. Prefer Mykonos Town or a four-hour island tour when hours are limited.",
      },
    ],
    relatedSlugs: [
      "delos-from-mykonos",
      "rhenia-island",
      "mykonos-vs-delos-for-cruise-passengers",
      "mykonos-long-port-call",
    ],
    imageKey: "rhenia",
  },
  {
    slug: "mykonos-beach-break-vs-boat-cruise",
    title: "Beach Break or Boat Cruise?",
    seoTitle: "Mykonos Beach Break vs Boat Cruise — Which Water Day?",
    metaDescription:
      "Compare a Mykonos beach-break transfer to Elia with southern beach and coastal boat cruises for cruise passengers.",
    kind: "versus",
    optionA: "Mykonos Beach Break",
    optionB: "Beach or coastal boat cruise",
    summary:
      "A beach break is organised transfer and beach time. A boat cruise is a fixed sailing with coastal scenery, swim stops and often lunch — a substantially different clock and weather profile.",
    verdict:
      "Choose the Beach Break when you want simpler logistics and about four hours centred on Elia. Choose a southern beaches or coastal cruise when swimming from a boat, coastal scenery and a longer water day are the priority and your port call can absorb the published duration.",
    overview: [
      "Do not treat a beach transfer, a southern beaches cruise, and a Little Venice–Agios Stefanos coastal sailing as interchangeable products.",
      "Beach Break logistics are land-based to Elia; loungers and beach-bar comforts may exist on site but are not automatically included in the tour price.",
      "Boat cruises add check-in discipline, sea-state risk and — on longer sailings — most of your usable hours ashore.",
    ],
    comparisonTable: [
      {
        category: "Best for",
        optionA: "Straightforward beach time with fewer moving parts",
        optionB: "Scenic sailing, multiple swim stops, onboard lunch on longer products",
      },
      {
        category: "Duration",
        optionA: "Approximately 4 hours",
        optionB: "About 5.5–6+ hours depending on product",
      },
      {
        category: "Format",
        optionA: "Transfer to Elia Beach and return",
        optionB: "Fixed boat departure along the coast or southern beaches",
      },
      {
        category: "Swimming",
        optionA: "From the beach",
        optionB: "Often from the boat — swimming ability may be required",
      },
      {
        category: "Food",
        optionA: "Not included — beach bars are guest discretion",
        optionB: "Lunch and beverages often included on cruise products",
      },
      {
        category: "Weather sensitivity",
        optionA: "Lower than open-water sailings",
        optionB: "Higher — alternative routing possible",
      },
      {
        category: "Short-call fit",
        optionA: "Generally stronger",
        optionB: "Often too long unless hours are generous",
      },
    ],
    faqs: [
      {
        question: "Are sunbeds included on the Beach Break?",
        answer:
          "Do not assume so. Facilities exist at Elia, but water sports and comforts are typically extra at guest discretion unless your booking clearly lists them.",
      },
      {
        question: "Which boat cruise should I choose?",
        answer:
          "Southern Beaches for a full beach-and-swim sailing day; Little Venice & Agios Stefanos for a scenic coastal alternative with a different verified route. Read itineraries carefully.",
      },
      {
        question: "What if I cannot swim confidently?",
        answer:
          "Prefer the Beach Break or a land highlights day. Several boat stops involve jumping from the vessel.",
      },
    ],
    relatedSlugs: [
      "elia-beach",
      "mykonos-beaches",
      "agios-stefanos",
      "best-mykonos-beach-excursions",
    ],
    imageKey: "beach",
  },
  {
    slug: "mykonos-private-vs-group-tour",
    title: "Private or Group Tour on Mykonos?",
    seoTitle: "Private vs Group Mykonos Shore Excursions",
    metaDescription:
      "Compare private Mykonos tours with shared group excursions — pacing, cost structure, town walking and when each fits a cruise call.",
    kind: "versus",
    optionA: "Private tour",
    optionB: "Shared group tour",
    summary:
      "Private touring buys pacing control and a party-only vehicle or guide. Shared group tours buy a published itinerary at a per-person format — often the better value when the shared route already matches what you want to see.",
    verdict:
      "Choose private when travelling as a family or small party that needs flexible pacing, easier communication or a customised balance of island driving and Chora walking. Choose a shared highlights, Town walking, Delos or beach product when the published itinerary already fits and you are comfortable with a standard group format.",
    overview: [
      "Clarify product language carefully: private vehicle with driver, private guide, and private guide-plus-vehicle are different offerings.",
      "Private Mykonos Island and Walking Tour is our strongest private half-day for first-time balance. Shared Exclusive Old and New remains Editor’s Choice for broad suitability.",
      "Private format helps with pace; it does not remove tender queues, heat or all-aboard.",
    ],
    comparisonTable: [
      {
        category: "Best for",
        optionA: "Families, couples, custom pacing, privacy",
        optionB: "Solo travellers and pairs happy with a published shared route",
      },
      {
        category: "Pacing",
        optionA: "Higher control within product constraints",
        optionB: "Shared timetable and group walking speed",
      },
      {
        category: "Itinerary",
        optionA: "More adaptable within the booked format",
        optionB: "Fixed highlights sequence as published",
      },
      {
        category: "Town walking",
        optionA: "Private walking segments can feel calmer",
        optionB: "Standard shared Chora walks still cover the icons",
      },
      {
        category: "Delos option",
        optionA: "Private Ancient Delos available — boat arrangements as published",
        optionB: "Shared Ancient Delos is the principal archaeology product",
      },
      {
        category: "Key caveat",
        optionA: "Confirm whether guide commentary is included or you have a driver only",
        optionB: "Confirm ending point and inclusions — especially food and admissions",
      },
    ],
    faqs: [
      {
        question: "Is a private driver the same as a private guide?",
        answer:
          "No. A driver provides transport and flexibility; a guide provides structured commentary and leadership. Some products include both — read the page carefully.",
      },
      {
        question: "Is private always better for short calls?",
        answer:
          "Not always. Town Walking Discovery at about two hours can be the most practical guided option when hours are truly limited.",
      },
      {
        question: "Does private touring guarantee an earlier return?",
        answer:
          "It can help with pacing, but traffic, tendering and your own photo stops still consume time. Share all-aboard with the operator.",
      },
    ],
    relatedSlugs: [
      "best-private-mykonos-tours",
      "compare-mykonos-shore-excursions",
      "mykonos-island-tours-compared",
      "mykonos-for-families",
    ],
    imageKey: "private",
  },
  {
    slug: "authentic-mykonos-vs-highlights-tour",
    title: "Authentic Mykonos or Highlights Tour?",
    seoTitle: "Authentic Mykonos vs Highlights of Mykonos — Which Half-Day?",
    metaDescription:
      "Compare Authentic Mykonos with Highlights of Mykonos and how both differ from Exclusive Old and New for cruise passengers.",
    kind: "versus",
    optionA: "Authentic Mykonos",
    optionB: "Highlights of Mykonos",
    summary:
      "Both are roughly four-hour standard shared tours without included meals. Highlights leans into recognisable scenic stops and a Chora walk; Authentic leans inland and traditional, with farm-related time and less emphasis on maximising Old Town walking.",
    verdict:
      "Choose Highlights of Mykonos for a scenery-led first overview with Kalafatis and a full Chora finale. Choose Authentic Mykonos when you want a quieter traditional side — Ano Mera, farm context and beach photo stops — more than boutique-lined lanes. If you want the broadest first-time balance with a snack included and pier-oriented return, prefer Exclusive Old and New.",
    overview: [
      "These products are close enough that honest differentiation matters. Neither is a nightlife tour; both are daytime island circuits.",
      "Highlights of Mykonos includes Agios Ioannis viewpoints, a Kalafatis beach toe-dip, Ano Mera and a Chora walk, and may end at the Mykonos Town waterfront — plan your own return to the ship if so.",
      "Authentic Mykonos spends more energy on traditional inland texture, including farm activities, with beach photo stops and comparatively less Chora walking.",
      "Exclusive Old and New sits beside both as Editor’s Choice: snack included, strong Chora segment, return toward pier/tender pier as published.",
    ],
    comparisonTable: [
      {
        category: "Best for",
        optionA: "Quieter traditional Mykonos, farm interest, less Chora focus",
        optionB: "Scenery, viewpoints, recognisable highlights and Chora walking",
      },
      {
        category: "Duration",
        optionA: "Approximately 4 hours",
        optionB: "Approximately 4 hours",
      },
      {
        category: "Food",
        optionA: "Not included; optional farm snack/lunch may be payable separately",
        optionB: "Not included",
      },
      {
        category: "Mykonos Town walking",
        optionA: "Less emphasis",
        optionB: "Included Chora walk with windmills, Little Venice, Paraportiani",
      },
      {
        category: "Ano Mera / Tourliani",
        optionA: "Included; monastery entrance may be optional extra",
        optionB: "Included",
      },
      {
        category: "Beaches",
        optionA: "Photo stops such as Kalo Livadi / Kalafati / Aghia Anna",
        optionB: "Kalafatis toe-dip listed",
      },
      {
        category: "First-time fit",
        optionA: "Better if you already know the waterfront postcard",
        optionB: "Strong first overview; Exclusive still edges it for many editors",
      },
      {
        category: "Planning caveat",
        optionA: "Optional purchases are not inclusions — budget separately if interested",
        optionB: "Ending at town waterfront may require your own return plan to the ship",
      },
    ],
    faqs: [
      {
        question: "Which should first-time visitors book?",
        answer:
          "Between these two, Highlights is usually the clearer postcard-plus-island overview. Many first visits are still better served by Exclusive Old and New because of the included snack and pier-oriented return.",
      },
      {
        question: "Is Authentic Mykonos a food tour?",
        answer:
          "Not primarily. It includes farm-related activity and optional food purchases; dedicated cooking classes are separate products.",
      },
      {
        question: "Do both tours visit Ano Mera?",
        answer:
          "Yes — Ano Mera and Tourliani context appear on both published itineraries. The surrounding emphasis differs.",
      },
    ],
    relatedSlugs: [
      "mykonos-island-tours-compared",
      "compare-mykonos-shore-excursions",
      "ano-mera",
      "mykonos-farm-experiences",
    ],
    imageKey: "ano-mera",
  },
];

export function getComparisonBySlug(slug: string): Comparison | undefined {
  return comparisons.find((c) => c.slug === slug);
}

export function getAllComparisonSlugs(): string[] {
  return comparisons.map((c) => c.slug);
}

export function getComparisonDisplayTitle(c: Comparison): string {
  if (c.kind === "versus" && c.optionA && c.optionB) {
    return `${c.optionA} or ${c.optionB}?`;
  }
  return c.title;
}
