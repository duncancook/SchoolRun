interface HeroProps {
  tab: "parents" | "schools";
}

const content = {
  parents: {
    badge: "For busy parents",
    headline: "Never miss a school thing again",
    subline:
      "SchoolRun reads your school emails, pulls out what matters, and organises everything into tasks and a weekly itinerary — per child, across every school.",
    cta: "Get Early Access",
    ctaSecondary: "See How It Works",
  },
  schools: {
    badge: "For forward-thinking schools",
    headline: "A parent platform that parents actually use",
    subline:
      "Bring emails, calendars, menus, buses, bookings, and more into one modern interface. Parents see only what's relevant to their children — one click away, not six.",
    cta: "Book a Demo",
    ctaSecondary: "See Features",
  },
};

export default function Hero({ tab }: HeroProps) {
  const c = content[tab];

  return (
    <section className="relative pt-32 sm:pt-40 pb-20 overflow-hidden">
      {/* Decorative blobs */}
      <div className="blob-1 -top-20 -right-40" />
      <div className="blob-2 top-40 -left-32" />
      <div className="blob-3 bottom-0 right-20" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto">
          {/* Badge */}
          <span className="inline-block bg-primary/10 text-primary font-semibold text-sm px-4 py-1.5 rounded-full mb-6">
            {c.badge}
          </span>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
            {c.headline.split(" ").map((word, i) => {
              const highlights =
                tab === "parents"
                  ? ["miss", "thing"]
                  : ["parents", "actually"];
              return highlights.includes(word.toLowerCase()) ? (
                <span key={i} className="text-primary">
                  {word}{" "}
                </span>
              ) : (
                <span key={i}>{word} </span>
              );
            })}
          </h1>

          {/* Subline */}
          <p className="text-lg sm:text-xl text-muted max-w-2xl mx-auto mb-10 leading-relaxed">
            {c.subline}
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#cta"
              className="bg-primary hover:bg-primary-dark text-white font-bold px-8 py-3.5 rounded-full text-lg transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              {c.cta}
            </a>
            <a
              href={tab === "parents" ? "#how-it-works" : "#features"}
              className="bg-white hover:bg-gray-50 text-gray-900 font-bold px-8 py-3.5 rounded-full text-lg transition-all shadow-md border border-gray-200"
            >
              {c.ctaSecondary}
            </a>
          </div>
        </div>

        {/* App Screenshot */}
        <div className="mt-16 max-w-sm mx-auto">
          <div className="bg-white rounded-3xl shadow-2xl p-3 border border-gray-100 transform hover:scale-[1.02] transition-transform">
            <div className="bg-gray-100 rounded-2xl h-[500px] flex items-center justify-center text-muted text-sm">
              <div className="text-center">
                <div className="text-4xl mb-3">📱</div>
                <p className="font-medium">App Preview</p>
                <p className="text-xs mt-1">Screenshot goes here</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
