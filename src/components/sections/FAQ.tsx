import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useSiteData } from "@/context/SiteDataContext";
import { resolveFAQ, resolve } from "@/utils/dataLoader";

const defaultFaqs = [
  {
    q: "Are donations to FLAL tax-deductible?",
    a: "Yes. Friends of Lebanese Alternative Learning is a registered U.S. 501(c)(3) nonprofit (EIN 99-3511136). Donations from U.S. taxpayers are tax-deductible to the extent allowed by law. Contributions are made to FLAL, and FLAL has full discretion and control over how they are used. You'll receive a receipt from FLAL for your records.",
  },
  {
    q: "Where do my donations actually go?",
    a: "Donations to FLAL fund grants that support LAL's programs on the ground in Lebanon, including offline learning technology, free K–12 digital curriculum, teacher training, and community Learning Spaces. FLAL keeps operating costs lean so as much as possible goes toward this work.",
  },
  {
    q: "Why give through FLAL instead of directly to LAL?",
    a: "FLAL lets U.S. donors support LAL's work with the confidence, compliance, and tax benefits of an American nonprofit. We handle U.S. reporting, donor stewardship, and grantmaking, so you get a tax-deductible receipt and LAL gets the resources it needs.",
  },
];

const FAQ = () => {
  const data = useSiteData();

  return (
    <section id="faq" className="bg-background section-padding scroll-mt-20">
      <div className="container-narrow">
        <div className="max-w-2xl mx-auto text-center">
          <p className="eyebrow">{resolve(data, "faq-eyebrow", "FAQ")}</p>
          <h2 className="mt-4 text-3xl md:text-5xl font-extrabold text-brand-grey leading-tight">
            {resolve(data, "faq-heading", "Questions, Answered.")}
          </h2>
        </div>

        <div className="mt-12 max-w-2xl mx-auto">
          <Accordion type="single" collapsible className="w-full">
            {defaultFaqs.map((f, i) => {
              const { q, a } = resolveFAQ(data, i, f.q, f.a);
              return (
                <AccordionItem key={i} value={`item-${i}`} className="border-b border-border">
                  <AccordionTrigger className="text-left text-base md:text-lg font-bold text-brand-grey hover:text-brand-magenta hover:no-underline">
                    {q}
                  </AccordionTrigger>
                  <AccordionContent className="text-base text-brand-grey/85 leading-relaxed">
                    {a}
                  </AccordionContent>
                </AccordionItem>
              );
            })}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
