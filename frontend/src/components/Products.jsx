import { useState } from 'react'
import sareeImg   from '../assets/product_saree.png'
import vaseImg    from '../assets/product_vase.png'
import incenseImg from '../assets/product_incense.png'
import paintImg   from '../assets/product_painting.png'
import honeyImg   from '../assets/product_honey.png'
import idolImg    from '../assets/product_idol.png'

const products = [
  { id: 1, name: 'Handwoven Rignai Saree',   origin: '📍 Agartala · Weaving',       price: '₹1,850', old: '₹2,400', badge: 'New',        img: sareeImg },
  { id: 2, name: 'Bamboo Flower Vase Set',   origin: '📍 Khowai · Bamboo Craft',     price: '₹650',   old: null,     badge: 'Bestseller', img: vaseImg },
  { id: 3, name: 'Sandalwood Agarbatti Box', origin: '📍 Udaipur · Incense',         price: '₹280',   old: '₹340',   badge: null,         img: incenseImg },
  { id: 4, name: 'Kokborok Folk Art Canvas', origin: '📍 Dharmanagar · Painting',    price: '₹2,200', old: null,     badge: 'Limited',    img: paintImg },
  { id: 5, name: 'Wild Forest Honey (500g)', origin: '📍 Gomati · Organic',          price: '₹480',   old: '₹550',   badge: 'Organic',    img: honeyImg },
  { id: 6, name: 'Terracotta Deity Figurine',origin: '📍 Sepahijala · Pottery',      price: '₹950',   old: null,     badge: null,         img: idolImg },
]

const tabs = ['All', 'Bamboo Crafts', 'Textiles', 'Organic', 'Religious']

export default function Products() {
  const [activeTab, setActiveTab] = useState('All')
  const [wished, setWished] = useState({})

  const toggleWish = (id) => setWished(prev => ({ ...prev, [id]: !prev[id] }))

  return (
    <section id="shop" className="py-20 px-10 bg-beige">
      <div className="flex justify-between items-end mb-12">
        <div>
          <div className="text-[12px] uppercase tracking-widest text-saffron font-semibold mb-2">Just Arrived</div>
          <h2 className="font-playfair text-[40px] font-bold text-earth">New Products</h2>
        </div>
        <div className="flex items-center gap-4">
          <p className="text-[14px] text-text-muted max-w-[260px] text-right">
            Fresh handcrafted additions direct from Tripura's skilled artisans
          </p>
          <button className="text-[13px] text-saffron font-medium flex items-center gap-1 bg-transparent border-none cursor-pointer whitespace-nowrap">
            See All →
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-8 flex-wrap">
        {tabs.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-5 py-2 rounded-full text-[13px] font-medium border cursor-pointer transition-all ${
              activeTab === tab
                ? 'bg-earth text-white border-earth'
                : 'bg-white text-text-mid border-beige hover:bg-earth hover:text-white hover:border-earth'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-3 gap-6">
        {products.map(({ id, name, origin, price, old, badge, img }) => (
          <div
            key={id}
            className="bg-white rounded-[20px] overflow-hidden cursor-pointer hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(45,74,47,0.12)] transition-all border border-gold/10"
          >
            <div className="aspect-[4/3] relative overflow-hidden">
              <img src={img} alt={name} className="w-full h-full object-cover" />
              {badge && (
                <span className="absolute top-3 left-3 bg-saffron text-white text-[10px] font-semibold px-2.5 py-1 rounded-full uppercase tracking-widest">
                  {badge}
                </span>
              )}
              <button
                onClick={() => toggleWish(id)}
                className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center text-base border-none cursor-pointer"
              >
                {wished[id] ? '❤️' : '🤍'}
              </button>
            </div>

            <div className="p-4">
              <div className="text-[15px] font-semibold text-text-dark mb-1">{name}</div>
              <div className="text-[12px] text-text-muted mb-2.5 flex items-center gap-1">{origin}</div>
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-playfair text-lg font-bold text-earth">{price}</span>
                  {old && <span className="text-[12px] text-text-muted line-through ml-1.5">{old}</span>}
                </div>
                <button className="w-8 h-8 bg-earth rounded-full text-white text-lg border-none cursor-pointer flex items-center justify-center hover:bg-saffron transition-colors">
                  +
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
