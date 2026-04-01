const FEATURES = [
  {
    icon: "groups",
    title: "Support Communities",
    description:
      "We bridge the gap between resources and those who need them most, building resilient local networks.",
    bgClass: "bg-secondary-container",
    iconClass: "text-on-secondary-container",
  },
  {
    icon: "auto_awesome",
    title: "Make an Impact",
    description:
      "Every morning is a new chance to change a life. Your small actions ripple through generations.",
    bgClass: "bg-primary-container",
    iconClass: "text-on-primary-container",
  },
  {
    icon: "diversity_3",
    title: "Be Part of Change",
    description:
      "Join a global movement of kind hearts. Together, we are creating a world where kindness is the norm.",
    bgClass: "bg-tertiary-container",
    iconClass: "text-on-tertiary-container",
  },
] as const;

export default function WhyMatters() {
  return (
    <section className="py-24 md:py-32 bg-surface">
      <div className="max-w-7xl mx-auto px-8">
        <header className="mb-20">
          <span className="font-label text-tertiary uppercase tracking-widest text-xs font-bold mb-4 block">
            Our Philosophy
          </span>
          <h2 className="font-headline font-bold text-4xl md:text-5xl text-on-surface tracking-tight">
            Why this matters.
          </h2>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {FEATURES.map((feature) => (
            <div key={feature.title} className="group">
              <div
                className={`w-14 h-14 ${feature.bgClass} rounded-2xl flex items-center justify-center mb-8 transition-transform group-hover:scale-110`}
              >
                <span
                  className={`material-symbols-outlined ${feature.iconClass} text-3xl`}
                >
                  {feature.icon}
                </span>
              </div>
              <h3 className="font-headline font-bold text-xl mb-4 text-on-surface">
                {feature.title}
              </h3>
              <p className="text-on-surface-variant font-body leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
