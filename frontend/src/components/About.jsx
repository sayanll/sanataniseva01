import storyImg from '../assets/story_image.png'

const stats = [
  { num: '120+', label: 'Artisans supported',  bg: 'from-beige to-[#E0D0B8]' },
  { num: '15K+', label: 'Happy customers',     bg: 'from-earth-pale to-[#C8DCC8]' },
  { num: '28',   label: 'Craft traditions',    bg: 'from-[#F0E4D4] to-[#DCC8A8]' },
  { num: '5★',   label: 'Average rating',      bg: 'from-saffron-light to-saffron' },
]

export default function About() {
  return (
    <section id="about" className="py-20 px-10">
      {/* Story row */}
      <div className="grid grid-cols-2 gap-16 items-center mb-10">
        <div>
          <div className="text-[12px] uppercase tracking-widest text-saffron font-semibold mb-2">Our Story</div>
          <h2 className="font-playfair text-[40px] font-bold text-earth leading-tight">
            Supporting Local,<br />Preserving Culture
          </h2>
          <p className="text-[15px] text-text-muted leading-relaxed my-5">
            Sanatani Sewa was born from a simple belief — that every handmade object carries the spirit of its maker. We connect Tripura's talented artisans directly with people who value authenticity, craftsmanship, and cultural heritage.
          </p>
          <p className="text-[15px] text-text-muted leading-relaxed mb-7">
            When you buy from us, you're not just purchasing a product — you're sustaining a family, a tradition, and a way of life that has flourished for centuries.
          </p>
          <button className="bg-transparent text-earth border-[1.5px] border-earth px-7 py-3 rounded-full text-[14px] font-medium cursor-pointer hover:bg-earth hover:text-white transition-all">
            Learn Our Story →
          </button>
        </div>
        <div
          className="rounded-3xl overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.1)] min-h-[300px]"
          style={{ backgroundImage: `url(${storyImg})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
        />
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4 mb-20">
        {stats.map(({ num, label, bg }) => (
          <div
            key={label}
            className={`bg-gradient-to-br ${bg} rounded-[20px] p-7 text-center`}
          >
            <div className="font-playfair text-[36px] font-bold text-earth">{num}</div>
            <div className="text-[13px] text-text-muted mt-1">{label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
