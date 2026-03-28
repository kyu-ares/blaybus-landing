"use client";

import { motion } from "framer-motion";
import { fadeUp } from "@/lib/animations";
import { caseStudies } from "@/lib/constants";
import SectionWrapper from "@/components/ui/SectionWrapper";
import { Building2 } from "lucide-react";

export default function CaseStudiesSection() {
  return (
    <SectionWrapper id="cases">
      <motion.div variants={fadeUp} className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
          {caseStudies.headline}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-500">
          {caseStudies.subheadline}
        </p>
      </motion.div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2">
        {caseStudies.items.map((item, i) => (
          <motion.div
            key={i}
            variants={fadeUp}
            className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-100">
                <Building2 className="h-5 w-5 text-primary-600" />
              </div>
              <div>
                <p className="font-bold text-gray-900">{item.org}</p>
                <p className="text-sm text-gray-500">{item.program}</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-4">
              {item.stats.map((stat, j) => (
                <div key={j} className="flex-1 min-w-[80px]">
                  <p className="text-2xl font-bold text-primary-600">
                    {stat.value}
                  </p>
                  <p className="text-xs text-gray-500">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
