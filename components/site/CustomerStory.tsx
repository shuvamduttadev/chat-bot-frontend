import { Clock, ArrowRight } from "lucide-react";

const CustomerStory = () => {
  return (
    <section className="container py-20">
      <div className="grid md:grid-cols-3 gap-5">
        {/* Stat card with mesh gradient */}
        <div className="relative rounded-2xl border border-border overflow-hidden p-8 min-h-[260px] flex flex-col justify-end">
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 30% 20%, hsl(48 100% 80%) 0%, transparent 50%), radial-gradient(circle at 80% 60%, hsl(220 100% 65%) 0%, transparent 55%), radial-gradient(circle at 20% 90%, hsl(340 90% 85%) 0%, transparent 50%), hsl(220 30% 96%)",
            }}
          />
          <div className="relative">
            <p className="text-6xl font-bold">2x</p>
            <p className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground">
              <Clock className="h-4 w-4" />
              Time saved
            </p>
          </div>
        </div>

        {/* Testimonial */}
        <div className="md:col-span-2 rounded-2xl border border-border bg-card p-8 md:p-10 flex flex-col">
          <p className="text-xs font-bold tracking-wider">INTEGRAL PIANOS</p>
          <p className="mt-6 text-2xl md:text-3xl font-semibold leading-snug max-w-xl">
            "Before I had to break away ten minutes answering questions, now that has changed a lot."
          </p>
          <div className="mt-auto pt-8 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-11 w-11 rounded-full bg-gradient-to-br from-amber-200 to-orange-500" />
              <div>
                <p className="text-sm font-semibold">Michael Chudner</p>
                <p className="text-xs text-muted-foreground">Founder at Integral Pianos</p>
              </div>
            </div>
            <a href="#" className="text-sm font-semibold inline-flex items-center gap-1.5 hover:underline">
              Customer story <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CustomerStory;
