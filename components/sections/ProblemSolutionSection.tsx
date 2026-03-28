"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { fadeUp } from "@/lib/animations";
import { problemSolutions } from "@/lib/constants";
import SectionWrapper from "@/components/ui/SectionWrapper";
import {
  FileText,
  ClipboardCheck,
  Trophy,
  Users,
  Heart,
  MessageSquare,
  GraduationCap,
  BarChart3,
  CheckCircle2,
  X,
  ArrowRight,
  ChevronDown,
  type LucideIcon,
} from "lucide-react";

const icons: LucideIcon[] = [
  FileText,
  ClipboardCheck,
  Trophy,
  Users,
  Heart,
  MessageSquare,
  GraduationCap,
  BarChart3,
];

export default function ProblemSolutionSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <SectionWrapper id="pain-points" background="gray">
      {/* Empathy Header */}
      <motion.div variants={fadeUp} className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
          혹시 이런 문제, 겪고 계신가요?
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-500">
          카드를 눌러 블레이버스가 어떻게 해결하는지 확인하세요
        </p>
      </motion.div>

      {/* Card Grid */}
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {problemSolutions.items.map((item, i) => {
          const Icon = icons[i];
          const isOpen = openIndex === i;

          return (
            <motion.div
              key={item.number}
              variants={fadeUp}
              layout
              className="group"
            >
              {/* Problem Card */}
              <div
                onClick={() => setOpenIndex(isOpen ? null : i)}
                className={`relative cursor-pointer overflow-hidden rounded-2xl border p-5 transition-all duration-200 ${
                  isOpen
                    ? "border-primary-300 bg-white shadow-lg ring-1 ring-primary-100"
                    : "border-gray-200 bg-white shadow-sm hover:border-primary-200 hover:shadow-md hover:-translate-y-0.5"
                }`}
              >
                {/* Top row: icon + number */}
                <div className="flex items-center justify-between mb-3">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-xl transition-colors ${
                      isOpen
                        ? "bg-primary-100"
                        : "bg-red-50 group-hover:bg-red-100"
                    }`}
                  >
                    {isOpen ? (
                      <Icon className="h-5 w-5 text-primary-600" />
                    ) : (
                      <X className="h-5 w-5 text-red-400" />
                    )}
                  </div>
                  <span
                    className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${
                      isOpen
                        ? "bg-primary-100 text-primary-600"
                        : "bg-gray-100 text-gray-400"
                    }`}
                  >
                    {item.number}
                  </span>
                </div>

                {/* Problem title */}
                <h3 className="text-[15px] font-bold leading-snug text-gray-900 mb-2">
                  {item.problem.title}
                </h3>

                {/* Quote */}
                <p className="text-xs leading-relaxed text-gray-400 line-clamp-2">
                  &ldquo;{item.problem.quote}&rdquo;
                </p>

                {/* Expand hint */}
                <div
                  className={`mt-3 flex items-center gap-1 text-xs font-semibold transition-colors ${
                    isOpen ? "text-primary-600" : "text-gray-300 group-hover:text-primary-500"
                  }`}
                >
                  <span>{isOpen ? "접기" : "해결책 보기"}</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </div>
              </div>

              {/* Inline Solution Panel */}
              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className="overflow-hidden"
                  >
                    <div className="mt-2 rounded-2xl bg-gradient-to-br from-primary-50 to-blue-50 border border-primary-100 p-5">
                      <div className="flex items-center gap-2 mb-3">
                        <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-primary-600">
                          <ArrowRight className="h-3.5 w-3.5 text-white" />
                        </div>
                        <span className="text-xs font-bold text-primary-700 uppercase tracking-wide">
                          블레이버스의 해결
                        </span>
                      </div>
                      <ul className="space-y-2.5">
                        {item.solutions.map((sol, j) => (
                          <motion.li
                            key={j}
                            initial={{ opacity: 0, x: -8 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: j * 0.05 }}
                            className="flex items-start gap-2"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary-500" />
                            <span className="text-sm text-gray-700 leading-relaxed">
                              {sol}
                            </span>
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>

      {/* Bottom CTA */}
      <motion.div variants={fadeUp} className="mt-10 text-center">
        <p className="text-sm text-gray-400">
          8가지 문제를 모두 하나의 플랫폼에서 해결합니다
        </p>
      </motion.div>
    </SectionWrapper>
  );
}
