// import { Button } from "@/components/ui/button";
import { Calendar } from "lucide-react";

const cols = [
  { title: "Solutions", items: ["Individuals", "Teams", "Enterprise", "Developers"] },
  { title: "Use cases", items: ["Sales", "Recruiting", "Customer success", "Education"] },
  { title: "Resources", items: ["Blog", "Help center", "Guides", "Status"] },
  { title: "Company", items: ["About", "Careers", "Press", "Contact"] },
];

const Footer = () => (
  <footer className="border-t border-border bg-secondary/30">
    <div className="container py-16">
      {/* <div className="grid md:grid-cols-2 gap-10 items-center pb-12 border-b border-border">
        <div>
          <h3 className="text-3xl md:text-4xl font-bold">Smarter, simpler scheduling</h3>
          <p className="mt-3 text-muted-foreground">A fully customizable scheduling experience for individuals and teams.</p>
        </div>
        <div className="flex md:justify-end gap-3">
          <Button size="lg" variant="outline" className="rounded-full">Log in</Button>
          <Button size="lg" className="rounded-full">Sign up</Button>
        </div>
      </div> */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-8 py-12">
        <div className="col-span-2 md:col-span-1">
          <div className="flex items-center gap-2 font-semibold">
            <div className="h-8 w-8 rounded-lg gradient-blue flex items-center justify-center">
              <Calendar className="h-4 w-4 text-foreground" />
            </div>
            Slottr
          </div>
          <p className="mt-3 text-xs text-muted-foreground max-w-[200px]">
            Built for the new economy. Trusted by 20k+ businesses.
          </p>
        </div>
        {cols.map((c) => (
          <div key={c.title}>
            <div className="text-sm font-semibold mb-3">{c.title}</div>
            <ul className="space-y-2">
              {c.items.map((i) => (
                <li key={i}>
                  <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">{i}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between gap-4 text-xs text-muted-foreground">
        <div>© 2026 Slottr, Inc. All rights reserved.</div>
        <div className="flex gap-6">
          <a href="#" className="hover:text-foreground">Privacy</a>
          <a href="#" className="hover:text-foreground">Terms</a>
          <a href="#" className="hover:text-foreground">Cookies</a>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
