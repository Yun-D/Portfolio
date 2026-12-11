type MarqueeProps = {
  items: string[];
  duration?: number;  // 한 바퀴 도는 시간(초). 클수록 느림
  reverse?: boolean;  // true면 오른쪽으로 흐름
};

export default function Marquee({ items, duration = 20, reverse = false }: MarqueeProps) {
  return (
    <div className="marquee">
      <ul
        className="marquee-track"
        style={
          {
            "--marquee-duration": `${duration}s`,
            "--marquee-direction": reverse ? "reverse" : "normal",
          } as React.CSSProperties
        }
      >
        {[...items, ...items].map((item, i) => (
          <li
            key={i}
            aria-hidden={i >= items.length}
            className="mr-3.5 flex-none rounded-xl border border-white/10 bg-[#c7c7cc] px-5.5 py-3.5 text-base font-bold text-[#3a393f]"
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}