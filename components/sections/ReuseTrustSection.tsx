"use client";

import { motion } from "framer-motion";
import { fadeUp } from "@/lib/animations";
import { reuseTrust } from "@/lib/constants";
import SectionWrapper from "@/components/ui/SectionWrapper";
import { RefreshCw } from "lucide-react";

export default function ReuseTrustSection() {
  return (
    <SectionWrapper background="gray">
      <motion.div variants={fadeUp} className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
          {reuseTrust.headline}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-gray-500">
          {reuseTrust.subheadline}
        </p>
      </motion.div>

      <motion.div variants={fadeUp} className="mt-10 flex flex-wrap justify-center gap-4">
        <div className="inline-flex items-center gap-3 rounded-full bg-primary-50 border border-primary-200 px-6 py-3">
          <RefreshCw className="h-5 w-5 text-primary-600" />
          <span className="text-lg font-bold text-primary-700">재사용률 51%</span>
          <span className="text-sm text-gray-500">— 도입 기관 2곳 중 1곳이 반복 사용</span>
        </div>
        <div className="inline-flex items-center gap-3 rounded-full bg-primary-50 border border-primary-200 px-6 py-3">
          <span className="text-lg font-bold text-primary-700">최장 16개월</span>
          <span className="text-sm text-gray-500">— 경희대학교 캠퍼스타운 연속 사용</span>
        </div>
      </motion.div>

    </SectionWrapper>
  );
}
