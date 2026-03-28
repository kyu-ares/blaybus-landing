"use client";

import { motion } from "framer-motion";
import { fadeUp } from "@/lib/animations";
import SectionWrapper from "@/components/ui/SectionWrapper";
import {
  Building2,
  GraduationCap,
  Landmark,
  TrendingUp,
  Rocket,
  Users,
  Trophy,
  Briefcase,
  BookOpen,
  Megaphone,
} from "lucide-react";

/* ── 핵심 규모 지표 ── */
const keyStats = [
  { value: "10,219", label: "누적 가입 유저", suffix: "명" },
  { value: "67", label: "클라이언트 조직", suffix: "개" },
  { value: "490", label: "전체 프로그램", suffix: "개" },
  { value: "8,068", label: "누적 지원서", suffix: "건" },
];

/* ── 운영 임팩트 지표 ── */
const impactStats = [
  { value: "3,397", label: "전체 프로젝트", suffix: "개" },
  { value: "7,575", label: "프로젝트 참여 멤버", suffix: "명" },
  { value: "5,777", label: "전체 미팅", suffix: "건" },
  { value: "650", label: "멘토링 매칭", suffix: "건" },
];

/* ── 성과 지표 ── */
const performanceStats = [
  { value: "65.9", label: "지원 합격률", suffix: "%" },
  { value: "48.8", label: "활동당 평균 지원자", suffix: "명" },
  { value: "217,000", label: "자동 발송 이메일", suffix: "건" },
  { value: "51", label: "도입 기관 재사용률", suffix: "%" },
];

/* ── 유스케이스별 임팩트 ── */
const useCases = [
  {
    icon: Trophy,
    title: "공모전 / 경진대회",
    stats: ["활동당 평균 지원자 48.8명", "지원서 답변 83,959건", "합격률 65.9%"],
  },
  {
    icon: Briefcase,
    title: "스타트업 / 부트캠프",
    stats: ["산출물 5,370건 수집", "미팅 5,777건 진행", "AI 주간 리포트 자동 생성"],
  },
  {
    icon: BookOpen,
    title: "대학 / 교육기관",
    stats: ["재참여 유저 762명", "커뮤니티 채널 393개", "LMS 진도 자동 추적"],
  },
  {
    icon: Megaphone,
    title: "대기업 / 브랜드",
    stats: ["누적 1만+ 유저 유입", "월 최대 1,392명 신규 가입", "엔터프라이즈급 보안"],
  },
];

/* ── 도입 기관 카테고리 ── */
const clientGroups = [
  {
    icon: Building2,
    label: "대기업 / 금융",
    clients: ["신한은행", "아모레퍼시픽", "현대이노션"],
  },
  {
    icon: GraduationCap,
    label: "대학교",
    clients: [
      "경희대학교 캠퍼스타운",
      "이화여자대학교",
      "숭실대학교",
      "서울과학기술대학교",
      "충남대학교",
      "홍익대학교",
      "세종대학교",
      "건국대학교",
      "국민대학교",
      "단국대학교",
      "동국대학교",
      "상명대학교",
      "서강대학교",
      "서울여자대학교",
      "서울시립대학교",
      "성균관대학교",
      "한양대학교",
    ],
  },
  {
    icon: Landmark,
    label: "재단 / 공공기관",
    clients: [
      "아산나눔재단",
      "강동구 청년해냄센터",
      "ENACTUS KOREA",
      "사단법인 MOVE",
      "카운트온",
    ],
  },
  {
    icon: TrendingUp,
    label: "VC / 투자사",
    clients: ["스파크랩", "소풍벤처스", "마크앤컴퍼니"],
  },
  {
    icon: Rocket,
    label: "스타트업 / IT 기업",
    clients: [
      "두핸즈",
      "일릭서",
      "케이타운포유",
      "위너스랩",
      "오아시스비즈니스",
      "프리미엄 랩스",
      "루트에너지",
      "크래프톤 정글",
    ],
  },
  {
    icon: Users,
    label: "대학 동아리 / 연합",
    clients: [
      "인액터스 서울여대",
      "인액터스 서울시립대",
      "인액터스 성균관대",
      "인액터스 한양대",
      "인액터스 동국대",
      "인액터스 서강대",
      "인액터스 세종대",
      "인액터스 건국대",
      "인액터스 국민대",
      "인액터스 상명대",
      "인액터스 충남대",
      "인액터스 홍익대",
      "인액터스 단국대",
      "인액터스 이화여대",
      "인액터스 숭실대",
      "인액터스 경희대",
      "멋쟁이사자처럼 서울과기대",
      "GDSC 서울과기대",
      "파이널랩",
      "블리딩엣지",
    ],
  },
];

