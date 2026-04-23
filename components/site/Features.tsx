import { Button } from "@/components/ui/button";

const Features = () => (
  <section id="features" className="py-20 md:py-28">
    <div className="container">
      <div className="text-center max-w-2xl mx-auto mb-14">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight">With us, scheduling is easy</h2>
        <p className="mt-4 text-muted-foreground">
          Effortless scheduling for individuals, powerful solutions for<br className="hidden md:block" />
          fast-growing modern companies.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        {/* Connect your calendar */}
        <Card bg="linear-gradient(160deg, hsl(215 90% 94%) 0%, hsl(220 60% 97%) 60%, hsl(0 0% 100%) 100%)">
          <CardHead title="Connect your calendar" desc="We'll handle all the cross-referencing, so you don't have to worry about double bookings." cta="See pricing" />
          <CalendarIllustration />
        </Card>

        {/* Notify automatically */}
        <Card bg="linear-gradient(160deg, hsl(260 70% 94%) 0%, hsl(280 60% 96%) 60%, hsl(0 0% 100%) 100%)">
          <CardHead title="Notify automatically" desc="Picktime automatically reminds your clients of upcoming bookings." cta="Get started" />
          <NotifyIllustration />
        </Card>

        {/* Choose how to meet */}
        <Card bg="linear-gradient(160deg, hsl(18 95% 94%) 0%, hsl(28 80% 96%) 60%, hsl(0 0% 100%) 100%)">
          <CardHead title="Choose how to meet" desc="It could be a video chat, phone call, or a walk in the park!" cta="Get started" />
          <MeetIllustration />
        </Card>

        {/* Set your availability */}
        <Card bg="linear-gradient(160deg, hsl(230 80% 92%) 0%, hsl(250 70% 95%) 60%, hsl(0 0% 100%) 100%)">
          <CardHead title="Set your availability" desc="Want to block off weekends? Set up any buffers? We make that easy." cta="See pricing" />
          <AvailabilityIllustration />
        </Card>
      </div>
    </div>
  </section>
);

const Card = ({ children, bg }: { children: React.ReactNode; bg: string }) => (
  <div
    className="relative rounded-3xl p-8 md:p-10 overflow-hidden border border-border/40 min-h-[420px] flex flex-col"
    style={{ background: bg }}
  >
    {/* dotted bg */}
    <div
      className="absolute inset-0 opacity-30 pointer-events-none"
      style={{
        backgroundImage: "radial-gradient(circle, hsl(220 20% 70%) 1px, transparent 1px)",
        backgroundSize: "16px 16px",
      }}
    />
    <div className="relative flex-1 flex flex-col">{children}</div>
  </div>
);

const CardHead = ({ title, desc, cta }: { title: string; desc: string; cta: string }) => (
  <div className="text-center max-w-sm mx-auto">
    <h3 className="text-xl md:text-2xl font-bold text-foreground">{title}</h3>
    <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
    <Button variant="outline" size="sm" className="mt-4 rounded-full bg-card shadow-soft border-border/60 h-9 px-5">
      {cta}
    </Button>
  </div>
);

/* ---------------- Illustrations ---------------- */

const CalendarIllustration = () => (
  <div className="relative flex-1 flex items-center justify-center mt-6">
    {/* concentric rings */}
    <div className="absolute h-48 w-48 rounded-full border border-border/60" />
    <div className="absolute h-72 w-72 rounded-full border border-border/40" />
    {/* center pill */}
    <div className="relative z-10 px-5 py-2 rounded-full bg-card shadow-soft text-sm font-semibold border border-border/40">
      Picktime
    </div>
    {/* orbiting icons */}
    <div className="absolute top-2 left-1/2 -translate-x-1/2 h-10 w-10 rounded-xl bg-card shadow-soft border border-border/40 flex items-center justify-center text-sm">
      📅
    </div>
    <div className="absolute left-2 top-1/2 -translate-y-1/2 h-10 w-10 rounded-xl bg-card shadow-soft border border-border/40 flex items-center justify-center text-blue-600 font-bold">
      O
    </div>
    <div className="absolute right-2 top-1/2 -translate-y-1/2 h-10 w-10 rounded-xl bg-card shadow-soft border border-border/40 flex items-center justify-center text-sm">
      🗓️
    </div>
  </div>
);

