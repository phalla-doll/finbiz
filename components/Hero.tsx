import { ArrowRight } from "lucide-react";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 px-6 flex flex-col items-center text-center max-w-4xl mx-auto">
      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 mb-8">
        <span className="px-2 py-0.5 text-xs font-semibold bg-primary text-black rounded-full">
          New
        </span>
        <span className="text-sm font-medium text-white/80">
          Introducing AI Automation
        </span>
        <ArrowRight className="w-4 h-4 text-primary" />
      </div>

      <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.1] mb-6">
        Smart Finance Solutions
        <br />
        for Your Business
      </h1>

      <p className="text-lg md:text-xl text-white/60 mb-10 max-w-2xl">
        Empower your finance team. The onestop plateform for all financial
        management of small and medium-sized business.
      </p>

      <div className="flex w-full max-w-md items-center bg-white/5 border border-white/10 rounded-full p-1.5 mb-10">
        <input
          type="email"
          placeholder="Enter your email address"
          className="flex-1 bg-transparent px-4 text-sm outline-none placeholder:text-white/40"
        />
        <button className="px-6 py-2.5 text-sm font-medium bg-white text-black hover:bg-white/90 rounded-full transition-colors whitespace-nowrap">
          Book a Demo
        </button>
      </div>

      <div className="flex flex-col items-center gap-3">
        <div className="flex -space-x-3">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="w-10 h-10 rounded-full border-2 border-bg-base overflow-hidden relative"
            >
              <Image
                src={`https://picsum.photos/seed/avatar${i}/100/100`}
                alt="Avatar"
                fill
                className="object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          ))}
        </div>
        <p className="text-sm text-white/60">
          1,200+ reviews <span className="text-white/40">(4.9 of 5)</span>
        </p>
      </div>
    </section>
  );
}
