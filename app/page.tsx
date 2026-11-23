import Header from "@/app/components/Header";
import Section from "@/app/components/Section";

export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
        <section className="flex min-h-[80vh] flex-col justify-center px-6">
          <h1 className="text-5xl font-bold">허윤정</h1>
          <p className="mt-4 text-xl">프론트엔드 개발자</p>
        </section>

        <Section id="about" title="About">TODO</Section>
        <Section id="skills" title="Skills">TODO</Section>
        <Section id="projects" title="Projects">TODO</Section>
        <Section id="contact" title="Contact">TODO</Section>
      </main>
      <footer className="px-6 py-10 text-sm">© 2026 허윤정</footer>
    </>
  );
}