const NotifyIllustration = () => (
  <div className="relative flex-1 mt-6">
    <div className="absolute right-4 top-2 h-9 w-9 rounded-xl bg-card shadow-soft border border-border/40 flex items-center justify-center">
      🔔<span className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-red-500" />
    </div>
    <div className="absolute left-2 top-6 h-9 w-9 rounded-xl bg-card shadow-soft border border-border/40 flex items-center justify-center">
      🕐
    </div>
    <div className="absolute left-10 top-12 right-6 rounded-xl bg-card shadow-soft border border-border/40 px-4 py-2.5 rotate-[-6deg]">
      <p className="text-xs font-semibold">Reminder</p>
      <p className="text-[11px] text-muted-foreground">You have a meeting with Linkon at 10:00AM</p>
    </div>
    <div className="absolute left-6 top-24 right-2 rounded-xl bg-card shadow-soft border border-border/40 px-4 py-2.5 rotate-[-3deg]">
      <p className="text-xs font-semibold">Reminder</p>
      <p className="text-[11px] text-muted-foreground">You have a meeting wi...</p>
    </div>
    <p className="absolute bottom-2 left-0 right-0 text-center text-[11px] text-muted-foreground">
      You have a meeting with Linkon at 10:00AM
    </p>
  </div>
);

const MeetIllustration = () => (
  <div className="relative flex-1 mt-6 flex items-end justify-center">
    <div className="absolute left-8 top-4 h-12 w-12 rounded-full bg-card shadow-soft border border-border/40 flex items-center justify-center text-lg">
      👤
    </div>
    <div className="absolute right-8 top-4 h-12 w-12 rounded-full bg-card shadow-soft border border-border/40 flex items-center justify-center text-lg">
      👤
    </div>
    {/* center dotted line */}
    <div className="absolute left-1/2 top-4 bottom-12 w-px border-l border-dashed border-border" />
    {/* control bar */}
    <div className="relative flex gap-2 px-2 py-2 rounded-2xl bg-card shadow-soft border border-border/40">
      <span className="h-8 w-8 rounded-lg bg-rose-100 flex items-center justify-center text-sm">🎥</span>
      <span className="h-8 w-8 rounded-lg bg-rose-100 flex items-center justify-center text-sm">🎙️</span>
      <span className="h-8 w-8 rounded-lg bg-rose-100 flex items-center justify-center text-sm">📞</span>
    </div>
  </div>
);

const AvailabilityIllustration = () => (
  <div className="relative flex-1 mt-6">
    <div className="absolute left-6 top-4 right-6 flex items-center gap-2 rounded-full bg-card shadow-soft border border-border/40 px-3 py-1.5 rotate-[-4deg]">
      <span className="h-4 w-7 rounded-full bg-muted relative"><span className="absolute left-0.5 top-0.5 h-3 w-3 rounded-full bg-card border" /></span>
      <span className="text-xs font-medium">8:30</span>
      <span className="text-muted-foreground">—</span>
      <span className="text-xs text-muted-foreground">5:00 pm</span>
    </div>
    <div className="absolute left-12 top-12 right-2 flex items-center gap-2 rounded-full bg-foreground text-background shadow-soft px-3 py-1.5 rotate-[3deg]">
      <span className="h-4 w-7 rounded-full bg-blue-500 relative"><span className="absolute right-0.5 top-0.5 h-3 w-3 rounded-full bg-white" /></span>
      <span className="text-xs font-semibold">9:00 am</span>
      <span>—</span>
      <span className="text-xs">6:00 am</span>
    </div>
    <div className="absolute left-4 top-24 right-10 flex items-center gap-2 rounded-full bg-card shadow-soft border border-border/40 px-3 py-1.5">
      <span className="h-4 w-7 rounded-full bg-muted relative"><span className="absolute left-0.5 top-0.5 h-3 w-3 rounded-full bg-card border" /></span>
      <span className="text-xs font-medium">10:00 am</span>
      <span className="text-muted-foreground">—</span>
      <span className="text-xs text-muted-foreground">7:00 am</span>
    </div>
  </div>
);

export default Features;
