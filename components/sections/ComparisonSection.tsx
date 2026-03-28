"use client";

import { motion } from "framer-motion";
import { fadeUp, slideFromLeft, slideFromRight } from "@/lib/animations";
import { comparison } from "@/lib/constants";
import SectionWrapper from "@/components/ui/SectionWrapper";
import { X, Check } from "lucide-react";

export default function ComparisonSection() {
  return (
    <SectionWrapper id="comparison">
      <motion.div variants={fadeUp} className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
          {comparison.headline}
        </h2>
      </motion.div>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {/* Before */}
        <motion.div
          variants={slideFromLeft}
          className="rounded-2xl border border-gray-200 bg-gray-50 p-8"
        >
          <div className="mb-6 inline-flex rounded-full bg-gray-200 px-4 py-1.5 text-sm font-semibold text-gray-600">
            {comparison.before.label}
          </div>
          <ul className="space-y-4">
            {comparison.before.items.map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-gray-500">
                <X className="mt-0.5 h-5 w-5 shrink-0 text-red-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* After */}
        <motion.div
          variants={slideFromRight}
          className="rounded-2xl border border-primary-200 bg-primary-50 p-8"
        >
          <div className="mb-6 inline-flex rounded-full bg-primary-600 px-4 py-1.5 text-sm font-semibold text-white">
            {comparison.after.label}
          </div>
          <ul className="space-y-4">
            {comparison.after.items.map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-gray-700">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary-600" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
