interface CTASectionProps {
  tab: "parents" | "schools";
}

export default function CTASection({ tab }: CTASectionProps) {
  return (
    <section id="cta" className="py-20 relative overflow-hidden">
      <div className="blob-1 -right-20 -top-20" />
      <div className="blob-2 -left-20 bottom-0" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-primary rounded-3xl p-10 sm:p-14 text-center shadow-xl">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            {tab === "parents"
              ? "Ready to drop the mental load?"
              : "Give your parents the app they deserve"}
          </h2>
          <p className="text-white/80 text-lg max-w-xl mx-auto mb-8">
            {tab === "parents"
              ? "Join thousands of parents who finally feel on top of school life. It takes 30 seconds to get started."
              : "Transform how your school communicates with parents. Book a 15-minute demo and see SchoolRun in action."}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            {tab === "parents" ? (
              <>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-5 py-3.5 rounded-full text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accent shadow-md"
                />
                <button className="bg-accent hover:bg-yellow-400 text-gray-900 font-bold px-8 py-3.5 rounded-full transition-all shadow-md hover:shadow-lg whitespace-nowrap">
                  Get Early Access
                </button>
              </>
            ) : (
              <a
                href="#"
                className="bg-white hover:bg-gray-50 text-primary font-bold px-10 py-3.5 rounded-full text-lg transition-all shadow-md hover:shadow-lg"
              >
                Book a Demo
              </a>
            )}
          </div>

          <p className="text-white/50 text-sm mt-4">
            {tab === "parents"
              ? "Free forever for one child. No credit card needed."
              : "Free pilot available. No commitment required."}
          </p>
        </div>
      </div>
    </section>
  );
}
