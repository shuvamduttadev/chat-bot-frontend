import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Individuals",
    price: "$0",
    period: "per month/user",
    desc: "Good for individuals who are just starting out and simply want the essentials.",
    cta: "Get started",
    bg: "linear-gradient(160deg, hsl(18 95% 95%) 0%, hsl(0 0% 100%) 70%)",
    featuresTitle: "Free, forever",
    features: ["1 user", "Unlimited calendars", "Unlimited event types", "Workflows", "Integrate with your favorite apps", "Accept payments via Stripe"],
    featured: false,
  },
  {
    name: "Teams",
    price: "$12",
    period: "per month/user",
    desc: "Highly recommended for small teams who seek to upgrade their time & perform.",
    cta: "Get started",
    bg: "linear-gradient(160deg, hsl(230 80% 94%) 0%, hsl(0 0% 100%) 70%)",
    featuresTitle: "Free plan features, plus:",
    features: ["1 team", "Schedule meetings as a team", "Round-Robin, Fixed Round-Robin", "Collective Events", "Advanced Routing Forms", "Team Workflows"],
    featured: true,
    badge: "30 days free trial",
  },
  {
    name: "Enterprise",
    price: "$15k",
    period: "per year",
    desc: "Robust scheduling for larger teams looking to have more control, privacy & security.",
    cta: "Contact us",
    bg: "linear-gradient(160deg, hsl(215 90% 94%) 0%, hsl(0 0% 100%) 70%)",
    featuresTitle: "Organization plan features, plus:",
    features: ["1 parent team and unlimited sub-teams", "Organization workflows", "Insights - analyze your booking data", "Active directory sync", "24/7 Email, Chat and Phone support", "Sync your HRIS tools"],
    featured: false,
  },
];

const logos = ["Rakuten", "L'ORÉAL", "airbnb", "MERCURY", "WWF"];

const Pricing = () => (
  <section id="pricing" className="py-20 md:py-28">
    <div className="container">
      <div className="grid md:grid-cols-3 gap-10 items-start mb-12">
        <div className="md:col-span-2">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight max-w-md leading-[1.1]">
            Simple pricing based<br />on your needs
          </h2>
        </div>
        <p className="text-muted-foreground text-sm leading-relaxed md:pt-2">
          Discover a variety of our advanced features. Unlimited and free for individuals.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-5">
        {plans.map((p) => (
          <div
            key={p.name}
            className="relative rounded-3xl p-8 border border-border/40 overflow-hidden"
            style={{ background: p.bg }}
          >
            {/* dotted bg */}
            <div
              className="absolute inset-0 opacity-20 pointer-events-none"
              style={{
                backgroundImage: "radial-gradient(circle, hsl(220 20% 70%) 1px, transparent 1px)",
                backgroundSize: "16px 16px",
              }}
            />
            {p.badge && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-md bg-foreground text-primary-foreground text-[11px] font-medium z-10">
                {p.badge}
              </div>
            )}
            <div className="relative">
              <div className="text-sm font-semibold">{p.name}</div>
              <div className="mt-6 text-xs text-muted-foreground">Starts at</div>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="text-5xl font-bold tracking-tight">{p.price}</span>
                <span className="text-xs text-muted-foreground">{p.period}</span>
              </div>
              <p className="mt-4 text-sm text-muted-foreground min-h-[60px]">{p.desc}</p>
              <Button
                className={`w-full mt-2 rounded-lg h-11 ${p.featured ? "bg-indigo-400 hover:bg-indigo-500 text-white" : "bg-card text-foreground hover:bg-card border border-border"}`}
              >
                {p.cta}
              </Button>
              <div className="mt-6 pt-6 border-t border-border/60">
                <div className="text-sm font-semibold mb-3">{p.featuresTitle}</div>
                <ul className="space-y-2.5">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm">
                      <Check className="h-4 w-4 mt-0.5 shrink-0" /> {f}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-14 grid md:grid-cols-[260px_1fr] gap-8 items-center">
        <p className="text-sm text-muted-foreground">
          Trusted by fast-growing<br />companies around the world
        </p>
        <div className="flex flex-wrap items-center gap-3">
          {logos.map((n) => (
            <div key={n} className="px-6 py-3 rounded-xl bg-card border border-border/60 text-sm font-bold tracking-wide min-w-[110px] text-center">
              {n}
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default Pricing;
