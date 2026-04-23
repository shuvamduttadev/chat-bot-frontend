import { Button } from "@/components/ui/button";
import { Users, Play, Star, Search, Plus, Phone, Upload, MessageCircle, Sun, Calendar as CalIcon, Inbox, Grid3x3, Contact, Settings } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-background">
      <div className="container pt-12 pb-20 md:pt-20 md:pb-28">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left: copy */}
          <div className="max-w-xl lg:pl-8">
            <div className="h-14 w-14 rounded-2xl border border-border bg-card flex items-center justify-center shadow-soft mb-8">
              <Users className="h-7 w-7 text-foreground" strokeWidth={2.25} />
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight">
              The modern<br />business carrier
            </h1>
            <p className="mt-6 text-2xl md:text-3xl">
              <span className="text-muted-foreground/60">for </span>
              <span className="bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent font-medium">individuals &amp; teams</span>
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button size="lg" className="rounded-full px-8 h-12 text-base">
                Try for Free
              </Button>
              <Button size="lg" variant="outline" className="rounded-full px-8 h-12 text-base border-border">
                Contact sales
              </Button>
            </div>
            <p className="mt-6 text-sm text-muted-foreground">
              Available on iOS, Android, macOS, Web.
            </p>

            <div className="mt-12 border-t border-dashed border-border pt-6">
              <p className="font-semibold text-foreground">
                Built for the real economy. Trusted by 20k+ businesses.
              </p>
              <div className="mt-2 flex items-center gap-3 text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <Star className="h-4 w-4 fill-foreground text-foreground" />
                  <span className="text-foreground font-medium">4.8 stars</span>
                </span>
                <span className="text-border">|</span>
                <span>7,400 reviews</span>
              </div>
            </div>
          </div>

          {/* Right: phone mockup card */}
          <div className="relative">
            <div className="relative rounded-[2.5rem] bg-gradient-to-b from-secondary/50 to-background border border-border/60 p-8 md:p-10 shadow-soft">
              <PhoneMockup />
              <div className="mt-8 flex items-center justify-between">
                <button className="flex items-center gap-3 text-sm font-medium">
                  <span className="h-9 w-9 rounded-full bg-secondary flex items-center justify-center">
                    <Play className="h-4 w-4 fill-foreground text-foreground ml-0.5" />
                  </span>
                  Watch demo
                </button>
                <span className="text-sm text-muted-foreground">1:24</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const PhoneMockup = () => {
  return (
    <div className="mx-auto w-full max-w-[280px]">
      <div className="relative rounded-[2.5rem] bg-card border-[10px] border-foreground shadow-elegant overflow-hidden aspect-[9/19]">
        {/* Status bar */}
        <div className="flex items-center justify-between px-6 pt-3 pb-1 text-[11px] font-semibold">
          <span>9:41</span>
          <div className="h-5 w-20 rounded-full bg-foreground" />
          <span className="text-[10px]">●●● 📶</span>
        </div>

        {/* Header */}
        <div className="px-4 pt-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-7 w-7 rounded-full bg-purple-500 flex items-center justify-center">
              <CalIcon className="h-3.5 w-3.5 text-white" />
            </div>
            <span className="font-semibold text-sm">Jeff's Cars</span>
          </div>
          <div className="h-7 w-7 rounded-full bg-foreground flex items-center justify-center">
            <Plus className="h-4 w-4 text-background" />
          </div>
        </div>

        {/* Search */}
        <div className="px-4 mt-3">
          <div className="flex items-center gap-2 rounded-full bg-secondary px-3 py-1.5">
            <Search className="h-3 w-3 text-muted-foreground" />
            <span className="text-[10px] text-muted-foreground">Search or Ask Beside</span>
          </div>
        </div>

        {/* Tabs */}
        <div className="px-4 mt-3 flex gap-1.5 overflow-hidden">
          {["All", "Unread", "Memo", "Archived", "Ask"].map((t, i) => (
            <span key={t} className={`text-[9px] px-2 py-0.5 rounded-full ${i === 0 ? "bg-secondary" : "border border-border"}`}>
              {t}
            </span>
          ))}
        </div>

        {/* List */}
        <div className="px-4 mt-3 space-y-2.5">
          <Row icon={<Phone className="h-3.5 w-3.5" />} title="(424) 655-2220" sub="Share with anyone" right={<Upload className="h-3 w-3" />} />
          <Row
            icon={<div className="h-7 w-7 rounded-full bg-gradient-to-br from-blue-500 via-orange-400 to-yellow-300" />}
            title="Ask Beside"
            sub="Ask your history anything"
            right={<MessageCircle className="h-3 w-3" />}
            iconBare
          />
          <Row
            icon={<div className="h-7 w-7 rounded-full bg-amber-400 flex items-center justify-center"><Sun className="h-4 w-4 text-white" /></div>}
            title="Today's Recap"
            sub="Scheduled for this evening"
            right={<Play className="h-3 w-3" />}
            iconBare
          />
          <Row icon={<Contact className="h-3.5 w-3.5" />} title="(424) 456-3545" sub="Design Meeting" right={<Phone className="h-3 w-3" />} />
        </div>

        {/* Bottom nav */}
        <div className="absolute bottom-0 inset-x-0 bg-card border-t border-border px-3 py-2 flex justify-between text-[8px] text-muted-foreground">
          {[
            { icon: <Inbox className="h-3.5 w-3.5" />, l: "Inbox" },
            { icon: <Phone className="h-3.5 w-3.5" />, l: "Calls" },
            { icon: <Grid3x3 className="h-3.5 w-3.5" />, l: "Dial" },
            { icon: <Contact className="h-3.5 w-3.5" />, l: "Contacts" },
            { icon: <Settings className="h-3.5 w-3.5" />, l: "Settings" },
          ].map((n) => (
            <div key={n.l} className="flex flex-col items-center gap-0.5">
              {n.icon}
              <span>{n.l}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const Row = ({ icon, title, sub, right, iconBare = false }: { icon: React.ReactNode; title: string; sub: string; right: React.ReactNode; iconBare?: boolean }) => (
  <div className="flex items-center gap-2.5">
    {iconBare ? icon : (
      <div className="h-7 w-7 rounded-full bg-secondary flex items-center justify-center text-foreground">
        {icon}
      </div>
    )}
    <div className="flex-1 min-w-0">
      <p className="text-[11px] font-semibold leading-tight truncate">{title}</p>
      <p className="text-[9px] text-muted-foreground truncate">{sub}</p>
    </div>
    <span className="text-muted-foreground">{right}</span>
  </div>
);

export default Hero;
