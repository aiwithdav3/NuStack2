import Link from "next/link";
import { ThemeToggle } from "@/components/ui/theme-toggle";

export default function SiteNavbar() {
  const links = [
    { href: "/", label: "Main" },
    { href: "/about", label: "About" },
    { href: "/gallery", label: "Gallery" },
    { href: "/dashboard", label: "Dashboard" },
    { href: "/contact", label: "Contact" },
    { href: "/game", label: "Game" }
  ];
  return (
    <header className="border-b border-neutral-800 cyber-sheen">
      <nav className="mx-auto flex max-w-6xl items-center gap-4 p-4 text-sm">
        {links.map((l) => (
          <Link key={l.href} href={l.href} className="hover:text-neon-cyan">{l.label}</Link>
        ))}
        <div className="ml-auto"><ThemeToggle /></div>
      </nav>
    </header>
  );
}
