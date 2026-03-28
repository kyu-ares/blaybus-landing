"use client";

import { motion } from "framer-motion";
import { staggerContainer } from "@/lib/animations";
import { cn } from "@/lib/cn";

interface SectionWrapperProps {
  id?: string;
  className?: string;
  children: React.ReactNode;
  background?: "white" | "gray" | "blue";
}

export default function SectionWrapper({
  id,
  className,
  children,
  background = "white",
}: SectionWrapperProps) {
  const bgMap = {
    white: "bg-white",
    gray: "bg-gray-50",
    blue: "bg-gradient-to-br from-primary-600 to-primary-800 text-white",
  };

  return (
    <section id={id} className={cn(bgMap[background], "py-16 md:py-24", className)}>
      <motion.div
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {children}
      </motion.div>
    </section>
  );
}
