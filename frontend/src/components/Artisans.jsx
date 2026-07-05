import weaverImg  from '../assets/artisan_weaver.png'
import painterImg from '../assets/artisan_painter.png'
import incenseImg from '../assets/artisan_incense.png'

const artisans = [
  {
    img: weaverImg,
    name: 'Malati Debbarma',
    craft: 'Master Weaver',
    desc: 'With over 30 years of experience, Malati weaves traditional Rignai and Risa fabrics using techniques passed down through generations in her village.',
  },
  {
    img: painterImg,
    name: 'Ranjit Chakma',
    craft: 'Folk Painter',
    desc: 'Ranjit brings Kokborok mythology to life through vibrant folk paintings that capture the spiritual essence of Tripura\'s tribal culture.',
  },
  {
    img: incenseImg,
    name: 'Sunita Reang',
    craft: 'Incense Artisan',
    desc: 'Sunita crafts hand-rolled agarbatti using forest herbs and resins — a sacred tradition her family has practiced for over five generations.',
  },
]

export default function Artisans() {
  return (
    <section id="artisans" className="py-20 px-10">
      <div className="flex justify-between items-end mb-12">
        <div>
          <div className="text-[12px] uppercase tracking-widest text-saffron font-semibold mb-2">The Makers</div>
          <h2 className="font-playfair text-[40px] font-bold text-earth leading-tight">
            Meet Our<br />Artisans
          </h2>
        </div>
        <button className="text-[13px] text-saffron font-medium flex items-center gap-1 bg-transparent border-none cursor-pointer">
          See All →
        </button>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {artisans.map(({ img, name, craft, desc }) => (
          <div
            key={name}
            className="bg-white rounded-[20px] overflow-hidden border border-gold/10 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(45,74,47,0.12)] transition-all"
          >
            <div
              className="h-[200px]"
              style={{ backgroundImage: `url(${img})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
            />
            <div className="p-5">
              <div className="font-playfair text-[17px] font-bold text-text-dark mb-1">{name}</div>
              <div className="text-[12px] text-saffron font-semibold uppercase tracking-widest mb-2">{craft}</div>
              <p className="text-[13px] text-text-muted leading-[1.7]">{desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
