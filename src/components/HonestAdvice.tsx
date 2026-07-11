import Link from "next/link";
import { honestAdvice } from "@/data/homepage";

export function HonestAdvice() {
  return (
    <section className="section-padding bg-white">
      <div className="container-wide max-w-4xl">
        <p className="section-eyebrow">Honest advice</p>
        <h2 className="section-title mt-2">Do you need a shore excursion in Mykonos?</h2>
        <p className="section-subtitle">
          Mykonos Town can fill a short call with windmills, Little Venice and a meal. An organised
          excursion becomes worthwhile when you want island context beyond Chora, ancient Delos, a
          beach or sailing day, or a private pace — with a realistic return buffer.
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {honestAdvice.map((item) => (
            <div key={item.title} className="card-feature">
              <h3 className="font-display text-xl font-bold text-gray-900">{item.title}</h3>
              <p className="mt-3 leading-relaxed text-gray-700">{item.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/mykonos-town-vs-island-tour" className="btn-secondary text-sm">
            Town or island tour?
          </Link>
          <Link href="/mykonos-without-an-excursion" className="btn-secondary text-sm">
            Mykonos without an excursion
          </Link>
          <Link href="/mykonos-vs-delos-for-cruise-passengers" className="btn-secondary text-sm">
            Mykonos or Delos?
          </Link>
        </div>
      </div>
    </section>
  );
}
