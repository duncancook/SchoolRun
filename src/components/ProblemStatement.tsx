interface ProblemStatementProps {
  tab: "parents" | "schools";
}

const content = {
  parents: {
    tagline: "Sound familiar?",
    headline: "The school mental load is real",
    description:
      "Consent forms, lunch money, dress-up days, sports kits, parents' evenings, cake sales... Multiply that by the number of kids, across different schools, and it's a full-time job just keeping track. The guilt of forgetting is worse than the task itself.",
    cards: [
      { icon: "📧", title: "Buried in emails", desc: "Important actions lost in walls of text" },
      { icon: "🧠", title: "Mental overload", desc: "Trying to remember what's needed and when" },
      { icon: "😰", title: "Fear of forgetting", desc: "That sinking feeling when you miss a deadline" },
      { icon: "👨‍👩‍👧‍👦", title: "Multiple kids", desc: "Different schools, different systems, double the chaos" },
    ],
  },
  schools: {
    tagline: "The communication gap",
    headline: "You send it. They don't see it.",
    description:
      "Schools work hard to communicate with parents — emails, newsletters, websites, apps. But parents are overwhelmed, and the important stuff gets lost. Engagement drops, the office gets flooded with repeat questions, and parents feel out of the loop.",
    cards: [
      { icon: "📨", title: "Info everywhere", desc: "Emails, websites, apps — parents can't keep up" },
      { icon: "🔇", title: "Low engagement", desc: "Important messages go unread" },
      { icon: "📞", title: "Office overload", desc: "Repeat queries about already-shared info" },
      { icon: "🤷", title: "Generic comms", desc: "Parents receive info not relevant to their child" },
    ],
  },
};

export default function ProblemStatement({ tab }: ProblemStatementProps) {
  const c = content[tab];

  return (
    <section className="py-20 relative">
      <div className="blob-2 -right-40 top-0" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <span className="text-secondary font-semibold text-sm uppercase tracking-wider">
            {c.tagline}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-3 mb-4">
            {c.headline}
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto leading-relaxed">
            {c.description}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {c.cards.map((card, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-6 shadow-md border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all"
            >
              <div className="text-3xl mb-3">{card.icon}</div>
              <h3 className="font-bold text-gray-900 mb-1">{card.title}</h3>
              <p className="text-muted text-sm">{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
