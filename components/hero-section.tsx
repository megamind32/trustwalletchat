export default function HeroSection() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-16 md:py-24">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">How can we help you</h1>
          <input
            type="text"
            placeholder="Search our FAQs"
            className="w-full px-6 py-3 rounded-full border border-border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>

        <div className="flex justify-center">
          <img
            src="/history.svg"
            alt="Support illustration"
            className="w-64 h-64 object-cover rounded-3xl"
          />
        </div>
      </div>
    </section>
  )
}
