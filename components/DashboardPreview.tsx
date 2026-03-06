"use client";

import {
  LineChart,
  Line,
  ResponsiveContainer,
  YAxis,
  XAxis,
  Tooltip,
} from "recharts";

const data = [
  { time: "12:00AM", value: 3000 },
  { time: "01:00AM", value: 4500 },
  { time: "02:00AM", value: 3200 },
  { time: "03:00AM", value: 6000 },
  { time: "04:00AM", value: 4800 },
  { time: "05:00AM", value: 7000 },
  { time: "06:00AM", value: 5500 },
  { time: "07:00AM", value: 8000 },
  { time: "08:00AM", value: 6500 },
  { time: "09:00AM", value: 9000 },
  { time: "10:00AM", value: 7500 },
  { time: "11:00AM", value: 8500 },
];

export default function DashboardPreview() {
  return (
    <section className="px-6 py-20 max-w-7xl mx-auto w-full">
      <div className="bg-bg-card border border-border-card rounded-3xl p-6 md:p-8 shadow-2xl">
        {/* Top Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 flex justify-between items-center">
            <div>
              <p className="text-sm text-white/60 mb-2">Total Profit</p>
              <h3 className="text-3xl font-bold">$320.240</h3>
            </div>
            <div className="flex flex-col items-end">
              <span className="text-primary text-sm font-medium mb-2">
                +18.23
              </span>
              <div className="flex items-end gap-1 h-8">
                {[40, 70, 50, 90].map((h, i) => (
                  <div
                    key={i}
                    className="w-1.5 bg-primary rounded-t-sm"
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
            </div>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 flex justify-between items-center">
            <div>
              <p className="text-sm text-white/60 mb-2">Total revenue</p>
              <h3 className="text-3xl font-bold">$430.690</h3>
            </div>
            <div className="flex flex-col items-end">
              <span className="text-red-500 text-sm font-medium mb-2">
                +28.35
              </span>
              <div className="flex items-end gap-1 h-8">
                {[60, 40, 80, 50].map((h, i) => (
                  <div
                    key={i}
                    className="w-1.5 bg-red-500 rounded-t-sm"
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
            </div>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 flex justify-between items-center">
            <div>
              <p className="text-sm text-white/60 mb-2">Product sold</p>
              <h3 className="text-3xl font-bold">$500.000</h3>
            </div>
            <div className="flex flex-col items-end">
              <span className="text-blue-500 text-sm font-medium mb-2">
                +28.35
              </span>
              <div className="flex items-end gap-1 h-8">
                {[50, 80, 60, 100].map((h, i) => (
                  <div
                    key={i}
                    className="w-1.5 bg-blue-500 rounded-t-sm"
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column */}
          <div className="lg:col-span-3 flex flex-col gap-6">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
              <p className="text-sm text-white/60 mb-2">Total Balance</p>
              <h3 className="text-4xl font-bold mb-6">$540.0</h3>
              <button className="w-full py-2.5 bg-white text-black font-medium rounded-xl hover:bg-white/90 transition-colors">
                Transfer
              </button>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 flex justify-between items-center">
              <div>
                <p className="text-sm text-white/60 mb-2">Total Income</p>
                <h3 className="text-2xl font-bold">$420.0</h3>
              </div>
              <span className="text-xs font-medium text-white/40">92%</span>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 flex justify-between items-center">
              <div>
                <p className="text-sm text-white/60 mb-2">Total Expense</p>
                <h3 className="text-2xl font-bold">$270.0</h3>
              </div>
              <span className="text-xs font-medium text-white/40">92%</span>
            </div>
          </div>

          {/* Middle Column - Chart */}
          <div className="lg:col-span-6 bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-col">
            <div className="flex justify-between items-center mb-6">
              <h4 className="font-medium">Spend Overview</h4>
              <div className="flex gap-4 text-xs text-white/40">
                <button className="hover:text-white transition-colors">
                  Daily
                </button>
                <button className="text-white font-medium">Weekly</button>
                <button className="hover:text-white transition-colors">
                  Monthly
                </button>
                <button className="hover:text-white transition-colors">
                  Yearly
                </button>
              </div>
            </div>
            <div className="flex-1 min-h-[200px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data}>
                  <XAxis dataKey="time" hide />
                  <YAxis hide domain={["dataMin - 1000", "dataMax + 1000"]} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#111",
                      border: "1px solid #262626",
                      borderRadius: "8px",
                    }}
                    itemStyle={{ color: "#a3e635" }}
                  />
                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke="#a3e635"
                    strokeWidth={2}
                    dot={false}
                    activeDot={{
                      r: 6,
                      fill: "#a3e635",
                      stroke: "#111",
                      strokeWidth: 2,
                    }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Right Column - Progress Bars */}
          <div className="lg:col-span-3 bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-col justify-between">
            {[
              { label: "Employee", progress: 80 },
              { label: "Independent Contractor", progress: 40 },
              { label: "Contracted Employee", progress: 60 },
              { label: "Stakeholders", progress: 90 },
            ].map((item, i) => (
              <div key={i} className="mb-4 last:mb-0">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-white/80">{item.label}</span>
                </div>
                <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-white/40 rounded-full"
                    style={{ width: `${item.progress}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
