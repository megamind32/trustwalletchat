import Link from "next/link"

interface FooterColumn {
  title: string
  links: string[]
}

const footerColumns: FooterColumn[] = [
  {
    title: "Wallet",
    links: ["Mobile App", "Browser Extension"],
  },
  {
    title: "Features",
    links: ["Buy Crypto", "Swaps", "Staking", "NFTs", "Security", "SWIFT: Smart Contract Wallet"],
  },
  {
    title: "Build",
    links: ["Developer Docs", "Wallet Core", "Submit dApp", "Get assets listed"],
  },
  {
    title: "Support",
    links: ["FAQ", "Contact Us"],
  },
  {
    title: "About",
    links: ["About Us", "Careers", "Press Kit", "Terms of Service", "Privacy Notice", "Cookie Notice", "Blog"],
  },
]

const socialIcons = [
  { name: "Facebook", icon: "f" },
  { name: "GitHub", icon: "⚙️" },
  { name: "Instagram", icon: "📷" },
  { name: "Twitter", icon: "𝕏" },
  { name: "Discord", icon: "💬" },
  { name: "YouTube", icon: "▶️" },
  { name: "Telegram", icon: "✈️" },
  { name: "Email", icon: "✉️" },
]

export default function Footer() {
  return (
    <footer className="bg-card border-t border-border mt-16">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          {footerColumns.map((column) => (
            <div key={column.title}>
              <h3 className="font-bold text-foreground mb-4">{column.title}</h3>
              <ul className="space-y-2">
                {column.links.map((link) => (
                  <li key={link}>
                    <Link href="#" className="text-muted-foreground hover:text-foreground transition text-sm">
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <img
            src="/trust.svg"
            alt="Support illustration"
            className="w-28 h-auto object-cover rounded-3xl"
          />
          </div>

          <div className="flex items-center gap-3">
            {socialIcons.map((social) => (
              <a
                key={social.name}
                href="#"
                className="w-10 h-10 bg-foreground text-background rounded-full flex items-center justify-center hover:bg-blue-600 hover:text-white transition text-sm font-bold"
                title={social.name}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-sm">© 2025 Trust Wallet. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <img src="/iso-certification.jpg" alt="ISO 27001" className="h-10" />
            <img src="/iso-certification.jpg" alt="ISO 27001" className="h-10" />
          </div>
        </div>
      </div>
    </footer>
  )
}
