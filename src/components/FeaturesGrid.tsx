interface FeaturesGridProps {
  tab: "parents" | "schools";
}

const parentFeatures = [
  {
    icon: "📬",
    color: "bg-primary/10 text-primary",
    title: "AI Email Reader",
    desc: "Automatically reads school emails and pulls out the actions, dates, and details that matter to you.",
  },
  {
    icon: "📋",
    color: "bg-secondary/10 text-secondary",
    title: "Smart Task List",
    desc: "Consent forms, payments, dress-up days — all turned into a clear to-do list with deadlines per child.",
  },
  {
    icon: "📅",
    color: "bg-accent/20 text-yellow-600",
    title: "Weekly Itinerary",
    desc: "One beautiful view of the week ahead. What each child needs, when they need it, day by day.",
  },
  {
    icon: "👶",
    color: "bg-success/10 text-green-600",
    title: "Multi-Child, Multi-School",
    desc: "Filter by child, even across different schools. Everything in one place, finally.",
  },
];

const schoolFeatures = [
  {
    icon: "📧",
    color: "bg-primary/10 text-primary",
    title: "Email Integration",
    desc: "Connect your existing school email system. We read it so parents don't have to.",
  },
  {
    icon: "📅",
    color: "bg-secondary/10 text-secondary",
    title: "Calendar & Events",
    desc: "Sync your school calendar. Parents see only the events relevant to their children.",
  },
  {
    icon: "🍽️",
    color: "bg-accent/20 text-yellow-600",
    title: "Food Menus",
    desc: "Daily and weekly menus at parents' fingertips. No more searching the website.",
  },
  {
    icon: "🚌",
    color: "bg-success/10 text-green-600",
    title: "Bus & Transport",
    desc: "Routes, timings, and live updates. Parents know exactly when and where.",
  },
  {
    icon: "📝",
    color: "bg-danger/10 text-red-500",
    title: "Bookings & Consent",
    desc: "Parents' evenings, trip consent, event sign-ups — one click, not a chain of emails.",
  },
  {
    icon: "🏅",
    color: "bg-primary/10 text-primary",
    title: "Sports & Activities",
    desc: "Fixtures, clubs, after-school activities. All in one place, filterable by child.",
  },
];

export default function FeaturesGrid({ tab }: FeaturesGridProps) {
  const features = tab === "parents" ? parentFeatures : schoolFeatures;

  return (
    <section id="features" className="py-20 relative">
      <div className="blob-1 -left-40 top-20" />
      <div className="blob-3 right-0 bottom-0" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-14">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            Features
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-3 mb-4">
            {tab === "parents"
              ? "Everything you need, nothing you don't"
              : "All your data sources, one platform"}
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            {tab === "parents"
              ? "SchoolRun does the reading so you can do the parenting."
              : "We pull data from everywhere your school already publishes, and turn it into a parent experience that actually works."}
          </p>
        </div>

        <div
          className={`grid grid-cols-1 sm:grid-cols-2 ${
            tab === "schools" ? "lg:grid-cols-3" : "lg:grid-cols-2"
          } gap-6`}
        >
          {features.map((f, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-6 shadow-md border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all group"
            >
              <div
                className={`w-12 h-12 rounded-xl ${f.color} flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform`}
              >
                {f.icon}
              </div>
              <h3 className="font-bold text-gray-900 text-lg mb-2">{f.title}</h3>
              <p className="text-muted leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
