import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  {
    q: "Do I need an account to use Slottr?",
    a: "Yes. Creating an account is free and gives you access to all the essential scheduling tools, calendar integrations, and reminder automations.",
  },
  { q: "Where can I download the latest version of Slottr?", a: "Slottr runs entirely in the browser. Native iOS and Android apps are available on the App Store and Google Play." },
  { q: "How do I upgrade my subscription plan?", a: "Visit your account settings and choose the plan that suits you. Upgrades take effect immediately and prorate your billing." },
  { q: "How do I share my screen?", a: "Slottr integrates with Zoom, Google Meet, and Microsoft Teams — screen sharing is handled by your meeting provider of choice." },
  { q: "Can I cancel anytime?", a: "Absolutely. You can cancel your subscription at any time directly from your billing settings. No questions asked." },
];

const FAQ = () => (
  <section className="py-20 md:py-28">
    <div className="container max-w-3xl">
      <h2 className="text-3xl md:text-5xl font-bold text-center">Frequently asked questions</h2>
      <p className="mt-4 text-center text-muted-foreground">
        Find answers about scheduling, pricing, updates, and support.
      </p>
      <div className="mt-12 bg-card rounded-3xl border border-border/50 shadow-soft p-2">
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((f, i) => (
            <AccordionItem key={i} value={`item-${i}`} className="px-6 border-border/50 last:border-0">
              <AccordionTrigger className="text-left text-base font-medium hover:no-underline">{f.q}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  </section>
);

export default FAQ;
