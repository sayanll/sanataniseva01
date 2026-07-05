import bamboo from '../assets/bamboo.png'
import textile from '../assets/textile.png'
import sacred from '../assets/sacred.png'

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen pt-24 pb-20 px-10 grid grid-cols-2 gap-16 items-center relative overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-cream via-beige to-[#E8D8C0] z-0" />
      <div
        className="absolute inset-0 opacity-[0.04] z-[1]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23C8922A' fill-opacity='1'%3E%3Cpath d='M30 30 L35 20 L40 30 L35 40 Z M20 30 L25 20 L30 30 L25 40 Z M40 30 L45 20 L50 30 L45 40 Z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      {/* Content */}
      <div className="relative z-[2]">
        <div className="inline-flex items-center gap-2 bg-gold/10 border border-gold/30 px-3.5 py-1.5 rounded-full text-[12px] text-gold font-medium mb-6 tracking-widest uppercase">
          <div className="w-1.5 h-1.5 bg-gold rounded-full" />
          From the Heart of Tripura
        </div>

        <h1 className="font-playfair text-[62px] leading-[1.08] text-earth font-bold mb-3">
          Preserving<br />
          <em className="text-saffron not-italic">Tradition,</em><br />
          Empowering<br />
          Artisans
        </h1>

        <p className="font-playfair text-lg text-text-muted mb-4 italic">
          Authentic handmade products from the land of fourteen gods
        </p>
        <p className="text-[15px] text-text-mid leading-relaxed max-w-[440px] mb-9">
          Discover rare bamboo crafts, handwoven textiles, sacred incense, and organic treasures — each piece carrying the soul of local artisans from Tripura.
        </p>

        <div className="flex gap-4 mb-12">
          <button className="bg-saffron text-white border-none px-8 py-3.5 rounded-full text-[15px] font-medium cursor-pointer hover:bg-saffron-dark hover:-translate-y-0.5 transition-all shadow-[0_4px_20px_rgba(224,123,57,0.35)]">
            Shop Now →
          </button>
          <button className="bg-transparent text-earth border-[1.5px] border-earth px-8 py-3.5 rounded-full text-[15px] font-medium cursor-pointer hover:bg-earth hover:text-white transition-all">
            Explore Heritage
          </button>
        </div>

        <div className="flex gap-10">
          {[
            { num: '500+', label: 'Artisan products' },
            { num: '120+', label: 'Local artisans' },
            { num: '28', label: 'Craft categories' },
          ].map(({ num, label }) => (
            <div key={label}>
              <div className="font-playfair text-[32px] font-bold text-earth">{num}</div>
              <div className="text-[12px] text-text-muted uppercase tracking-widest mt-0.5">{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Mosaic Visual */}
      <div className="relative z-[2]">
        <div className="grid grid-cols-2 gap-2.5">
          {/* Large tile */}
          <div
            className="row-span-2 rounded-[20px] overflow-hidden relative min-h-[380px]"
            style={{ backgroundImage: `url(${bamboo})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
          >
            <div className="absolute bottom-4 left-4 right-4 bg-cream/90 rounded-[10px] px-3.5 py-2.5">
              <div className="text-[13px] font-semibold text-text-dark">🪷 Bamboo Weaving</div>
              <div className="text-[11px] text-text-muted">Tripura heritage craft</div>
            </div>
          </div>

          <div
            className="rounded-[20px] overflow-hidden relative min-h-[180px]"
            style={{ backgroundImage: `url(${textile})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
          >
            <div className="absolute bottom-4 left-4 right-4 bg-cream/90 rounded-[10px] px-3.5 py-2.5">
              <div className="text-[13px] font-semibold text-text-dark">🧵 Handwoven Textiles</div>
              <div className="text-[11px] text-text-muted">Rignai &amp; Risa</div>
            </div>
          </div>

          <div
            className="rounded-[20px] overflow-hidden relative min-h-[180px]"
            style={{ backgroundImage: `url(${sacred})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
          >
            <div className="absolute bottom-4 left-4 right-4 bg-cream/90 rounded-[10px] px-3.5 py-2.5">
              <div className="text-[13px] font-semibold text-text-dark">🪔 Sacred Items</div>
              <div className="text-[11px] text-text-muted">Agarbatti &amp; more</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-[2]">
        <div className="text-[11px] uppercase tracking-widest text-text-muted">Scroll</div>
        <div className="w-px h-10 bg-gradient-to-b from-text-muted to-transparent" />
      </div>
    </section>
  )
}
