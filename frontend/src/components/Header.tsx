import Link from "next/link";

const NAV_LINKS: readonly { label: string; href: string; active?: boolean }[] = [
  { label: "Our Mission", href: "#", active: true },
  { label: "Impact", href: "#" },
  { label: "Communities", href: "#" },
  { label: "Contact", href: "#" },
];

export default function Header() {
  return (
    <header className="fixed top-0 w-full z-50 bg-white/70 backdrop-blur-xl shadow-sm shadow-orange-900/5">
      <nav className="flex justify-between items-center max-w-7xl mx-auto px-8 py-4">
        <div className="text-2xl font-bold text-orange-600 tracking-tighter font-headline">
          Tann Mann
        </div>

        <div className="hidden md:flex items-center gap-8 font-headline font-semibold text-sm tracking-tight">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className={
                link.active
                  ? "text-orange-700 border-b-2 border-orange-600 pb-1 hover:text-orange-500 transition-colors duration-300"
                  : "text-slate-600 hover:text-orange-500 transition-colors duration-300"
              }
            >
              {link.label}
            </Link>
          ))}
        </div>

        <button
          type="button"
          className="bg-primary text-on-primary px-6 py-2 rounded-full font-headline font-semibold text-sm hover:shadow-lg hover:shadow-primary/20 active:scale-95 transition-all"
        >
          Donate
        </button>
      </nav>
    </header>
  );
}
