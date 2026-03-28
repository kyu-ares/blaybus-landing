"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { cn } from "@/lib/cn";
import { cta } from "@/lib/constants";
import Button from "@/components/ui/Button";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm"
          : "bg-transparent"
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a href="#">
          <Image
            src="/images/logo.png"
            alt="blaybus"
            width={120}
            height={30}
            priority
          />
        </a>
        <nav className="hidden items-center gap-8 md:flex">
          <a href="#pain-points" className="text-sm font-medium text-gray-600 hover:text-primary-600 transition-colors">
            문제
          </a>
          <a href="#features" className="text-sm font-medium text-gray-600 hover:text-primary-600 transition-colors">
            기능
          </a>
          <a href="#comparison" className="text-sm font-medium text-gray-600 hover:text-primary-600 transition-colors">
            비교
          </a>
          <a href="#faq" className="text-sm font-medium text-gray-600 hover:text-primary-600 transition-colors">
            FAQ
          </a>
        </nav>
        <Button href={cta.kakaoLink} size="md">
          도입 문의하기
        </Button>
      </div>
    </header>
  );
}
