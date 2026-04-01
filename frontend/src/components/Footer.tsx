import Link from "next/link";

const FOOTER_LINKS = [
  "Privacy Policy",
  "Terms of Service",
  "Contact Us",
  "Global Impact",
] as const;

const SOCIAL_ICONS = [
  { icon: "public", label: "Website" },
  { icon: "volunteer_activism", label: "Volunteer" },
] as const;

export default function Footer() {
  return (
    <footer className="bg-slate-50 w-full py-12">
      <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex flex-col items-center md:items-start gap-2">
          <div className="text-lg font-bold text-slate-900 font-headline">
            Tann Mann
          </div>
          <div className="font-body text-xs uppercase tracking-widest font-medium text-slate-500">
            2024 Powered by Tann Mann Foundation
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-8">
          {FOOTER_LINKS.map((link) => (
            <Link
              key={link}
              href="#"
              className="font-body text-xs uppercase tracking-widest font-medium text-slate-500 hover:text-orange-600 transition-all"
            >
              {link}
            </Link>
          ))}
        </div>

        <div className="flex gap-4">
          {SOCIAL_ICONS.map((social) => (
            <Link
              key={social.icon}
              href="#"
              aria-label={social.label}
              className="w-10 h-10 rounded-full flex items-center justify-center bg-surface-container-high hover:bg-primary-container transition-colors group"
            >
              <span className="material-symbols-outlined text-xl text-on-surface-variant group-hover:text-on-primary-container">
                {social.icon}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
