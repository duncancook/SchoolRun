export default function HowItWorks() {
  const steps = [
    {
      number: "1",
      color: "bg-primary",
      title: "Connect your email",
      desc: "Link the email address where you receive school communications. Takes 30 seconds.",
    },
    {
      number: "2",
      color: "bg-secondary",
      title: "AI reads & organises",
      desc: "Our AI scans every school email, extracts dates, deadlines, and actions, and assigns them to the right child.",
    },
    {
      number: "3",
      color: "bg-accent",
      title: "You see only what matters",
      desc: "Open SchoolRun to a clean task list and weekly view. No noise, no stress, nothing forgotten.",
    },
  ];

  return (
    <section id="how-it-works" className="py-20 bg-white relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="text-secondary font-semibold text-sm uppercase tracking-wider">
            How It Works
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-3 mb-4">
            Three steps to sanity
          </h2>
          <p className="text-muted text-lg max-w-xl mx-auto">
            Set it up once, and SchoolRun handles the rest.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <div key={i} className="text-center">
              <div
                className={`w-14 h-14 ${step.color} rounded-2xl flex items-center justify-center text-white font-extrabold text-xl mx-auto mb-5 shadow-lg`}
              >
                {step.number}
              </div>
              <h3 className="font-bold text-gray-900 text-lg mb-2">
                {step.title}
              </h3>
              <p className="text-muted leading-relaxed">{step.desc}</p>

              {i < steps.length - 1 && (
                <div className="hidden md:block absolute">
                  {/* Arrow connector would go here in a production build */}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
