export default function HeroSection({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-20 px-6 sunrise-gradient overflow-hidden">
      <div className="absolute top-20 right-[-10%] w-[500px] h-[500px] bg-primary-fixed/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] bg-tertiary-fixed/30 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-4xl w-full text-center relative z-10 mb-12">
        <h1 className="font-headline font-extrabold text-5xl md:text-7xl lg:text-8xl text-on-surface tracking-tight leading-tight mb-6">
          Good Morning{" "}
          <span className="inline-block hover:rotate-12 transition-transform duration-500 cursor-default">
            ☀️
          </span>
        </h1>
        <p className="font-body text-xl md:text-2xl text-on-surface-variant font-light max-w-2xl mx-auto leading-relaxed">
          Start your day with kindness. Support a meaningful cause and watch
          your impact grow with the sunrise.
        </p>
      </div>

      {children}
    </section>
  );
}
