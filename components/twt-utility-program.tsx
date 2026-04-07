import { Button } from "@/components/ui/button"

export default function TwtUtilityProgram() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-16">
      <div className="bg-card border border-border rounded-3xl p-8 md:p-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Introducing the TWT Utility Program</h2>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              If you support Trust Wallet by holding at least 50 TWT in your wallet, you get access to expedited replies
              on all your questions to our CS team and premium content on the support page.
            </p>
            <p className="text-muted-foreground mb-8">Stay tuned for more, this is just the beginning</p>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-6">Read Our Latest Blog</Button>
          </div>

          <div className="flex justify-center">
            <img
              src="/twt-utility.svg"
              alt="TWT Utility Program"
              className="w-64 h-auto object-cover rounded-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
