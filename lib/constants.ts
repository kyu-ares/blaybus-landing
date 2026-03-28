import {
  FileText,
  ClipboardCheck,
  Trophy,
  Users,
  Heart,
  MessageSquare,
  GraduationCap,
  BarChart3,
  type LucideIcon,
} from "lucide-react";

// ── Hero ──
export const hero = {
  headline: "공모전, 해커톤, 멘토링\n기획부터 시상까지, 하나의 플랫폼에서",
  subheadline:
    "모집 → 선발 → 운영 → 심사 → 시상\n프로그램 운영의 전 과정을 자동화하세요",
  ctaPrimary: "도입 문의하기",
  ctaSecondary: "기능 살펴보기",
  stats: [
    { value: "67", label: "클라이언트 조직", suffix: "개" },
    { value: "490", label: "운영 프로그램", suffix: "개" },
    { value: "10,219", label: "누적 유저", suffix: "명" },
    { value: "8,068", label: "누적 지원서", suffix: "건" },
  ],
};

// ── Pain Points ──
export const painPoints = {
  headline: "혹시 이런 문제, 겪고 계신가요?",
  items: [
    {
      title: "지원자 관리가 엑셀에 흩어져 있다",
      description:
        "지원서를 이메일·구글폼으로 받아 엑셀로 직접 정리하고 계신가요?",
    },
    {
      title: "심사 배정과 점수 취합이 매번 전쟁이다",
      description:
        "심사위원에게 파일을 따로 보내고, 채점 결과를 수작업으로 합산하고 계신가요?",
    },
    {
      title: "참가팀 활동 현황을 파악할 수 없다",
      description:
        "팀들이 뭘 하고 있는지, 진행이 잘 되고 있는지 알 수가 없으신가요?",
    },
    {
      title: "멘토 매칭과 세션 관리를 직접 한다",
      description:
        "멘토-멘티 매칭을 직접 배정하고, 세션 일정도 따로 관리하고 계신가요?",
    },
    {
      title: "공지·소통이 여기저기 분산되어 있다",
      description:
        "카카오톡·이메일·단체 채팅으로 소통이 흩어져 관리가 안 되시나요?",
    },
    {
      title: "강의 콘텐츠를 별도 플랫폼에서 운영한다",
      description:
        "유튜브 링크나 외부 LMS에 교육 콘텐츠를 따로 올리고 계신가요?",
    },
    {
      title: "프로그램 끝나면 성과 데이터가 사라진다",
      description:
        "지원자 수, 완주율 같은 지표를 나중에 확인할 수 없으신가요?",
    },
  ],
};

