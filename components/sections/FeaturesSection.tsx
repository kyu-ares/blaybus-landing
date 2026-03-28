"use client";

import { motion } from "framer-motion";
import { fadeUp } from "@/lib/animations";
import { features } from "@/lib/constants";
import SectionWrapper from "@/components/ui/SectionWrapper";
import Card from "@/components/ui/Card";
import { Check, TrendingUp } from "lucide-react";

export default function FeaturesSection() {
  return (
    <SectionWrapper id="features" background="gray">
      <motion.div variants={fadeUp} className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
          {features.headline}
        </h2>
        <p className="mx-auto mt-3 text-lg text-gray-500">
          {features.subheadline}
        </p>
      </motion.div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {features.items.map((feature, i) => {
          const Icon = feature.icon;
          return (
            <Card
              key={i}
              className="group hover:-translate-y-1 transition-transform duration-200 flex flex-col"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary-100 text-primary-600 transition-colors group-hover:bg-primary-600 group-hover:text-white">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mb-1 text-lg font-bold text-gray-900">
                {feature.title}
              </h3>
              <p className="mb-4 text-sm text-gray-500">
                {feature.description}
              </p>
              <ul className="space-y-2 mb-4">
                {feature.bullets.map((bullet, j) => (
                  <li
                    key={j}
                    className="flex items-start gap-2 text-sm text-gray-600"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary-500" />
                    {bullet}
                  </li>
                ))}
              </ul>
              {/* Proof indicator */}
              <div className="mt-auto pt-4 border-t border-gray-100">
                <div className="flex items-start gap-2">
                  <TrendingUp className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary-400" />
                  <p className="text-xs text-primary-600 font-medium leading-relaxed">
                    {feature.proof}
                  </p>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
