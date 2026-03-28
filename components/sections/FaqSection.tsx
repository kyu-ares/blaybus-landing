"use client";

import { motion } from "framer-motion";
import { fadeUp } from "@/lib/animations";
import { faq } from "@/lib/constants";
import SectionWrapper from "@/components/ui/SectionWrapper";
import { AccordionItem } from "@/components/ui/Accordion";

export default function FaqSection() {
  return (
    <SectionWrapper id="faq">
      <motion.div variants={fadeUp} className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
          {faq.headline}
        </h2>
      </motion.div>

      <motion.div variants={fadeUp} className="mx-auto mt-12 max-w-3xl">
        {faq.items.map((item, i) => (
          <AccordionItem
            key={i}
            question={item.question}
            answer={item.answer}
          />
        ))}
      </motion.div>
    </SectionWrapper>
  );
}
