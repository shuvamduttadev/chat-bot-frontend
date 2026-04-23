const testimonials = [
  {
    quote: "More elegant than Calendly, more open than SavvyCal, Picktime works and it feels just right.",
    name: "James Jennings",
    role: "Marketing Manager",
    wide: true,
  },
  {
    quote: "",
    name: "Kent C. Dodds",
    role: "CEO of EpicWeb",
  },
  {
    quote: "",
    name: "Aria Minaei",
    role: "CEO, Theatre.JS",
  },
];

const Testimonials = () => (
  <section id="customers" className="py-20 md:py-28">
    <div className="container">
      <div className="grid md:grid-cols-3 gap-10 items-start mb-12">
        <div className="md:col-span-2">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight max-w-md leading-[1.1]">
            See why our users<br />loves Picktime?
          </h2>
        </div>
        <p className="text-muted-foreground text-sm leading-relaxed md:pt-2">
          Our users are our best ambassadors. Discover why we're the top choice for scheduling meetings.
        </p>
      </div>

      <div className="grid md:grid-cols-4 gap-5">
        {/* Wide quote card */}
        <figure className="md:col-span-2 relative rounded-3xl p-8 border border-border/50 bg-card overflow-hidden min-h-[280px] flex flex-col">
          <div
            className="absolute inset-0 opacity-30 pointer-events-none"
            style={{
              backgroundImage: "radial-gradient(circle, hsl(220 20% 80%) 1px, transparent 1px)",
              backgroundSize: "16px 16px",
            }}
          />
          <blockquote className="relative text-2xl md:text-[26px] font-semibold leading-snug">
            "{testimonials[0].quote}"
          </blockquote>
          <figcaption className="relative mt-auto pt-8 flex items-center gap-3">
            <div className="h-11 w-11 rounded-full bg-gradient-to-br from-amber-200 to-orange-400" />
            <div>
              <div className="text-sm font-semibold">{testimonials[0].name}</div>
              <div className="text-xs text-muted-foreground">{testimonials[0].role}</div>
            </div>
          </figcaption>
        </figure>

        {/* Two avatar cards */}
        {testimonials.slice(1).map((t, i) => (
          <figure key={t.name} className="relative rounded-3xl p-8 border border-border/50 bg-card overflow-hidden min-h-[280px] flex flex-col">
            <div
              className="absolute inset-0 opacity-30 pointer-events-none"
              style={{
                backgroundImage: "radial-gradient(circle, hsl(220 20% 80%) 1px, transparent 1px)",
                backgroundSize: "16px 16px",
              }}
            />
            <div className={`relative h-16 w-16 rounded-full ${i === 0 ? "bg-gradient-to-br from-emerald-200 to-emerald-500" : "bg-gradient-to-br from-stone-300 to-stone-600"}`} />
            <figcaption className="relative mt-auto pt-8">
              <div className="text-sm font-semibold">{t.name}</div>
              <div className="text-xs text-muted-foreground">{t.role}</div>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;
