export default function VisualAnchor() {
  return (
    <section className="max-w-7xl mx-auto px-8 pb-24">
      <div className="relative rounded-[2rem] overflow-hidden min-h-[500px] flex items-end p-12 group">
        <img
          alt="Community members laughing together in sunshine"
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuAT9xLGbz5zDaDmovBwW0oKyNgaAIdVBk0IFRakO1UhCpZbzAguTqrf3hUVUZx4FbA8-5CIyEHmidqXrxWQEqPoVTnnfqFIXhTnWHRWdD3PPVM5s0RaUAdUnFk0pWMU0gAWSuTovq3CSpmmkdi48wileQJQFoMjUIoEKKPYgRnvPQ2WKRM364cKGay9IUY4CSuUcR_AtK-T3bLLQaZpfvEHn_0VReD7ufK6NRhcFk7kyvcqqd-l43Uyb7f1dqyIpcao0uVz8U1AJOR3"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-on-surface/80 via-on-surface/20 to-transparent" />
        <div className="relative z-10 max-w-2xl">
          <h2 className="font-headline font-bold text-3xl md:text-5xl text-white mb-4 leading-tight">
            Your kindness is the light someone was waiting for today.
          </h2>
          <p className="text-white/80 text-lg font-body">
            Tann Mann Foundation has touched over 1.2 million lives this year
            alone.
          </p>
        </div>
      </div>
    </section>
  );
}
