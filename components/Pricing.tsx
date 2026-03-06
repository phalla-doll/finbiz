import { Check } from "lucide-react";

const plans = [
  {
    name: "Basic",
    desc: "Get a professional website designed according to your needs.",
    price: "$499",
    features: [
      "Get a fully designed Website.",
      "Webflow Development",
      "Limited Support",
    ],
    buttonText: "Get started",
    popular: false,
  },
  {
    name: "Pro",
    desc: "Get a professional website designed according to your needs.",
    price: "$499",
    features: [
      "Get a fully designed Website.",
      "Webflow Development",
      "Limited Support",
      "Standard integrations",
      "Email support",
      "Email support",
    ],
    buttonText: "Get started",
    popular: true,
  },
  {
    name: "Enterprise",
    desc: "Get a professional website designed according to your needs.",
    price: "$999",
    features: [
      "Get a fully designed Website.",
      "Webflow Development",
      "Limited Support",
      "Standard integrations",
      "Email support",
      "Email support",
      "Email support",
      "Email support",
    ],
    buttonText: "Contact Us",
    popular: false,
  },
];

export default function Pricing() {
  return (
    <section className="px-6 py-24 max-w-7xl mx-auto w-full flex flex-col items-center">
      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold mb-6">
        Pricing
      </div>

      <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 text-center">
        Find the right plan
      </h2>

      <p className="text-white/60 text-center max-w-2xl mb-16">
        &quot;Invest in your company&apos;s future with our comprehensive
        financial solution. Contact us for pricing details and see how we can
        help you streamline your finances and reach your business goals.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl">
        {plans.map((plan, i) => (
          <div
            key={i}
            className={`relative bg-bg-card border ${plan.popular ? "border-primary/50" : "border-border-card"} rounded-3xl p-8 flex flex-col`}
          >
            {plan.popular && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-bg-card border border-primary/50 text-primary text-xs font-semibold rounded-full shadow-[0_0_15px_rgba(163,230,53,0.2)] flex items-center gap-1.5">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                Popular
              </div>
            )}
            <h3 className="text-2xl font-bold mb-4 text-center">{plan.name}</h3>
            <p className="text-sm text-white/50 text-center mb-8 h-10">
              {plan.desc}
            </p>
            <div className="flex items-baseline justify-center gap-1 mb-10">
              <span className="text-5xl font-bold">{plan.price}</span>
              <span className="text-white/50">/month</span>
            </div>
            <ul className="flex-1 space-y-4 mb-10">
              {plan.features.map((feature, j) => (
                <li
                  key={j}
                  className="flex items-start gap-3 text-sm text-white/80"
                >
                  <Check className="w-5 h-5 text-primary shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <button
              className={`w-full py-3 rounded-full font-medium transition-colors ${
                plan.name === "Enterprise"
                  ? "bg-primary text-black hover:bg-primary-hover"
                  : plan.popular
                    ? "bg-white text-black hover:bg-white/90"
                    : "bg-white/5 border border-white/10 text-white hover:bg-white/10"
              }`}
            >
              {plan.buttonText}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
