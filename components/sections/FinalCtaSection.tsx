"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { fadeUp } from "@/lib/animations";
import { cta } from "@/lib/constants";
import SectionWrapper from "@/components/ui/SectionWrapper";
import Button from "@/components/ui/Button";
import { ArrowRight, Mail, Send, CheckCircle2, X } from "lucide-react";

const meetingDates = (() => {
  const dates: string[] = [];
  const now = new Date();
  let d = new Date(now);
  d.setDate(d.getDate() + 1);
  while (dates.length < 10) {
    const day = d.getDay();
    if (day !== 0 && day !== 6) {
      const mm = String(d.getMonth() + 1).padStart(2, "0");
      const dd = String(d.getDate()).padStart(2, "0");
      const weekday = ["일", "월", "화", "수", "목", "금", "토"][day];
      dates.push(`${d.getFullYear()}-${mm}-${dd} (${weekday})`);
    }
    d.setDate(d.getDate() + 1);
  }
  return dates;
})();

export default function FinalCtaSection() {
  const [showForm, setShowForm] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    company: "",
    department: "",
    position: "",
    name: "",
    phone: "",
    email: "",
    meetingDate: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const subject = encodeURIComponent(
      `[도입 상담 신청] ${form.company} - ${form.name}`
    );
    const body = encodeURIComponent(
      `안녕하세요, 블레이버스 도입 상담을 신청합니다.\n\n` +
        `회사명: ${form.company}\n` +
        `부서: ${form.department}\n` +
        `직책: ${form.position}\n` +
        `담당자명: ${form.name}\n` +
        `연락처: ${form.phone}\n` +
        `이메일: ${form.email}\n` +
        `희망 미팅 날짜: ${form.meetingDate}\n`
    );

    window.open(
      `mailto:contact@blaybus.com?subject=${subject}&body=${body}`,
      "_blank"
    );

    setSubmitted(true);
  };

  const isValid =
    form.company &&
    form.name &&
    form.phone &&
    form.email &&
    form.meetingDate;

  return (
    <SectionWrapper background="white" className="pb-24">
      <motion.div variants={fadeUp} className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
          지금 바로 상담을 시작하세요
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-gray-600">
          블레이버스가 프로그램 운영을 어떻게 바꿀 수 있는지 확인해 보세요.
        </p>
      </motion.div>

      <AnimatePresence mode="wait">
        {!showForm && !submitted && (
          <motion.div
            key="buttons"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, y: -10 }}
            className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
          >
            <Button size="lg" onClick={() => setShowForm(true)}>
              도입 상담 신청하기
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button variant="secondary" size="lg" href={cta.emailLink}>
              <Mail className="mr-2 h-5 w-5" />
              이메일로 문의하기
            </Button>
          </motion.div>
        )}

        {showForm && !submitted && (
          <motion.div
            key="form"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="mx-auto mt-10 max-w-2xl"
          >
            <div className="relative rounded-3xl border border-gray-200 bg-white p-6 shadow-xl sm:p-8">
              {/* Close button */}
              <button
                onClick={() => setShowForm(false)}
                className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="mb-6">
                <h3 className="text-xl font-bold text-gray-900">
                  도입 상담 신청
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  아래 정보를 입력해주시면, 담당자가 빠르게 연락드리겠습니다.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Row 1: Company + Department */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                      회사명 <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={form.company}
                      onChange={handleChange}
                      placeholder="예: 경희대학교"
                      required
                      className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 transition-colors focus:border-primary-300 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-100"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                      부서
                    </label>
                    <input
                      type="text"
                      name="department"
                      value={form.department}
                      onChange={handleChange}
                      placeholder="예: 캠퍼스타운사업단"
                      className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 transition-colors focus:border-primary-300 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-100"
                    />
                  </div>
                </div>

                {/* Row 2: Position + Name */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                      직책
                    </label>
                    <input
                      type="text"
                      name="position"
                      value={form.position}
                      onChange={handleChange}
                      placeholder="예: 매니저"
                      className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 transition-colors focus:border-primary-300 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-100"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                      담당자명 <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="홍길동"
                      required
                      className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 transition-colors focus:border-primary-300 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-100"
                    />
                  </div>
                </div>

                {/* Row 3: Phone + Email */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                      연락처 <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="010-1234-5678"
                      required
                      className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 transition-colors focus:border-primary-300 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-100"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                      이메일 <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="example@company.com"
                      required
                      className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 transition-colors focus:border-primary-300 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-100"
                    />
                  </div>
                </div>

                {/* Row 4: Meeting Date */}
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">
                    희망 미팅 날짜 <span className="text-red-500">*</span>
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {meetingDates.map((date) => (
                      <button
                        key={date}
                        type="button"
                        onClick={() =>
                          setForm((prev) => ({ ...prev, meetingDate: date }))
                        }
                        className={`rounded-lg border px-3 py-2 text-sm transition-all ${
                          form.meetingDate === date
                            ? "border-primary-400 bg-primary-50 text-primary-700 font-semibold ring-1 ring-primary-200"
                            : "border-gray-200 bg-gray-50 text-gray-600 hover:border-primary-200 hover:bg-primary-50/50"
                        }`}
                      >
                        {date}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Submit */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={!isValid}
                    className={`flex w-full items-center justify-center gap-2 rounded-xl px-6 py-4 text-base font-semibold transition-all duration-200 ${
                      isValid
                        ? "bg-primary-600 text-white shadow-lg shadow-primary-600/25 hover:bg-primary-700 hover:shadow-xl hover:-translate-y-0.5 cursor-pointer"
                        : "bg-gray-200 text-gray-400 cursor-not-allowed"
                    }`}
                  >
                    <Send className="h-5 w-5" />
                    상담 신청하기
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        )}

        {submitted && (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mx-auto mt-10 max-w-lg text-center"
          >
            <div className="rounded-3xl border border-green-200 bg-green-50 p-8">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                <CheckCircle2 className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">
                상담 신청이 완료되었습니다
              </h3>
              <p className="mt-2 text-sm text-gray-600">
                입력하신 이메일로 발송된 내용을 확인해주세요.
                <br />
                담당자가 영업일 기준 1일 이내에 연락드리겠습니다.
              </p>
              <button
                onClick={() => {
                  setSubmitted(false);
                  setShowForm(false);
                  setForm({
                    company: "",
                    department: "",
                    position: "",
                    name: "",
                    phone: "",
                    email: "",
                    meetingDate: "",
                  });
                }}
                className="mt-4 text-sm font-medium text-primary-600 hover:text-primary-700"
              >
                돌아가기
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </SectionWrapper>
  );
}
