"use client";

import { motion } from "framer-motion";
import { fadeUp } from "@/lib/animations";
import SectionWrapper from "@/components/ui/SectionWrapper";
import Image from "next/image";

/* ── 로고 데이터: name + 로고 이미지 경로 ── */
const clients = [
  { name: "신한은행", logo: "/logos/shinhan.png" },
  { name: "아모레퍼시픽", logo: "/logos/amorepacific.png" },
  { name: "현대이노션", logo: "/logos/innocean.png" },
  { name: "아산나눔재단", logo: "/logos/asan.png" },
  { name: "경희대학교", logo: "/logos/kyunghee.png" },
  { name: "이화여자대학교", logo: "/logos/ewha.png" },
  { name: "숭실대학교", logo: "/logos/soongsil.png" },
  { name: "서울과학기술대학교", logo: "/logos/seoultech.png" },
  { name: "충남대학교", logo: "/logos/chungnam.png" },
  { name: "홍익대학교", logo: "/logos/hongik.png" },
  { name: "세종대학교", logo: "/logos/sejong.png" },
  { name: "건국대학교", logo: "/logos/konkuk.png" },
  { name: "국민대학교", logo: "/logos/kookmin.png" },
  { name: "단국대학교", logo: "/logos/dankook.png" },
  { name: "동국대학교", logo: "/logos/dongguk.png" },
  { name: "상명대학교", logo: "/logos/sangmyung.png" },
  { name: "서강대학교", logo: "/logos/sogang.png" },
  { name: "서울여자대학교", logo: "/logos/swu.png" },
  { name: "서울시립대학교", logo: "/logos/uos.png" },
  { name: "성균관대학교", logo: "/logos/skku.png" },
  { name: "한양대학교", logo: "/logos/hanyang.png" },
  { name: "스파크랩", logo: "/logos/sparklabs.png" },
  { name: "소풍벤처스", logo: "/logos/sopoong.png" },
  { name: "크래프톤 정글", logo: "/logos/krafton.png" },
  { name: "ENACTUS KOREA", logo: "/logos/enactus.png" },
];

/* Row 1: 앞쪽 절반 / Row 2: 뒤쪽 절반 (역방향) */
const row1 = clients.slice(0, Math.ceil(clients.length / 2));
const row2 = clients.slice(Math.ceil(clients.length / 2));

function MarqueeRow({
  items,
  reverse = false,
  speed = 30,
}: {
  items: typeof clients;
  reverse?: boolean;
  speed?: number;
}) {
  const doubled = [...items, ...items];

  return (
    <div className="relative overflow-hidden">
      {/* 양쪽 페이드 그라디언트 */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-white to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-white to-transparent" />

      <div
        className="flex gap-6"
        style={{
          animation: `${reverse ? "marquee-reverse" : "marquee"} ${speed}s linear infinite`,
        }}
      >
        {doubled.map((client, i) => (
          <div
            key={`${client.name}-${i}`}
            className="flex h-16 min-w-[180px] items-center gap-3 rounded-xl border border-gray-100 bg-white px-5 shadow-sm transition-shadow hover:shadow-md"
          >
            <Image
              src={client.logo}
              alt={client.name}
              width={32}
              height={32}
              className="h-8 w-8 shrink-0 rounded-md object-contain"
              unoptimized
            />
            <span className="whitespace-nowrap text-sm font-semibold text-gray-700">
              {client.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function LogoMarqueeSection() {
  return (
    <SectionWrapper background="white" className="overflow-hidden">
      <motion.div variants={fadeUp} className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
          67개 기관이 블레이버스를 선택했습니다
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-gray-500">
          대기업부터 대학교, 공공기관, 스타트업까지 — 다양한 조직이 신뢰합니다
        </p>
      </motion.div>

      <div className="mt-12 space-y-6">
        <MarqueeRow items={row1} speed={35} />
        <MarqueeRow items={row2} reverse speed={40} />
      </div>
    </SectionWrapper>
  );
}
