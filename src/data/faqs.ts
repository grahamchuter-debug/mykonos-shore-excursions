import type { FAQ } from "./types";
import { getHomepageFaqs } from "./homepage";

export const extraFaqs: FAQ[] = [
  {
    question: "Where do cruise ships land on Mykonos?",
    answer:
      "Arrangements vary by ship and day. Some calls use the New Port area; others may involve tendering or different harbour access. Confirm your ship’s berthing or tender plan from the daily programme rather than assuming a fixed pattern.",
  },
  {
    question: "How should I plan a short Mykonos port call?",
    answer:
      "Favour a concise option such as Mykonos Town Walking Discovery (about two hours) or a private half-day that keeps you closer to town. Avoid committing most of the day to Delos or a six-hour beach sailing unless timings clearly support it.",
  },
  {
    question: "When does Ancient Delos make sense from a cruise?",
    answer:
      "When archaeology is the priority, your usable hours cover the published duration plus boat time, and you are comfortable with a fixed sailing, limited shade and uneven terrain. Check return timing against all-aboard before booking.",
  },
  {
    question: "Why is Exclusive Mykonos Old and New the Editor’s Choice?",
    answer:
      "It combines recognisable Mykonos Town landmarks with inland island context — including Ano Mera — in about four hours, which suits many first visits without consuming the entire port day. Editor’s Choice reflects broad cruise-day suitability, not the highest commission.",
  },
  {
    question: "Can I explore Mykonos Town without an excursion?",
    answer:
      "Yes. Windmills, Little Venice, Paraportiani and the pedestrian lanes are reachable on foot once you are in town, subject to how your ship lands and any shuttle arrangements. Keep heat, crowds and return-to-ship timing in mind.",
  },
  {
    question: "Are Mykonos shore excursions wheelchair accessible?",
    answer:
      "Many published products state they are not wheelchair accessible. Expect uneven lanes, steps, harbour edges and, for Delos, boat boarding plus archaeological terrain. Discuss exact needs with the supplier before booking.",
  },
  {
    question: "Do beach and sailing tours include sunbeds or towels?",
    answer:
      "Inclusions vary by product. A beach-break transfer does not automatically include loungers or towels simply because facilities exist at the beach. Check the product page and treat extras as optional purchases unless clearly listed.",
  },
  {
    question: "Should I book through the cruise line or independently?",
    answer:
      "Ship excursions offer the clearest protection if an organised tour is delayed. Reputable independent operators may offer different formats or pacing, but you must check port-day experience, cancellation terms and how returns are handled.",
  },
  {
    question: "How much return buffer should I allow on Mykonos?",
    answer:
      "Plan backwards from all-aboard, and from the last tender when applicable. Keep a conservative margin for queues, traffic toward town, boat check-in and summer heat — especially before any fixed sailing.",
  },
  {
    question: "What currency and language are used on Mykonos?",
    answer:
      "Greece uses the euro. Greek is the local language; English is widely understood in visitor areas. Cards are common, but carrying a little cash is useful for cafés, small purchases and some site entrances.",
  },
  {
    question: "Is Mykonos only about nightlife and beach clubs?",
    answer:
      "No. A cruise day can centre on whitewashed lanes, windmills, Ano Mera, Delos archaeology, farms and food, or a calm beach break. This site is written for daytime port calls, not nightlife listings.",
  },
  {
    question: "What is the difference between a private guide and a private vehicle?",
    answer:
      "A private vehicle with driver is primarily transport and pacing control. A private guided tour adds structured commentary and itinerary leadership. Some products combine both — read the product page carefully before assuming guide inclusion.",
  },
];

export function getAllFaqs(): FAQ[] {
  return [...getHomepageFaqs(), ...extraFaqs];
}
