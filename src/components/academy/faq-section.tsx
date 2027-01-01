import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export interface FAQItem {
  question: string;
  answer: string;
}

interface FAQSectionProps {
  items: FAQItem[];
}

export default function FAQSection({
  items,
}: FAQSectionProps) {
  const validItems = items.filter(
    (item) =>
      item.question.trim() && item.answer.trim()
  );

  if (validItems.length === 0) return null;

  return (
    <section
      id="faq"
      className="scroll-mt-20 bg-background"
    >
      <div
        className="mx-auto max-w-[1440px] px-5 py-16
        md:px-8 md:py-24 lg:px-12"
      >
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="space-y-5">
            <p
              className="text-xs font-semibold uppercase
              tracking-[0.2em] text-foreground"
            >
              FAQs
            </p>

            <h2
              className="max-w-md text-4xl font-bold
              tracking-tight text-foreground md:text-5xl"
            >
              Frequently asked questions
            </h2>
          </div>

          <Accordion
            type="single"
            collapsible
            className="w-full"
          >
            {validItems.map((item, index) => (
              <AccordionItem
                key={`${item.question}-${index}`}
                value={`faq-${index}`}
                className="border-border"
              >
                <AccordionTrigger
                  className="py-6 text-left text-base
                  font-semibold text-foreground
                  hover:no-underline hover:text-foreground"
                >
                  {item.question}
                </AccordionTrigger>

                <AccordionContent
                  className="whitespace-pre-line pb-6
                  text-base leading-7 text-muted-foreground"
                >
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}