// ── Problem → Solution (8개 1:1 매칭) ──
export const problemSolutions = {
  headline: "8가지 문제, 하나의 플랫폼으로 해결합니다",
  subheadline:
    "프로그램 운영에서 반복되는 문제들을 블레이버스가 어떻게 해결하는지 확인하세요",
  items: [
    {
      number: 1,
      problem: {
        title: "참가자 모집과 지원 관리가 엑셀·이메일에 흩어져 있다",
        quote:
          "지원서 취합하고, 지원자 현황 파악하고, 중복 지원 거르는 게 너무 힘들어요",
      },
      solutions: [
        "커스텀 지원폼 직접 설계 (질문 유형·필수 여부 설정)",
        "지원자 일괄 현황 관리 (지원자 수 실시간 집계)",
        "외부 지원폼 연동 지원 (기존 구글폼 등 유지 가능)",
        "모집 기간·인원 상한 자동 제어 (마감되면 자동 닫힘)",
        "상시 모집 / 기간 모집 방식 모두 지원",
      ],
    },
    {
      number: 2,
      problem: {
        title: "선발 심사를 사람이 일일이 배정하고 취합한다",
        quote:
          "심사위원마다 따로 파일 보내고, 결과 모으고, 합산하는 게 수작업이에요",
      },
      solutions: [
        "다단계 선발 프로세스 설계 (서류 → 면접 → 최종 등)",
        "심사위원 그룹 자동 매칭 (지원자-심사위원 자동 배정)",
        "심사 평가폼 설정 및 온라인 채점",
        "단계별 합격/불합격 결과 자동 집계",
        "합격·불합격 이메일 일괄 자동 발송",
      ],
    },
    {
      number: 3,
      problem: {
        title: "결과 제출물 심사와 피드백을 별도로 관리한다",
        quote:
          "최종 발표 자료 받고 채점하는 것도, 팀별 피드백 주는 것도 다 따로 해요",
      },
      solutions: [
        "스프린트 단위 제출물 관리 (중간·최종 제출 단계 구분)",
        "심사위원 그룹별 평가 배정 및 결과 취합",
        "제출 가이드라인 설정 (참가자에게 안내 문서 제공)",
        "수상 정보 관리 및 수상자/비수상자 결과 이메일 자동 발송",
      ],
    },
    {
      number: 4,
      problem: {
        title: "팀 활동 현황을 주최자가 파악하기 어렵다",
        quote:
          "팀들이 뭘 하고 있는지, 진행이 잘 되고 있는지 알 수가 없어요",
      },
      solutions: [
        "팀 프로젝트 워크스페이스 제공 (팀별 독립 공간)",
        "태스크·일정·회의록 통합 관리",
        "프로젝트 목표 설정 및 달성 현황 추적",
        "AI 주간 리포트 자동 생성 (팀 활동 내역 기반 요약)",
        "데이터 센터에서 전체 팀 현황 한눈에 조회",
      ],
    },
    {
      number: 5,
      problem: {
        title: "멘토링 프로그램 운영이 수작업 배정으로 돌아간다",
        quote:
          "멘토-멘티 매칭도 직접 하고, 세션 관리도 따로 하고 있어요",
      },
      solutions: [
        "멘토 풀 구성 및 멘토링 프로그램 설계",
        "멘토-멘티 자동 매칭 (그룹 매칭 지원)",
        "멘토링 세션 일정 및 피드백 관리",
        "팀-멘토 연결 (프로젝트와 멘토링 통합)",
      ],
    },
    {
      number: 6,
      problem: {
        title: "참가자·운영팀 간 소통이 카카오톡·이메일로 분산된다",
        quote:
          "공지 올리면 묻히고, 팀별 소통은 카카오방 따로 만들고... 정리가 안 돼요",
      },
      solutions: [
        "액티비티·프로젝트별 전용 채널 서버 자동 생성",
        "공지 게시판 (공지·배너 별도 운영)",
        "Discord·Slack·이메일 알림 연동",
        "다이렉트 메시지 지원",
      ],
    },
    {
      number: 7,
      problem: {
        title: "교육 프로그램 콘텐츠를 별도 LMS로 따로 운영해야 한다",
        quote:
          "강의 콘텐츠를 유튜브 링크 공유하거나 다른 플랫폼에 올리고 있어요",
      },
      solutions: [
        "내장 LMS (강의 콘텐츠 등록 및 공개 기간 설정)",
        "수강 진도 자동 추적",
        "액티비티·조직 단위로 강의 배정",
      ],
    },
    {
      number: 8,
      problem: {
        title: "프로그램이 끝나고 성과 데이터가 남지 않는다",
        quote:
          "지원자가 몇 명이었는지, 완주율이 얼마였는지 나중에 알 수가 없어요",
      },
      solutions: [
        "지원자 수·참여자 수·완주율 등 지표 자동 집계",
        "유저 행동 애널리틱스 수집 (이벤트 기반)",
        "데이터 센터에서 팀별 활동 이력 보존",
        "수상 결과 공개 페이지 자동 생성",
      ],
    },
  ],
};

// ── Solution Overview ──
export const solution = {
  headline: "블레이버스 하나로, 전 과정이 자동화됩니다",
  subheadline:
    "더 이상 여러 도구를 오가지 않아도 됩니다.\n하나의 플랫폼에서 프로그램의 시작부터 끝까지 관리하세요.",
  steps: ["모집", "선발", "운영", "심사", "시상"],
};

// ── Features ──
export interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
  bullets: string[];
  proof: string;
}

