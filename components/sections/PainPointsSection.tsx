"use client";

import { motion } from "framer-motion";
import { fadeUp } from "@/lib/animations";
import { painPoints } from "@/lib/constants";
import SectionWrapper from "@/components/ui/SectionWrapper";
import Card from "@/components/ui/Card";
import { AlertTriangle } from "lucide-react";

export default function PainPointsSection() {
  return (
    <SectionWrapper id="pain-points" background="gray">
      <motion.div variants={fadeUp} className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
          {painPoints.headline}
        </h2>
      </motion.div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {painPoints.items.map((item, i) => (
          <Card key={i} className="text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-50">
              <AlertTriangle className="h-6 w-6 text-red-400" />
            </div>
            <h3 className="mb-2 text-lg font-semibold text-gray-900">
              {item.title}
            </h3>
            <p className="text-sm leading-relaxed text-gray-500">
              {item.description}
            </p>
          </Card>
        ))}
      </div>
    </SectionWrapper>
  );
}
