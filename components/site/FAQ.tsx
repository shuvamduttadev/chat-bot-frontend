import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const faqs = [
  { q: "What can I use Beside AI for?", a: "Use it to help visitors find answers about your products, documentation, and common support questions." },
  { q: "What information can I add?", a: "You can add website links, files, and written content to give your assistant useful context." },
  { q: "Can I change how my assistant looks?", a: "Yes. The workspace includes appearance options so the assistant can fit your brand." },
  { q: "Can I review conversations?", a: "Yes. Conversation history helps you see what visitors ask and identify content to improve." },
  { q: "How do I create an account?", a: "Sign up with an email and password, or continue with Google. Google sign-in requires the site owner to configure Google OAuth credentials." },
]

export default function FAQ() {
  return (
    <section id="faq" className="scroll-mt-20 border-t border-border bg-[#f7f8fa] px-5 py-24 dark:bg-[#0c0e12] sm:px-8 md:py-32">
      <div className="mx-auto max-w-3xl">
        <div className="text-center"><p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400">Questions & answers</p><h2 className="mt-4 text-3xl font-semibold tracking-[-0.035em] sm:text-5xl">Frequently asked questions.</h2><p className="mt-4 text-sm leading-7 text-muted-foreground">A few useful things to know before you begin.</p></div>
        <Accordion type="single" collapsible className="mt-12 rounded-[24px] border border-border bg-card px-5 sm:px-7">
          {faqs.map((faq, index) => <AccordionItem key={faq.q} value={`faq-${index}`} className="last:border-0"><AccordionTrigger className="py-5 text-left text-sm font-semibold hover:no-underline sm:text-base">{faq.q}</AccordionTrigger><AccordionContent className="pb-5 text-sm leading-7 text-muted-foreground">{faq.a}</AccordionContent></AccordionItem>)}
        </Accordion>
      </div>
    </section>
  )
}
