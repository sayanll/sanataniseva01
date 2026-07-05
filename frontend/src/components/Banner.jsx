import bannerBg from '../assets/banner_bg.png'

const bannerStats = [
  { num: '500+', label: 'Products' },
  { num: '120+', label: 'Artisans' },
  { num: '15K+', label: 'Customers' },
  { num: '28',   label: 'Crafts' },
]

export default function Banner() {
  return (
    <div
      className="relative rounded-3xl overflow-hidden grid grid-cols-[1fr_auto] gap-10 items-center p-12 mb-20 mx-10"
      style={{ backgroundImage: `url(${bannerBg})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
    >
      <div className="absolute inset-0 bg-black/50" />

      <div className="relative z-10">
        <div className="text-[12px] uppercase tracking-widest text-white/60 mb-2">Special Offer</div>
        <h3 className="font-playfair text-[36px] font-bold text-white leading-tight mb-3">
          Celebrate India's<br />Living Heritage
        </h3>
        <p className="text-[14px] text-white/75 leading-relaxed max-w-[480px]">
          Shop authentic handcrafted products and support local artisans of Tripura. Every purchase makes a difference.
        </p>
        <div className="flex gap-3 mt-6">
          <button className="bg-saffron text-white border-none px-7 py-3 rounded-full text-[14px] font-medium cursor-pointer hover:bg-saffron-dark transition-all whitespace-nowrap">
            Shop Now
          </button>
          <button className="bg-transparent text-white border border-white/40 px-7 py-3 rounded-full text-[14px] font-medium cursor-pointer hover:bg-white/10 transition-all whitespace-nowrap">
            Learn More
          </button>
        </div>
      </div>

      <div className="relative z-10 grid grid-cols-2 gap-3">
        {bannerStats.map(({ num, label }) => (
          <div
            key={label}
            className="bg-white/10 border border-white/15 rounded-[14px] px-5 py-4 text-center"
          >
            <div className="font-playfair text-[26px] font-bold text-white">{num}</div>
            <div className="text-[11px] text-white/60 uppercase tracking-widest mt-0.5">{label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
