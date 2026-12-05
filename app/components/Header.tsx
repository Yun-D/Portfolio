const NAV = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export default function Header() {
    return (
        <>
        {/* 일렁임 필터: 노이즈를 만들고 그 노이즈만큼 뒤 화면을 밀어냄 */}
        <svg width="0" height="0" className="absolute" aria-hidden="true">
            <filter id="glass" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
            <feTurbulence type="fractalNoise" baseFrequency="0.012 0.06" numOctaves={1} seed={3} result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale={30} xChannelSelector="R" yChannelSelector="G" />
            </filter>
        </svg>

        <header className="glass fixed inset-x-2.5 top-2.5 z-50 flex h-14 items-center justify-between rounded-[20px] px-5 text-white">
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