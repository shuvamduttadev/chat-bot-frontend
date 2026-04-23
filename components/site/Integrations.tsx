import { ArrowRight } from "lucide-react";

const logos = [
  { name: "Sheets", bg: "bg-emerald-50", el: <span className="text-emerald-600 font-bold text-lg">▦</span> },
  { name: "Drive", bg: "bg-white", el: <span className="text-xl">▲</span> },
  { name: "Moodle", bg: "bg-white", el: <span className="text-orange-500 font-bold text-lg">m</span> },
  { name: "Framer", bg: "bg-white", el: <span className="text-blue-500 font-bold text-lg">✦</span> },
  { name: "Adobe", bg: "bg-neutral-900", el: <span className="text-white font-bold text-lg">A</span> },
  { name: "Stripe", bg: "bg-indigo-600", el: <span className="text-white font-bold text-sm">S</span> },
  { name: "Figma", bg: "bg-white", el: <div className="flex flex-col gap-0.5"><span className="h-1 w-2 bg-pink-500 rounded-sm"/><span className="h-1 w-2 bg-purple-500 rounded-sm"/></div> },
  { name: "Drive2", bg: "bg-white", el: <span className="text-green-500 text-lg">▲</span> },

  { name: "Slack", bg: "bg-white", el: <span className="text-pink-500 font-bold">#</span> },
  { name: "Mint", bg: "bg-emerald-100", el: <span className="text-emerald-600 font-bold">m</span> },
  { name: "Notion", bg: "bg-white", el: <span className="text-neutral-900 font-bold text-lg">N</span> },
  { name: "Arc", bg: "bg-white", el: <span className="text-orange-400 text-lg">◐</span> },
  { name: "Linear", bg: "bg-neutral-900", el: <span className="text-white font-bold text-sm">L</span> },
  { name: "VK", bg: "bg-white", el: <span className="text-blue-500 font-bold text-sm">VK</span> },
  { name: "Phone", bg: "bg-neutral-900", el: <span className="text-green-400">☎</span> },
  { name: "Cloud", bg: "bg-white", el: <span className="text-blue-400 text-lg">☁</span> },

  { name: "Spotify", bg: "bg-green-500", el: <span className="text-white font-bold">♫</span> },
  { name: "Pin", bg: "bg-white", el: <span className="text-red-500 text-lg">◉</span> },
  { name: "Grid", bg: "bg-white", el: <span className="text-neutral-900 text-lg">⊞</span> },
  { name: "iCloud", bg: "bg-white", el: <span className="text-blue-400 text-lg">☁</span> },
  { name: "Reddit", bg: "bg-white", el: <span className="text-orange-500 font-bold text-lg">r</span> },
  { name: "Chrome", bg: "bg-white", el: <span className="text-lg">◉</span> },
  { name: "Skype", bg: "bg-white", el: <span className="text-blue-500 font-bold text-sm">S</span> },
  { name: "Mail", bg: "bg-white", el: <span className="text-blue-500 text-lg">✉</span> },
];

const Integrations = () => {
  return (
    <section className="container py-20">
      <div className="text-center max-w-2xl mx-auto">
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-indigo-600">
          <span className="h-1 w-1 rounded-full bg-indigo-600" />
          Integration
        </span>
        <h2 className="mt-3 text-3xl md:text-5xl font-bold tracking-tight">
          Simplify Your Workflow with<br />Slottr Integrations
        </h2>
        <p className="mt-4 text-muted-foreground">
          Connect over 80+ partner tools available, focus on what matters.
        </p>
        <a
          href="#"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-neutral-800 transition"
        >
          <ArrowRight className="h-4 w-4" />
          Explore Integration
        </a>
      </div>

      <div className="mt-14 grid grid-cols-8 gap-3 md:gap-4 max-w-4xl mx-auto">
        {logos.map((l, i) => (
          <div
            key={i}
            className={`aspect-square rounded-2xl border border-border ${l.bg} flex items-center justify-center shadow-soft`}
          >
            {l.el}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Integrations;
