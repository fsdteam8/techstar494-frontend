import { CheckCircle } from "lucide-react"

export default function PaymentSuccessPage() {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden flex items-center justify-center">
      {/* Confetti Animation */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 50 }).map((_, i) => (
          <div
            key={i}
            className="confetti"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 py-16 max-w-2xl">
        {/* Success Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <CheckCircle className="w-24 h-24 text-primary animate-pulse" />
              <div className="absolute inset-0 w-24 h-24 rounded-full bg-primary/20 animate-ping" />
            </div>
          </div>

          <h1 className="text-4xl font-bold text-foreground mb-4 font-sans">Payment Successful! 🎉</h1>
          <p className="text-xl text-muted-foreground font-sans">
            Thank you for your purchase! Your order has been confirmed.
          </p>
        </div>
      </div>
    </div>
  )
}