const NAV = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export default function Header() {
    return (
        <header className="fixed top-0 z-50 w-full border-b border-zinc-200 bg-white/90 backdrop-blur-sm dark:border-zinc-700/40 dark:bg-black/90">
            <nav className="mx-auto flex max-w-3xl items-center justify-between p-4">
                <a href="#top" className="text-lg font-bold text-zinc-950 dark:text-zinc-50">
                    허윤정
                </a>
                <ul className="flex gap-6 text-sm font-medium text-zinc-950 dark:text-zinc-50">
                    {NAV.map((item) => (
                        <li key={item.href}>
                            <a href={item.href} className="hover:text-foreground dark:hover:text-background">
                                {item.name}
                            </a>
                        </li>
                    ))}
                </ul>
            </nav>
        </header>
    )
}