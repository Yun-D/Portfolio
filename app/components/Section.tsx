type SectionProps = {
    id: string;
    title: string;
    theme?: "dark" | "light";
    children: React.ReactNode;
}

export default function Section({ id, title, theme="light", children }: SectionProps) {
    return (
        <section id={id} data-header={theme} aria-labelledby={`${id}-title`} className="scroll-mt-20 px-6 py-24">
            <h2 id={`${id}-title`} className="text-3xl font-bold">{title}</h2>            
            <div className="mt-8">{children} </div>
        </section>
    );
}