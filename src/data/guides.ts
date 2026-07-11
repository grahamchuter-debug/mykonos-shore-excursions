import type { GuideCategory, GuidePage } from "./types";

/**
 * Mykonos planning, destination and editorial guides.
 *
 * Flat URLs: every guide uses hubPath "/" so links resolve at /<slug>.
 * Editorial integrity: no invented tender schedules, taxi prices, shuttle fares,
 * berth allocation, ratings or availability. Delos admissions/guides vary by product.
 * Personality: luminous, elegant, windswept Cycladic — not a nightlife directory.
 */

export const guides: GuidePage[] = [
  {
    slug: "mykonos-cruise-port",
    category: "planning",
    title: "Mykonos Cruise Port",
    seoTitle: "Mykonos Cruise Port Guide for Cruise Passengers",
    metaDescription:
      "How Mykonos cruise calls work — New Port and Old Port context, tendering, getting into town, meeting points and return-to-ship planning.",
    tagline: "Your first orientation to a luminous Cycladic day ashore.",
    overview:
      "Mykonos is not a single fixed walk-off quay for every ship. Cruise calls may use the New Port area, involve tendering, or combine harbour access patterns that change with the vessel and the day. Understanding that arrival pattern is the foundation of a well-judged day ashore.",
    body: [
      "Cruise ships calling at Mykonos typically orient passengers toward the New Port area or a tender operation before you reach the whitewashed lanes of Chora. Treat your ship’s daily programme as the authority for berthing, tender instructions, shuttle notes and all-aboard — not a generic port map.",
      "Mykonos Town remains the emotional centre of most days ashore: windmills, Little Venice, Paraportiani and a maze of pedestrian lanes under Aegean light. Reaching town from a New Port landing is not always a short stroll — confirm whether a ship shuttle, taxi or organised pickup applies on your call.",
      "From that landing logic, the island opens in clear directions that matter for cruise planning: stay in Chora; take a half-day island circuit toward Ano Mera and viewpoints; board a boat for Delos or a beach sailing; or choose food and farm experiences inland.",
      "Whatever you choose, plan backwards from all-aboard, not from the published sailing time. Tender queues, traffic toward town and fixed boat check-ins all consume minutes that look small on a map and large on a cruise clock.",
    ],
    highlights: [
      "New Port and Old Port are related but not interchangeable contexts",
      "Some ships tender — confirm instructions on the day",
      "Mykonos Town access may require shuttle or taxi depending on landing",
      "Island highlights, Delos and beach sailings all radiate from harbour logistics",
      "Return buffers matter more than brochure journey times suggest",
    ],
    tips: [
      "Read your ship’s berthing or tender notes the night before",
      "Confirm excursion meeting points relative to your actual landing, not a hotel address",
      "Keep water, sun protection and comfortable footwear handy for town lanes",
      "Do not invent a fixed berth or shuttle-price plan; arrangements vary by ship and day",
    ],
    faqs: [
      {
        question: "Do cruise ships dock alongside in Mykonos?",
        answer:
          "Arrangements vary. Some calls use the New Port area; others involve tendering. Confirm your ship’s berth or tender plan from the daily programme rather than assuming a walk-off quay.",
      },
      {
        question: "How do I get to Mykonos Town?",
        answer:
          "It depends on where you come ashore. Confirm whether a cruise-line shuttle, taxi or organised excursion pickup applies. Once in Chora, expect pedestrian lanes rather than continuous vehicle access.",
      },
      {
        question: "Where do shore excursions usually meet?",
        answer:
          "Meeting points are commonly described relative to the cruise pier, tender pier or a harbour landmark. Follow the voucher and allow extra time after landing.",
      },
    ],
    relatedSlugs: [
      "mykonos-tender-port-guide",
      "port-guide",
      "mykonos-town",
      "mykonos-return-to-ship-guide",
      "best-mykonos-shore-excursions",
    ],
    imageKey: "cruise-port",
    hubPath: "/",
  },
  {
    slug: "mykonos-in-one-day",
    category: "planning",
    title: "Mykonos in One Day",
    seoTitle: "Mykonos in One Day — Cruise Port Call Planning Guide",
    metaDescription:
      "How to shape a single day ashore in Mykonos: town and island highlights, Ancient Delos, beaches or food — matched to your hours in port.",
    tagline: "One island, one day — choose the version that fits your call.",
    overview:
      "A Mykonos day ashore is not about seeing everything. It is about choosing the strongest version of the island your hours will honestly support: town and island highlights, Ancient Delos, a beach or sailing day, or a quieter food-led experience.",
    body: [
      "Mykonos rewards decisive planning. The images that make the island famous — windmills, Little Venice, whitewashed lanes, Ano Mera’s quieter square, Delos’s ruins, southern beaches — sit in different directions and ask for different kinds of time.",
      "For many first-time cruise passengers, the editorial recommendation is Exclusive Mykonos Old and New in about four hours: inland island context plus a Chora walk that still leaves margin on many standard calls.",
      "When hours are short, Mykonos Town Walking Discovery in about two hours keeps you close to the postcard without a coach circuit. When archaeology leads and boat timings fit, Ancient Delos becomes the day’s purpose.",
      "Longer calls can support southern beach sailings or Delos-and-Rhenia combinations — but only with a conservative return buffer. Food and farm experiences suit travellers who want Mykonos beyond the waterfront.",
      "The philosophy is simple: find the best version of your day ashore. One strong itinerary beats a crowded wish list.",
    ],
    highlights: [
      "Exclusive Old and New (~4h) for a flexible first-visit overview",
      "Town Walking Discovery (~2h) for short calls",
      "Ancient Delos (~5h) when archaeology and boat timings align",
      "Beach sailings when the call is long enough for a water day",
      "One primary experience beats three half-finished ones",
    ],
    tips: [
      "Decide town/island, Delos, beach or food before you research restaurants",
      "Begin Little Venice and windmill photos earlier when heat and crowds are factors",
      "Only book fixed boat products when check-in plus duration leave a comfortable all-aboard margin",
      "Carry water, sun protection and grippy footwear for pedestrian lanes",
    ],
    faqs: [
      {
        question: "What is the best way to see Mykonos in one day from a cruise?",
        answer:
          "For most first visits on a standard call, Exclusive Mykonos Old and New is the strongest all-round editorial recommendation. Choose Town Walking on a short call, Delos when archaeology leads, or a beach sailing when hours and swimming matter most.",
      },
      {
        question: "Can I do Delos and Mykonos Town thoroughly in the same call?",
        answer:
          "Usually not comfortably. Delos alone is a substantial boat-and-site commitment. Pick the experience that matches your hours and leave residual Chora time only if the schedule clearly allows.",
      },
      {
        question: "How much time do I need ashore?",
        answer:
          "A two-hour town walk or three-to-four-hour island or food tour generally fits more calls than a five-to-six-hour boat day. Always measure against your actual landing and all-aboard times.",
      },
    ],
    relatedSlugs: [
      "mykonos-cruise-port",
      "mykonos-short-port-call",
      "mykonos-long-port-call",
      "best-way-to-see-mykonos-in-one-day",
      "compare-mykonos-shore-excursions",
    ],
    imageKey: "hero-home",
    hubPath: "/",
  },
  {
    slug: "mykonos-without-an-excursion",
    category: "planning",
    title: "Mykonos Without an Excursion",
    seoTitle: "Mykonos Without an Excursion — Independent Cruise Day Ashore",
    metaDescription:
      "How to spend a Mykonos cruise day independently in town — windmills, Little Venice, realistic expectations, and when a guided tour is still wiser.",
    tagline: "A luminous town day when you prefer to stay close.",
    overview:
      "You can enjoy Mykonos without a booked excursion — especially if you want a low-pressure day among the whitewashed lanes — but Delos, southern beach sailings and inland Ano Mera are not casual strolls from every cruise landing. Independent time works best when expectations stay honest.",
    body: [
      "Mykonos Town is the natural independent base once you have reached Chora. You can walk to the windmills, Little Venice and Paraportiani, find a café, and absorb Cycladic light without committing to a timetable. For some passengers, that is exactly the right day ashore.",
      "What independent time does not easily deliver is Delos archaeology, a structured southern sailing, or a paced inland circuit with commentary. Those experiences require boats, meeting points and timing judgement.",
      "If your call is short, mobility is limited, or you simply want shade and a meal, staying in town is a legitimate editorial choice. Pair it with an early return toward your landing or tender point.",
      "If you want Ano Mera, farm context or Delos, a published tour is usually the clearer path. Independent exploration is possible for confident travellers, but cruise timing risk rises quickly when you manage every transfer yourself.",
    ],
    highlights: [
      "Chora walks and café time need no booking once you are in town",
      "Confirm how you will reach town from New Port or a tender landing",
      "Delos and many beach sailings are not DIY-friendly within a typical cruise clock",
      "Short calls and limited mobility often favour staying near town",
      "Guided formats reduce coordination risk for inland and boat days",
    ],
    tips: [
      "Decide before arrival whether you want town calm or island/boat highlights",
      "If going further independently, set a hard turnaround time well before all-aboard",
      "Do not rely on unverified taxi prices or shuttle intervals from a website",
      "Keep the final hour close to your return point",
    ],
    faqs: [
      {
        question: "Can I see the windmills without a tour?",
        answer:
          "Yes. Once you are in Mykonos Town, the Kato Mili windmills are part of the pedestrian fabric. Confirm town access from your landing first.",
      },
      {
        question: "Is Mykonos Town enough for a day ashore?",
        answer:
          "It can be, especially on a short call or when you want a relaxed pace. You will experience Chora rather than Delos or a full inland circuit.",
      },
      {
        question: "Is Delos reachable independently from the cruise landing?",
        answer:
          "You still need a boat and must clear timing and weather constraints. Organised excursions are the practical route for most cruise passengers.",
      },
    ],
    relatedSlugs: [
      "mykonos-town",
      "mykonos-cruise-port",
      "mykonos-short-port-call",
      "mykonos-for-limited-mobility",
      "mykonos-food-guide",
    ],
    imageKey: "harbour",
    hubPath: "/",
  },
  {
    slug: "mykonos-for-first-time-visitors",
    category: "planning",
    title: "Mykonos for First-Time Visitors",
    seoTitle: "Mykonos for First-Time Cruise Visitors — What to Do Ashore",
    metaDescription:
      "First visit to Mykonos from a cruise? How to choose between island highlights, Town walking, Ancient Delos and beach days.",
    tagline: "Start with the light, lanes and island context that make Mykonos unmistakable.",
    overview:
      "First-time visitors should aim for the island’s defining contrast: whitewashed Chora under Aegean light, with enough inland context to feel there is more than the famous waterfront — not a nightlife checklist or every beach on the map.",
    body: [
      "Mykonos is luminous and windswept. Windmills, Little Venice and pedestrian lanes are the images that stay with people — and Ano Mera shows a quieter village rhythm beyond the boutique waterfront.",
      "Our editorial recommendation for most first-time cruise passengers is Exclusive Mykonos Old and New — roughly four hours combining inland stops with a Chora walk. It delivers postcard Mykonos without locking you to a long fixed sailing.",
      "Choose Town Walking Discovery when hours are short. Choose Ancient Delos when mythology and archaeology are the reason you came, and boat timings clearly fit. Choose a beach sailing only when swimming and a longer water day are the priority.",
      "Avoid the first-visit trap of stacking Delos, a full beach cruise and a thorough town evening into one call. Leave something for a return voyage; make this day the strongest single story.",
    ],
    highlights: [
      "Exclusive Old and New for most first visits on standard calls",
      "Town Walking Discovery when time is limited",
      "Delos when archaeology leads and schedules align",
      "Beach sailings for longer, warmer water-focused calls",
      "One clear narrative beats a scattered checklist",
    ],
    tips: [
      "Photograph Little Venice and the windmills earlier if heat and crowds worry you",
      "Wear comfortable shoes — Chora is walked, not driven",
      "Confirm landing and return instructions before committing to a boat day",
      "Skip nightlife planning; this is a daytime port-call guide",
    ],
    faqs: [
      {
        question: "Should first-timers go to Delos or stay on Mykonos?",
        answer:
          "Stay on Mykonos for the classic first postcard day unless archaeology is clearly your priority and boat timings fit. Delos is extraordinary — and a different kind of day.",
      },
      {
        question: "Is Exclusive Old and New better than Highlights of Mykonos?",
        answer:
          "For many first visits, yes — snack inclusion and pier-oriented return make Exclusive the broader default. Highlights remains a strong scenery-led alternative; compare endings and inclusions.",
      },
      {
        question: "Do I need a tour to enjoy Mykonos Town?",
        answer:
          "Not necessarily. Independent Chora time works well once you have reached town. A guided walk adds context on a short call; an island tour adds inland perspective.",
      },
    ],
    relatedSlugs: [
      "best-mykonos-shore-excursions",
      "mykonos-in-one-day",
      "mykonos-town-vs-island-tour",
      "compare-mykonos-shore-excursions",
    ],
    imageKey: "windmills",
    hubPath: "/",
  },
  {
    slug: "mykonos-for-families",
    category: "planning",
    title: "Mykonos for Families",
    seoTitle: "Mykonos Shore Excursions for Families — Cruise Day Planning",
    metaDescription:
      "Family cruise day in Mykonos: walking conditions, heat, swimming requirements on boat stops, and which excursions usually fit better.",
    tagline: "Pace the lanes, mind the heat, and choose swimming days carefully.",
    overview:
      "Families can have an excellent Mykonos day ashore — but pedestrian lanes, summer heat and boat swim stops ask for honest planning. Match the product to ages, energy and your usable hours, not to a brochure fantasy of doing everything.",
    body: [
      "Mykonos Town is largely pedestrian. Children who handle uneven lanes, steps and crowds will cope better with Chora walks and island highlights than those who need frequent shade and stroller-smooth surfaces.",
      "Private half-day formats often help families with pacing and bathroom breaks. Shared Town Walking Discovery keeps the day short. Island highlights tours add coach segments between stops, which some families prefer.",
      "Boat products that require jumping into the sea for swim stops are only suitable when everyone is water-confident. Beach Break transfers can be simpler than long sailings. Delos is rewarding for history-minded older children but is exposed and uneven.",
      "Build snack and water breaks into the plan. Midday heat in white lanes can tire a party faster than the map suggests.",
    ],
    highlights: [
      "Private pacing often helps mixed-age parties",
      "Town Walking Discovery keeps commitment short",
      "Confirm swimming requirements before boat tours",
      "Delos: limited shade and uneven ground",
      "Heat and hydration matter as much as itinerary choice",
    ],
    tips: [
      "Pack hats, sunscreen and more water than you think you need",
      "Ask suppliers about age guidance and swim-stop expectations",
      "Prefer earlier outdoor photography stops in summer",
      "Keep a conservative return buffer — families move slower through queues",
    ],
    faqs: [
      {
        question: "Is Mykonos Town suitable with a stroller?",
        answer:
          "Many lanes are uneven with steps. A lightweight carrier is often more practical than a full stroller for Chora exploring.",
      },
      {
        question: "Which excursion works best for families?",
        answer:
          "It depends on ages. Many families do well with Exclusive Old and New or a private island-and-walking tour. Choose Beach Break over jump-from-boat sailings if swimming confidence varies.",
      },
      {
        question: "Is Delos good for children?",
        answer:
          "History-minded older children may love it; younger children may struggle with heat, walking and limited shade. Confirm timings carefully.",
      },
    ],
    relatedSlugs: [
      "mykonos-heat-and-wind-guide",
      "mykonos-for-limited-mobility",
      "best-mykonos-beach-excursions",
      "mykonos-private-vs-group-tour",
    ],
    imageKey: "family",
    hubPath: "/",
  },
  {
    slug: "mykonos-for-limited-mobility",
    category: "planning",
    title: "Mykonos for Limited Mobility",
    seoTitle: "Mykonos Cruise Day with Limited Mobility — Honest Access Guide",
    metaDescription:
      "Limited mobility on a Mykonos port call: tender boarding, uneven town lanes, Delos terrain, and which excursion types to approach with caution.",
    tagline: "Beautiful stone is rarely step-free — plan with clear eyes.",
    overview:
      "Mykonos is visually gentle and physically demanding in places. Tender boats, harbour edges, whitewashed steps and archaeological ground are not designed as step-free environments. Several published excursions state they are not wheelchair accessible.",
    body: [
      "If mobility is limited, begin with harbour and landing logistics. Tender boarding alone can be the hardest part of the day. Confirm your ship’s assistance arrangements before booking any shore experience.",
      "Mykonos Town’s charm — narrow lanes, polished stone, sudden steps — works against wheels and unsteady footing. Independent café time near accessible waterfront edges may be wiser than a full walking circuit.",
      "Delos involves boat access and uneven archaeological terrain with limited shade. Treat it as unsuitable unless you have confirmed access details that match your needs.",
      "Private vehicle formats can reduce walking between viewpoints, but they cannot remove every step at photo stops. Discuss exact requirements with the supplier before paying.",
    ],
    highlights: [
      "Many products are not wheelchair accessible per supplier notes",
      "Tender boarding can be the primary barrier",
      "Chora lanes and Delos terrain are uneven",
      "Private vehicles help pacing, not magic access",
      "Food or simpler transfers may be gentler than walking circuits",
    ],
    tips: [
      "Contact the supplier with specific mobility questions before booking",
      "Prefer products that minimise continuous pedestrian segments if needed",
      "Allow extra time for embarkation and return queues",
      "Do not rely on generic “easy activity” labels without reading access notes",
    ],
    faqs: [
      {
        question: "Are Mykonos shore excursions wheelchair accessible?",
        answer:
          "Many state they are not. Expect uneven surfaces and vehicle entry/exit requirements. Verify case by case.",
      },
      {
        question: "Is Delos accessible?",
        answer:
          "Generally treat Delos as challenging: boat boarding, uneven ground and limited shade. Do not assume accessibility.",
      },
      {
        question: "What is the gentlest day ashore?",
        answer:
          "A low-walking harbour or café plan, or a carefully chosen transfer-based experience after confirming boarding and stop conditions with the supplier.",
      },
    ],
    relatedSlugs: [
      "mykonos-tender-port-guide",
      "mykonos-without-an-excursion",
      "mykonos-return-to-ship-guide",
      "port-guide",
    ],
    imageKey: "walking",
    hubPath: "/",
  },
  {
    slug: "mykonos-short-port-call",
    category: "planning",
    title: "Mykonos Short Port Call",
    seoTitle: "Mykonos Short Port Call — Best Shore Excursions When Time Is Limited",
    metaDescription:
      "Short time in Mykonos? Favour Town Walking Discovery or a concise private half-day — avoid Delos and long sailings unless timings clearly fit.",
    tagline: "Do less, do it well, and protect your return.",
    overview:
      "A short Mykonos call rewards restraint. Two good hours in Chora beat a frantic attempt to reach Delos or a southern sailing that consumes the entire buffer.",
    body: [
      "When usable hours ashore are limited, Mykonos Town Walking Discovery is the strongest guided default: about two hours of windmills, churches and lane context without leaving Chora.",
      "Independent town time can work equally well if you already know how you will reach Chora from your landing and when you must turn back.",
      "A three-to-four-hour private or shared island overview can still fit some short-to-standard calls, but only with a visible return margin. Delos and six-hour beach cruises are usually the wrong tools.",
      "Protect the final hour. Tender queues and New Port transfers are where short calls fail.",
    ],
    highlights: [
      "Town Walking Discovery (~2h) is the short-call guided pick",
      "Independent Chora time is valid when access is clear",
      "Avoid Delos and long sailings on tight clocks",
      "Confirm shuttle or taxi needs from New Port",
      "All-aboard beats FOMO",
    ],
    tips: [
      "Choose one neighbourhood story: windmills and Little Venice, done calmly",
      "Skip optional add-ons that extend walking in peak heat",
      "Set a hard turnaround alarm before you leave the ship",
      "If booking anything organised, share your all-aboard with the operator",
    ],
    faqs: [
      {
        question: "What is the best short-call excursion?",
        answer:
          "Mykonos Town Walking Discovery for guided context. Exclusive Old and New can work if timings still leave margin — confirm carefully.",
      },
      {
        question: "Can I fit Exclusive Old and New on a short call?",
        answer:
          "Only if about four hours plus landing and return still fit comfortably. When in doubt, choose the two-hour town walk.",
      },
      {
        question: "Is Delos possible on a short call?",
        answer:
          "Rarely. Prefer it for longer days with confirmed boat returns.",
      },
    ],
    relatedSlugs: [
      "best-mykonos-tours-for-short-port-calls",
      "mykonos-town-walking-discovery",
      "mykonos-return-to-ship-guide",
      "mykonos-long-port-call",
    ],
    imageKey: "little-venice",
    hubPath: "/",
  },
  {
    slug: "mykonos-long-port-call",
    category: "planning",
    title: "Mykonos Long Port Call",
    seoTitle: "Mykonos Long Port Call — Delos, Beach Sailings and Full Days Ashore",
    metaDescription:
      "Long day in Mykonos? When Ancient Delos, southern beach cruises or Grand Tour formats make sense — and how to keep a return buffer.",
    tagline: "A longer clock opens Delos and the water — use it deliberately.",
    overview:
      "A long Mykonos port call is when boat-dependent days become realistic. Ancient Delos, southern beach cruises and longer coastal sailings can shine — provided you still plan backwards from all-aboard.",
    body: [
      "Extra hours do not mean you should book the longest product by default. They mean you can choose the experience that was previously out of reach: archaeology on Delos, a swimming sailing, or a Grand Tour-style shared day with lunch.",
      "Exclusive Old and New still works beautifully on a long call, leaving residual time for an unhurried lunch in town. That combination is often more satisfying than a single exhausted marathon.",
      "If you book Delos or a six-hour sailing, treat check-in, weather and return as first-class constraints. Tender calls need even more margin.",
      "Food and farm experiences also benefit from longer days — you can cook or visit inland without watching the clock as tightly.",
    ],
    highlights: [
      "Delos and long sailings become realistic options",
      "Island highlights plus town lunch is a strong alternative to one marathon",
      "Weather risk still applies to boat days",
      "Grand Tour formats need the full long-call buffer",
      "Do not spend the entire margin on “just one more stop”",
    ],
    tips: [
      "Confirm published boat returns before you fall in love with the itinerary",
      "Carry more sun protection for Delos or beach days",
      "Consider private touring if your party wants a custom long-day pace",
      "Keep a town café as a calm final bookend before returning",
    ],
    faqs: [
      {
        question: "What should I do with a long Mykonos call?",
        answer:
          "Choose Delos for archaeology, a southern sailing for swimming, or island highlights plus free town time for balance. Match the day to interest, not maximum hours used.",
      },
      {
        question: "Is Delos and Rhenia better on a long call?",
        answer:
          "It can be, if you want swimming and lunch with your ruins. It uses most of the day — confirm inclusions and guide arrangements carefully.",
      },
      {
        question: "Should I still worry about tenders on a long call?",
        answer:
          "Yes. Longer products still fail when the last tender is earlier than you assumed.",
      },
    ],
    relatedSlugs: [
      "best-mykonos-tours-for-long-port-calls",
      "delos-from-mykonos",
      "mykonos-boat-tour-planning",
      "mykonos-short-port-call",
    ],
    imageKey: "sailing",
    hubPath: "/",
  },
  {
    slug: "mykonos-tender-port-guide",
    category: "planning",
    title: "Mykonos Tender Port Guide",
    seoTitle: "Mykonos Tender Port Guide — Cruise Tender Tips for Your Day Ashore",
    metaDescription:
      "How tendering affects a Mykonos cruise day: queues, meeting points, boat check-ins and last-tender return planning.",
    tagline: "When the ship sits offshore, the clock starts at the tender gate.",
    overview:
      "If your Mykonos call involves tendering, every shore plan inherits an extra layer of uncertainty. Queues, sea state and final tender timing matter as much as the excursion you choose.",
    body: [
      "Tendering means your usable day ashore is shorter than the published port times suggest. Build buffer before any fixed meeting point — especially Delos or beach-cruise check-ins.",
      "Confirm where tenders land relative to town access and excursion meeting points. Do not assume the Old Port postcard is where you step off the tender.",
      "Returning is the critical path. Aim for the tender landing with margin, not for the last announced boat. Missing the last tender is a ship problem you cannot negotiate after the fact.",
      "Independent explorers should keep the final hour simple. Organised tours should receive your all-aboard and tender context when you book.",
    ],
    highlights: [
      "Usable hours shrink when tenders run",
      "Fixed boat check-ins need extra pre-buffer",
      "Confirm landing location versus town access",
      "Last tender can be earlier than you expect",
      "Share tender reality with private operators",
    ],
    tips: [
      "Read tender instructions the night before and again in the morning",
      "Carry motion-friendly snacks and water for possible waits",
      "Avoid stacking tight connections after tendering",
      "Prefer flexible land formats when tender delays look likely",
    ],
    faqs: [
      {
        question: "Is every Mykonos call a tender call?",
        answer:
          "No. Patterns vary. Confirm your ship’s arrangements rather than assuming tendering or docking.",
      },
      {
        question: "Can I book Delos if we tender?",
        answer:
          "Only if tender time plus boat check-in and return still leave a clear margin. Many tender calls favour town or island highlights instead.",
      },
      {
        question: "What is the biggest tender mistake?",
        answer:
          "Treating published sailing time as your personal deadline instead of last tender and all-aboard.",
      },
    ],
    relatedSlugs: [
      "mykonos-cruise-port",
      "port-guide",
      "mykonos-return-to-ship-guide",
      "mykonos-boat-tour-planning",
    ],
    imageKey: "harbour",
    hubPath: "/",
  },
  {
    slug: "mykonos-return-to-ship-guide",
    category: "planning",
    title: "Mykonos Return to Ship Guide",
    seoTitle: "Return to Ship from Mykonos — All-Aboard and Last Tender Planning",
    metaDescription:
      "How to plan your return to the ship from Mykonos Town, island tours or boat excursions — all-aboard, last tender and conservative buffers.",
    tagline: "The best day ashore still ends at the gangway on time.",
    overview:
      "Return planning is the quiet skill of a good Mykonos port call. All-aboard is earlier than published departure; on tender calls, the last tender may be earlier still.",
    body: [
      "Start every itinerary from the return constraint, then fill the day backwards. Map apps and brochure durations do not include queues, heat fatigue or harbour congestion.",
      "If your tour ends in Mykonos Town rather than at the pier, you own the final transfer. Highlights of Mykonos, for example, may end at the town waterfront — plan that last leg deliberately.",
      "Boat excursions add a second clock: the sailing’s return plus your path back to the ship. Confirm both before booking.",
      "Keep valuables, ID and a little cash accessible for a taxi if plans slip. The final hour is not the moment for another viewpoint.",
    ],
    highlights: [
      "Plan backwards from all-aboard / last tender",
      "Tours that end in town need an explicit final transfer plan",
      "Boat returns are not the same as ship returns",
      "Heat and crowds slow people down late in the day",
      "Conservative buffers beat optimistic map times",
    ],
    tips: [
      "Photograph the all-aboard time into your phone notes",
      "Agree a family rendezvous point near the return landing",
      "Do not schedule a long lunch after a long sailing",
      "If delayed, contact the ship’s emergency number from your paperwork",
    ],
    faqs: [
      {
        question: "What is the difference between all-aboard and departure?",
        answer:
          "All-aboard is earlier. You must be on board before the ship prepares to sail.",
      },
      {
        question: "What if my tour ends in town?",
        answer:
          "Allow time to reach New Port or the tender landing. Do not assume a short walk from every waterfront spot.",
      },
      {
        question: "Do operators guarantee ship return?",
        answer:
          "Independent operators typically cannot override ship tender schedules. Choose timings with margin and read cancellation terms.",
      },
    ],
    relatedSlugs: [
      "mykonos-tender-port-guide",
      "mykonos-cruise-port",
      "mykonos-short-port-call",
      "port-guide",
    ],
    imageKey: "cruise-port",
    hubPath: "/",
  },
  {
    slug: "mykonos-heat-and-wind-guide",
    category: "planning",
    title: "Mykonos Heat and Wind Guide",
    seoTitle: "Mykonos Heat and Wind — Cruise Day Comfort and Timing Tips",
    metaDescription:
      "How summer heat and Cycladic wind affect a Mykonos day ashore — shade in town, Delos exposure, boat days and what to pack.",
    tagline: "Aegean light is part of the beauty — and part of the planning.",
    overview:
      "Mykonos is windswept and bright. Summer heat in reflective white lanes, exposure on Delos, and meltemi wind on boat days all shape which hours feel pleasant and which feel punishing.",
    body: [
      "Chora’s beauty includes limited continuous shade. Midday lane walks can feel intense. Earlier timing for windmills and Little Venice often feels kinder.",
      "Delos is more exposed still. Carry water, a hat and sun protection even if the boat ride feels breezy.",
      "Wind can be a gift on hot days and a complication for tenders and sailings. Boat itineraries may adjust for sea state under supplier terms.",
      "Dress for sun and stone: breathable fabrics, grippy footwear, and a light layer for breezier viewpoints or air-conditioned coaches.",
    ],
    highlights: [
      "White lanes reflect heat — hydrate deliberately",
      "Delos has limited shade",
      "Wind affects comfort and boat operations",
      "Earlier outdoor stops are often wiser in summer",
      "Footwear matters on polished and uneven stone",
    ],
    tips: [
      "Pack more water than the ship’s casual day-bag instinct suggests",
      "Use reef-conscious sunscreen and reapply after swimming",
      "Consider indoor lunch as a heat break on long calls",
      "Check how you feel before adding an optional uphill photo stop",
    ],
    faqs: [
      {
        question: "Is Mykonos always windy?",
        answer:
          "Wind is common in the Cyclades, especially in summer, but conditions vary by day. Boat operators respond to sea state as needed.",
      },
      {
        question: "When should I visit Little Venice?",
        answer:
          "Earlier is often calmer and cooler. Midday can be hotter and busier.",
      },
      {
        question: "What should I pack?",
        answer:
          "Hat, sunscreen, water, comfortable shoes, swimsuit if relevant, and a light cover for wind or sun.",
      },
    ],
    relatedSlugs: [
      "mykonos-town",
      "delos-from-mykonos",
      "mykonos-for-families",
      "mykonos-boat-tour-planning",
    ],
    imageKey: "little-venice",
    hubPath: "/",
  },
  {
    slug: "mykonos-boat-tour-planning",
    category: "planning",
    title: "Mykonos Boat Tour Planning",
    seoTitle: "Mykonos Boat Tour Planning for Cruise Passengers",
    metaDescription:
      "How to plan Delos, southern beach and coastal boat excursions from a Mykonos cruise call — check-in, weather, swimming and return timing.",
    tagline: "Fixed sailings reward passengers who respect the clock.",
    overview:
      "Boat days are some of Mykonos’s most memorable cruise experiences — and the least forgiving of optimistic timing. Delos, southern beach cruises and coastal sailings each need confirmed departures, weather awareness and a clear path back to the ship.",
    body: [
      "Start with the published duration and check-in requirement, then add tender or transfer time from your landing. Only book when the full chain still leaves a comfortable all-aboard margin.",
      "Delos is archaeology by boat. Southern beach cruises are swimming and coastline. Little Venice and Agios Stefanos is a scenic coastal alternative with a different verified route — do not conflate it with a southern beaches itinerary.",
      "Swimming ability matters when stops involve jumping from the boat. Weather can force alternative routing or cancellation under supplier terms.",
      "Passport or ID requirements appear on some boat products — check your voucher. Admission fees for Delos are often separate.",
    ],
    highlights: [
      "Confirm departure and return for your date before booking",
      "Delos, southern beaches and coastal cruises are different products",
      "Swimming confidence matters on jump-off-boat stops",
      "Weather can change routing",
      "Admissions and guides vary by Delos product",
    ],
    tips: [
      "Screenshot the meeting point and check-in time",
      "Bring towel, swimsuit, non-slip shoes and sun protection",
      "Have a land backup if sea conditions look poor",
      "Do not book a long sailing on a short call",
    ],
    faqs: [
      {
        question: "Which boat tour is best for cruise passengers?",
        answer:
          "Ancient Delos for archaeology; southern beaches cruise for a full swim day on a long call; Beach Break if you want simpler land-based beach time.",
      },
      {
        question: "Are boat tours suitable when we tender?",
        answer:
          "Only with generous hours. Tender delay plus check-in is where boat days fail.",
      },
      {
        question: "Is lunch included?",
        answer:
          "Often on longer sailings; not on Ancient Delos or Beach Break. Check each product.",
      },
    ],
    relatedSlugs: [
      "delos-from-mykonos",
      "mykonos-beach-break-vs-boat-cruise",
      "mykonos-long-port-call",
      "rhenia-island",
    ],
    imageKey: "sailing",
    hubPath: "/",
  },
  {
    slug: "port-guide",
    category: "planning",
    title: "Mykonos Port Guide",
    seoTitle: "Mykonos Port Guide — New Port, Old Port and Tender Overview",
    metaDescription:
      "Hub overview of Mykonos cruise port planning: New Port, Old Port, tendering, town access and links to detailed tender and cruise-port guides.",
    tagline: "A calm overview before you choose how to spend the day.",
    overview:
      "This hub gathers the port essentials for a Mykonos cruise call: where ships tend to land, how town access works, and why tender and all-aboard discipline matter before you book Delos or a long sailing.",
    body: [
      "Use the detailed Mykonos Cruise Port and Tender guides for full logistics. This page is the orientation layer: New Port context, Old Port atmosphere, and the reminder that arrangements vary by ship and day.",
      "Once ashore, Mykonos Town is the pedestrian heart of most short visits. Island highlights, Delos boats and beach products all depend on getting the landing-to-meeting-point chain right.",
      "Confirm your ship’s berthing or tender arrangements before travelling. Check the final tender or all-aboard time before taking an independent boat excursion.",
      "From here, continue to the cruise-port deep dive, the tender guide, or the comparison of shore excursions matched to your hours.",
    ],
    highlights: [
      "Hub overview linking cruise-port and tender detail",
      "New Port and Old Port are different contexts",
      "Town access is ship-specific",
      "Boat days need confirmed returns",
      "Editorial philosophy: best version of your day ashore",
    ],
    tips: [
      "Read the cruise-port and tender guides before booking fixed sailings",
      "Keep ship paperwork handy for meeting-point questions",
      "Prefer flexible plans when landing details are still unknown",
      "Compare excursions only after you know your usable hours",
    ],
    faqs: [
      {
        question: "Is this the same as the full port guide page?",
        answer:
          "This is the planning-guide entry in the content system. The /port-guide route also publishes extended terminal and section content for Mykonos logistics.",
      },
      {
        question: "What should I read next?",
        answer:
          "Mykonos Cruise Port for landing context, Mykonos Tender Port Guide if you may tender, and Compare Mykonos Shore Excursions for product choice.",
      },
      {
        question: "Do you list exact shuttle prices?",
        answer:
          "No. Confirm your ship’s arrangements on board rather than relying on invented fares.",
      },
    ],
    relatedSlugs: [
      "mykonos-cruise-port",
      "mykonos-tender-port-guide",
      "your-day-ashore",
      "compare-mykonos-shore-excursions",
    ],
    imageKey: "cruise-port",
    hubPath: "/",
  },
  {
    slug: "your-day-ashore",
    category: "planning",
    title: "Your Day Ashore",
    seoTitle: "Your Day Ashore in Mykonos — Cruise Port Essentials",
    metaDescription:
      "The essentials cruise passengers should know before exploring Mykonos: time in port, walking, heat, what not to miss and local flavour.",
    tagline: "The essentials before you step into the light.",
    overview:
      "Your Day Ashore is the World 2.0 orientation for Mykonos cruise passengers: how long you may have, how walking feels in Chora, what to see early, and how to keep the day elegant rather than frantic.",
    body: [
      "Typical time in port varies considerably, and some ships may use tender services. Confirm your actual arrival and all-aboard time before choosing Delos or a longer sailing.",
      "A four-hour island tour usually leaves time for Mykonos Town atmosphere, while six-hour boat and beach experiences may use most of the port day.",
      "Walking is moderate: narrow pedestrian lanes, steps, uneven surfaces and limited shade. The contrast between Chora’s whitewashed streets and the less-visited inland landscapes around Ano Mera is worth seeking when hours allow.",
      "For local flavour, look for kopanisti cheese, louza, local pastries or a Greek lunch away from the busiest waterfront restaurants. Find the best version of your day ashore — not every version at once.",
    ],
    highlights: [
      "Confirm hours before booking boat days",
      "Four-hour tours often leave town residual time",
      "Chora walking is moderate and sun-exposed",
      "Ano Mera shows Mykonos beyond the postcard",
      "Food is part of the island’s quieter character",
    ],
    tips: [
      "Explore windmills and Little Venice earlier where possible",
      "Wear comfortable shoes for stone lanes",
      "Keep return planning visible all day",
      "Use the cruise planner if you are unsure which path fits",
    ],
    faqs: [
      {
        question: "Is this a full itinerary?",
        answer:
          "It is an orientation. Pair it with excursion comparisons and destination guides for detailed choices.",
      },
      {
        question: "What should I not miss?",
        answer:
          "For most first visits: the windmills and Little Venice, plus inland context if time allows. Delos if archaeology is your reason for coming.",
      },
      {
        question: "Where do I compare tours?",
        answer:
          "Start with Compare Mykonos Shore Excursions, then narrow by short call, Delos or beach interest.",
      },
    ],
    relatedSlugs: [
      "mykonos-in-one-day",
      "mykonos-cruise-port",
      "compare-mykonos-shore-excursions",
      "cruise-planner",
    ],
    imageKey: "hero-home",
    hubPath: "/",
  },
  {
    slug: "mykonos-town",
    category: "destination",
    title: "Mykonos Town",
    seoTitle: "Mykonos Town (Chora) Guide for Cruise Passengers",
    metaDescription:
      "Mykonos Town for cruise visitors: windmills, Little Venice, Paraportiani, pedestrian lanes, heat and how to fit Chora into your time in port.",
    tagline: "Whitewashed lanes under Aegean light — the living heart of the island.",
    overview:
      "Mykonos Town, or Chora, is the luminous pedestrian centre most cruise passengers picture: windmills on the rise, Little Venice at the water, and a labyrinth of whitewashed lanes that rewards slow walking more than checklist rushing.",
    body: [
      "Chora is largely car-free in its historic core. That is part of the charm and part of the physical demand — uneven paving, steps and summer crowds are normal.",
      "The signature circuit for a short visit links the Kato Mili windmills, Little Venice and Paraportiani Church, with time to drift through quieter back lanes when crowds thicken on the waterfront.",
      "Reaching town from a New Port landing may involve a shuttle or taxi — confirm your ship’s arrangements. Once there, footwear and hydration matter more than shopping strategy.",
      "Chora pairs well with a half-day island tour that returns for a guided walk, or stands alone on a short call. It is a daytime place of light and stone on this site — not a nightlife directory.",
    ],
    highlights: [
      "Pedestrian historic core",
      "Windmills, Little Venice and Paraportiani as signature anchors",
      "Limited shade in midsummer",
      "Access from New Port varies by ship",
      "Works as short-call focus or tour finale",
    ],
    tips: [
      "Visit iconic waterfront corners earlier when possible",
      "Wear grippy, comfortable shoes",
      "Keep return timing visible if you arrived by shuttle or taxi",
      "Duck into side lanes when main alleys clog",
    ],
    faqs: [
      {
        question: "How long do I need in Mykonos Town?",
        answer:
          "Two hours covers a guided highlights walk; half a day lets you add lunch and slower photography. Confirm town access time from your landing.",
      },
      {
        question: "Is Chora walkable from the cruise ship?",
        answer:
          "It depends on berthing or tender arrangements. Do not assume a short walk from every New Port call.",
      },
      {
        question: "What should I see first?",
        answer:
          "Windmills and Little Venice for the classic postcard; Paraportiani for architectural calm; then quieter lanes inland from the busiest waterfront.",
      },
    ],
    relatedSlugs: [
      "little-venice",
      "mykonos-windmills",
      "paraportiani-church",
      "mykonos-short-port-call",
      "exclusive-mykonos-old-and-new",
    ],
    imageKey: "mykonos-town",
    hubPath: "/",
  },
  {
    slug: "little-venice",
    category: "destination",
    title: "Little Venice",
    seoTitle: "Little Venice Mykonos — Cruise Visitor Guide",
    metaDescription:
      "Little Venice on Mykonos for cruise passengers: waterfront houses, crowds, timing tips and how it fits a day ashore.",
    tagline: "Balconies over the Aegean — beautiful, busy, best with timing.",
    overview:
      "Little Venice is the row of colourful houses and balconies that seem to rise from the sea — one of Mykonos Town’s most photographed edges, and one of its most crowded in peak season.",
    body: [
      "The appeal is immediate: maritime light, architecture and the sense of sitting at the water’s brink. The cost is space — mid-day can feel compressed with visitors and café traffic.",
      "For cruise passengers, Little Venice works best as an early or deliberate late stop within a town walk, not as a multi-hour lingering plan when all-aboard is near.",
      "Many island highlights tours include Little Venice in a Chora walking segment. Independent visitors should approach on foot through the lanes rather than expecting vehicle drop-off at the waterline.",
      "Combine with the windmills above for the classic paired postcard, then retreat to quieter alleys if the waterfront feels overwhelming.",
    ],
    highlights: [
      "Iconic waterfront houses and balconies",
      "Peak crowds in high season",
      "Pairs naturally with the windmills",
      "Reached on foot through Chora",
      "Better earlier for light and space",
    ],
    tips: [
      "Keep valuables secure in dense crowds",
      "Use side approaches if the main lane is blocked",
      "A quick photograph can be enough — do not burn the whole call here",
      "Watch footing near wet stone",
    ],
    faqs: [
      {
        question: "Is Little Venice the same as the Old Port?",
        answer:
          "They sit in the same historic waterfront story but are not identical labels. Little Venice refers to the sea-edged houses; Old Port is broader harbour context.",
      },
      {
        question: "Do tours stop at Little Venice?",
        answer:
          "Many Chora walking segments include it. Confirm on the specific product itinerary.",
      },
      {
        question: "Is it worth it on a short call?",
        answer:
          "Yes as part of a focused town walk — not as a long café sit if return time is tight.",
      },
    ],
    relatedSlugs: [
      "mykonos-town",
      "mykonos-windmills",
      "mykonos-heat-and-wind-guide",
      "mykonos-town-walking-discovery",
    ],
    imageKey: "little-venice",
    hubPath: "/",
  },
  {
    slug: "mykonos-windmills",
    category: "destination",
    title: "Mykonos Windmills",
    seoTitle: "Mykonos Windmills (Kato Mili) — Cruise Visitor Guide",
    metaDescription:
      "The iconic Mykonos windmills for cruise visitors: where they sit in Chora, walking tips, photography timing and tour context.",
    tagline: "Sails against the sky — the island’s quiet signature.",
    overview:
      "The Kato Mili windmills are Mykonos’s most recognisable skyline: white cylinders and angular sails above the town, luminous against sea and sky.",
    body: [
      "Unlike inland monuments that need a coach, the windmills sit within the pedestrian fabric of Chora. Reaching them is a walk with gradients and uneven stone, not a drive-up viewpoint.",
      "Photography is best with clean light and fewer people — earlier hours help. Wind can be strong; secure hats and scarves.",
      "Island tours that finish with a Chora walk typically include the windmills alongside Little Venice and Paraportiani. Independent visitors can make them a primary short-call goal.",
      "They are emblematic, not interactive museums. Enjoy them as landscape and landmark, then continue into town or back toward your return plan.",
    ],
    highlights: [
      "Kato Mili skyline above Chora",
      "Reached on foot",
      "Strong wind exposure possible",
      "Classic pairing with Little Venice",
      "Included on many town walking segments",
    ],
    tips: [
      "Wear shoes with grip for polished stone",
      "Visit earlier for softer crowds",
      "Do not block narrow paths for long photo sessions",
      "Combine with a short lane wander rather than racing away",
    ],
    faqs: [
      {
        question: "Can I go inside the windmills?",
        answer:
          "Treat them primarily as exterior landmarks unless a specific opening is confirmed locally on the day.",
      },
      {
        question: "Are the windmills far from Little Venice?",
        answer:
          "They sit in the same Chora walking story — expect a pedestrian link with gradients rather than a long transfer.",
      },
      {
        question: "Do I need a tour to see them?",
        answer:
          "No, once you are in town. A guided walk adds context and efficient routing on a short call.",
      },
    ],
    relatedSlugs: [
      "mykonos-town",
      "little-venice",
      "mykonos-for-first-time-visitors",
      "mykonos-town-walking-discovery",
    ],
    imageKey: "windmills",
    hubPath: "/",
  },
  {
    slug: "paraportiani-church",
    category: "destination",
    title: "Paraportiani Church",
    seoTitle: "Paraportiani Church Mykonos — Architecture Guide for Cruise Visitors",
    metaDescription:
      "Paraportiani Church in Mykonos Town: sculptural whitewashed forms, walking access, photography tips and cruise-day context.",
    tagline: "A sculpture of chapels in Cycladic white.",
    overview:
      "Paraportiani is not a single simple church façade — it is a clustered composition of whitewashed volumes that feels almost sculptural in hard Aegean light.",
    body: [
      "The church complex sits within the historic town fabric and is typically reached on foot during a Chora wander or guided walking segment.",
      "Its appeal is architectural and photographic: interlocking forms, deep shadows and the tactile quality of Cycladic plaster. Respect ongoing religious use and any posted visiting notes.",
      "Many visitors combine Paraportiani with Little Venice and the windmills in a single town loop. On a short call, that trio is enough.",
      "Shade is limited around the exterior viewing angles. Midday contrast is dramatic for photos and harsh for lingering.",
    ],
    highlights: [
      "Distinctive multi-chapel whitewashed form",
      "On foot within Chora",
      "Strong photographic subject",
      "Often included on walking tours",
      "Limited shade at viewpoints",
    ],
    tips: [
      "Keep voices low and dress respectfully if entering",
      "Watch footing on uneven approaches",
      "Pair with Little Venice rather than treating it as a distant outing",
      "Morning light can be kinder than harsh noon",
    ],
    faqs: [
      {
        question: "Is Paraportiani open to visitors inside?",
        answer:
          "Access can vary with services and local practice. Enjoy the exterior composition even when interiors are limited.",
      },
      {
        question: "How long should I spend here?",
        answer:
          "Fifteen to thirty minutes is enough for most cruise visitors within a wider town walk.",
      },
      {
        question: "Is it suitable with limited mobility?",
        answer:
          "Approaches can be uneven. Assess on the day; it is not a step-free plaza.",
      },
    ],
    relatedSlugs: [
      "mykonos-town",
      "little-venice",
      "mykonos-town-walking-discovery",
      "mykonos-for-limited-mobility",
    ],
    imageKey: "paraportiani",
    hubPath: "/",
  },
  {
    slug: "ano-mera",
    category: "destination",
    title: "Ano Mera",
    seoTitle: "Ano Mera Mykonos — Village Guide for Cruise Passengers",
    metaDescription:
      "Ano Mera inland Mykonos: village square, quieter pace, Panagia Tourliani context and how island tours include it on a cruise day.",
    tagline: "A quieter square inland from the postcard waterfront.",
    overview:
      "Ano Mera sits inland from Chora and offers a different Mykonos tempo: a village square, monastery presence and a sense of island life beyond boutique-lined lanes.",
    body: [
      "For cruise passengers, Ano Mera is usually reached on a shared or private island circuit rather than as a casual walk from the ship. That makes it a strong reason to choose an island highlights tour over town-only time.",
      "The village square feels more local and less compressed than Little Venice at midday. It is an excellent counterpoint to the famous waterfront.",
      "Panagia Tourliani Monastery is the spiritual landmark of the area — see the dedicated guide for visiting notes and optional entrance details that can vary.",
      "Ano Mera will not replace Chora’s iconic imagery; it completes it. First-time visitors who only see the waterfront miss part of the island’s character.",
    ],
    highlights: [
      "Inland village atmosphere",
      "Common stop on island highlights tours",
      "Quieter than peak Chora waterfront",
      "Gateway to Tourliani monastery",
      "Best understood as contrast, not competitor, to town",
    ],
    tips: [
      "Use Ano Mera as a breath between beach photo stops and Chora walking",
      "Carry cash if optional monastery entrance applies",
      "Respect local life in the square — it is not a theme park",
      "Confirm whether your tour includes time here or only a drive-through",
    ],
    faqs: [
      {
        question: "Can I visit Ano Mera independently?",
        answer:
          "Yes with your own transport arrangement, but cruise timing risk rises. Organised island tours are the practical route for most passengers.",
      },
      {
        question: "Is Ano Mera worth it on a short call?",
        answer:
          "Usually prioritise Chora on a truly short call. On a standard half-day, Ano Mera adds valuable balance.",
      },
      {
        question: "Which tours include Ano Mera?",
        answer:
          "Exclusive Old and New, Highlights of Mykonos, Authentic Mykonos and several private drives commonly include it — confirm the itinerary.",
      },
    ],
    relatedSlugs: [
      "panagia-tourliani-monastery",
      "mykonos-town-vs-island-tour",
      "mykonos-farm-experiences",
      "exclusive-mykonos-old-and-new",
    ],
    imageKey: "ano-mera",
    hubPath: "/",
  },
  {
    slug: "panagia-tourliani-monastery",
    category: "destination",
    title: "Panagia Tourliani Monastery",
    seoTitle: "Panagia Tourliani Monastery Ano Mera — Cruise Visitor Guide",
    metaDescription:
      "Panagia Tourliani in Ano Mera: monastery context for cruise visitors, respectful visiting, optional entrance notes and tour pairings.",
    tagline: "The spiritual landmark of inland Mykonos.",
    overview:
      "Panagia Tourliani anchors Ano Mera with monastery presence and a sense of continuity that balances Mykonos’s more famous waterfront glamour.",
    body: [
      "Cruise visitors usually arrive as part of an island tour stop rather than a standalone pilgrimage day. Time on site may be brief — focus on respectful looking rather than rushing a checklist.",
      "Entrance arrangements and any small fees can vary; some products note optional entrance amounts. Confirm what is included on your booking and carry a little cash if needed.",
      "Dress and behaviour should suit an active religious site. Photography rules can vary — follow posted guidance and staff direction.",
      "Pair Tourliani with the Ano Mera square for a coherent inland chapter before returning toward Chora or the ship.",
    ],
    highlights: [
      "Monastery landmark of Ano Mera",
      "Reached via island circuits for most cruise visitors",
      "Optional entrance fees may apply",
      "Quiet counterpoint to Little Venice",
      "Respectful dress and behaviour matter",
    ],
    tips: [
      "Carry modest coverings if you plan to enter",
      "Keep voices low in sacred spaces",
      "Do not treat the stop as a shopping opportunity first",
      "Ask your guide what is included versus optional",
    ],
    faqs: [
      {
        question: "Is entrance included on tours?",
        answer:
          "It varies. Some itineraries list optional entrance separately. Check your product page.",
      },
      {
        question: "How long is a typical stop?",
        answer:
          "Often brief within a multi-stop island circuit. Private tours may linger longer.",
      },
      {
        question: "Can I visit without a tour?",
        answer:
          "Yes if you arrange transport, with the same cruise-return discipline as any inland outing.",
      },
    ],
    relatedSlugs: [
      "ano-mera",
      "mykonos-farm-experiences",
      "authentic-mykonos-vs-highlights-tour",
      "mykonian-farm-and-monastery",
    ],
    imageKey: "ano-mera",
    hubPath: "/",
  },
  {
    slug: "armenistis-lighthouse",
    category: "destination",
    title: "Armenistis Lighthouse",
    seoTitle: "Armenistis Lighthouse Mykonos — Viewpoint Guide for Cruise Visitors",
    metaDescription:
      "Armenistis Lighthouse on Mykonos: windswept northwest viewpoint, short specialty visit context and cruise-day practicality.",
    tagline: "A windswept edge of the island for a short specialty stop.",
    overview:
      "Armenistis Lighthouse stands on Mykonos’s northwestern edge — a windswept maritime landmark rather than a town-lane attraction. It suits travellers who want a different horizon from Chora’s waterfront.",
    body: [
      "This is not a casual add-on from the cruise gangway. Reaching Armenistis usually means dedicated transport time, which is why short specialty products or flexible private drives are the realistic formats.",
      "Expect exposure to wind and sun. The reward is coastal light and a quieter composition than Little Venice at noon.",
      "On a tight port call, prioritise Chora or a standard island highlights circuit before adding Armenistis. On a longer private day, it can be a distinctive chapter.",
      "Confirm whether a booked product actually includes the lighthouse or only markets panoramic language — itineraries differ.",
    ],
    highlights: [
      "Northwest coastal landmark",
      "Wind exposure is part of the experience",
      "Best via specialty or private formats",
      "Not a substitute for Chora icons",
      "Short visit rather than a half-day destination alone",
    ],
    tips: [
      "Bring a wind layer even in warm weather",
      "Secure hats and loose items",
      "Keep return buffer if combining with town time",
      "Verify inclusion on your specific excursion",
    ],
    faqs: [
      {
        question: "Is there a short lighthouse excursion?",
        answer:
          "A short specialty Armenistis visit appears in the product range — check current duration and logistics on the supplier page.",
      },
      {
        question: "Should first-timers choose this over town?",
        answer:
          "Usually no. See Chora first unless you specifically want a coastal viewpoint day.",
      },
      {
        question: "Is it good for limited mobility?",
        answer:
          "Outdoor coastal ground and wind exposure can be challenging. Confirm access details before booking.",
      },
    ],
    relatedSlugs: [
      "mykonos-beaches",
      "best-private-mykonos-tours",
      "mykonos-in-one-day",
      "mykonos-long-port-call",
    ],
    imageKey: "lighthouse",
    hubPath: "/",
  },
  {
    slug: "mykonos-beaches",
    category: "destination",
    title: "Mykonos Beaches",
    seoTitle: "Mykonos Beaches for Cruise Passengers — Elia, South Coast and Planning",
    metaDescription:
      "Mykonos beaches on a cruise call: Elia beach break, southern sailings, swimming requirements and how to choose without wasting your hours in port.",
    tagline: "Aegean water when the schedule — and the swimming — allow.",
    overview:
      "Mykonos beaches are a legitimate cruise-day path when swimming and coastal time matter more than monuments. They are not interchangeable: a land transfer to Elia differs from a southern boat cruise or a scenic coastal sailing.",
    body: [
      "Choose the format first. Mykonos Beach Break centres on Elia with organised transfer. Southern beaches cruises emphasise sailing and swim stops. Other coastal products follow different verified routes.",
      "Longer boat beach days consume most of a port call. On shorter days, prefer Elia transfer or stay in town.",
      "Do not assume sunbeds, towels or beach-club access are included because facilities exist. Check inclusions product by product.",
      "Families should confirm swimming requirements — some boat stops involve jumping from the vessel.",
    ],
    highlights: [
      "Beach break vs boat cruise are different products",
      "Elia is a common organised beach-break destination",
      "Long sailings need long calls",
      "Inclusions for loungers vary",
      "Swimming confidence matters on boat stops",
    ],
    tips: [
      "Bring a ship towel unless one is clearly provided",
      "Pack reef-conscious sunscreen",
      "Confirm return logistics to the pier or town",
      "Avoid stacking a long sailing after a late tender",
    ],
    faqs: [
      {
        question: "Which beach excursion is best?",
        answer:
          "Beach Break for simplicity; southern cruise for a full water day on a long call; scenic coastal cruises when you want a different route — compare itineraries.",
      },
      {
        question: "Can I beach-hop independently?",
        answer:
          "Possible with taxis, but timing risk rises. Organised products reduce coordination on a cruise clock.",
      },
      {
        question: "Are beaches suitable for non-swimmers?",
        answer:
          "Land beach time can work; jump-from-boat sailings are a poor fit.",
      },
    ],
    relatedSlugs: [
      "elia-beach",
      "agios-stefanos",
      "mykonos-beach-break-vs-boat-cruise",
      "best-mykonos-beach-excursions",
      "southern-beaches-cruise",
    ],
    imageKey: "beach",
    hubPath: "/",
  },
  {
    slug: "elia-beach",
    category: "destination",
    title: "Elia Beach",
    seoTitle: "Elia Beach Mykonos — Cruise Beach Break Guide",
    metaDescription:
      "Elia Beach for cruise passengers: organised beach-break context, facilities as extras, transfer time and return planning.",
    tagline: "A straightforward southern beach chapter when you want organised sand time.",
    overview:
      "Elia is a well-known Mykonos beach often used for organised beach-break excursions — a simpler water day than a multi-stop sailing, still requiring honest return planning.",
    body: [
      "A typical beach-break format transfers you to Elia for beach time and returns within about four hours. That is easier to fit than a six-hour cruise, but it is still not a five-minute hop from every landing.",
      "Sunbeds, umbrellas and beach bars may be present; water sports and comforts are commonly extra at guest discretion. Do not infer inclusions from the landscape.",
      "Bring a towel from the ship unless your booking states otherwise. Shade strategy and hydration still matter.",
      "Elia will not show you Little Venice. Pair a beach break with separate town time only when hours truly allow both.",
    ],
    highlights: [
      "Common organised beach-break destination",
      "About 4 hours typical product duration",
      "Facilities often extra, not included",
      "Simpler than southern sailings",
      "Not wheelchair accessible on some published products",
    ],
    tips: [
      "Confirm what is included before expecting a lounger",
      "Keep valuables minimal on the sand",
      "Watch the return meeting time as closely as all-aboard",
      "Use sunscreen even when the breeze feels cool",
    ],
    faqs: [
      {
        question: "Is Elia included on southern boat cruises?",
        answer:
          "Not necessarily. Southern cruises follow their own stop lists. Read the itinerary.",
      },
      {
        question: "How far is Elia from the cruise port?",
        answer:
          "Transfer time is often described around twenty minutes on product notes, but traffic varies — do not treat it as a guarantee.",
      },
      {
        question: "Is food included?",
        answer:
          "On the Beach Break product, food is typically not included. Beach bars are guest discretion.",
      },
    ],
    relatedSlugs: [
      "mykonos-beaches",
      "mykonos-beach-break",
      "mykonos-beach-break-vs-boat-cruise",
      "mykonos-for-families",
    ],
    imageKey: "elia",
    hubPath: "/",
  },
  {
    slug: "agios-stefanos",
    category: "destination",
    title: "Agios Stefanos",
    seoTitle: "Agios Stefanos Mykonos — Beach and Coastal Cruise Context",
    metaDescription:
      "Agios Stefanos on Mykonos for cruise visitors: swim-stop context on coastal cruises and how it differs from southern beach itineraries.",
    tagline: "A northern coastal swim chapter on scenic boat days.",
    overview:
      "Agios Stefanos appears on scenic coastal cruise itineraries as a swim stop — part of a boat day that also takes in harbour and Little Venice views from the water, rather than a southern beaches circuit.",
    body: [
      "Do not confuse Agios Stefanos coastal cruises with southern beaches products. Routes differ even when both involve swimming and lunch.",
      "Swim stops that involve jumping from the boat require confidence in the water. Non-swimmers should choose differently.",
      "As with all fixed sailings, check-in time and return must fit your ship. Weather can alter plans.",
      "Independent visits to Agios Stefanos are a separate logistics problem from joining a published cruise itinerary — cruise passengers usually fare better with the organised product when this coastline is the goal.",
    ],
    highlights: [
      "Featured on Little Venice & Agios Stefanos coastal cruise",
      "Swim-from-boat possible",
      "Different route from southern beaches cruise",
      "Fixed schedule and weather sensitivity",
      "Lunch often included on the coastal cruise product",
    ],
    tips: [
      "Verify the exact itinerary title before booking",
      "Bring swimsuit and non-slip shoes",
      "Confirm passport/ID notes on the voucher",
      "Prefer this on longer calls",
    ],
    faqs: [
      {
        question: "Is Agios Stefanos a southern beach?",
        answer:
          "No. Treat southern beaches cruises and the Agios Stefanos coastal cruise as separate products with different routes.",
      },
      {
        question: "Can I go only to Agios Stefanos without a cruise?",
        answer:
          "Possibly with private transport, but organised coastal cruises package the scenic sailing and swim stop together for cruise timing.",
      },
      {
        question: "Is snorkeling gear provided?",
        answer:
          "On the verified coastal cruise product, snorkeling gear has been listed as free — confirm current inclusions for your date.",
      },
    ],
    relatedSlugs: [
      "mykonos-beaches",
      "little-venice",
      "mykonos-boat-tour-planning",
      "little-venice-agios-stefanos-cruise",
    ],
    imageKey: "beach",
    hubPath: "/",
  },
  {
    slug: "delos-from-mykonos",
    category: "destination",
    title: "Delos from Mykonos",
    seoTitle: "Delos from Mykonos — Ancient Delos Cruise Excursion Guide",
    metaDescription:
      "Visiting Ancient Delos from a Mykonos cruise call: boat required, weather, limited shade, uneven terrain, admissions and guide variations.",
    tagline: "The sacred island — extraordinary, exposed, schedule-sensitive.",
    overview:
      "Delos is one of the Aegean’s great archaeological landscapes: mythology, sanctuary ruins and open light. It is reached by boat from Mykonos, and it asks cruise passengers for timing honesty as much as curiosity.",
    body: [
      "A boat journey is required. Sea conditions and operating schedules can affect whether and how sailings run. Confirm departure and return against all-aboard before booking.",
      "On site, shade is limited and terrain is uneven. Walking is part of the day. Water, hat and sturdy shoes are not optional niceties.",
      "Admission fees, museum access, Whisper systems and whether a guide is provided vary by product. Ancient Delos and Delos-and-Rhenia are not identical packages — read inclusions carefully.",
      "Delos replaces a Chora postcard day rather than sitting casually beside it. Choose it when archaeology is the purpose of the call.",
    ],
    highlights: [
      "Boat required from Mykonos",
      "Weather and schedule sensitive",
      "Limited shade, uneven walking",
      "Admissions and guides vary by product",
      "Best on longer calls with confirmed returns",
    ],
    tips: [
      "Carry more water than for a town stroll",
      "Confirm cash needs for entrance if not included",
      "Do not assume museum sections are all open",
      "Have a Mykonos town backup if weather turns",
    ],
    faqs: [
      {
        question: "How long is the boat to Delos?",
        answer:
          "Supplier information has described roughly 35 minutes on the principal Ancient Delos product — treat timing as published guidance that can vary with conditions.",
      },
      {
        question: "Is entrance included?",
        answer:
          "Often not. Published separate adult/child cash amounts have appeared on supplier pages and may change. Verify for your date.",
      },
      {
        question: "Is Delos wheelchair accessible?",
        answer:
          "Generally treat it as not suitable — boat boarding and uneven archaeological ground.",
      },
    ],
    relatedSlugs: [
      "mykonos-vs-delos-for-cruise-passengers",
      "delos-tour-vs-delos-and-rhenia",
      "rhenia-island",
      "ancient-delos",
      "mykonos-boat-tour-planning",
    ],
    imageKey: "delos",
    hubPath: "/",
  },
  {
    slug: "rhenia-island",
    category: "destination",
    title: "Rhenia Island",
    seoTitle: "Rhenia Island from Mykonos — Swim Stop and Delos Combination Guide",
    metaDescription:
      "Rhenia Island with Delos by boat: swimming, lunch-inclusive sailings, cruise-day duration and how it differs from a pure Ancient Delos tour.",
    tagline: "A swim-and-sail companion to the sacred island.",
    overview:
      "Rhenia appears on longer boat combinations as a swimming counterpoint to Delos archaeology — a fuller Aegean day that uses most of a port call.",
    body: [
      "The principal Delos and Rhenia product pairs ruin time with a Rhenia swim and onboard lunch. It is not a shorter substitute for Ancient Delos; it is a longer hybrid.",
      "Swimming may involve jumping from the boat. Confidence in the water is essential. Activity labels that say “easy” still assume swim ability.",
      "Supplier notes have indicated that a guide is not provided on Delos for this combination, with entrance fees separate. Do not import inclusions from the Ancient Delos tour.",
      "Choose Rhenia combinations only when hours ashore comfortably cover about six and a half hours plus return buffer.",
    ],
    highlights: [
      "Paired with Delos on longer sailings",
      "Swim stop — jumping from boat possible",
      "Lunch often included on the combination product",
      "Uses most of the port day",
      "Guide/admission details differ from Ancient Delos",
    ],
    tips: [
      "Confirm swimming requirements before booking with mixed-ability parties",
      "Bring towel and non-slip footwear",
      "Check passport/ID requirements on the voucher",
      "Prefer docked long calls over tight tender days",
    ],
    faqs: [
      {
        question: "Can I visit Rhenia without Delos?",
        answer:
          "Cruise products featuring Rhenia typically package it with Delos. Read current itineraries rather than assuming a Rhenia-only option.",
      },
      {
        question: "Is Rhenia good for first-time Mykonos visitors?",
        answer:
          "Only if you knowingly trade Chora time for a long archaeology-and-swim sailing. Many first visits are better on Mykonos itself.",
      },
      {
        question: "What if I do not want to swim?",
        answer:
          "Choose Ancient Delos or a land tour instead. Rhenia’s value proposition includes the swim.",
      },
    ],
    relatedSlugs: [
      "delos-from-mykonos",
      "delos-tour-vs-delos-and-rhenia",
      "mykonos-long-port-call",
      "ancient-delos-and-rhenia",
    ],
    imageKey: "rhenia",
    hubPath: "/",
  },
  {
    slug: "mykonos-food-guide",
    category: "destination",
    title: "Mykonos Food Guide",
    seoTitle: "Mykonos Food Guide for Cruise Passengers — Local Flavours Ashore",
    metaDescription:
      "What to eat on a Mykonos cruise day: kopanisti, louza, cooking classes, farm snacks and how to fit food into your hours in port.",
    tagline: "Kopanisti, louza and kitchens away from the busiest waterfront.",
    overview:
      "Food is one of the clearest ways to meet Mykonos beyond the postcard — from a quick pastry in town to a farm cooking class that becomes the centre of the day.",
    body: [
      "In town, look past the most crowded waterfront tables when time allows. Local cheeses such as kopanisti, cured louza and simple Greek taverna plates tell a quieter story.",
      "Organised food experiences include a compact souvlaki cooking class with lunch and a longer Mykonos cooking class at a farm setting. Durations differ — three hours versus about five — which changes cruise fit.",
      "Some island tours include a pastry and beverage; others offer optional farm snacks payable separately. Do not confuse optional purchases with inclusions.",
      "Food days trade some iconic lane time for hospitality. That is a fair exchange for repeat visitors and anyone tired of waterfront menus.",
    ],
    highlights: [
      "Kopanisti, louza and bakery culture",
      "Souvlaki class ~3h fits more calls",
      "Longer cooking class ~5h for immersion",
      "Optional farm snacks are not automatic inclusions",
      "Strong path for repeat visitors",
    ],
    tips: [
      "Book cooking classes only when return buffers are clear",
      "Carry cash for small bakery stops",
      "Tell organisers about allergies before the day",
      "Combine a short class with residual town time on longer calls",
    ],
    faqs: [
      {
        question: "What food tour is best on a cruise day?",
        answer:
          "Mykonos Souvlaki Experience for a compact fit; the longer cooking class when hours and appetite for immersion allow.",
      },
      {
        question: "Can I just eat in town without a tour?",
        answer:
          "Yes — and it is an excellent independent plan on a short call once you have reached Chora.",
      },
      {
        question: "Is wine tasting a full day?",
        answer:
          "Executive wine tasting is a shorter specialty listing — check duration and whether it displaces sightseeing you care about.",
      },
    ],
    relatedSlugs: [
      "mykonos-farm-experiences",
      "best-mykonos-food-tours",
      "mykonos-souvlaki-experience",
      "mykonos-cooking-class",
    ],
    imageKey: "food",
    hubPath: "/",
  },
  {
    slug: "mykonos-farm-experiences",
    category: "destination",
    title: "Mykonos Farm Experiences",
    seoTitle: "Mykonos Farm Experiences — Ano Mera, Cooking and Local Life",
    metaDescription:
      "Mykonian farm visits and monastery pairings for cruise passengers: authentic inland experiences, snacks and how they differ from town walking.",
    tagline: "Dry-stone landscapes, hosts and a taste of inland Mykonos.",
    overview:
      "Farm experiences pull cruise visitors inland — toward agricultural hospitality, optional hands-on moments and a Mykonos that is not boutique-fronted.",
    body: [
      "Visit a Mykonian Farm and the Monastery pairs Ano Mera and Tourliani with a local snack and farm context in about three hours — a strong repeat-visitor or authentic-interest path.",
      "Authentic Mykonos weaves farm activity into a wider scenic circuit, sometimes with optional food purchases separate from the tour price.",
      "Cooking classes hosted in farm settings go further, making lunch the centrepiece rather than a snack stop.",
      "These days are about texture and welcome. They will not maximise Little Venice minutes — choose them when that trade feels right.",
    ],
    highlights: [
      "Farm + monastery product ~3h",
      "Authentic tour includes farm-related time",
      "Optional purchases may appear — not inclusions",
      "Quieter alternative to waterfront focus",
      "Pairs naturally with Ano Mera interest",
    ],
    tips: [
      "Wear closed shoes suitable for farm ground",
      "Ask what tasks are optional versus expected",
      "Confirm snack inclusions versus extras",
      "Sun protection still matters inland",
    ],
    faqs: [
      {
        question: "Is a farm visit suitable for children?",
        answer:
          "Often yes when pacing is moderate — confirm activity expectations and heat planning with the supplier.",
      },
      {
        question: "Do I need a farm tour to try local cheese?",
        answer:
          "No. Town bakeries and tavernas can introduce flavours. Farms add place and process.",
      },
      {
        question: "How does this differ from Exclusive Old and New?",
        answer:
          "Exclusive balances inland stops with a fuller Chora walk and includes a snack. Farm-led products emphasise agricultural hospitality more than postcard routing.",
      },
    ],
    relatedSlugs: [
      "ano-mera",
      "mykonos-food-guide",
      "authentic-mykonos",
      "mykonian-farm-and-monastery",
    ],
    imageKey: "countryside",
    hubPath: "/",
  },
  {
    slug: "best-mykonos-shore-excursions",
    category: "editorial",
    title: "Best Mykonos Shore Excursions",
    seoTitle: "Best Mykonos Shore Excursions for Cruise Passengers",
    metaDescription:
      "Editorial picks for the best Mykonos shore excursions: Exclusive Old and New, Town Walking, Ancient Delos, beach days, food and private touring.",
    tagline: "Find the best version of your day ashore — not a ranked catalogue of everything.",
    overview:
      "The best Mykonos shore excursion is the one that matches your hours, mobility and curiosity. Our editorial hierarchy starts with Exclusive Mykonos Old and New for many first visits, then branches to Town walking, Delos, beaches, food and private formats.",
    body: [
      "Exclusive Mykonos Old and New is Editor’s Choice: about four hours of inland context and Chora icons with a snack included and a pier-oriented return. It is selected for broad cruise-day suitability, not commission level.",
      "Mykonos Town Walking Discovery is Best Short Port Call. Ancient Delos is Best History when boat timings fit. Southern beach cruises lead longer water days. Souvlaki and cooking classes lead food interest. Private island-and-walking leads personal pace.",
      "Near-duplicate island tours deserve careful comparison — Exclusive, Highlights, Authentic and Grand are not identical. Use the island-tours comparison before treating them as interchangeable.",
      "Badges are editorial judgements. Alternatives remain valid when your constraints differ.",
    ],
    highlights: [
      "Editor’s Choice: Exclusive Old and New",
      "Short call: Town Walking Discovery",
      "History: Ancient Delos",
      "Beach day: southern cruise when hours allow",
      "Private: island-and-walking half-day",
    ],
    tips: [
      "Start with usable hours, then interest",
      "Read endings — pier return versus town waterfront",
      "Confirm Delos inclusions separately from marketing language",
      "Use the cruise planner when unsure",
    ],
    faqs: [
      {
        question: "What is the single best excursion?",
        answer:
          "For a typical first visit, Exclusive Mykonos Old and New. Other products win when you need a short call, archaeology, swimming, food or privacy.",
      },
      {
        question: "Do badges mean Signature Tour?",
        answer:
          "No. Signature Tour is disabled. Badges are World 2.0 editorial labels on affiliate products.",
      },
      {
        question: "Where do I compare options side by side?",
        answer:
          "Compare Mykonos Shore Excursions and Mykonos Island Tours Compared.",
      },
    ],
    relatedSlugs: [
      "compare-mykonos-shore-excursions",
      "mykonos-island-tours-compared",
      "exclusive-mykonos-old-and-new",
      "best-way-to-see-mykonos-in-one-day",
    ],
    imageKey: "compare",
    hubPath: "/",
  },
  {
    slug: "best-mykonos-tours-for-short-port-calls",
    category: "editorial",
    title: "Best Mykonos Tours for Short Port Calls",
    seoTitle: "Best Mykonos Tours for Short Port Calls",
    metaDescription:
      "Best Mykonos shore excursions when time in port is limited: Town Walking Discovery, concise private options and what to avoid.",
    tagline: "Protect the buffer — choose the short, strong day.",
    overview:
      "Short calls favour Mykonos Town Walking Discovery and carefully timed private half-days. Delos and six-hour sailings are usually the wrong instruments.",
    body: [
      "Town Walking Discovery at about two hours is the clearest guided short-call pick: windmills, lanes and harbour context without leaving Chora.",
      "Exclusive Old and New at about four hours can still work when landing and return margins are honest — it is not automatic on every short call.",
      "Private island-and-walking or private vehicle formats help pacing but still need clock discipline.",
      "Avoid Ancient Delos, Delos-and-Rhenia and southern beach cruises unless your usable hours are longer than the label “short” implies.",
    ],
    highlights: [
      "Best pick: Town Walking Discovery",
      "Four-hour tours only with clear margin",
      "Private helps pace, not physics",
      "Skip long boat days",
      "Independent Chora time remains valid",
    ],
    tips: [
      "Set a hard turnaround before disembarking",
      "Confirm town access from New Port or tender",
      "Skip optional uphill detours late in the window",
      "Share all-aboard with any private operator",
    ],
    faqs: [
      {
        question: "Is two hours enough in Mykonos?",
        answer:
          "Enough for a focused Chora highlights walk — not for Delos or a full island circuit.",
      },
      {
        question: "What if my call is short but I want beaches?",
        answer:
          "A beach break may fit better than a long sailing; still confirm return. Otherwise save beaches for a longer call.",
      },
      {
        question: "Should I book anything in advance?",
        answer:
          "Guided town walks benefit from booking; independent Chora time needs only access logistics confirmed.",
      },
    ],
    relatedSlugs: [
      "mykonos-short-port-call",
      "mykonos-town-walking-discovery",
      "mykonos-return-to-ship-guide",
      "best-mykonos-shore-excursions",
    ],
    imageKey: "walking",
    hubPath: "/",
  },
  {
    slug: "best-mykonos-tours-for-long-port-calls",
    category: "editorial",
    title: "Best Mykonos Tours for Long Port Calls",
    seoTitle: "Best Mykonos Tours for Long Port Calls",
    metaDescription:
      "Best Mykonos excursions for a long cruise day: Ancient Delos, southern beach sailings, Grand Tour and balanced highlights-plus-town plans.",
    tagline: "Long hours open Delos and the water — spend them on purpose.",
    overview:
      "A long Mykonos call makes boat-dependent days realistic. Ancient Delos, southern beach cruises and longer combinations can shine — or you can still choose a four-hour highlights tour and an unhurried town lunch.",
    body: [
      "Ancient Delos is the archaeology lead when timings fit. Delos and Rhenia stretches into swimming and lunch for a fuller Aegean day.",
      "Southern beaches cruises deliver the classic long water day. Grand Tour of Mykonos stretches shared land touring with lunch — only when the clock truly supports about six hours.",
      "Exclusive Old and New plus residual Chora time remains an elegant long-call plan for first visits who do not want a marathon.",
      "Longer is not automatically better. Choose intensity deliberately.",
    ],
    highlights: [
      "Delos for archaeology",
      "Southern cruise for swimming",
      "Grand Tour for long shared land day",
      "Highlights + town lunch for balance",
      "Still protect tender and all-aboard margins",
    ],
    tips: [
      "Confirm boat returns before emotional commitment",
      "Carry serious sun protection for Delos or beaches",
      "Do not stack two long products",
      "Keep a calm final hour",
    ],
    faqs: [
      {
        question: "What is the best long-call excursion?",
        answer:
          "Delos if history leads; southern cruise if swimming leads; highlights plus free time if you want balance.",
      },
      {
        question: "Is Grand Tour better than Exclusive?",
        answer:
          "Only when you want a longer shared day with lunch. Exclusive remains the stronger broad first-visit default.",
      },
      {
        question: "Can I do Delos and town thoroughly?",
        answer:
          "Rarely on one call. Pick a primary story.",
      },
    ],
    relatedSlugs: [
      "mykonos-long-port-call",
      "delos-from-mykonos",
      "best-mykonos-beach-excursions",
      "ancient-delos",
    ],
    imageKey: "sailing",
    hubPath: "/",
  },
  {
    slug: "best-private-mykonos-tours",
    category: "editorial",
    title: "Best Private Mykonos Tours",
    seoTitle: "Best Private Mykonos Tours for Cruise Passengers",
    metaDescription:
      "Best private Mykonos shore excursions: island-and-walking, private vehicle, private guide formats and Private Ancient Delos — clarified differences.",
    tagline: "Personal pace — with clear language about guide versus driver.",
    overview:
      "Private Mykonos touring is not one product. Island-and-walking, vehicle-with-driver, guide-and-vehicle and Private Ancient Delos solve different problems. Choose the format, then the itinerary.",
    body: [
      "Private Mykonos Island and Walking Tour is our strongest private half-day for first-time balance: inland stops plus a guided Chora walk.",
      "Private Vehicle Half Day emphasises flexible transport with an English-speaking driver — not necessarily a structured guided commentary itinerary.",
      "Private Guided Half Day combines guide and vehicle for flexible routing. Read inclusions so you know which you are buying.",
      "Private Ancient Delos offers a more personal archaeology format; do not assume the boat itself is private unless the supplier states it.",
      "Private pacing helps families and small parties; it does not erase tender queues or heat.",
    ],
    highlights: [
      "Best balance: Private Island and Walking",
      "Driver-only vs guide-and-vehicle differ",
      "Private Delos for archaeology privacy",
      "Share all-aboard when booking",
      "Not automatically better on ultra-short calls",
    ],
    tips: [
      "Ask whether commentary is included",
      "Clarify pickup relative to pier or tender",
      "Private does not mean unlimited mid-tour redesign unless stated",
      "Compare shared Exclusive if budget prefers a published group route",
    ],
    faqs: [
      {
        question: "Which private tour is best?",
        answer:
          "Private Island and Walking for most first-time parties wanting balance. Vehicle-only if you already know your stops. Private Delos for archaeology.",
      },
      {
        question: "Is private worth it for two people?",
        answer:
          "Often yes for pacing and privacy; shared tours can still be excellent when the published route matches your aims.",
      },
      {
        question: "Does private guarantee return to ship?",
        answer:
          "No operator can override ship tender schedules. Build margin.",
      },
    ],
    relatedSlugs: [
      "mykonos-private-vs-group-tour",
      "private-mykonos-island-and-walking",
      "private-vehicle-half-day",
      "private-ancient-delos",
    ],
    imageKey: "private",
    hubPath: "/",
  },
  {
    slug: "best-mykonos-food-tours",
    category: "editorial",
    title: "Best Mykonos Food Tours",
    seoTitle: "Best Mykonos Food Tours and Cooking Classes for Cruise Passengers",
    metaDescription:
      "Best Mykonos food experiences ashore: souvlaki cooking class, longer farm cooking class, farm-and-monastery snacks and cruise timing fit.",
    tagline: "Kitchens and farms when flavour leads the day.",
    overview:
      "Food-led Mykonos days range from a compact three-hour souvlaki class to a longer farm cooking immersion. Farm-and-monastery visits add taste without a full lesson.",
    body: [
      "Mykonos Souvlaki Experience is Best for Food Lovers in our hierarchy: approachable cooking, lunch included, about three hours — easier to fit than longer immersions.",
      "Mykonos Cooking Class stretches to about five hours with a fuller farm-hosted menu — better on longer calls.",
      "Visit a Mykonian Farm and the Monastery offers snack-level hospitality with Ano Mera context rather than a full cooking lesson.",
      "Exclusive Old and New includes a pastry and beverage for travellers who want a taste without making food the whole day.",
    ],
    highlights: [
      "Best compact: Souvlaki Experience",
      "Best immersion: longer cooking class",
      "Farm + monastery for snack-level local life",
      "Check allergy notes before booking",
      "Food days trade some postcard minutes",
    ],
    tips: [
      "Book only with clear return buffers",
      "Confirm transfer inclusions",
      "Bring appetite — lunch is the point",
      "Pair short classes with residual town time on long calls",
    ],
    faqs: [
      {
        question: "Which food tour fits a standard call?",
        answer:
          "Souvlaki Experience at about three hours is the more flexible default.",
      },
      {
        question: "Are tastings included on Authentic Mykonos?",
        answer:
          "Food is not included as standard; optional farm purchases may be offered separately.",
      },
      {
        question: "Is this suitable for children?",
        answer:
          "Often yes for older children interested in cooking — confirm with the supplier.",
      },
    ],
    relatedSlugs: [
      "mykonos-food-guide",
      "mykonos-farm-experiences",
      "mykonos-souvlaki-experience",
      "mykonos-cooking-class",
    ],
    imageKey: "food",
    hubPath: "/",
  },
  {
    slug: "best-mykonos-beach-excursions",
    category: "editorial",
    title: "Best Mykonos Beach Excursions",
    seoTitle: "Best Mykonos Beach Excursions for Cruise Passengers",
    metaDescription:
      "Best Mykonos beach and sailing excursions: southern beaches cruise, beach break to Elia, coastal Agios Stefanos sailing and cruise-day fit.",
    tagline: "Choose sand, sailing or a simple transfer — they are not the same day.",
    overview:
      "The best beach excursion depends on whether you want a simple Elia transfer, a full southern sailing or a scenic coastal cruise with a different route. Match swimming ability and hours first.",
    body: [
      "Cruise to the Southern Beaches of Mykonos is Best Beach Day for longer calls: sailing, swim stops and lunch on a roughly six-hour commitment.",
      "Mykonos Beach Break is Best Beach Break: organised Elia time with fewer moving parts in about four hours.",
      "Little Venice & Agios Stefanos Daily Cruise is a scenic coastal alternative — do not describe it as a southern beaches itinerary.",
      "Confirm jump-from-boat requirements, passport notes and whether loungers are included or extra.",
    ],
    highlights: [
      "Best full beach day: southern cruise",
      "Best simple option: Elia beach break",
      "Coastal cruise: different verified route",
      "Long sailings need long calls",
      "Swimming confidence matters",
    ],
    tips: [
      "Bring towel and reef-conscious sunscreen",
      "Read the exact stop list before booking",
      "Avoid long sailings on tender-tight days",
      "Non-swimmers: prefer land beach break or town",
    ],
    faqs: [
      {
        question: "Which beach excursion is best overall?",
        answer:
          "Southern cruise when hours and swimming align; Beach Break when you want simpler logistics.",
      },
      {
        question: "Are sunbeds included?",
        answer:
          "Often not on beach-break products. Treat beach facilities as extras unless listed.",
      },
      {
        question: "Can families with young children go?",
        answer:
          "Confirm swim-stop style and heat. Jump-from-boat products need water confidence.",
      },
    ],
    relatedSlugs: [
      "mykonos-beaches",
      "elia-beach",
      "mykonos-beach-break-vs-boat-cruise",
      "southern-beaches-cruise",
      "mykonos-beach-break",
    ],
    imageKey: "beach",
    hubPath: "/",
  },
  {
    slug: "best-way-to-see-mykonos-in-one-day",
    category: "editorial",
    title: "Best Way to See Mykonos in One Day",
    seoTitle: "Best Way to See Mykonos in One Day from a Cruise",
    metaDescription:
      "The best way to see Mykonos in one day ashore: Exclusive Old and New for most first visits, with short-call, Delos and beach alternatives.",
    tagline: "One strong story — town and island light, chosen on purpose.",
    overview:
      "The best way to see Mykonos in one day from a cruise is usually Exclusive Mykonos Old and New: inland island context and Chora icons in about four hours. Alternatives win when hours, archaeology or swimming clearly lead.",
    body: [
      "First visits on standard calls should resist the urge to collect every beach and Delos in one breathless circuit. Exclusive Old and New delivers the luminous town and a wider island chapter without consuming the entire clock.",
      "If hours are short, the best way is Town Walking Discovery or independent Chora time focused on windmills and Little Venice.",
      "If archaeology is the reason you came, Ancient Delos is the best way — accepting boat schedules, limited shade and uneven ground.",
      "If swimming leads on a long call, a southern beaches cruise is the best water day. Food lovers may prefer a cooking class as their one story.",
      "Find the best version of your day ashore. That is the method.",
    ],
    highlights: [
      "Default best way: Exclusive Old and New",
      "Short call: Town walking",
      "Archaeology: Ancient Delos",
      "Long water day: southern cruise",
      "One narrative beats three fragments",
    ],
    tips: [
      "Decide the day’s theme before browsing ten products",
      "Photograph return times into your notes",
      "Leave residual café time when the call allows",
      "Use comparisons when two options feel close",
    ],
    faqs: [
      {
        question: "Is Exclusive Old and New always best?",
        answer:
          "It is the strongest broad first-visit default. It is not best when you need a two-hour town walk, Delos archaeology, or a swimming sailing.",
      },
      {
        question: "Can I see Delos and the windmills in one day?",
        answer:
          "Delos usually claims the day. Windmills can wait for a return call or residual time only if the schedule truly allows.",
      },
      {
        question: "Should I book before I sail?",
        answer:
          "Booking popular boat and cooking products in advance is wise once you know your hours; confirm landing logistics on arrival.",
      },
    ],
    relatedSlugs: [
      "mykonos-in-one-day",
      "best-mykonos-shore-excursions",
      "compare-mykonos-shore-excursions",
      "mykonos-for-first-time-visitors",
      "exclusive-mykonos-old-and-new",
    ],
    imageKey: "hero-home",
    hubPath: "/",
  }

];

const guideBySlug = new Map(guides.map((g) => [g.slug, g]));

export function getGuideBySlug(slug: string): GuidePage | undefined {
  return guideBySlug.get(slug);
}

export function getAllGuideSlugs(): string[] {
  return guides.map((g) => g.slug);
}

export function getGuidesByCategory(category: GuideCategory): GuidePage[] {
  return guides.filter((g) => g.category === category);
}
