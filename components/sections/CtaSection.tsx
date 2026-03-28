"use client";

import { motion } from "framer-motion";
import { fadeUp } from "@/lib/animations";
import { cta } from "@/lib/constants";
import SectionWrapper from "@/components/ui/SectionWrapper";
import Button from "@/components/ui/Button";
import { MessageCircle, Mail } from "lucide-react";

export default function CtaSection() {
  return (
    <SectionWrapper background="blue">
      <motion.div variants={fadeUp} className="text-center">
        <h2 className="text-3xl font-bold md:text-4xl">{cta.headline}</h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-primary-100">
          {cta.subheadline}
        </p>
      </motion.div>

      <motion.div
        variants={fadeUp}
        className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
      >
        <Button variant="white" size="lg" href={cta.kakaoLink}>
          <MessageCircle className="mr-2 h-5 w-5" />
          {cta.kakao}
        </Button>
        <Button
          variant="ghost"
          size="lg"
          href={cta.emailLink}
          className="text-white border-2 border-white/30 hover:bg-white/10"
        >
          <Mail className="mr-2 h-5 w-5" />
          {cta.email}
        </Button>
      </motion.div>
    </SectionWrapper>
  );
}
