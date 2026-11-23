import type { Metadata } from "next";
import "./globals.css";


export const metadata: Metadata = {
  title: "허윤정 | Frontend Developer",
  description: "허윤정의 포트폴리오 웹사이트입니다. 프론트엔드 개발자로서의 경험과 프로젝트를 소개합니다.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ko"
      className="motion-safe:scroll-smooth"
    >
      <body className="antialiased">{children}</body>
    </html>
  );
}
