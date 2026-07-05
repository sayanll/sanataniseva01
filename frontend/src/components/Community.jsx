import storyImg from '../assets/story_image.png'

export default function Community() {
  return (
    <section
      id="contact"
      className="relative py-20 px-10 text-center text-white"
      style={{ backgroundImage: `url(${storyImg})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
    >
      <div className="absolute inset-0 bg-earth/85" />
      <div className="relative z-10">
        <h2 className="font-playfair text-[44px] font-bold text-white mb-3">Join Our Community</h2>
        <p className="text-[15px] text-white/70 max-w-[480px] mx-auto mb-9 leading-relaxed">
          Follow us on social media for stories of our artisans, behind-the-scenes craftsmanship, and exclusive offers.
        </p>
        <div className="flex gap-3 justify-center flex-wrap">
          {['📸 Instagram', '📘 Facebook', '🐦 Twitter', '▶️ YouTube'].map((s, i) => (
            <button
              key={s}
              className={`border px-5 py-2.5 rounded-full text-[13px] font-dm cursor-pointer transition-all ${
                i === 0
                  ? 'bg-saffron border-saffron text-white'
                  : 'bg-white/10 border-white/20 text-white hover:bg-white/20'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
