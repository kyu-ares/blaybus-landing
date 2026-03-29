import HeroSection from "@/components/sections/HeroSection";
import SolutionOverviewSection from "@/components/sections/SolutionOverviewSection";
import ProblemSolutionSection from "@/components/sections/ProblemSolutionSection";
import FeaturesSection from "@/components/sections/FeaturesSection";
import CaseStudiesSection from "@/components/sections/CaseStudiesSection";
import ComparisonSection from "@/components/sections/ComparisonSection";
import SocialProofSection from "@/components/sections/SocialProofSection";
import ReuseTrustSection from "@/components/sections/ReuseTrustSection";
import CtaSection from "@/components/sections/CtaSection";
import FaqSection from "@/components/sections/FaqSection";
import LogoMarqueeSection from "@/components/sections/LogoMarqueeSection";
import FinalCtaSection from "@/components/sections/FinalCtaSection";

export default function Home() {
  return (
    <>
      {/* 1. 가치 제안 + 핵심 숫자 */}
      <HeroSection />
      {/* 1.5. 도입 기관 로고 마키 */}
      <LogoMarqueeSection />
      {/* 2. 문제 공감 + 해결 1:1 매칭 */}
      <ProblemSolutionSection />
      {/* 3. 솔루션 개요 (5단계 플로우) */}
      <SolutionOverviewSection />
      {/* 4. 8대 기능 + 검증 지표 */}
      <FeaturesSection />
      {/* 6. 실제 성과 사례 */}
      <CaseStudiesSection />
      {/* 7. Before/After 비교 */}
      <ComparisonSection />
      {/* 8. 전체 도입 현황 (숫자) */}
      <SocialProofSection />
      {/* 9. 재사용률 신뢰 */}
      <ReuseTrustSection />
      {/* 10. 중간 CTA */}
      <CtaSection />
      {/* 11. FAQ */}
      <FaqSection />
      {/* 12. 최종 CTA */}
      <FinalCtaSection />
    </>
  );
}