export default function SocialProofSection() {
  return (
    <SectionWrapper background="gray">
      <motion.div variants={fadeUp} className="text-center">
        <p className="mb-2 text-sm font-semibold text-primary-600 uppercase tracking-wide">
          2026년 3월 기준 · 실시간 집계
        </p>
        <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
          숫자로 증명하는 블레이버스의 임팩트
        </h2>
        <p className="mt-3 text-gray-500">
          67개 조직, 490개 프로그램, 1만 명 이상의 유저가 블레이버스 위에서
          움직이고 있습니다
        </p>
      </motion.div>

      {/* Row 1: 핵심 규모 */}
      <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
        {keyStats.map((stat, i) => (
          <motion.div
            key={i}
            variants={fadeUp}
            className="rounded-2xl bg-white border border-gray-100 p-6 text-center shadow-sm"
          >
            <p className="text-3xl font-bold text-primary-600 md:text-4xl">
              {stat.value}
              <span className="text-lg text-primary-400">{stat.suffix}</span>
            </p>
            <p className="mt-2 text-sm text-gray-500">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Row 2: 운영 임팩트 */}
      <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
        {impactStats.map((stat, i) => (
          <motion.div
            key={i}
            variants={fadeUp}
            className="rounded-2xl bg-primary-50 border border-primary-100 p-6 text-center"
          >
            <p className="text-3xl font-bold text-primary-700 md:text-4xl">
              {stat.value}
              <span className="text-lg text-primary-400">{stat.suffix}</span>
            </p>
            <p className="mt-2 text-sm text-gray-500">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Row 3: 성과 지표 */}
      <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
        {performanceStats.map((stat, i) => (
          <motion.div
            key={i}
            variants={fadeUp}
            className="rounded-2xl bg-white border border-primary-200 p-6 text-center"
          >
            <p className="text-3xl font-bold text-primary-600 md:text-4xl">
              {stat.value}
              <span className="text-lg text-primary-400">{stat.suffix}</span>
            </p>
            <p className="mt-2 text-sm text-gray-500">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Use-case Impact Cards */}
      <motion.div variants={fadeUp} className="mt-14">
        <p className="mb-6 text-center text-sm font-semibold text-primary-600 tracking-wide">
          유형별 검증된 성과
        </p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {useCases.map((uc) => {
            const Icon = uc.icon;
            return (
              <motion.div
                key={uc.title}
                variants={fadeUp}
                className="rounded-2xl bg-white border border-gray-100 p-6 shadow-sm"
              >
                <div className="mb-3 flex items-center gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-50">
                    <Icon className="h-5 w-5 text-primary-600" />
                  </div>
                  <h3 className="text-sm font-bold text-gray-900">
                    {uc.title}
                  </h3>
                </div>
                <ul className="space-y-1.5">
                  {uc.stats.map((s) => (
                    <li
                      key={s}
                      className="flex items-start gap-1.5 text-sm text-gray-600"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary-400" />
                      {s}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Highlight: Major Clients */}
      <motion.div variants={fadeUp} className="mt-14 text-center">
        <p className="mb-6 text-sm font-semibold text-primary-600 tracking-wide">
          주요 도입 기관
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          {[
            "신한은행",
            "아모레퍼시픽",
            "현대이노션",
            "아산나눔재단",
            "경희대학교",
            "이화여자대학교",
            "숭실대학교",
            "서울과학기술대학교",
            "스파크랩",
          ].map((name) => (
            <span
              key={name}
              className="rounded-xl bg-white border border-gray-200 px-5 py-3 text-base font-semibold text-gray-800 shadow-sm"
            >
              {name}
            </span>
          ))}
        </div>
      </motion.div>

      {/* Full Client Grid by Category */}
      <motion.div
        variants={fadeUp}
        className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {clientGroups.map((group) => {
          const Icon = group.icon;
          return (
            <motion.div
              key={group.label}
              variants={fadeUp}
              className="rounded-2xl bg-white border border-gray-100 p-6 shadow-sm"
            >
              <div className="mb-3 flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-50">
                  <Icon className="h-4 w-4 text-primary-600" />
                </div>
                <h3 className="text-sm font-bold text-gray-900">
                  {group.label}
                </h3>
                <span className="ml-auto rounded-full bg-primary-50 px-2 py-0.5 text-xs font-medium text-primary-600">
                  {group.clients.length}개
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.clients.map((client) => (
                  <span
                    key={client}
                    className="rounded-full bg-gray-50 border border-gray-100 px-3 py-1 text-xs text-gray-600"
                  >
                    {client}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </SectionWrapper>
  );
}
