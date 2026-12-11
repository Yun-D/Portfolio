import Header from "@/app/components/Header";
import Section from "@/app/components/Section";
import GravityTags from "@/app/components/GravityTags";
import Marquee from "@/app/components/Marquee";

const STACK = ["React", "TypeScript", "JavaScript" , "Next.js", "TailwindCSS", "Zustand", "redux", "styled-components", "css-modules", "git", "figma", "vercel"];

export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
        <section data-header="dark" className="relative h-svh overflow-hidden bg-[#101014]">
          <GravityTags />
          <div className="pointer-events-none relative z-10 flex h-full items-center justify-start px-6">
            <h1 className="text-left text-4xl font-extrabold leading-tight text-white md:text-4xl">
              사용자 가까이서 <span className="highlight [--highlight-delay:0.3s]">따뜻한 서비스</span>를 개발하고 싶은
              <br />
              웹 프론트엔드 개발자,
              <br />
              <span className="highlight [--highlight-delay:1.0s]">허윤정입니다.</span>
            </h1>
          </div>
      </section>

        <Section id="about" title="About">TODO</Section>
        <Section id="skills" title="Skills">
          <Marquee items={STACK} />

        </Section>
        <Section id="projects" title="Projects">TODO</Section>
        <Section theme="dark" id="contact" title="Contact">TODO</Section>
      </main>
      <footer data-header="dark" className="px-6 py-10 text-sm bg-[#101014] text-white/60 border-t border-white/10">© 2026 허윤정</footer>
    </>
  );
}