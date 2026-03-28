import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "블레이버스 | 공모전, 해커톤, 멘토링 운영 자동화 플랫폼",
  description:
    "모집부터 시상까지, 프로그램 운영의 전 과정을 하나의 플랫폼에서 자동화하세요. 공모전, 해커톤, 멘토링 프로그램 운영을 위한 올인원 솔루션.",
  openGraph: {
    title: "블레이버스 | 공모전, 해커톤, 멘토링 운영 자동화 플랫폼",
    description:
      "모집부터 시상까지, 프로그램 운영의 전 과정을 하나의 플랫폼에서 자동화하세요.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
      </head>
      <body className="antialiased text-gray-900">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
