"use client";

interface NavbarProps {
  activeTab: "parents" | "schools";
  onTabChange: (tab: "parents" | "schools") => void;
}

export default function Navbar({ activeTab, onTabChange }: NavbarProps) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-bg/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">SR</span>
          </div>
          <span className="font-extrabold text-xl text-gray-900">
            School<span className="text-primary">Run</span>
          </span>
        </div>

        {/* Tab Toggle */}
        <div className="hidden sm:flex bg-gray-100 rounded-full p-1">
          <button
            onClick={() => onTabChange("parents")}
            className={`px-5 py-1.5 rounded-full text-sm font-semibold transition-all ${
              activeTab === "parents"
                ? "bg-primary text-white shadow-md"
                : "text-muted hover:text-gray-900"
            }`}
          >
            For Parents
          </button>
          <button
            onClick={() => onTabChange("schools")}
            className={`px-5 py-1.5 rounded-full text-sm font-semibold transition-all ${
              activeTab === "schools"
                ? "bg-primary text-white shadow-md"
                : "text-muted hover:text-gray-900"
            }`}
          >
            For Schools
          </button>
        </div>

        {/* CTA */}
        <a
          href="#cta"
          className="bg-primary hover:bg-primary-dark text-white font-semibold px-5 py-2 rounded-full text-sm transition-colors shadow-md hover:shadow-lg"
        >
          {activeTab === "parents" ? "Get Early Access" : "Book a Demo"}
        </a>
      </div>

      {/* Mobile tab toggle */}
      <div className="sm:hidden flex justify-center pb-2">
        <div className="bg-gray-100 rounded-full p-1 flex">
          <button
            onClick={() => onTabChange("parents")}
            className={`px-4 py-1 rounded-full text-sm font-semibold transition-all ${
              activeTab === "parents"
                ? "bg-primary text-white shadow-md"
                : "text-muted"
            }`}
          >
            For Parents
          </button>
          <button
            onClick={() => onTabChange("schools")}
            className={`px-4 py-1 rounded-full text-sm font-semibold transition-all ${
              activeTab === "schools"
                ? "bg-primary text-white shadow-md"
                : "text-muted"
            }`}
          >
            For Schools
          </button>
        </div>
      </div>
    </nav>
  );
}
