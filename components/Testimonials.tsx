"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import Image from "next/image";

const testimonials = [
  {
    text: "I really like the system at this management, i love recommending this software to you guys",
    name: "Alfredo Lubin",
    rating: 5,
    avatar: "https://picsum.photos/seed/alfredo/100/100",
  },
  {
    text: "We align our success with the success of our customers which is why our offering transcends our software.",
    name: "Randy Levin",
    rating: 5,
    avatar: "https://picsum.photos/seed/randy/100/100",
  },
  {
    text: "I really like the system at this management, i love recommending this software to you guys",
    name: "Angel Mango",
    rating: 5,
    avatar: "https://picsum.photos/seed/angel/100/100",
  },
  {
    text: "This platform has completely transformed how we handle our finances. The automation features are a lifesaver.",
    name: "Sarah Jenkins",
    rating: 5,
    avatar: "https://picsum.photos/seed/sarah/100/100",
  },
  {
    text: "Incredible customer support and a very intuitive interface. I was able to set up my team in minutes.",
    name: "Marcus Chen",
    rating: 4,
    avatar: "https://picsum.photos/seed/marcus/100/100",
  },
  {
    text: "The real-time analytics give us insights we never had before. Highly recommend to any growing business.",
    name: "Elena Rodriguez",
    rating: 5,
    avatar: "https://picsum.photos/seed/elena/100/100",
  },
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  // Calculate visible testimonials (show 3 on desktop, 1 on mobile)
  // For simplicity in a responsive grid, we'll just rotate the array
  const visibleTestimonials = [
    testimonials[currentIndex],
    testimonials[(currentIndex + 1) % testimonials.length],
    testimonials[(currentIndex + 2) % testimonials.length],
  ];

  return (
    <section className="px-6 py-24 max-w-7xl mx-auto w-full flex flex-col items-center overflow-hidden">
      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold mb-6">
        Testimonials
      </div>

      <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 text-center">
        What are people saying
      </h2>

      <p className="text-white/60 text-center max-w-2xl mb-16">
        &quot;Thank you for your trust in Crypt Land! We are grateful for your
        feedback and are committed to providing the best [products/services
        offered]. Read what our clients have to say about their experience with
        us.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full mb-12">
        {visibleTestimonials.map((t, i) => (
          <div
            key={`${currentIndex}-${i}`}
            className="bg-bg-card border border-border-card rounded-3xl p-8 flex flex-col justify-between h-[280px] animate-in fade-in slide-in-from-right-8 duration-500"
          >
            <p className="text-lg text-white/90 leading-relaxed mb-8">
              &quot;{t.text}&quot;
            </p>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full overflow-hidden relative border-2 border-white/10">
                  <Image
                    src={t.avatar}
                    alt={t.name}
                    fill
                    className="object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <h4 className="font-semibold text-white">{t.name}</h4>
                  <div className="flex gap-1 mt-1">
                    {[...Array(t.rating)].map((_, j) => (
                      <svg
                        key={j}
                        className="w-4 h-4 text-yellow-500 fill-current"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                </div>
              </div>
              <Quote className="w-12 h-12 text-white/10" />
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-4">
        <button 
          onClick={prev}
          className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <button 
          onClick={next}
          className="w-12 h-12 rounded-full bg-primary text-black flex items-center justify-center hover:bg-primary-hover transition-colors"
        >
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </section>
  );
}
