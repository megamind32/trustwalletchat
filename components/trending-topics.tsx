interface TopicCard {
  id: number
  title: string
  image: string
}

const topics: TopicCard[] = [
  {
    id: 1,
    title: "How to transfer funds to my bank account",
    image: "/trending1.svg",
  },
  {
    id: 2,
    title: "Report Scam & Fraud",
    image: "/trending2.svg",
  },
  {
    id: 3,
    title: "Send funds to the wrong network",
    image: "/trending3.svg",
  },
  {
    id: 4,
    title: "Lost Recovery Phrase or Private Key",
    image: "/trending4.svg",
  },
  {
    id: 5,
    title: "What to do if Selling Crypto in-app Fails",
    image: "trending5.svg",
  },
  {
    id: 6,
    title: "How to Locate Missing Funds",
    image: "trending6.svg",
  },
]

export default function TrendingTopics() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-16">
      <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-12">Trending topics</h2>

      <div className="grid md:grid-cols-3 gap-6">
        {topics.map((topic) => (
          <div
            key={topic.id}
            className="bg-card border border-border rounded-2xl p-6 cursor-pointer hover:shadow-lg transition hover:border-blue-400"
          >
            <img
              src={topic.image || "/placeholder.svg"}
              alt={topic.title}
              className="block mx-auto h-40 object-cover rounded-lg mb-4"
            />
            <p className="text-foreground font-medium text-center">{topic.title}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
