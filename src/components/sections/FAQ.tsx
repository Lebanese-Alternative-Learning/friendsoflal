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
    a: "Your donation goes to FLAL. FLAL's board decides how funds are used in support of its charitable mission. This is mainly through grants to LAL for programs in Lebanon such as offline learning technology, free K–12 digital curriculum, teacher training, and community Learning Spaces. FLAL keeps its operating costs lean.",
  },
  {
    q: "Why give through FLAL instead of directly to LAL?",
    a: "FLAL is a U.S. nonprofit, so U.S. donors get a tax-deductible receipt and the assurance of U.S. compliance and reporting. Gifts to FLAL are not gifts to LAL. FLAL independently reviews and approves its grants, makes them under written agreements, and requires grantees to report on how funds are used. Donors may say they would like their gift used for LAL's work, and FLAL will consider that preference, but final decisions rest with FLAL's board.",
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
