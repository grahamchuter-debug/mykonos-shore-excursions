import type { ExcursionPage, ExcursionSupplier } from "./types";

export const PORT_LOGISTICS =
  "Mykonos cruise calls may use the New Port, Old Port or tender arrangements depending on the ship and day. Confirm your vessel’s berthing or tender plan, meeting instructions and all-aboard time before booking any fixed-schedule land or boat excursion.";

export const SEG_SUPPLIER: ExcursionSupplier = {
  kind: "shore-excursions-group",
  name: "Shore Excursions Group",
};

export const excursions: ExcursionPage[] = [
  {
    slug: "exclusive-mykonos-old-and-new",
    title: "Exclusive Mykonos Old and New",
    seoTitle: "Exclusive Mykonos Old and New Tour | First-Time Shore Excursion",
    metaDescription:
      "About four hours covering northern beaches, Ano Mera, Tourliani and a guided Chora walk — our Editor’s Choice broad introduction to Mykonos.",
    category: "Island Highlights",
    tagline: "The strongest broad introduction for a first Mykonos port call.",
    duration: "Approximately 4 hours",
    pace: "Moderate",
    bestFor:
      "First-time visitors, standard port calls, and travellers who want island context beyond walking Chora alone.",
    overview:
      "A balanced half-day that pairs a northern beach photo stop and Ano Mera with a guided walk through the classic Chora landmarks — more place-setting than Town walking on its own.",
    body: [
      "This excursion is built as a first-look circuit: a northern beach photo stop including Agia Anna, a non-alcoholic beverage and Greek pastry, then Ano Mera and the Panagia Tourliani monastery before walking Chora.",
      "In town the published route covers the Old Harbor and fish market area, Paraportiani, Little Venice and the windmills, returning to the cruise pier or tender pier.",
      "Departure is from the cruise ship pier or tender pier. Surfaces are uneven and the product is not wheelchair accessible.",
      "Group size is listed as Standard (roughly 20–50). Treat it as a structured shared tour with more island context than an independent Town stroll — not as a verified small-group escape from crowded cruise-line tours.",
    ],
    highlights: [
      "Northern beach photo stop including Agia Anna",
      "Non-alcoholic beverage and Greek pastry",
      "Ano Mera and Panagia Tourliani",
      "Guided Chora walk: Old Harbor, fish market, Paraportiani, Little Venice and windmills",
      "Return to the cruise pier or tender pier",
    ],
    included: [
      "Guided shared tour (Standard group size)",
      "Transport as published by the supplier",
      "Snacks and non-alcoholic beverages as listed",
    ],
    portLogistics: PORT_LOGISTICS,
    tips: [
      "Wear comfortable shoes for uneven lanes in Chora.",
      "Bring sun protection — beach and monastery stops can be exposed.",
      "Confirm pier versus tender meeting instructions for your ship.",
      "Allow buffer before all-aboard even though the tour returns to the pier.",
    ],
    faqs: [
      {
        question: "Is this a small-group tour?",
        answer:
          "Supplier information lists a Standard group size (typically in the 20–50 range). It is a shared guided product, not a verified small-group private experience.",
      },
      {
        question: "Does the tour return to the ship?",
        answer:
          "The published itinerary returns to the cruise pier or tender pier. Still confirm meeting and return details for your sailing day.",
      },
      {
        question: "Is food included?",
        answer:
          "A non-alcoholic beverage and Greek pastry are listed. This is a light snack stop, not a full meal.",
      },
    ],
    relatedExcursionSlugs: [
      "highlights-of-mykonos",
      "mykonos-town-walking-discovery",
      "private-mykonos-island-and-walking",
    ],
    featured: true,
    supplier: {
      ...SEG_SUPPLIER,
      url: "https://www.shoreexcursionsgroup.com/tour/old-new-mykonos/eumytcacrnmyc",
      productId: "eumytcacrnmyc",
    },
    badge: "editors-choice",
    groupType: "Standard",
    activityLevel: "Moderate",
    foodBeverage: "Snacks and beverages",
    locations: [
      "Agia Anna",
      "Ano Mera",
      "Panagia Tourliani",
      "Chora",
      "Old Harbor",
      "Paraportiani",
      "Little Venice",
      "Windmills",
    ],
    experienceStyle: "Guided island highlights with Chora walk",
    cruiseSuitability:
      "Fits many standard Mykonos port calls when you want a broad first introduction without committing the whole day.",
    whyRecommend:
      "Best first-time positioning among the shared land options: island context plus the classic Town landmarks in one coherent half-day.",
    planningCaveat:
      "Not wheelchair accessible; expect uneven surfaces in Chora and at outdoor stops.",
    suitabilityLabel: "Best first-time broad intro",
    ctaLabel: "View Excursion Details",
  },
  {
    slug: "highlights-of-mykonos",
    title: "Highlights of Mykonos",
    seoTitle: "Highlights of Mykonos Shore Excursion | Beaches, Ano Mera & Chora",
    metaDescription:
      "About four hours via Agios Ioannis, Kalafatis, Ano Mera and Chora — ending at the Town waterfront rather than a guaranteed pier return.",
    category: "Island Highlights",
    tagline: "Island stops plus Chora, ending independently at the waterfront.",
    duration: "Approximately 4 hours",
    pace: "Moderate",
    bestFor:
      "Visitors who want a Kalafatis beach stop and Delos views from Agios Ioannis, and are comfortable finishing in Town.",
    overview:
      "A Standard highlights circuit similar in length to Exclusive Mykonos Old and New, but without an included snack and with a different beach stop and finish point.",
    body: [
      "Published stops include Agios Ioannis for Delos views, a toe-dip at Kalafatis beach, Ano Mera and Tourliani, then a Chora walk covering the windmills, Little Venice and Paraportiani.",
      "Unlike Exclusive Mykonos Old and New, food and beverage are not included, and the day ends at the Mykonos Town waterfront rather than a published return to the cruise or tender pier.",
      "From the waterfront, the supplier notes a short walk or sea-bus (~€2.50, not included) may be needed depending on where your ship is berthed or tendering. Build that transfer into your return plan.",
      "Choose this when Kalafatis and a Town finish suit you; choose Exclusive when you prefer the included snack and pier return framing.",
    ],
    highlights: [
      "Agios Ioannis viewpoint toward Delos",
      "Kalafatis beach toe-dip",
      "Ano Mera and Tourliani",
      "Chora walk: windmills, Little Venice, Paraportiani",
      "Finish at Mykonos Town waterfront",
    ],
    included: [
      "Guided shared tour (Standard group size)",
      "Transport as published by the supplier",
    ],
    portLogistics: `${PORT_LOGISTICS} This product ends at the Town waterfront — plan your own short walk or sea-bus back toward the ship and confirm all-aboard before lingering.`,
    tips: [
      "Budget time and fare for the waterfront-to-ship connection if needed.",
      "Bring water and snacks — food is not included.",
      "Wear shoes suitable for beach sand and Town lanes.",
      "Compare carefully with Exclusive Mykonos Old and New before booking.",
    ],
    faqs: [
      {
        question: "How is this different from Exclusive Mykonos Old and New?",
        answer:
          "This tour has no included snack, stops at Kalafatis rather than the northern Agia Anna framing of the Exclusive product, and ends at the Town waterfront instead of a published pier return.",
      },
      {
        question: "Does the tour return to the cruise pier?",
        answer:
          "Supplier information ends the excursion at the Mykonos Town waterfront. A short walk or sea-bus (~€2.50, not included) may be required to reach your ship.",
      },
      {
        question: "Is food included?",
        answer: "No. Food and beverage are not included on this product.",
      },
    ],
    relatedExcursionSlugs: [
      "exclusive-mykonos-old-and-new",
      "authentic-mykonos",
      "mykonos-beach-break",
    ],
    supplier: {
      ...SEG_SUPPLIER,
      url: "https://www.shoreexcursionsgroup.com/tour/highlights-of-mykonos/eumyhilights",
      productId: "eumyhilights",
    },
    groupType: "Standard",
    activityLevel: "Moderate",
    foodBeverage: "Not included",
    locations: [
      "Agios Ioannis",
      "Kalafatis",
      "Ano Mera",
      "Tourliani",
      "Chora",
      "Windmills",
      "Little Venice",
      "Paraportiani",
    ],
    experienceStyle: "Guided highlights ending in Town",
    cruiseSuitability:
      "Works for standard calls if you are confident managing the waterfront-to-ship return yourself.",
    whyRecommend:
      "Useful when you want Kalafatis and Delos views in the mix and prefer finishing with free time in Town.",
    planningCaveat:
      "Ends at the Town waterfront — pier return is not framed the same way as Exclusive Mykonos Old and New.",
    suitabilityLabel: "Highlights tour · Ends in Town",
    ctaLabel: "View Excursion Details",
  },
  {
    slug: "authentic-mykonos",
    title: "Authentic Mykonos",
    seoTitle: "Authentic Mykonos Tour | Farm, Ano Mera & Island Views",
    metaDescription:
      "About four hours on the quieter traditional side of Mykonos — farm visit, Ano Mera, Tourliani and beach photo stops with less Chora walking.",
    category: "Local Life",
    tagline: "Quieter traditional Mykonos with less Town walking.",
    duration: "Approximately 4 hours",
    pace: "Moderate",
    bestFor:
      "Travellers who want farm and village context over a full Chora walk, and are happy with optional on-site purchases.",
    overview:
      "A Standard shared tour oriented toward panoramic views, Ano Mera, Tourliani and a Mykonian farm stay — less time in the crowded lanes of Chora.",
    body: [
      "The published route includes a panoramic town view, St Ioannis port and church, an airport runway photo stop, Ano Mera and Tourliani, Mykonian Spiti farm activities, and beach photo stops at Kalo Livadi, Kalafati and Aghia Anna.",
      "Food is not included. An optional farm snack or lunch is listed as payable separately (supplier has published roughly €15–20 — treat as an optional purchase that may change).",
      "Tourliani entrance is noted as an optional cost of about €2. Confirm current on-site fees on the day.",
      "Choose this when you want the quieter inland and coastal side of the island rather than extended walking in Chora.",
    ],
    highlights: [
      "Panoramic town viewpoint",
      "St Ioannis port and church",
      "Ano Mera and Tourliani",
      "Mykonian Spiti farm activities",
      "Beach photo stops: Kalo Livadi, Kalafati, Aghia Anna",
    ],
    included: [
      "Guided shared tour (Standard group size)",
      "Transport as published by the supplier",
    ],
    portLogistics: PORT_LOGISTICS,
    tips: [
      "Bring cash if you may buy the optional farm snack or Tourliani entrance.",
      "Expect less Chora walking than the Exclusive or Highlights products.",
      "Wear comfortable shoes for farm and outdoor stops.",
      "Confirm whether any optional purchases are cash-only on your date.",
    ],
    faqs: [
      {
        question: "Is lunch included?",
        answer:
          "No. Food is not included. An optional farm snack or lunch may be available separately for roughly €15–20 as published by the supplier — prices can change.",
      },
      {
        question: "How much time is spent in Chora?",
        answer:
          "This product emphasises the traditional inland and beach-photo side of the island with less Chora walking than the main Town-focused tours.",
      },
      {
        question: "Is Tourliani entrance included?",
        answer:
          "Supplier information lists monastery entrance as optional (about €2). Confirm on the day.",
      },
    ],
    relatedExcursionSlugs: [
      "mykonian-farm-and-monastery",
      "exclusive-mykonos-old-and-new",
      "panoramic-mykonos-4x4",
    ],
    supplier: {
      ...SEG_SUPPLIER,
      url: "https://www.shoreexcursionsgroup.com/tour/authentic-mykonos/eumyautmykbig",
      productId: "eumyautmykbig",
    },
    badge: "best-authentic",
    groupType: "Standard",
    activityLevel: "Moderate",
    foodBeverage: "Not included",
    locations: [
      "St Ioannis",
      "Ano Mera",
      "Tourliani",
      "Mykonian Spiti",
      "Kalo Livadi",
      "Kalafati",
      "Aghia Anna",
    ],
    experienceStyle: "Village, farm and coastal photo stops",
    cruiseSuitability:
      "Suits standard port calls when you prefer traditional island life over a long Town walk.",
    whyRecommend:
      "Clearest shared option for quieter Mykonos — farm and village texture without making Chora the centrepiece.",
    planningCaveat:
      "Optional farm food and Tourliani entrance are extra; food is not part of the tour price.",
    suitabilityLabel: "Best authentic · Less Chora walking",
    ctaLabel: "View Excursion Details",
  },
  {
    slug: "mykonos-town-walking-discovery",
    title: "Mykonos Town Walking Discovery",
    seoTitle: "Mykonos Town Walking Tour | Short Port Call Shore Excursion",
    metaDescription:
      "About two hours guided through Chora — Manto Square, Little Venice, Paraportiani and the windmills — ideal for shorter Mykonos calls.",
    category: "Walking Tour",
    tagline: "The best short-call guided look at Mykonos Town.",
    duration: "Approximately 2 hours",
    pace: "Moderate",
    bestFor:
      "Short port calls, first visits focused only on Chora, and guests who prefer walking over a longer island circuit.",
    overview:
      "A compact walking tour of the classic Town landmarks without committing a half-day to island driving.",
    body: [
      "Published stops include Manto Square, Matogianni Street, Tria Pigadia, the Maritime Museum area, Little Venice, Paraportiani, the windmills and Agios Nikolaos at the Old Port.",
      "Food is not included. A bakery tasting may be available at additional cost.",
      "Activity is listed as Moderate walking. Expect uneven lanes, steps and crowded passages in peak season.",
      "This is the strongest guided Town-only option when time ashore is limited.",
    ],
    highlights: [
      "Manto Square and Matogianni Street",
      "Tria Pigadia and Maritime Museum area",
      "Little Venice and Paraportiani",
      "Windmills and Agios Nikolaos Old Port",
      "Optional bakery tasting at additional cost",
    ],
    included: [
      "Guided walking tour",
      "Standard shared group format as published",
    ],
    portLogistics: PORT_LOGISTICS,
    tips: [
      "Wear supportive shoes — Chora lanes are uneven.",
      "Bring water; food is not included.",
      "Ask the guide about optional bakery tasting costs before joining.",
      "Ideal when you still want free time after a short guided circuit.",
    ],
    faqs: [
      {
        question: "How long is the walking tour?",
        answer:
          "Supplier information lists approximately two hours — a strong fit for shorter port calls when you still want a guide in Town.",
      },
      {
        question: "Is food included?",
        answer:
          "No. A bakery tasting may be offered at additional cost.",
      },
      {
        question: "Is this better than a full island tour for a short call?",
        answer:
          "For limited time ashore, a focused Town walk usually leaves more schedule margin than a four-hour island circuit.",
      },
    ],
    relatedExcursionSlugs: [
      "exclusive-mykonos-old-and-new",
      "private-mykonos-island-and-walking",
      "highlights-of-mykonos",
    ],
    supplier: {
      ...SEG_SUPPLIER,
      url: "https://www.shoreexcursionsgroup.com/tour/mykonos-town-talking-discovery/eumywalkbigblu",
      productId: "eumywalkbigblu",
    },
    badge: "best-short-call",
    groupType: "Standard",
    activityLevel: "Moderate",
    foodBeverage: "Not included",
    locations: [
      "Manto Square",
      "Matogianni Street",
      "Tria Pigadia",
      "Maritime Museum area",
      "Little Venice",
      "Paraportiani",
      "Windmills",
      "Agios Nikolaos Old Port",
    ],
    experienceStyle: "Guided Chora walking tour",
    cruiseSuitability:
      "Particularly strong when the port call is short and Town is the priority.",
    whyRecommend:
      "Best short-call guided Town option — classic landmarks without a long island drive.",
    planningCaveat:
      "Walking-only format with uneven surfaces; bakery tasting is extra if offered.",
    suitabilityLabel: "Best short port call",
    ctaLabel: "View Excursion Details",
  },
  {
    slug: "ancient-delos",
    title: "Ancient Delos",
    seoTitle: "Ancient Delos Shore Excursion from Mykonos | Guided Site Visit",
    metaDescription:
      "About five hours to Delos by boat with a guided site tour and museum visit — entrance and Whisper fees not included.",
    category: "History",
    tagline: "The essential archaeological day for history-minded passengers.",
    duration: "Approximately 5 hours",
    pace: "Moderate",
    bestFor:
      "History and archaeology travellers with enough time ashore for a boat transfer and site visit, comfortable with cash fees on the day.",
    overview:
      "A Standard excursion to the sacred island of Delos: boat crossing, guided site exploration, museum visit and free time for photographs.",
    body: [
      "Supplier information lists a boat ride to Delos of about 35 minutes, a guided site tour of roughly 2 hours 15 minutes, a museum visit and free time for photos.",
      "Entrance fees are not included. The supplier has published roughly €20 for adults and €10 for children, payable in cash on the day — treat these as published figures that may change.",
      "A Whisper audio system is listed at about €5 and is not included. Shade is limited; terrain is uneven; the excursion is not wheelchair accessible.",
      "Weather and boat schedules can affect the day. Always check return timing against your ship’s all-aboard before booking.",
    ],
    highlights: [
      "Boat transfer to Delos (~35 minutes as published)",
      "Guided site tour (~2 hours 15 minutes)",
      "Museum visit as listed",
      "Free time for photographs",
      "Focus on ancient history rather than beaches or Town shopping",
    ],
    included: [
      "Boat transfer as published",
      "Guided site tour",
      "Museum visit as listed by supplier",
    ],
    portLogistics: `${PORT_LOGISTICS} Delos boat schedules are fixed — confirm round-trip timing against tender or berth arrangements and all-aboard before you commit.`,
    tips: [
      "Bring cash for entrance fees and the optional Whisper system.",
      "Wear closed shoes, hat and strong sun protection — shade is limited.",
      "Carry water; food is not included.",
      "Do not book if your remaining time ashore is tight after tendering.",
    ],
    faqs: [
      {
        question: "Are Delos entrance fees included?",
        answer:
          "No. The supplier has published roughly €20 adult / €10 child, cash on the day. Fees may change — confirm current amounts before travel.",
      },
      {
        question: "Is the Whisper system included?",
        answer:
          "No. A Whisper audio system is listed at about €5 and is not included.",
      },
      {
        question: "Is Delos wheelchair accessible on this tour?",
        answer:
          "Supplier information states the excursion is not wheelchair accessible. Expect uneven terrain and limited shade.",
      },
    ],
    relatedExcursionSlugs: [
      "ancient-delos-and-rhenia",
      "private-ancient-delos",
      "exclusive-mykonos-old-and-new",
    ],
    featured: true,
    supplier: {
      ...SEG_SUPPLIER,
      url: "https://www.shoreexcursionsgroup.com/tour/ancient-delos/eumyancdelos",
      productId: "eumyancdelos",
    },
    badge: "best-history",
    groupType: "Standard",
    activityLevel: "Moderate",
    foodBeverage: "Not included",
    locations: ["Delos", "Delos Archaeological Museum"],
    experienceStyle: "Guided archaeological boat day",
    cruiseSuitability:
      "Needs a solid block of time ashore; check boat return carefully against your ship.",
    whyRecommend:
      "Clearest dedicated Delos history day with a guide on site — the archaeological priority product for Mykonos calls.",
    planningCaveat:
      "Entrance (~€20/€10 as published) and Whisper (~€5) are not included; weather and boat schedules can disrupt plans.",
    suitabilityLabel: "Best for history · Delos focus",
    ctaLabel: "View Excursion Details",
  },
  {
    slug: "ancient-delos-and-rhenia",
    title: "Ancient Delos and Rhenia",
    seoTitle: "Delos and Rhenia Boat Excursion | Swim Stop & Archaeological Visit",
    metaDescription:
      "About 6.5 hours combining a Rhenia swim stop with Delos exploration — lunch included; Delos guide not provided on this product.",
    category: "History & Sailing",
    tagline: "Swim at Rhenia, then explore Delos — a full maritime history day.",
    duration: "Approximately 6 hours 30 minutes",
    pace: "Relaxed",
    bestFor:
      "Longer port calls, confident swimmers, and travellers who want Delos plus a swim rather than a fully guided archaeology day.",
    overview:
      "A longer boat day pairing a Rhenia swim stop with time on Delos. Lunch and beverages are included; site guidance on Delos is not provided for this product.",
    body: [
      "The published itinerary includes swimming at Rhenia with a jump-off-the-boat entry — you must be able to swim — then about two hours exploring Delos.",
      "Unlike the dedicated Ancient Delos excursion, the supplier states a guide is not provided on Delos for this product. Entrance is not included (supplier has stated about €12 — may change). Whisper audio is listed at about €5 and is not included.",
      "Lunch and beverages are included. Passport information is required. Weather can force an alternate itinerary or cancellation.",
      "This uses most of a port day. Only book when your ship’s schedule clearly supports the published duration plus return buffer.",
    ],
    highlights: [
      "Rhenia swim stop (jump from boat — swimming required)",
      "About two hours exploring Delos",
      "Lunch and beverages included",
      "Boat-based day covering both islands",
      "Fuller maritime day than Delos-only products",
    ],
    included: [
      "Boat excursion as published",
      "Lunch and beverages",
      "Time at Rhenia and Delos as listed",
    ],
    portLogistics: `${PORT_LOGISTICS} This product uses most of the port day — confirm all-aboard against the full published duration and any weather alternate plans.`,
    tips: [
      "You must be able to swim for the Rhenia jump-off stop.",
      "Bring passport details as required by the supplier.",
      "Budget cash for Delos entrance and optional Whisper.",
      "Do not expect a guided Delos tour on this product — exploration is independent on site.",
    ],
    faqs: [
      {
        question: "Is there a guide on Delos?",
        answer:
          "Supplier information states a guide is not provided on Delos for this product. Plan to explore independently during the allotted time.",
      },
      {
        question: "Is the Delos entrance fee included?",
        answer:
          "No. The supplier has stated about €12 (may change). Whisper audio (~€5) is also not included.",
      },
      {
        question: "Do I need to swim?",
        answer:
          "Yes for the Rhenia stop as published — guests jump off the boat and must be able to swim.",
      },
    ],
    relatedExcursionSlugs: [
      "ancient-delos",
      "southern-beaches-cruise",
      "little-venice-agios-stefanos-cruise",
    ],
    supplier: {
      ...SEG_SUPPLIER,
      url: "https://www.shoreexcursionsgroup.com/tour/ancient-delos-and-rhenia-island-by-boat/eumydelosrhebig",
      productId: "eumydelosrhebig",
    },
    badge: "best-history-sailing",
    groupType: "Standard",
    activityLevel: "Easy",
    foodBeverage: "Lunch included",
    locations: ["Rhenia", "Delos"],
    experienceStyle: "Boat day with swim and Delos exploration",
    cruiseSuitability:
      "Best for longer calls; consumes most of the day and depends on weather and boat operations.",
    whyRecommend:
      "Strongest combination of swim time and Delos when you want both water and ruins in one sailing — with clear eyes on the no-guide-on-Delos caveat.",
    planningCaveat:
      "Must swim for Rhenia; Delos guide not provided; entrance and Whisper fees extra; weather may cancel or alter the day.",
    suitabilityLabel: "History + sailing · Full port day",
    ctaLabel: "View Excursion Details",
  },
  {
    slug: "southern-beaches-cruise",
    title: "Southern Beaches Cruise",
    seoTitle: "Mykonos Southern Beaches Cruise | Swim Stops & BBQ Lunch",
    metaDescription:
      "About six hours along the southern coast with Paraga and Super Paradise stops, swimming from the boat and a BBQ lunch with wine.",
    category: "Beach & Boat",
    tagline: "The full southern coastline beach day by boat.",
    duration: "Approximately 6 hours",
    pace: "Relaxed",
    bestFor:
      "Longer port calls, beach-focused travellers and confident swimmers comfortable with a full-day boat schedule.",
    overview:
      "A Standard coastal cruise past Agios Ioannis, Psarou, Platis Gialos and Ornos, with swim stops at Paraga and Super Paradise and a beach BBQ lunch with wine included.",
    body: [
      "The published route follows the southern coastline past Agios Ioannis, Psarou, Platis Gialos and Ornos, with stops at Paraga and Super Paradise. Swimming is from the boat.",
      "A beach lunch BBQ with wine is included. Passport information is required. Weather may force an alternate itinerary.",
      "This uses most of a port day. Confirm timing against tender or berth arrangements before booking.",
      "Do not confuse this with the Little Venice and Agios Stefanos cruise, which follows a different verified route.",
    ],
    highlights: [
      "Southern coastline past Agios Ioannis, Psarou, Platis Gialos and Ornos",
      "Swim stops at Paraga and Super Paradise",
      "Swim from the boat",
      "Beach BBQ lunch with wine included",
      "Full beach-day pacing for longer calls",
    ],
    included: [
      "Coastal boat cruise as published",
      "Beach lunch BBQ with wine",
      "Swim stops as listed",
    ],
    portLogistics: `${PORT_LOGISTICS} Allow nearly a full day ashore for this sailing and confirm return buffer before booking.`,
    tips: [
      "Bring swimsuit, towel, sunscreen and non-slip footwear.",
      "Passport information is required.",
      "Weather can change the itinerary — have a backup plan.",
      "Only book when your ship schedule clearly covers ~6 hours plus return margin.",
    ],
    faqs: [
      {
        question: "Is lunch included?",
        answer:
          "Yes. A beach BBQ lunch with wine is listed as included.",
      },
      {
        question: "Where does the boat stop?",
        answer:
          "Published stops include Paraga and Super Paradise, after sailing past Agios Ioannis, Psarou, Platis Gialos and Ornos.",
      },
      {
        question: "Is this the same as the Little Venice cruise?",
        answer:
          "No. This is the southern beaches product. Little Venice and Agios Stefanos follows a different verified itinerary focused on the historic harbour side and Agios Stefanos.",
      },
    ],
    relatedExcursionSlugs: [
      "little-venice-agios-stefanos-cruise",
      "mykonos-beach-break",
      "ancient-delos-and-rhenia",
    ],
    featured: true,
    supplier: {
      ...SEG_SUPPLIER,
      url: "https://www.shoreexcursionsgroup.com/tour/cruise-to-southern-beaches-mykonos/eumymyksthbeachcrse",
      productId: "eumymyksthbeachcrse",
    },
    badge: "best-beach-day",
    groupType: "Standard",
    activityLevel: "Easy",
    foodBeverage: "Lunch included",
    locations: [
      "Agios Ioannis",
      "Psarou",
      "Platis Gialos",
      "Ornos",
      "Paraga",
      "Super Paradise",
    ],
    experienceStyle: "Southern coastline boat day with swim stops",
    cruiseSuitability:
      "Needs a long call; weather and boat ops can alter or cancel the day.",
    whyRecommend:
      "Best full beach-day boat product when southern swim stops and an included BBQ lunch are the priority.",
    planningCaveat:
      "Uses most of the port day; passport required; weather alternate possible.",
    suitabilityLabel: "Best beach day · Full port day",
    ctaLabel: "View Excursion Details",
  },
  {
    slug: "little-venice-agios-stefanos-cruise",
    title: "Little Venice and Agios Stefanos Cruise",
    seoTitle: "Little Venice & Agios Stefanos Cruise | Mykonos Coastal Excursion",
    metaDescription:
      "About 5.5 hours: harbour sail, Little Venice brunch, Agios Stefanos swim stop and onboard lunch — not a southern beaches itinerary.",
    category: "Coastal Cruise",
    tagline: "Harbour views, Little Venice brunch, then an Agios Stefanos swim.",
    duration: "Approximately 5 hours 30 minutes",
    pace: "Relaxed",
    bestFor:
      "Travellers who want a coastal day with Little Venice from the water and a northern swim stop, without a southern-beaches focus.",
    overview:
      "A Standard boat day on a verified route past the historic harbour and Paraportiani, with brunch in Little Venice and a swim stop at Agios Stefanos.",
    body: [
      "Verified itinerary: sail past the fishing pier and historic port, view Paraportiani from the water, enjoy brunch in Little Venice (croissants, coffee and orange juice) with windmill views, then continue to an Agios Stefanos swim stop.",
      "Guests jump off the boat at the swim stop and must be able to swim. Snorkelling gear is listed as free. Lunch onboard includes spaghetti shrimp with beverages.",
      "Passport information is required. Weather may force an alternate itinerary.",
      "Do not describe this as a southern beaches cruise. Category pages sometimes imply that framing; the verified route is harbour-side and Agios Stefanos, not the southern strip.",
    ],
    highlights: [
      "Sail past fishing pier and historic port",
      "Paraportiani viewed from the water",
      "Little Venice brunch with windmill views",
      "Agios Stefanos swim stop (jump off boat — swimming required)",
      "Onboard spaghetti shrimp lunch and beverages; snorkelling gear free",
    ],
    included: [
      "Boat cruise as published",
      "Little Venice brunch items as listed",
      "Onboard lunch and beverages",
      "Snorkelling gear as listed",
    ],
    portLogistics: `${PORT_LOGISTICS} Confirm the published duration against your all-aboard; this is a substantial boat day, not a short harbour hop.`,
    tips: [
      "You must swim for the Agios Stefanos jump-off stop.",
      "Bring passport details as required.",
      "Bring swimsuit, towel and sun protection.",
      "If you want southern beaches (Paraga / Super Paradise), choose that product instead.",
    ],
    faqs: [
      {
        question: "Is this a southern beaches cruise?",
        answer:
          "No. The verified itinerary focuses on the historic harbour, Little Venice brunch and Agios Stefanos — not the southern beach strip.",
      },
      {
        question: "Is lunch included?",
        answer:
          "Yes. Brunch items in Little Venice and an onboard spaghetti shrimp lunch with beverages are listed.",
      },
      {
        question: "Do I need to swim?",
        answer:
          "Yes for the Agios Stefanos stop as published — guests jump off the boat.",
      },
    ],
    relatedExcursionSlugs: [
      "southern-beaches-cruise",
      "mykonos-town-walking-discovery",
      "ancient-delos-and-rhenia",
    ],
    supplier: {
      ...SEG_SUPPLIER,
      url: "https://www.shoreexcursionsgroup.com/tour/little-venice-and-agios-stefanos-daily-cruise/eumymykbchcrusebig",
      productId: "eumymykbchcrusebig",
    },
    badge: "best-coastal",
    groupType: "Standard",
    activityLevel: "Easy",
    foodBeverage: "Lunch included",
    locations: [
      "Historic port",
      "Paraportiani",
      "Little Venice",
      "Windmills",
      "Agios Stefanos",
    ],
    experienceStyle: "Harbour-side coastal cruise with swim stop",
    cruiseSuitability:
      "Needs a solid half-to-full day; weather dependent; swimming required for the beach stop.",
    whyRecommend:
      "Best shorter coastal boat product when you want Little Venice from the water and Agios Stefanos rather than the southern beaches circuit.",
    planningCaveat:
      "Must swim; passport required; not a southern beaches itinerary despite some category confusion.",
    suitabilityLabel: "Best shorter coastal cruise",
    ctaLabel: "View Excursion Details",
  },
  {
    slug: "mykonos-beach-break",
    title: "Mykonos Beach Break",
    seoTitle: "Mykonos Beach Break to Elia | Shore Excursion Transfer",
    metaDescription:
      "About four hours at Elia Beach with a ~20-minute transfer — sunbeds and beach bars exist on site but are not included in the tour price.",
    category: "Beach",
    tagline: "Straightforward time at Elia without a full boat day.",
    duration: "Approximately 4 hours",
    pace: "Relaxed",
    bestFor:
      "Guests who want beach time more than sightseeing, and are happy arranging loungers or refreshments independently at the beach.",
    overview:
      "A Standard transfer-based beach break at Elia. Food is not included; comforts on the beach are available for purchase at guest discretion.",
    body: [
      "Supplier information lists a transfer of about 20 minutes to Elia Beach and roughly four hours overall.",
      "Sunbeds, umbrellas and beach bars exist at Elia, and water sports may be available — but these are extra at guest discretion. Do not assume loungers or comforts are included in the tour price.",
      "Bring a towel from the ship. Food and beverage are not included. The excursion is not wheelchair accessible.",
      "Choose this when you want a simple beach block rather than a coastal cruise or island highlights circuit.",
    ],
    highlights: [
      "Transfer to Elia Beach (~20 minutes as published)",
      "Dedicated beach time without a sightseeing circuit",
      "Beach bars and rentals available on site (extra)",
      "Simpler pacing than a full boat day",
    ],
    included: [
      "Round-trip transfer as published by the supplier",
      "Time at Elia Beach",
    ],
    portLogistics: PORT_LOGISTICS,
    tips: [
      "Bring a towel from the ship — loungers are not included in the tour price.",
      "Budget cash or card for sunbeds, drinks or food at beach bars if desired.",
      "Wear reef-safe sunscreen and bring water.",
      "Confirm return meeting time before settling in at the beach.",
    ],
    faqs: [
      {
        question: "Are sunbeds included?",
        answer:
          "No. Sunbeds, umbrellas, beach-bar purchases and water sports are available at the beach but are extra at guest discretion.",
      },
      {
        question: "Is food included?",
        answer: "No. Food and beverage are not included.",
      },
      {
        question: "Is the excursion wheelchair accessible?",
        answer:
          "Supplier information states it is not wheelchair accessible.",
      },
    ],
    relatedExcursionSlugs: [
      "southern-beaches-cruise",
      "highlights-of-mykonos",
      "little-venice-agios-stefanos-cruise",
    ],
    supplier: {
      ...SEG_SUPPLIER,
      url: "https://www.shoreexcursionsgroup.com/tour/mykonos-beach-break/eumybchbrk",
      productId: "eumybchbrk",
    },
    badge: "best-beach-break",
    groupType: "Standard",
    activityLevel: "Easy",
    foodBeverage: "Not included",
    locations: ["Elia Beach"],
    experienceStyle: "Transfer and free time at Elia",
    cruiseSuitability:
      "Fits many standard calls when beach time is the only goal.",
    whyRecommend:
      "Clearest simple beach break when you do not want a boat day or multi-stop island tour.",
    planningCaveat:
      "Loungers and beach comforts are not included; bring a ship towel and budget extras on site.",
    suitabilityLabel: "Best beach break · Elia",
    ctaLabel: "View Excursion Details",
  },
  {
    slug: "mykonos-souvlaki-experience",
    title: "Mykonos Souvlaki Experience",
    seoTitle: "Mykonos Souvlaki Cooking Class & Lunch | Shore Excursion",
    metaDescription:
      "About three hours on a farm cooking class making souvlaki, tzatziki and Greek salad — lunch and a beer included with transfers.",
    category: "Food",
    tagline: "Hands-on souvlaki on a farm, lunch included.",
    duration: "Approximately 3 hours",
    pace: "Relaxed",
    bestFor:
      "Food-focused visitors who want a shorter culinary experience with transfers and a included meal.",
    overview:
      "A Standard farm cooking class centred on souvlaki, tzatziki and Greek salad, with lunch, a beverage and transfers as published.",
    body: [
      "Supplier information lists a farm cooking class covering souvlaki, tzatziki and Greek salad, with lunch and one beer included.",
      "Transfers are mentioned as part of the product. Confirm pickup and return details for your ship’s berth or tender plan.",
      "Activity level is Easy. Expect outdoor farm surroundings and a shared cooking format.",
      "Choose this for a shorter food focus; choose the longer Mykonos Cooking Class when you want a fuller garden-and-lesson meal experience.",
    ],
    highlights: [
      "Farm cooking class",
      "Souvlaki, tzatziki and Greek salad",
      "Lunch and one beer included",
      "Transfers as published",
      "Shorter culinary format (~3 hours)",
    ],
    included: [
      "Cooking class as published",
      "Lunch and beverage (one beer)",
      "Transfers as listed by supplier",
    ],
    portLogistics: PORT_LOGISTICS,
    tips: [
      "Confirm transfer meeting point for New Port, Old Port or tender.",
      "Wear casual clothes suitable for a farm kitchen setting.",
      "Mention dietary needs to the supplier before travel if relevant.",
      "Compare duration with the longer cooking class before booking.",
    ],
    faqs: [
      {
        question: "Is lunch included?",
        answer:
          "Yes. Lunch and one beer are listed as included with the cooking class.",
      },
      {
        question: "Are transfers included?",
        answer:
          "Transfers are mentioned in the supplier description — confirm pickup and drop-off details for your sailing day.",
      },
      {
        question: "How does this differ from the Mykonos Cooking Class?",
        answer:
          "This is a shorter (~3 hour) souvlaki-focused farm class. The Mykonos Cooking Class is a longer (~5 hour) Mykonian Spiti meal experience with a broader lesson menu.",
      },
    ],
    relatedExcursionSlugs: [
      "mykonos-cooking-class",
      "mykonian-farm-and-monastery",
      "authentic-mykonos",
    ],
    supplier: {
      ...SEG_SUPPLIER,
      url: "https://www.shoreexcursionsgroup.com/tour/mykonos-souvlaki-experience-cooking-class-lunch/eumysouvlaki",
      productId: "eumysouvlaki",
    },
    badge: "best-food",
    groupType: "Standard",
    activityLevel: "Easy",
    foodBeverage: "Lunch included",
    locations: ["Mykonian farm"],
    experienceStyle: "Farm cooking class with lunch",
    cruiseSuitability:
      "Fits many standard calls; shorter than the full cooking-class product.",
    whyRecommend:
      "Best accessible food experience when you want hands-on cooking and lunch without a five-hour commitment.",
    planningCaveat:
      "Confirm transfer timing against your berth or tender plan before booking.",
    suitabilityLabel: "Best for food lovers",
    ctaLabel: "View Excursion Details",
  },
  {
    slug: "mykonos-cooking-class",
    title: "Mykonos Cooking Class",
    seoTitle: "Mykonos Cooking Class at Mykonian Spiti | Premium Food Excursion",
    metaDescription:
      "About five hours with garden visit, cooking lesson and meal at Mykonian Spiti — spinach pie, stuffed vegetables, tzatziki and transfers.",
    category: "Food",
    tagline: "A fuller Mykonian Spiti garden, lesson and meal day.",
    duration: "Approximately 5 hours",
    pace: "Relaxed",
    bestFor:
      "Food travellers who want a longer, more complete cooking-and-meal experience than the shorter souvlaki class.",
    overview:
      "A Standard culinary outing at Mykonian Spiti with garden time, a cooking lesson and an included meal with beverages, plus return transfer.",
    body: [
      "Published elements include a garden visit, a cooking lesson covering spinach pie, stuffed tomatoes or peppers and tzatziki, then lunch or dinner with beverages.",
      "Return transfer is listed. Confirm whether your booking is lunch or dinner timing relative to your ship’s schedule.",
      "This is a longer food day than the souvlaki experience and uses more of the port call.",
      "Activity is Easy, but allow time for the full published duration plus embarkation buffer.",
    ],
    highlights: [
      "Mykonian Spiti garden visit",
      "Cooking lesson: spinach pie, stuffed tomatoes/peppers, tzatziki",
      "Meal and beverages included",
      "Transfer return as published",
      "Longer culinary format than the souvlaki class",
    ],
    included: [
      "Garden visit and cooking lesson as published",
      "Meal and beverages",
      "Transfer return as listed",
    ],
    portLogistics: PORT_LOGISTICS,
    tips: [
      "Match lunch versus dinner timing carefully to your all-aboard.",
      "Wear comfortable clothes for cooking and garden walking.",
      "Raise dietary requirements with the supplier ahead of time if needed.",
      "Prefer the shorter souvlaki product if five hours feels tight.",
    ],
    faqs: [
      {
        question: "Is the meal included?",
        answer:
          "Yes. A meal with beverages is listed as included after the cooking lesson.",
      },
      {
        question: "How long is the experience?",
        answer:
          "Approximately five hours — longer than the souvlaki cooking class.",
      },
      {
        question: "Where does it take place?",
        answer:
          "At Mykonian Spiti, with a garden visit and cooking lesson as published by the supplier.",
      },
    ],
    relatedExcursionSlugs: [
      "mykonos-souvlaki-experience",
      "mykonian-farm-and-monastery",
      "authentic-mykonos",
    ],
    supplier: {
      ...SEG_SUPPLIER,
      url: "https://www.shoreexcursionsgroup.com/tour/mykonos-cooking-class/eumycookbigblu",
      productId: "eumycookbigblu",
    },
    badge: "best-premium-food",
    groupType: "Standard",
    activityLevel: "Easy",
    foodBeverage: "Lunch included",
    locations: ["Mykonian Spiti"],
    experienceStyle: "Garden cooking lesson with meal",
    cruiseSuitability:
      "Needs a solid half-day; confirm meal timing against your ship.",
    whyRecommend:
      "Best premium food experience when you want the fuller Spiti garden-and-lesson format rather than a short souvlaki class.",
    planningCaveat:
      "Longer duration — verify lunch/dinner slot against all-aboard before booking.",
    suitabilityLabel: "Best premium food experience",
    ctaLabel: "View Excursion Details",
  },
  {
    slug: "mykonian-farm-and-monastery",
    title: "Mykonian Farm and Monastery",
    seoTitle: "Mykonian Farm & Tourliani Monastery | Local Life Excursion",
    metaDescription:
      "About three hours in Ano Mera and Tourliani with a local farm snack and beverage — optional farm tasks included in the experience.",
    category: "Local Life",
    tagline: "Ano Mera, Tourliani and a simple farm tasting.",
    duration: "Approximately 3 hours",
    pace: "Moderate",
    bestFor:
      "Visitors who want village and farm texture in a shorter format without a full cooking class.",
    overview:
      "A Standard half-morning or half-afternoon of Ano Mera square, Tourliani and a farm snack with beverage, with optional farm tasks.",
    body: [
      "Published stops include Ano Mera square and Tourliani, followed by a farm snack such as bread, tomatoes and kopanisti with a beverage.",
      "Optional farm tasks may be offered as part of the visit. Activity is Moderate.",
      "This is lighter and shorter than Authentic Mykonos or the full cooking classes, with the snack included rather than optional purchase.",
      "A clear local-life option when time ashore is limited but you want more than Town alone.",
    ],
    highlights: [
      "Ano Mera square",
      "Tourliani monastery",
      "Local farm snack and beverage included",
      "Optional farm tasks",
      "Shorter local-life format (~3 hours)",
    ],
    included: [
      "Guided shared visit as published",
      "Local snack and beverage",
      "Transport as listed by supplier",
    ],
    portLogistics: PORT_LOGISTICS,
    tips: [
      "Dress respectfully for the monastery visit.",
      "Wear closed shoes if you may join optional farm tasks.",
      "Bring sun protection for outdoor farm time.",
      "Compare with Authentic Mykonos if you want a longer island circuit.",
    ],
    faqs: [
      {
        question: "Is food included?",
        answer:
          "Yes. A local snack and beverage (such as bread, tomatoes and kopanisti) are listed as included.",
      },
      {
        question: "How long is the tour?",
        answer: "Approximately three hours.",
      },
      {
        question: "Will I do farm work?",
        answer:
          "Optional farm tasks may be offered; participation depends on the visit and is not framed as mandatory heavy labour.",
      },
    ],
    relatedExcursionSlugs: [
      "authentic-mykonos",
      "mykonos-souvlaki-experience",
      "mykonos-cooking-class",
    ],
    supplier: {
      ...SEG_SUPPLIER,
      url: "https://www.shoreexcursionsgroup.com/tour/visit-a-mykonian-farm-and-the-monastery/eumyfarmmonbigblu",
      productId: "eumyfarmmonbigblu",
    },
    badge: "best-local-life",
    groupType: "Standard",
    activityLevel: "Moderate",
    foodBeverage: "Snacks and beverages",
    locations: ["Ano Mera", "Tourliani", "Mykonian farm"],
    experienceStyle: "Village, monastery and farm snack",
    cruiseSuitability:
      "Works well for shorter or standard calls wanting local texture without a long day.",
    whyRecommend:
      "Best local-life product when you want Ano Mera, Tourliani and an included farm snack in about three hours.",
    planningCaveat:
      "Moderate walking and outdoor farm time; dress for the monastery.",
    suitabilityLabel: "Best local life",
    ctaLabel: "View Excursion Details",
  },
  {
    slug: "panoramic-mykonos-4x4",
    title: "Panoramic Mykonos 4x4",
    seoTitle: "Panoramic Mykonos 4x4 SUV Adventure | Guided Off-Road Tour",
    metaDescription:
      "About four hours in a Land Rover Discovery with a professional driver-guide — St Ioannis, Ornos, Ano Mera and beach photo stops.",
    category: "Active / 4x4",
    tagline: "Off-road viewpoints with a professional driver — guests do not drive.",
    duration: "Approximately 4 hours",
    pace: "Moderate",
    bestFor:
      "Travellers who want a more active vehicle format and coastal viewpoints without self-driving.",
    overview:
      "A Standard off-road style panoramic tour in a Land Rover Discovery with a professional driver and guide. Guests do not drive.",
    body: [
      "Supplier information lists a Land Rover Discovery with professional driver and guide. This is not a self-drive product — the guide drives.",
      "Published stops include St Ioannis, Ornos, Ano Mera and Tourliani, with beach photo stops at Kalo Livadi, Kalafati and Aghia Anna.",
      "Food is not included. A farm snack may be available as an optional purchase.",
      "Expect Moderate activity and some uneven ground at photo stops. Confirm comfort with off-road vehicle motion before booking.",
    ],
    highlights: [
      "Land Rover Discovery with professional driver and guide",
      "Guests do not drive",
      "St Ioannis, Ornos, Ano Mera and Tourliani",
      "Beach photo stops: Kalo Livadi, Kalafati, Aghia Anna",
      "Optional farm snack purchase",
    ],
    included: [
      "4x4 / SUV panoramic tour as published",
      "Professional driver and guide",
      "Stops as listed by supplier",
    ],
    portLogistics: PORT_LOGISTICS,
    tips: [
      "Clarify that you will not be driving — a professional driver operates the vehicle.",
      "Bring water and snacks; food is not included.",
      "Wear closed shoes for beach and viewpoint stops.",
      "Ask about optional farm snack cost if interested.",
    ],
    faqs: [
      {
        question: "Do guests drive the 4x4?",
        answer:
          "No. A professional driver and guide operate the Land Rover Discovery. Guests ride as passengers.",
      },
      {
        question: "Is food included?",
        answer:
          "No. A farm snack may be available as an optional purchase.",
      },
      {
        question: "Is this a private tour?",
        answer:
          "Group type is listed as Standard shared format unless your booking confirmation states otherwise.",
      },
    ],
    relatedExcursionSlugs: [
      "authentic-mykonos",
      "private-vehicle-half-day",
      "exclusive-mykonos-old-and-new",
    ],
    supplier: {
      ...SEG_SUPPLIER,
      url: "https://www.shoreexcursionsgroup.com/tour/panoramic-mykonos-4x4-suv-adventure/eumymykjeep",
      productId: "eumymykjeep",
    },
    badge: "best-active",
    groupType: "Standard",
    activityLevel: "Moderate",
    foodBeverage: "Not included",
    locations: [
      "St Ioannis",
      "Ornos",
      "Ano Mera",
      "Tourliani",
      "Kalo Livadi",
      "Kalafati",
      "Aghia Anna",
    ],
    experienceStyle: "Guided panoramic 4x4 with professional driver",
    cruiseSuitability:
      "Fits many standard calls when you want viewpoints in an off-road vehicle format.",
    whyRecommend:
      "Best active shared option when you want panoramic beach and village stops without self-driving.",
    planningCaveat:
      "Guests do not drive; food not included; optional farm snack is extra.",
    suitabilityLabel: "Best active adventure",
    ctaLabel: "View Excursion Details",
  },
  {
    slug: "private-mykonos-island-and-walking",
    title: "Private Mykonos Island and Walking",
    seoTitle: "Private Mykonos Island & Walking Tour | First-Time Half Day",
    metaDescription:
      "About 3.5 hours private: Ano Mera, Tourliani, Agios Ioannis views, then a private Chora walk ending at the seafront.",
    category: "Private Tour",
    tagline: "The strongest private half-day balance of island and Town.",
    duration: "Approximately 3 hours 30 minutes",
    pace: "Moderate",
    bestFor:
      "First-time visitors who want private pacing across both inland highlights and a guided Chora walk.",
    overview:
      "A Private format combining Ano Mera and Tourliani, an Agios Ioannis Delos viewpoint, and a private walking segment in Chora ending at the seafront.",
    body: [
      "Published structure: drive to Ano Mera and Tourliani, viewpoint time at Agios Ioannis toward Delos, then a private walking tour of Chora covering the windmills and Little Venice, ending at the seafront.",
      "Food is not included. After the guided portion you may continue independently in Town if time and all-aboard allow.",
      "This is the clearest private half-day for first-time balance — island context plus the iconic lanes without a full-day commitment.",
      "Activity is Moderate. Expect uneven walking in Chora.",
    ],
    highlights: [
      "Private party format",
      "Ano Mera and Tourliani by road",
      "Agios Ioannis viewpoint toward Delos",
      "Private walking in Chora: windmills and Little Venice",
      "Ends at the seafront with option to continue independently",
    ],
    included: [
      "Private vehicle and guiding as published",
      "Island drive and Chora walking segments as listed",
    ],
    portLogistics: PORT_LOGISTICS,
    tips: [
      "Confirm pickup for New Port, Old Port or tender.",
      "Wear shoes suitable for both vehicle stops and Town lanes.",
      "Plan any independent Town time after the seafront finish carefully against all-aboard.",
      "Bring water — food is not included.",
    ],
    faqs: [
      {
        question: "Is this fully private?",
        answer:
          "Yes. Supplier information lists a private format for your party.",
      },
      {
        question: "Does it include food?",
        answer: "No. Food and beverage are not included.",
      },
      {
        question: "How does this differ from a private vehicle-only half day?",
        answer:
          "This product includes a structured island drive plus a private guided Chora walk. The private vehicle half-day emphasises a flexible driver rather than a fixed guided walking itinerary.",
      },
    ],
    relatedExcursionSlugs: [
      "private-vehicle-half-day",
      "private-guided-half-day",
      "exclusive-mykonos-old-and-new",
    ],
    featured: true,
    supplier: {
      ...SEG_SUPPLIER,
      url: "https://www.shoreexcursionsgroup.com/tour/private-mykonos-island-and-walking-tour/eumypvtislwlk",
      productId: "eumypvtislwlk",
    },
    badge: "best-private",
    groupType: "Private",
    activityLevel: "Moderate",
    foodBeverage: "Not included",
    locations: [
      "Ano Mera",
      "Tourliani",
      "Agios Ioannis",
      "Chora",
      "Windmills",
      "Little Venice",
    ],
    experienceStyle: "Private island drive and Chora walk",
    cruiseSuitability:
      "Strong private half-day for many standard calls when you want both island and Town.",
    whyRecommend:
      "Strongest private half-day for first-time balance — inland highlights plus a guided Chora finish.",
    planningCaveat:
      "Food not included; Chora walking is uneven — finish independently only with clear return time.",
    suitabilityLabel: "Best private · Island + Town",
    ctaLabel: "View Excursion Details",
  },
  {
    slug: "private-vehicle-half-day",
    title: "Private Vehicle Half Day",
    seoTitle: "Private Vehicle Half Day Mykonos | Flexible Driver Excursion",
    metaDescription:
      "About four hours with a private vehicle and English-speaking driver — flexible routing; not necessarily a guided sightseeing itinerary.",
    category: "Private Tour",
    tagline: "Private vehicle flexibility with a driver — not a fixed guided script.",
    duration: "Approximately 4 hours",
    pace: "Relaxed",
    bestFor:
      "Independent planners who want private transport and schedule control more than a fully narrated guided tour.",
    overview:
      "A Private half-day with vehicle and English-speaking driver. Routing is flexible; do not assume a full guided commentary itinerary unless confirmed.",
    body: [
      "Supplier information lists a private vehicle with an English-speaking driver for about four hours. Food is not included. Activity is Easy.",
      "This is best understood as driver-led flexible transport rather than a guaranteed guided sightseeing narrative. Clarify expectations with the supplier if you need continuous guiding.",
      "Useful when your party already knows priorities and wants private pacing between beaches, viewpoints or Town.",
      "Compare with Private Mykonos Island and Walking (structured private guiding) and Private Guided Half Day (guide and vehicle together) before booking.",
    ],
    highlights: [
      "Private vehicle for your party",
      "English-speaking driver",
      "Flexible half-day routing",
      "Easy activity level",
      "Driver-focused format — not necessarily full guided commentary",
    ],
    included: [
      "Private vehicle as published",
      "English-speaking driver",
      "Approximately four hours as listed",
    ],
    portLogistics: PORT_LOGISTICS,
    tips: [
      "Decide your preferred stops in advance so the driver can plan efficiently.",
      "Ask whether guiding beyond driving is included if commentary matters to you.",
      "Bring water and plan meals separately — food is not included.",
      "Confirm overtime or extension policies if published for your booking.",
    ],
    faqs: [
      {
        question: "Is a guide included?",
        answer:
          "The product centres on a private vehicle with an English-speaking driver. Do not assume a full guided itinerary unless your confirmation states otherwise.",
      },
      {
        question: "How is this different from Private Guided Half Day?",
        answer:
          "Private Guided Half Day pairs a guide and vehicle for a more fully guided flexible outing. This product emphasises driver and vehicle flexibility.",
      },
      {
        question: "Is food included?",
        answer: "No. Food and beverage are not included.",
      },
    ],
    relatedExcursionSlugs: [
      "private-guided-half-day",
      "private-mykonos-island-and-walking",
      "panoramic-mykonos-4x4",
    ],
    supplier: {
      ...SEG_SUPPLIER,
      url: "https://www.shoreexcursionsgroup.com/tour/private-vehicle-half-day-mykonos/eumypvthalfbig",
      productId: "eumypvthalfbig",
    },
    badge: "best-private-flexible",
    groupType: "Private",
    activityLevel: "Easy",
    foodBeverage: "Not included",
    locations: ["Mykonos (flexible routing)"],
    experienceStyle: "Private vehicle with English-speaking driver",
    cruiseSuitability:
      "Flexible for many calls when you want private transport rather than a fixed group itinerary.",
    whyRecommend:
      "Best private flexible option when control of the vehicle and timing matters more than a scripted guided circuit.",
    planningCaveat:
      "Driver-focused — not the same as a fully guided private tour unless confirmed.",
    suitabilityLabel: "Best private flexible · Driver",
    ctaLabel: "View Excursion Details",
  },
  {
    slug: "private-ancient-delos",
    title: "Private Ancient Delos",
    seoTitle: "Private Ancient Delos Tour from Mykonos | Guided Site Visit",
    metaDescription:
      "About four hours in a private touring format for Delos with a guide on site — boat arrangements as published by the supplier.",
    category: "Private History",
    tagline: "Private-format Delos with on-site guiding.",
    duration: "Approximately 4 hours",
    pace: "Moderate",
    bestFor:
      "History travellers who want a private touring format on Delos rather than the shared Ancient Delos product.",
    overview:
      "A Private-format Delos excursion with a guide on site as described by the supplier. Boat arrangements should be read cautiously as published — do not assume a private vessel unless confirmed.",
    body: [
      "Supplier information describes a private touring format for Ancient Delos with a guide on site. Food is not included. Activity is Moderate.",
      "Wording should stay cautious on transport: private touring format does not automatically mean the boat itself is private unless the supplier confirmation states that clearly.",
      "Expect the usual Delos realities — uneven terrain, limited shade, and site rules. Confirm entrance fees and any audio equipment costs for your date, as shared Delos products often list these separately.",
      "Choose this when private pacing on the archaeological site matters; choose shared Ancient Delos when a Standard group format is acceptable.",
    ],
    highlights: [
      "Private touring format",
      "Guide on site as published",
      "Focus on Delos archaeology",
      "About four hours overall",
      "Boat arrangements per supplier confirmation",
    ],
    included: [
      "Private touring format as published",
      "Guide on Delos as listed by supplier",
    ],
    portLogistics: `${PORT_LOGISTICS} Confirm boat departure and return against all-aboard; do not assume private-vessel logistics unless stated on your booking.`,
    tips: [
      "Read your confirmation carefully for boat sharing versus private vessel language.",
      "Bring cash for any entrance or equipment fees not listed as included.",
      "Wear closed shoes and strong sun protection.",
      "Compare duration and inclusions with shared Ancient Delos before booking.",
    ],
    faqs: [
      {
        question: "Is the boat private?",
        answer:
          "Treat boat arrangements cautiously. The product is a private touring format with a guide on site; a private vessel is only certain if your supplier confirmation says so.",
      },
      {
        question: "Is food included?",
        answer: "No. Food and beverage are not included.",
      },
      {
        question: "How does this differ from shared Ancient Delos?",
        answer:
          "This is a private touring format. The shared Ancient Delos product is a Standard group excursion of about five hours with published boat, guide, museum and fee notes.",
      },
    ],
    relatedExcursionSlugs: [
      "ancient-delos",
      "ancient-delos-and-rhenia",
      "private-mykonos-island-and-walking",
    ],
    supplier: {
      ...SEG_SUPPLIER,
      url: "https://www.shoreexcursionsgroup.com/tour/private-ancient-delos/eumypvtancdelos",
      productId: "eumypvtancdelos",
    },
    badge: "best-private-delos",
    groupType: "Private",
    activityLevel: "Moderate",
    foodBeverage: "Not included",
    locations: ["Delos"],
    experienceStyle: "Private-format Delos with on-site guide",
    cruiseSuitability:
      "Needs clear boat timing against your ship; private format helps pacing on site.",
    whyRecommend:
      "Best private Delos option when you want guided site time in a private touring format.",
    planningCaveat:
      "Do not assume the boat is private unless confirmed; site fees and conditions still apply.",
    suitabilityLabel: "Best private Delos",
    ctaLabel: "View Excursion Details",
  },
  {
    slug: "grand-tour-of-mykonos",
    title: "Grand Tour of Mykonos",
    seoTitle: "Grand Tour of Mykonos | Full Day Shore Excursion with Lunch",
    metaDescription:
      "About six hours covering Chora, Ano Mera, a farm visit, beaches and lunch — a longer shared day for fuller port calls.",
    category: "Island Highlights",
    tagline: "A longer shared day across Town, village, farm and beaches.",
    duration: "Approximately 6 hours",
    pace: "Moderate",
    bestFor:
      "Longer port calls when you want a full shared circuit with lunch rather than a short highlights tour.",
    overview:
      "A Standard full-day style circuit combining a Chora walk, Ano Mera, farm time, beach stops and an included lunch.",
    body: [
      "Supplier information lists approximately six hours with Moderate activity and lunch included, covering Chora walking, Ano Mera, a farm visit and beaches.",
      "This is a longer commitment than Exclusive Mykonos Old and New or Highlights of Mykonos. Only book when your ship schedule clearly supports the duration.",
      "Expect a full shared-day pacing with multiple environments — Town lanes, village, farm and coastal stops.",
      "Useful catalogue option for longer calls; shorter products may fit tighter schedules better.",
    ],
    highlights: [
      "Chora walking segment",
      "Ano Mera",
      "Farm visit",
      "Beach stops as published",
      "Lunch included",
    ],
    included: [
      "Guided shared grand tour as published",
      "Lunch",
      "Transport and stops as listed",
    ],
    portLogistics: `${PORT_LOGISTICS} This longer day needs clear margin before all-aboard.`,
    tips: [
      "Confirm the full duration against tender or berth timing.",
      "Wear shoes suitable for both Town walking and outdoor farm or beach stops.",
      "Bring sun protection for a long outdoor day.",
      "Prefer a four-hour highlights tour if six hours feels tight.",
    ],
    faqs: [
      {
        question: "Is lunch included?",
        answer: "Yes. Lunch is listed as included on this product.",
      },
      {
        question: "How long is the grand tour?",
        answer:
          "Approximately six hours — longer than the main four-hour highlights products.",
      },
      {
        question: "Is this suitable for a short port call?",
        answer:
          "Usually not. Shorter Town or highlights products leave more schedule margin.",
      },
    ],
    relatedExcursionSlugs: [
      "exclusive-mykonos-old-and-new",
      "authentic-mykonos",
      "mykonian-farm-and-monastery",
    ],
    supplier: {
      ...SEG_SUPPLIER,
      url: "https://www.shoreexcursionsgroup.com/tour/grand-tour-mykonos/eumygrandbigblu",
      productId: "eumygrandbigblu",
    },
    groupType: "Standard",
    activityLevel: "Moderate",
    foodBeverage: "Lunch included",
    locations: ["Chora", "Ano Mera", "Mykonian farm", "Beaches"],
    experienceStyle: "Long shared island circuit with lunch",
    cruiseSuitability:
      "Best when the port call is long enough for a full six-hour shared day.",
    whyRecommend:
      "Catalogue pick for longer calls wanting Town, village, farm and beaches with lunch in one booking.",
    planningCaveat:
      "Uses a large share of the day — confirm timing carefully before booking.",
    suitabilityLabel: "Longer shared island day",
    ctaLabel: "View Excursion Details",
  },
  {
    slug: "private-guided-half-day",
    title: "Private Guided Half Day",
    seoTitle: "Private Guide and Vehicle Half Day Mykonos | Flexible Tour",
    metaDescription:
      "About four hours with both a private guide and vehicle — flexible routing including options such as Castle Panigirakis and Kato Milli.",
    category: "Private Tour",
    tagline: "Private guide and vehicle together — flexible and fully guided.",
    duration: "Approximately 4 hours",
    pace: "Relaxed",
    bestFor:
      "Travellers who want private guiding and a vehicle without the fixed island-plus-walking structure of the best-private product.",
    overview:
      "A Private half-day with both guide and vehicle. Flexible routing; supplier examples include Castle Panigirakis and Kato Milli among possible stops.",
    body: [
      "Unlike Private Vehicle Half Day (driver-focused), this product pairs a guide and vehicle for a more fully guided flexible outing.",
      "Unlike Private Mykonos Island and Walking (structured island drive plus Chora walk, and our Best Private pick), this listing emphasises flexible guided routing rather than one fixed first-time circuit.",
      "Activity is Easy. Confirm preferred stops with the supplier so the half-day matches your priorities.",
      "Food inclusions are not the focus of this product — plan meals separately unless your confirmation states otherwise.",
    ],
    highlights: [
      "Private guide and vehicle",
      "Flexible half-day routing",
      "Possible stops such as Castle Panigirakis and Kato Milli",
      "More guided than driver-only private hire",
      "Different structure from the island-and-walking private product",
    ],
    included: [
      "Private guide and vehicle as published",
      "Flexible itinerary within the booked duration",
    ],
    portLogistics: PORT_LOGISTICS,
    tips: [
      "Share must-see stops in advance for a tighter half-day.",
      "Clarify any food stops if you want a meal built into the route.",
      "Compare with Private Mykonos Island and Walking if you prefer a set first-time circuit.",
      "Confirm pickup for New Port, Old Port or tender.",
    ],
    faqs: [
      {
        question: "How is this different from Private Vehicle Half Day?",
        answer:
          "This product includes a guide and vehicle. Private Vehicle Half Day emphasises an English-speaking driver and flexible transport without assuming full guided commentary.",
      },
      {
        question: "How is this different from Private Mykonos Island and Walking?",
        answer:
          "Island and Walking is a structured private circuit (Ano Mera, viewpoint, Chora walk) and carries our Best Private badge. This product is a flexible guided half-day without that fixed first-time framing.",
      },
      {
        question: "How long is it?",
        answer: "Approximately four hours.",
      },
    ],
    relatedExcursionSlugs: [
      "private-mykonos-island-and-walking",
      "private-vehicle-half-day",
      "exclusive-mykonos-old-and-new",
    ],
    supplier: {
      ...SEG_SUPPLIER,
      url: "https://www.shoreexcursionsgroup.com/tour/private-guide-and-vehicle-half-day-mykonos/eumypvtdriguide",
      productId: "eumypvtdriguide",
    },
    groupType: "Private",
    activityLevel: "Easy",
    foodBeverage: "Not included",
    locations: ["Castle Panigirakis", "Kato Milli", "Mykonos (flexible)"],
    experienceStyle: "Private guide and vehicle, flexible routing",
    cruiseSuitability:
      "Flexible private option for standard calls when you want guiding without a fixed shared itinerary.",
    whyRecommend:
      "Strong catalogue private when you want guide-plus-vehicle flexibility rather than the structured island-and-walking circuit.",
    planningCaveat:
      "Not our primary Best Private pick — that badge sits on Private Mykonos Island and Walking.",
    suitabilityLabel: "Private guide + vehicle · Flexible",
    ctaLabel: "View Excursion Details",
  },
  {
    slug: "executive-wine-tasting",
    title: "Executive Wine Tasting",
    seoTitle: "Executive Wine Tasting Mykonos | Shore Excursion",
    metaDescription:
      "About three hours of wine tasting with beverages and snacks — an optional culinary listing for guests seeking a tasting-focused outing.",
    category: "Food & Wine",
    tagline: "A shorter tasting-focused outing with snacks.",
    duration: "Approximately 3 hours",
    pace: "Relaxed",
    bestFor:
      "Guests specifically seeking a wine tasting format rather than island sightseeing or a cooking class.",
    overview:
      "An Easy, roughly three-hour wine tasting experience with beverages and snacks as published. Optional catalogue listing — not a featured primary recommendation.",
    body: [
      "Supplier information lists approximately three hours with an Easy activity level and beverages or snacks included in a wine tasting format.",
      "This sits outside the core first-time sightseeing set. Choose it when tasting is the goal; choose cooking classes or farm visits for broader food experiences.",
      "Confirm meeting point, return timing and any age restrictions on the supplier page for your date.",
      "Not wheelchair accessibility or detailed stop lists beyond the published tasting framing should be invented here — check the live supplier page for current logistics.",
    ],
    highlights: [
      "Wine tasting format",
      "Beverages and snacks as published",
      "About three hours",
      "Easy pacing",
      "Optional specialist listing",
    ],
    included: [
      "Wine tasting as published",
      "Beverages and snacks as listed",
    ],
    portLogistics: PORT_LOGISTICS,
    tips: [
      "Confirm age or participation rules before booking.",
      "Check return timing against all-aboard.",
      "Arrange transport details as stated on the supplier page.",
      "Prefer a cooking class if you want a full meal experience.",
    ],
    faqs: [
      {
        question: "Is food included?",
        answer:
          "Beverages and snacks are listed as part of the tasting experience.",
      },
      {
        question: "How long is the tasting?",
        answer: "Approximately three hours.",
      },
      {
        question: "Is this a sightseeing tour?",
        answer:
          "No. It is a tasting-focused product rather than an island highlights circuit.",
      },
    ],
    relatedExcursionSlugs: [
      "mykonos-cooking-class",
      "mykonos-souvlaki-experience",
      "mykonian-farm-and-monastery",
    ],
    featured: false,
    supplier: {
      ...SEG_SUPPLIER,
      url: "https://www.shoreexcursionsgroup.com/tour/executive-wine-tasting/eumywinebigblu",
      productId: "eumywinebigblu",
    },
    groupType: "Standard",
    activityLevel: "Easy",
    foodBeverage: "Wine and snacks",
    locations: ["Mykonos wine tasting venue"],
    experienceStyle: "Wine tasting with snacks",
    cruiseSuitability:
      "Optional short outing when tasting is the priority and timing fits.",
    whyRecommend:
      "Catalogue option for wine-focused guests; not a primary first-time sightseeing pick.",
    planningCaveat:
      "Specialist tasting format — confirm logistics and restrictions on the live supplier page.",
    suitabilityLabel: "Optional wine tasting",
    ctaLabel: "View Excursion Details",
  },
  {
    slug: "armenistis-lighthouse",
    title: "Armenistis Lighthouse",
    seoTitle: "Armenistis Lighthouse Visit Mykonos | Short Shore Excursion",
    metaDescription:
      "About one hour at Armenistis Lighthouse — a short specialty outing for viewpoint seekers with limited time.",
    category: "Viewpoint",
    tagline: "A short specialty stop at Armenistis Lighthouse.",
    duration: "Approximately 1 hour",
    pace: "Relaxed",
    bestFor:
      "Guests with limited time who want a brief specialty viewpoint rather than a full island tour.",
    overview:
      "A short Easy visit focused on Armenistis Lighthouse — specialty catalogue listing rather than a primary half-day recommendation.",
    body: [
      "Supplier information lists approximately one hour with Easy activity for an Armenistis Lighthouse visit.",
      "This is a short specialty product. It will not replace a broader first-time highlights tour if you have not yet seen Chora or Ano Mera.",
      "Confirm meeting point, return instructions and current inclusions on the supplier page — keep expectations limited to a brief lighthouse-focused outing.",
      "Weather and wind at exposed coastal viewpoints can be strong; bring a layer if conditions look breezy.",
    ],
    highlights: [
      "Armenistis Lighthouse visit",
      "Short specialty format (~1 hour)",
      "Easy pacing",
      "Viewpoint-focused outing",
    ],
    included: [
      "Lighthouse visit as published",
      "Transport or guiding elements as listed by supplier",
    ],
    portLogistics: PORT_LOGISTICS,
    tips: [
      "Only book if a short specialty stop fits your remaining shore time.",
      "Bring a wind layer for exposed coastal conditions.",
      "Confirm exact meeting and return instructions for your ship.",
      "Pair with free time in Town if you still want Chora after the visit.",
    ],
    faqs: [
      {
        question: "How long is the visit?",
        answer: "Approximately one hour.",
      },
      {
        question: "Is this enough for a first visit to Mykonos?",
        answer:
          "Usually not on its own. It is a short specialty stop — pair with Town time or a broader tour if this is your first call.",
      },
      {
        question: "Is food included?",
        answer: "No food inclusion is listed for this short specialty product.",
      },
    ],
    relatedExcursionSlugs: [
      "exclusive-mykonos-old-and-new",
      "mykonos-town-walking-discovery",
      "private-vehicle-half-day",
    ],
    supplier: {
      ...SEG_SUPPLIER,
      url: "https://www.shoreexcursionsgroup.com/tour/armenistis-lighthouse-visit/eumylighthouse",
      productId: "eumylighthouse",
    },
    groupType: "Standard",
    activityLevel: "Easy",
    foodBeverage: "Not included",
    locations: ["Armenistis Lighthouse"],
    experienceStyle: "Short lighthouse viewpoint visit",
    cruiseSuitability:
      "Only when a brief specialty stop fits; not a full port-day plan.",
    whyRecommend:
      "Catalogue specialty for a quick lighthouse viewpoint when time ashore is tightly limited.",
    planningCaveat:
      "Very short specialty product — not a substitute for a first-time island introduction.",
    suitabilityLabel: "Short specialty · Lighthouse",
    ctaLabel: "View Excursion Details",
  },
];

export function getExcursionBySlug(slug: string): ExcursionPage | undefined {
  return excursions.find((e) => e.slug === slug);
}

export function getAllExcursionSlugs(): string[] {
  return excursions.map((e) => e.slug);
}

export function getFeaturedExcursions(): ExcursionPage[] {
  return excursions.filter((e) => e.featured);
}

export function getExcursionsByBadge(badge: ExcursionPage["badge"]): ExcursionPage[] {
  return excursions.filter((e) => e.badge === badge);
}
