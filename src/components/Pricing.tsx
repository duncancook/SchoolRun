interface PricingProps {
  tab: "parents" | "schools";
}

const parentPlans = [
  {
    name: "Free",
    price: "£0",
    period: "forever",
    description: "Get started with one child",
    features: [
      "1 child",
      "AI email reading",
      "Weekly itinerary",
      "Task list with deadlines",
      "Push notifications",
    ],
    cta: "Get Started Free",
    highlighted: false,
  },
  {
    name: "Family",
    price: "£3.99",
    period: "/month",
    description: "For families with multiple children",
    features: [
      "Unlimited children",
      "Multiple schools",
      "Priority AI processing",
      "Shared family calendar export",
      "Email & in-app support",
      "Early access to new features",
    ],
    cta: "Start Free Trial",
    highlighted: true,
  },
];

const schoolPlans = [
  {
    name: "Starter",
    price: "Free",
    period: "pilot",
    description: "Try SchoolRun with a year group",
    features: [
      "Up to 100 families",
      "Email integration",
      "Calendar sync",
      "Basic analytics",
      "Email support",
    ],
    cta: "Start Pilot",
    highlighted: false,
  },
  {
    name: "School",
    price: "Custom",
    period: "pricing",
    description: "Full school rollout",
    features: [
      "Unlimited families",
      "All data source integrations",
      "Food menus & transport",
      "Bookings & consent forms",
      "Dedicated account manager",
      "Priority support & training",
    ],
    cta: "Book a Demo",
    highlighted: true,
  },
];

export default function Pricing({ tab }: PricingProps) {
  const plans = tab === "parents" ? parentPlans : schoolPlans;

  return (
    <section id="pricing" className="py-20 relative">
      <div className="blob-3 -left-20 top-10" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-14">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            Pricing
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-3 mb-4">
            {tab === "parents"
              ? "Simple, parent-friendly pricing"
              : "Flexible plans for every school"}
          </h2>
          <p className="text-muted text-lg max-w-xl mx-auto">
            {tab === "parents"
              ? "Start free. Upgrade when your family needs it."
              : "Start with a free pilot. Scale when you're ready."}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {plans.map((plan, i) => (
            <div
              key={i}
              className={`rounded-2xl p-8 transition-all ${
                plan.highlighted
                  ? "bg-primary text-white shadow-xl scale-[1.02]"
                  : "bg-white border border-gray-200 shadow-md"
              }`}
            >
              <h3
                className={`font-bold text-lg mb-1 ${
                  plan.highlighted ? "text-white" : "text-gray-900"
                }`}
              >
                {plan.name}
              </h3>
              <p
                className={`text-sm mb-4 ${
                  plan.highlighted ? "text-white/70" : "text-muted"
                }`}
              >
                {plan.description}
              </p>

              <div className="mb-6">
                <span
                  className={`text-4xl font-extrabold ${
                    plan.highlighted ? "text-white" : "text-gray-900"
                  }`}
                >
                  {plan.price}
                </span>
                <span
                  className={`text-sm ml-1 ${
                    plan.highlighted ? "text-white/60" : "text-muted"
                  }`}
                >
                  {plan.period}
                </span>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((f, j) => (
                  <li key={j} className="flex items-start gap-2 text-sm">
                    <span
                      className={`mt-0.5 ${
                        plan.highlighted ? "text-accent" : "text-success"
                      }`}
                    >
                      ✓
                    </span>
                    <span
                      className={
                        plan.highlighted ? "text-white/90" : "text-gray-700"
                      }
                    >
                      {f}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href="#cta"
                className={`block text-center font-bold py-3 rounded-full transition-all ${
                  plan.highlighted
                    ? "bg-white text-primary hover:bg-gray-50 shadow-md"
                    : "bg-primary text-white hover:bg-primary-dark shadow-md"
                }`}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