export const features: {
  headline: string;
  subheadline: string;
  items: Feature[];
} = {
  headline: "프로그램 운영에 필요한 모든 것",
  subheadline: "외부 클라이언트가 실제로 검증한 기능입니다",
  items: [
    {
      icon: FileText,
      title: "모집 / 지원 관리",
      description: "참가자 모집부터 지원서 관리까지 한 곳에서",
      bullets: [
        "커스텀 지원폼 직접 설계 (질문 유형·필수 여부·순서)",
        "지원자 현황 실시간 집계 및 일괄 관리",
        "외부 지원폼(구글폼 등) 연동 지원",
        "모집 기간·인원 상한 자동 제어",
        "상시 모집 / 기간 모집 방식 선택 가능",
      ],
      proof: "누적 8,068건 지원 · 지원서 답변 83,959건 · 최대 332명 지원 처리",
    },
    {
      icon: ClipboardCheck,
      title: "선발 / 심사",
      description: "다단계 선발 프로세스를 자동으로",
      bullets: [
        "서류 → 면접 → 최종 단계 설계 (최대 6단계)",
        "심사위원 그룹 자동 매칭",
        "심사 평가폼 설정 및 온라인 채점",
        "합격·불합격 이메일 일괄 자동 발송",
      ],
      proof: "외부 프로그램 46%가 선발 기능 활용 · 심사위원 134명 채점 · 선발 이메일 10,000건+",
    },
    {
      icon: Trophy,
      title: "산출물 심사 / 피드백",
      description: "제출물 관리와 평가를 체계적으로",
      bullets: [
        "스프린트 단위 제출물 관리",
        "심사위원 그룹별 평가 배정",
        "수상 결과 자동 발송",
      ],
      proof: "외부 프로그램 59%가 심사 · 49%가 수상 관리 활용 · 수상 이메일 2,600건+",
    },
    {
      icon: Users,
      title: "팀 활동 모니터링",
      description: "팀별 진행 현황을 한눈에 파악",
      bullets: [
        "팀별 독립 프로젝트 워크스페이스",
        "태스크·일정·회의록 통합 관리",
        "AI 주간 리포트 자동 생성",
        "데이터 센터에서 전체 팀 현황 조회",
      ],
      proof: "프로젝트 3,397개 · 참여 멤버 7,575명 · 미팅 5,777건 · 회의 알림 15,000건+",
    },
    {
      icon: Heart,
      title: "멘토링 프로그램",
      description: "멘토-멘티 매칭부터 세션 관리까지",
      bullets: [
        "멘토 풀 구성 및 자동 매칭",
        "멘토링 세션 일정 관리",
        "팀-멘토 연결 통합",
      ],
      proof: "멘토링 매칭 650건 · 외부 기관이 단일 플랫폼에서 통합 사용 중",
    },
    {
      icon: MessageSquare,
      title: "커뮤니케이션",
      description: "참가자·운영팀 간 소통을 한 곳에서",
      bullets: [
        "액티비티별 전용 채널 자동 생성",
        "공지 게시판 운영",
        "Discord·Slack·이메일 알림 연동",
      ],
      proof: "커뮤니티 채널 393개 생성 · 외부 기관이 단일 플랫폼에서 통합 사용 중",
    },
    {
      icon: GraduationCap,
      title: "교육 / LMS",
      description: "별도 LMS 없이 교육 콘텐츠 운영",
      bullets: [
        "내장 LMS로 강의 등록 및 관리",
        "수강 진도 자동 추적",
        "액티비티·조직 단위 강의 배정",
      ],
      proof: "외부 기관이 단일 플랫폼에서 통합 사용 중",
    },
    {
      icon: BarChart3,
      title: "사후 성과 분석",
      description: "프로그램 종료 후에도 데이터가 남습니다",
      bullets: [
        "지원자 수·완주율 등 자동 집계",
        "유저 행동 애널리틱스 수집",
        "수상 결과 공개 페이지 자동 생성",
      ],
      proof: "490개 프로그램 성과 데이터 보존 · 유저 행동 애널리틱스 수집",
    },
  ],
};

// ── Case Studies ──
export const caseStudies = {
  headline: "외부 클라이언트가 검증한 실제 성과",
  subheadline:
    "블레이버스 자체 프로그램이 아닌, 실제 외부 기관의 운영 결과입니다",
  items: [
    {
      org: "두핸즈",
      program: "실전 앱 개발 경진대회",
      stats: [
        { value: "332명", label: "지원자" },
        { value: "99명", label: "참여자" },
      ],
    },
    {
      org: "경희대학교 캠퍼스타운",
      program: "입주기업 창업경진대회",
      stats: [
        { value: "202명", label: "지원자" },
        { value: "17개", label: "연속 운영 프로그램" },
        { value: "16개월", label: "연속 사용" },
      ],
    },
    {
      org: "마크앤컴퍼니",
      program: "스타트업 투자 공모",
      stats: [{ value: "153명", label: "지원자" }],
    },
    {
      org: "경희대학교 캠퍼스타운",
      program: "캠퍼 7기 2차 선발",
      stats: [
        { value: "150명", label: "지원자" },
        { value: "풀 사용", label: "선발·심사·수상" },
      ],
    },
    {
      org: "일릭서",
      program: "빅데이터 분석 자동화 해커톤",
      stats: [
        { value: "143명", label: "지원자" },
        { value: "38명", label: "참여자" },
      ],
    },
  ],
};

