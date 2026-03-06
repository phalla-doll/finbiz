import Image from "next/image";

export default function CTA() {
  return (
    <section className="px-6 py-24 max-w-7xl mx-auto w-full">
      <div className="bg-bg-card border border-border-card rounded-[2rem] p-8 md:p-16 flex flex-col md:flex-row items-center justify-between gap-12 overflow-hidden relative">
        <div className="flex-1 z-10">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.1] mb-10 max-w-xl">
            Let&apos;s Upgrade your finances experience by using FinBiz
          </h2>
          <div className="flex flex-wrap items-center gap-4">
            <button className="px-8 py-3.5 bg-primary text-black font-medium rounded-full hover:bg-primary-hover transition-colors">
              Request Demo
            </button>
            <button className="px-8 py-3.5 bg-white text-black font-medium rounded-full hover:bg-white/90 transition-colors">
              Watch Video
            </button>
          </div>
        </div>
        <div className="flex-1 relative w-full aspect-square md:aspect-auto md:h-[400px] rounded-2xl overflow-hidden">
          <Image
            src="https://picsum.photos/seed/cta/800/800"
            alt="Person looking at whiteboard"
            fill
            className="object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>
    </section>
  );
}
