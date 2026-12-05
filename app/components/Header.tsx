"use client";

import { useEffect, useState } from "react";

const NAV = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

const HEADER_LINE = 38; // 헤더 세로 중앙 기준으로 스크롤 위치 판단

export default function Header() {
    const [theme, setTheme] = useState<"dark" | "light">("dark"); // 현재 스크롤 위치에 따라 헤더 색상 변경. 초기값은 dark(첫 화면은 dark 배경이므로)

    useEffect(() => {
        const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-header]")); // data-header 속성이 있는 섹션만 추출
        let raf = 0; // requestAnimationFrame ID. 스크롤 이벤트가 연속으로 발생해도 한 번만 처리하도록

        const update = () => {
            raf = 0;
            const current = sections.find((s) => {
                const r = s.getBoundingClientRect();
                return r.top <= HEADER_LINE && r.bottom > HEADER_LINE; // 스크롤 위치 판단
            });
            setTheme(current?.dataset.header === "dark" ? "dark" : "light");
        }

        const onScroll = () => {
            if (!raf) raf = requestAnimationFrame(update);
        }

        update(); // 초기 렌더링(ex. 새로고침, 링크 클릭..) 시에도 스크롤 위치에 따라 헤더 색상 결정
        window.addEventListener("scroll", onScroll, { passive: true }); //passive: true 옵션 :: 브라우저에게 스크롤 이벤트를 처리하는 동안 스크롤이 차단되지 않음을 알려줌. 스크롤 성능 향상
        window.addEventListener("resize", onScroll); // 화면 크기 변경 시에도 스크롤 위치에 따라 헤더 색상 결정
        return () => {
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
            cancelAnimationFrame(raf);
        }
    }, []);

    const tone = 
        theme === "dark" ? "bg-[#10101433] text-white" : "bg-[#d4d3cf4d] text-[#171717]";
    
    return (
        <>
        {/* 일렁임 필터: 노이즈를 만들고 그 노이즈만큼 뒤 화면을 밀어냄 */}
        <svg width="0" height="0" className="absolute" aria-hidden="true">
            <filter id="glass" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
                <feTurbulence type="fractalNoise" baseFrequency="0.012 0.06" numOctaves={1} seed={3} result="noise" />
                <feDisplacementMap in="SourceGraphic" in2="noise" scale={30} xChannelSelector="R" yChannelSelector="G" />
            </filter>
        </svg>

        <header className={`glass fixed inset-x-2.5 top-2.5 z-50 flex h-14 items-center justify-between rounded-[20px] px-5 transition-colors duration-300 text-${tone}`}>
        <a href="#top" className="font-black tracking-tight">허윤정</a>
        <nav>
          <ul className="flex gap-4 text-sm font-bold">
            {NAV.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.name}</a>
              </li>
            ))}
          </ul>
        </nav>
      </header>
    </>
    )
}