// ── Reuse Trust ──
export const reuseTrust = {
  headline: "한 번 써본 기관은 계속 씁니다",
  subheadline: "도입 기관의 51%가 2회 이상 반복 사용합니다",
  items: [
    { org: "경희대학교 캠퍼스타운", programs: 17, duration: "16개월" },
    { org: "인액터스 서울여대", programs: 9, duration: "10개월" },
    { org: "ENACTUS KOREA", programs: 4, duration: "11개월" },
    { org: "MOVE", programs: 3, duration: "7개월" },
    { org: "카운트온", programs: 3, duration: "6개월" },
    { org: "인액터스 서울시립대", programs: 3, duration: "6개월" },
  ],
};

// ── Comparison ──
export const comparison = {
  headline: "블레이버스 도입 전 vs 후",
  before: {
    label: "도입 전",
    items: [
      "엑셀·구글시트로 지원자 관리",
      "심사위원별 파일 전송 & 수작업 취합",
      "멘토-멘티 매칭 직접 배정",
      "카카오톡·이메일로 소통 분산",
      "강의 콘텐츠를 별도 LMS에서 운영",
      "팀 활동 현황 파악 불가",
      "프로그램 종료 후 데이터 유실",
    ],
  },
  after: {
    label: "도입 후",
    items: [
      "커스텀 지원폼 & 실시간 대시보드",
      "심사위원 자동 배정 & 결과 자동 집계",
      "멘토 풀 자동 매칭 & 세션 관리",
      "전용 채널에서 통합 커뮤니케이션",
      "내장 LMS로 강의·진도 통합 관리",
      "AI 주간 리포트로 전체 현황 파악",
      "성과 데이터 자동 보존 & 분석",
    ],
  },
};

// ── CTA ──
export const cta = {
  headline: "프로그램 운영, 더 이상 고민하지 마세요",
  subheadline: "블레이버스 도입 상담을 신청하세요.",
  kakao: "카카오톡 문의",
  email: "이메일 문의",
  kakaoLink: "https://pf.kakao.com/_blaybus",
  emailLink: "mailto:contact@blaybus.com",
};

// ── FAQ ──
export const faq = {
  headline: "자주 묻는 질문",
  items: [
    {
      question: "도입까지 얼마나 걸리나요?",
      answer:
        "기본 세팅은 1~2주 내로 완료됩니다. 프로그램 규모와 커스터마이징 범위에 따라 달라질 수 있으며, 전담 매니저가 온보딩을 지원합니다.",
    },
    {
      question: "기존 데이터를 이전할 수 있나요?",
      answer:
        "네, 기존 엑셀·구글시트 데이터를 블레이버스로 마이그레이션할 수 있습니다. 데이터 이전 지원 서비스를 제공합니다.",
    },
    {
      question: "소규모 프로그램에도 적합한가요?",
      answer:
        "네, 10명 규모의 소규모 멘토링부터 332명 지원의 대규모 공모전까지 유연하게 대응합니다. 실제로 다양한 규모의 외부 기관이 사용 중입니다.",
    },
    {
      question: "보안과 개인정보 처리는 어떻게 하나요?",
      answer:
        "AWS 기반 인프라에서 운영되며, 개인정보보호법을 준수합니다. 데이터 암호화, 접근 권한 관리 등 엔터프라이즈급 보안을 제공합니다.",
    },
    {
      question: "가격 체계는 어떻게 되나요?",
      answer:
        "BASIC / PREMIUM / ENTERPRISE 3가지 플랜을 제공합니다. 프로그램 규모와 필요 기능에 따라 맞춤 견적을 안내드립니다.",
    },
    {
      question: "기술 지원은 어떻게 받나요?",
      answer:
        "전담 매니저가 배정되어 프로그램 구조에 맞는 세팅을 직접 도와드립니다. 이메일, 채팅, 전화를 통한 실시간 기술 지원을 제공합니다.",
    },
  ],
};

// ── Footer ──
export const footer = {
  company: "블레이버스",
  description: "프로그램 운영 자동화 플랫폼",
  copyright: `© ${new Date().getFullYear()} Blaybus. All rights reserved.`,
};
