const reviews = [
  { text: 'The Rignai saree I ordered is absolutely stunning. The quality is beyond what I expected, and knowing it was made by a local artisan makes it even more special.', name: 'Priya Sharma', location: 'Mumbai', avatar: '#E07B39' },
  { text: 'My bamboo vase set arrived beautifully packed. The craftsmanship is incredible — each piece is unique. I\'ll definitely be ordering more gifts from here.', name: 'Rahul Das', location: 'Kolkata', avatar: '#2D4A2F' },
  { text: 'The agarbatti smells divine and lasts so long. Pure, natural, and authentic. This is exactly what we need — more platforms supporting our local artisans.', name: 'Ananya Roy', location: 'Delhi', avatar: '#C8922A' },
]

export default function Reviews() {
  return (
    <section id="reviews" className="py-20 px-10 bg-beige">
      <div className="text-center mb-12">
        <div className="text-[12px] uppercase tracking-widest text-saffron font-semibold mb-2">What Customers Say</div>
        <h2 className="font-playfair text-[40px] font-bold text-earth">Loved by Many</h2>
      </div>

      <div className="grid grid-cols-3 gap-5">
        {reviews.map(({ text, name, location, avatar }) => (
          <div key={name} className="bg-white rounded-[16px] p-5 border border-gold/10">
            <div className="text-gold text-sm mb-2.5">★★★★★</div>
            <p className="text-[13px] text-text-mid leading-[1.7] mb-3 italic">"{text}"</p>
            <div className="flex items-center gap-2.5">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-[13px] font-semibold text-white flex-shrink-0"
                style={{ backgroundColor: avatar }}
              >
                {name[0]}
              </div>
              <div>
                <div className="text-[13px] font-semibold text-text-dark">{name}</div>
                <div className="text-[11px] text-text-muted">{location}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
