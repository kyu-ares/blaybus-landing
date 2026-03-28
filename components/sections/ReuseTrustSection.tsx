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

      <motion.div
        variants={fadeUp}
        className="mx-auto mt-10 max-w-3xl overflow-hidden rounded-2xl border border-gray-200 bg-white"
      >
        {/* Table Header */}
        <div className="grid grid-cols-3 gap-4 border-b border-gray-100 bg-gray-50 px-6 py-3">
          <span className="text-sm font-semibold text-gray-600">기관명</span>
          <span className="text-sm font-semibold text-gray-600 text-center">
            운영 프로그램
          </span>
          <span className="text-sm font-semibold text-gray-600 text-right">
            사용 기간
          </span>
        </div>

        {/* Table Rows */}
        {reuseTrust.items.map((item, i) => (
          <div
            key={i}
            className="grid grid-cols-3 gap-4 border-b border-gray-50 px-6 py-4 last:border-0 hover:bg-gray-50/50 transition-colors"
          >
            <span className="text-sm font-medium text-gray-900">
              {item.org}
            </span>
            <span className="text-sm text-center font-semibold text-primary-600">
              {item.programs}개
            </span>
            <span className="text-sm text-right text-gray-600">
              {item.duration}
            </span>
          </div>
        ))}
      </motion.div>
    </SectionWrapper>
  );
}
