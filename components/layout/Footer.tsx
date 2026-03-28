import Image from "next/image";
import { footer, cta } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="border-t border-gray-100 bg-gray-50 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-4 md:flex-row md:justify-between">
          <div>
            <Image
              src="/images/logo.png"
              alt="blaybus"
              width={100}
              height={25}
              className="mb-1"
            />
            <p className="text-sm text-gray-500">{footer.description}</p>
          </div>
          <div className="flex items-center gap-6 text-sm text-gray-500">
            <a
              href={cta.emailLink}
              className="hover:text-primary-600 transition-colors"
            >
              이메일 문의
            </a>
            <a
              href={cta.kakaoLink}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary-600 transition-colors"
            >
              카카오톡 문의
            </a>
          </div>
        </div>
        <p className="mt-8 text-center text-xs text-gray-400">
          {footer.copyright}
        </p>
      </div>
    </footer>
  );
}
