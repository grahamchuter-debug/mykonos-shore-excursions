import Link from "next/link";
import { DestinationLogo } from "@/components/DestinationLogo";
import { SITE } from "@/lib/site";

const explore = [
  { href: "/shore-excursions", label: "All Mykonos excursions" },
  { href: "/compare-mykonos-shore-excursions", label: "Compare excursions" },
  { href: "/best-mykonos-shore-excursions", label: "Best Mykonos tours" },
  { href: "/excursions/exclusive-mykonos-old-and-new", label: "Exclusive Old and New" },
  { href: "/excursions/ancient-delos", label: "Ancient Delos" },
];

const plan = [
  { href: "/port-guide", label: "Port guide" },
  { href: "/ship-schedules/mykonos", label: "Ship schedules" },
  { href: "/cruise-planner", label: "Cruise planner" },
  { href: "/mykonos-cruise-port", label: "Mykonos cruise port" },
  { href: "/mykonos-tender-port-guide", label: "Tender port guide" },
  { href: "/your-day-ashore", label: "Your day ashore" },
];

const discover = [
  { href: "/mykonos-town", label: "Mykonos Town" },
  { href: "/little-venice", label: "Little Venice" },
  { href: "/mykonos-windmills", label: "Windmills" },
  { href: "/delos-from-mykonos", label: "Delos" },
  { href: "/mykonos-beaches", label: "Beaches" },
];

export function Footer() {
  return (
    <footer className="footer-depth text-white">
      <div className="container-wide section-padding pb-10">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <DestinationLogo variant="full" tone="on-dark" />
            <p className="mt-4 text-sm leading-relaxed text-white/70">
              {SITE.philosophy} Whitewashed lanes, Aegean light and a deliberate day ashore beyond
              the famous waterfront.
            </p>
          </div>
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-white/55">Explore</h2>
            <ul className="mt-4 space-y-2 text-sm text-white/75">
              {explore.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-white/55">Plan</h2>
            <ul className="mt-4 space-y-2 text-sm text-white/75">
              {plan.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-white/55">Discover</h2>
            <ul className="mt-4 space-y-2 text-sm text-white/75">
              {discover.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-8 text-sm text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE.name}.{" "}
            <a href={SITE.url} className="hover:text-white">
              {SITE.domain}
            </a>
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/about" className="hover:text-white">
              About
            </Link>
            <Link href="/methodology" className="hover:text-white">
              Methodology
            </Link>
            <Link href="/affiliate-disclosure" className="hover:text-white">
              Affiliate disclosure
            </Link>
            <Link href="/privacy" className="hover:text-white">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-white">
              Terms
            </Link>
            <Link href="/contact" className="hover:text-white">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
