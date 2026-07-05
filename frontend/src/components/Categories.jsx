import incense from '../assets/product_incense.png'
import painting from '../assets/product_painting.png'
import saree from '../assets/product_saree.png'
import vase from '../assets/product_vase.png'
import honey from '../assets/product_honey.png'
import idol from '../assets/product_idol.png'
import decor from '../assets/category_decor.png'
import gift from '../assets/category_gift.png'

const categories = [
  { img: incense,  title: 'Agarbatti & Dhoop',    count: '42 products' },
  { img: painting, title: 'Handmade Paintings',   count: '28 products' },
  { img: saree,    title: 'Traditional Clothing',  count: '65 products' },
  { img: vase,     title: 'Bamboo & Cane Crafts',  count: '53 products' },
  { img: honey,    title: 'Organic Products',      count: '37 products' },
  { img: idol,     title: 'Handicrafts',           count: '89 products' },
  { img: decor,    title: 'Home Décor',            count: '74 products' },
  { img: gift,     title: 'Gift Collections',      count: '21 curated sets' },
]

export default function Categories() {
  return (
    <section id="categories" className="py-20 px-10">
      <div className="flex justify-between items-end mb-12">
        <div>
          <div className="text-[12px] uppercase tracking-widest text-saffron font-semibold mb-2">Browse by Category</div>
          <h2 className="font-playfair text-[40px] font-bold text-earth leading-tight">
            Shop Our<br />Collections
          </h2>
        </div>
        <button className="text-[13px] text-saffron font-medium flex items-center gap-1 bg-transparent border-none cursor-pointer">
          See All →
        </button>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {categories.map(({ img, title, count }) => (
          <div
            key={title}
            className="rounded-[20px] overflow-hidden relative min-h-[140px] flex flex-col justify-between p-6 cursor-pointer hover:-translate-y-1 transition-transform"
            style={{ backgroundImage: `url(${img})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
          >
            {/* overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-black/20" />
            <div className="relative z-10 mt-auto">
              <div className="text-[14px] font-semibold text-white">{title}</div>
              <div className="text-[12px] text-white/80 mt-1">{count}</div>
            </div>
            <div className="relative z-10 self-end w-7 h-7 bg-white/70 rounded-full flex items-center justify-center text-sm text-text-mid">
              →
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
