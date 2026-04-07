interface SupportCard {
  id: number
  title: string
  image: string
}

const supportCards: SupportCard[] = [
  {
    id: 1,
    title: "Getting Started with Trust Wallet",
    image: "support1.svg",
  },
  {
    id: 2,
    title: "Buying and Cashing Out Crypto",
    image: "support2.svg",
  },
  {
    id: 3,
    title: "Generating Rewards",
    image: "support3.svg",
  },
  {
    id: 4,
    title: "Connecting to DeFi and dApps",
    image: "support4.svg",
  },
  {
    id: 5,
    title: "Security",
    image: "support5.svg",
  },
  {
    id: 6,
    title: "How-to Guides",
    image: "support6.svg",
  },
]

export default function SupportTopics() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-16">
      <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-12">Support topics</h2>

      <div className="grid md:grid-cols-3 gap-6">
        {supportCards.map((card) => (
          <div
            key={card.id}
            className="bg-card border border-border rounded-2xl p-6 cursor-pointer hover:shadow-lg transition hover:border-blue-400"
          >
            <img
              src={card.image || "/placeholder.svg"}
              alt={card.title}
              className="block mx-auto h-40 object-cover rounded-lg mb-4"
            />
            <p className="text-foreground font-medium text-center">{card.title}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
