"use client";

import { ArrowUpRight, MoreVertical } from "lucide-react";
import Image from "next/image";
import { LineChart, Line, ResponsiveContainer } from "recharts";

const data1 = [
  { value: 10 },
  { value: 20 },
  { value: 15 },
  { value: 30 },
  { value: 25 },
  { value: 40 },
  { value: 35 },
];
const data2 = [
  { value: 20 },
  { value: 10 },
  { value: 25 },
  { value: 15 },
  { value: 30 },
  { value: 20 },
  { value: 35 },
];

export default function Features() {
  return (
    <section className="px-6 py-20 max-w-7xl mx-auto w-full">
      {/* Pill Navigation */}
      <div className="flex justify-center mb-16">
        <div className="inline-flex items-center gap-2 p-1.5 bg-white/5 border border-white/10 rounded-full">
          {["Product", "Integration", "Demo", "Pricing"].map((item) => (
            <button
              key={item}
              className="px-5 py-2 text-sm font-medium text-white/70 hover:text-white transition-colors rounded-full"
            >
              {item}
            </button>
          ))}
          <button className="px-5 py-2 text-sm font-medium bg-white text-black rounded-full hover:bg-white/90 transition-colors">
            Login
          </button>
        </div>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Simple analytics */}
        <div className="bg-bg-card border border-border-card rounded-3xl p-8 flex flex-col h-[400px]">
          <h3 className="text-xl font-bold mb-3">Simple analytics</h3>
          <p className="text-sm text-white/50 mb-8">
            Make informed decisions backed by data through our analytics tools.
          </p>
          <div className="flex-1 relative">
            <div className="absolute top-0 left-0 inline-flex items-center gap-1 px-2 py-1 rounded-md bg-white/5 border border-white/10 text-xs text-primary">
              <ArrowUpRight className="w-3 h-3" />
              14.12%
            </div>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data1}>
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="#a3e635"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Boosting Business */}
        <div className="bg-bg-card border border-border-card rounded-3xl p-8 flex flex-col items-center text-center h-[400px]">
          <h3 className="text-2xl font-bold mb-4">
            Boosting Business.
            <br />
            Today and Tomorrow.
          </h3>
          <p className="text-sm text-white/50 mb-8 max-w-xs">
            Bring harmony to team expenses with budget limits and real-time
            monitoring. Freedom for your staff. Peace of mind for you.
          </p>
          <div className="flex-1 w-full relative">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data1}>
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 top-8">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data2}>
                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke="#525252"
                    strokeWidth={2}
                    dot={false}
                    strokeDasharray="4 4"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Easy collaboration */}
        <div className="bg-bg-card border border-border-card rounded-3xl p-8 flex flex-col items-center text-center h-[400px]">
          <h3 className="text-xl font-bold mb-3">Easy collaboration</h3>
          <p className="text-sm text-white/50 mb-12">
            Seamlessly collaborate with your team members like never before.
          </p>
          <div className="relative w-40 h-40 flex items-center justify-center">
            <div className="absolute inset-0 border border-white/5 rounded-full" />
            <div className="absolute inset-4 border border-white/5 rounded-full" />
            <div className="absolute inset-8 border border-white/5 rounded-full" />
            <div className="flex -space-x-4 relative z-10">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="w-12 h-12 rounded-full border-2 border-bg-card overflow-hidden relative"
                >
                  <Image
                    src={`https://picsum.photos/seed/collab${i}/100/100`}
                    alt="Avatar"
                    fill
                    className="object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Real-time accounting */}
        <div className="md:col-span-2 bg-bg-card border border-border-card rounded-3xl p-8 flex flex-col md:flex-row gap-8 min-h-[300px]">
          <div className="flex-1">
            <h3 className="text-2xl font-bold mb-4">
              Real-time accounting at your fingertips.
            </h3>
            <p className="text-sm text-white/50 mb-12 max-w-sm">
              Take the pain out of book keeping! Wave goodbye to mountains of
              paperwork and endless email reminders. There&apos;s now a new way
              of accounting.
            </p>
            <h4 className="text-3xl font-bold mb-2">$3453.00</h4>
            <div className="w-32 h-2 bg-white/10 rounded-full mb-2" />
            <div className="w-24 h-2 bg-white/10 rounded-full" />
          </div>
          <div className="flex-1 bg-white/5 border border-white/10 rounded-2xl p-6">
            <h5 className="font-medium mb-4">Monthly Invoice</h5>
            <div className="flex flex-col gap-4">
              {[
                { name: "John Client", color: "bg-pink-500" },
                { name: "Michele Leos", color: "bg-blue-500" },
                { name: "John Smith", color: "bg-primary" },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-8 h-8 rounded-full ${item.color} flex items-center justify-center text-xs font-bold text-white`}
                    >
                      {item.name.charAt(0)}
                    </div>
                    <span className="text-sm text-white/80">
                      {item.name}_download.pdf
                    </span>
                  </div>
                  <button className="text-white/40 hover:text-white transition-colors">
                    <MoreVertical className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Optimise expense */}
        <div className="bg-bg-card border border-border-card rounded-3xl p-8 flex flex-col justify-center min-h-[300px]">
          <h3 className="text-3xl font-bold mb-4">
            Optimise expense
            <br />
            Management as a team
          </h3>
          <p className="text-sm text-white/50 mb-8">
            Bring harmony to team expenses with budget limits and real-time
            monitoring. Freedom for your staff. Peace of mind for you.
          </p>
          <div>
            <button className="px-6 py-3 bg-white text-black font-medium rounded-full hover:bg-white/90 transition-colors">
              Explore more
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
