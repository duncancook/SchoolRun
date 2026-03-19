export default function ValueProps() {
  const props = [
    {
      stat: "1 click",
      highlight: "not 6, 7, 8, or 9",
      desc: "Everything parents need is one tap away. No digging through emails, websites, and apps.",
    },
    {
      stat: "3x",
      highlight: "higher engagement",
      desc: "When parents can actually find information, they read it. Engagement goes through the roof.",
    },
    {
      stat: "80%",
      highlight: "fewer repeat queries",
      desc: "Parents find answers themselves. Your school office gets its time back.",
    },
  ];

  return (
    <section className="py-20 bg-white relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            The Impact
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-3 mb-4">
            Modern software, real results
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {props.map((p, i) => (
            <div
              key={i}
              className="text-center bg-bg rounded-2xl p-8 border border-gray-100"
            >
              <div className="text-4xl font-extrabold text-primary mb-1">
                {p.stat}
              </div>
              <div className="text-sm font-semibold text-secondary uppercase tracking-wider mb-3">
                {p.highlight}
              </div>
              <p className="text-muted leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
