import AIToolsFilter from "@/components/AIToolsFilter";

export const metadata = {
  title: "AI Tools Directory | NewsFlow",
  description: "Curated list of the best AI tools for productivity, coding, design, and more.",
};

export default function AIToolsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {}
      <div className="text-center mb-16 space-y-4">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight" style={{ fontFamily: "var(--font-serif)" }}>
          AI Tools <span className="gradient-text">Directory</span>
        </h1>
        <p className="text-xl text-[var(--color-text-secondary)] max-w-2xl mx-auto">
          Hand-picked tools to help you work smarter, faster, and better with artificial intelligence.
        </p>
      </div>

      {}
      <AIToolsFilter />
    </div>
  );
}
