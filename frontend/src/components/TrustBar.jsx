const items = [
  { icon: '🚚', text: 'Free Delivery', sub: 'Orders above ₹499' },
  { icon: '✋', text: '100% Handmade', sub: 'Authentic craftsmanship' },
  { icon: '🌿', text: 'Organic & Natural', sub: 'No harmful chemicals' },
  { icon: '🔒', text: 'Secure Payments', sub: 'Razorpay / UPI' },
  { icon: '↩️', text: 'Easy Returns', sub: '7-day return policy' },
]

export default function TrustBar() {
  return (
    <div className="bg-beige border-t border-b border-gold/15 py-4 px-10 flex overflow-hidden">
      {items.map(({ icon, text, sub }, i) => (
        <div
          key={text}
          className={`flex-1 flex items-center gap-2.5 px-6 ${i < items.length - 1 ? 'border-r border-gold/15' : ''}`}
        >
          <span className="text-xl">{icon}</span>
          <div>
            <div className="text-[12px] text-text-mid font-medium">{text}</div>
            <div className="text-[11px] text-text-muted">{sub}</div>
          </div>
        </div>
      ))}
    </div>
  )
}
