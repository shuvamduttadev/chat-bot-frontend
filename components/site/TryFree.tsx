import { Button } from "@/components/ui/button";
import { ListChecks, Grid3x3, Target, Monitor, Phone, MessageCircle, Calendar, ThumbsUp, Mic, Plus } from "lucide-react";
import { useState } from "react";

const features = [
  { icon: ListChecks, label: "Shared context" },
  { icon: Grid3x3, label: "Assign phone lines" },
  { icon: Target, label: "Train AI Receptionist" },
  { icon: Monitor, label: "Cross-platform" },
];

const TryFree = () => {
  const [active, setActive] = useState(0);
  return (
    <section className="container py-20">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Left */}
        <div className="max-w-lg">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Try Beside for free</h2>
          <p className="mt-5 text-muted-foreground leading-relaxed">
            A phone system for teams who move fast and close on calls.<br />
            Simple setup, works on the go, no wasted motion.
          </p>

          <ul className="mt-8 space-y-1">
            {features.map((f, i) => {
              const Icon = f.icon;
              const isActive = active === i;
              return (
                <li key={f.label}>
                  <button
                    onClick={() => setActive(i)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left border-l-2 transition-all ${
                      isActive
                        ? "border-foreground text-foreground"
                        : "border-transparent text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span className="text-sm font-medium">{f.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button size="lg" className="rounded-full px-8 h-12">Try for Free</Button>
            <Button size="lg" variant="outline" className="rounded-full px-8 h-12">Contact sales</Button>
          </div>
          <p className="mt-5 text-xs text-muted-foreground">Available on iOS, Android, macOS, Web.</p>
        </div>

        {/* Right: phone in blue card */}
        <div className="relative rounded-[2.5rem] p-10 md:p-14 overflow-hidden" style={{ background: "linear-gradient(180deg, hsl(210 100% 70%) 0%, hsl(215 90% 55%) 100%)" }}>
          <PhoneCallMockup />
          {/* Floating bubbles */}
          <div className="absolute top-20 left-6 h-14 w-14 rounded-full bg-card shadow-elegant border-4 border-card overflow-hidden">
            <div className="h-full w-full bg-gradient-to-br from-amber-200 to-orange-400" />
          </div>
          <div className="absolute top-44 right-8 h-14 w-14 rounded-full bg-card shadow-elegant border-4 border-card overflow-hidden">
            <div className="h-full w-full bg-gradient-to-br from-rose-200 to-pink-400" />
          </div>
          <div className="absolute bottom-32 right-6 h-14 w-14 rounded-full bg-pink-500 shadow-elegant flex items-center justify-center text-white font-bold text-sm border-4 border-card">
            JA
          </div>
        </div>
      </div>
    </section>
  );
};

const PhoneCallMockup = () => (
  <div className="mx-auto w-full max-w-[260px]">
    <div className="rounded-[2rem] bg-card border-[8px] border-foreground shadow-elegant overflow-hidden">
      {/* Status */}
      <div className="flex items-center justify-between px-5 pt-2 pb-1 text-[10px] font-semibold">
        <span>9:41</span>
        <div className="h-4 w-16 rounded-full bg-foreground" />
        <span className="text-[9px]">●●● 📶</span>
      </div>
      {/* Call header */}
      <div className="px-4 py-3 flex items-center justify-between border-b border-border">
        <div className="flex items-center gap-1 text-[10px]">
          <span className="h-5 w-5 rounded-md bg-secondary flex items-center justify-center text-[8px]">15</span>
        </div>
        <div className="flex items-center gap-1.5 bg-blue-50 rounded-full px-2.5 py-1">
          <Phone className="h-2.5 w-2.5 text-blue-600" />
          <span className="text-[10px] font-semibold">(424) 456-9494</span>
        </div>
        <Phone className="h-3 w-3" />
      </div>
      {/* Title */}
      <div className="px-4 py-3 flex items-center gap-2 border-b border-border">
        <div className="h-5 w-5 rounded bg-red-500 flex items-center justify-center text-white text-[8px] font-bold">15</div>
        <span className="text-[11px] font-semibold">Open House Visit</span>
      </div>
      {/* AI block */}
      <div className="px-4 py-3 space-y-2">
        <div className="flex items-center gap-1.5 text-[9px] text-blue-600 font-semibold">
          <span className="h-3 w-3 rounded-full bg-blue-600" />
          AI Receptionist
        </div>
        <p className="text-[10px] font-bold leading-tight">Justin Lee's Window<br />Tinting Inquiry</p>
        <p className="text-[8px] text-muted-foreground">Today at 9:39 PM</p>
        <p className="text-[9px] font-semibold mt-1">Reason for call</p>
        <div className="flex gap-1.5 items-start">
          <Phone className="h-2.5 w-2.5 mt-0.5 shrink-0" />
          <p className="text-[8px] text-muted-foreground leading-tight">Inquired about pricing for window tinting on his Lexus RX-350L SUV and schedule a service.</p>
        </div>
        <div className="flex gap-1.5 items-center">
          <Calendar className="h-2.5 w-2.5 shrink-0" />
          <p className="text-[8px] text-muted-foreground">Schedule service appointment.</p>
        </div>
        <button className="w-full mt-2 py-1.5 rounded-full bg-secondary text-[9px] font-semibold">Read Conversation</button>
        <p className="text-[7px] text-muted-foreground text-center">Only visible to you</p>
        <div className="flex justify-center gap-2 text-muted-foreground">
          <MessageCircle className="h-2.5 w-2.5" />
          <Mic className="h-2.5 w-2.5" />
          <ThumbsUp className="h-2.5 w-2.5" />
        </div>
      </div>
      {/* Input */}
      <div className="px-3 py-2 border-t border-border">
        <div className="flex items-center gap-1.5 rounded-full bg-secondary px-2 py-1">
          <span className="text-[9px] text-muted-foreground flex-1">Message (424) 456-9494</span>
        </div>
        <div className="flex items-center gap-1.5 mt-2 text-[8px]">
          <Plus className="h-3 w-3" />
          <span className="px-2 py-0.5 rounded-full bg-secondary">Ask</span>
          <span className="px-2 py-0.5 rounded-full bg-blue-100 text-blue-700">AI Receptionist</span>
          <span className="px-2 py-0.5 rounded-full bg-secondary">Saved R</span>
        </div>
      </div>
    </div>
  </div>
);

export default TryFree;
