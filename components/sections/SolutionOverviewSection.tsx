"use client";

import { motion } from "framer-motion";
import { fadeUp } from "@/lib/animations";
import { solution } from "@/lib/constants";
import SectionWrapper from "@/components/ui/SectionWrapper";
import { ArrowRight } from "lucide-react";

export default function SolutionOverviewSection() {
  return (
    <SectionWrapper>
      <motion.div variants={fadeUp} className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
          {solution.headline}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600 whitespace-pre-line">
          {solution.subheadline}
        </p>
      </motion.div>

      {/* Desktop: Horizontal flow */}
      <motion.div
        variants={fadeUp}
        className="mt-16 hidden items-center justify-center md:flex"
      >
        {solution.steps.map((step, i) => (
          <div key={step} className="flex items-center">
            <div className="flex flex-col items-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-600 text-lg font-bold text-white shadow-lg shadow-primary-600/25">
                {i + 1}
              </div>
              <span className="mt-3 text-sm font-semibold text-gray-700">
                {step}
              </span>
            </div>
            {i < solution.steps.length - 1 && (
              <ArrowRight className="mx-4 h-5 w-5 text-primary-300" />
            )}
          </div>
        ))}
      </motion.div>

      {/* Mobile: Vertical timeline */}
      <div className="mt-12 space-y-4 md:hidden">
        {solution.steps.map((step, i) => (
          <motion.div
            key={step}
            variants={fadeUp}
            className="flex items-center gap-4"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-600 text-sm font-bold text-white">
              {i + 1}
            </div>
            <span className="text-base font-semibold text-gray-700">
              {step}
            </span>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
