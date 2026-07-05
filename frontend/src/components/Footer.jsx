export default function Footer() {
  return (
    <footer className="bg-[#1A1208] pt-16 pb-8 px-10 text-white/50">
      <div className="grid grid-cols-[2fr_1fr_1fr_1fr] gap-10 mb-12">
        {/* Brand */}
        <div>
          <div className="font-playfair text-[22px] font-bold text-white mb-3">Sanatani Sewa</div>
          <p className="text-[13px] leading-relaxed max-w-[280px]">
            Connecting Tripura's artisans with the world. Every purchase preserves a tradition and empowers a family.
          </p>
        </div>

        {[
          {
            title: 'Shop',
            links: ['Bamboo Crafts', 'Handwoven Textiles', 'Organic Products', 'Religious Items', 'Gift Sets'],
          },
          {
            title: 'Company',
            links: ['About Us', 'Our Artisans', 'Blog', 'Careers', 'Press'],
          },
          {
            title: 'Support',
            links: ['FAQ', 'Shipping Policy', 'Return Policy', 'Track Order', 'Contact Us'],
          },
        ].map(({ title, links }) => (
          <div key={title}>
            <div className="text-[12px] uppercase tracking-widest text-white/70 font-semibold mb-4">{title}</div>
            <ul className="list-none flex flex-col gap-2.5">
              {links.map(l => (
                <li key={l}>
                  <a href="#" className="text-[13px] text-white/50 no-underline hover:text-saffron-light transition-colors">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-white/[0.08] pt-6 flex justify-between items-center text-[12px]">
        <span>© 2024 Sanatani Sewa. All rights reserved.</span>
        <div className="flex gap-5">
          {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map(l => (
            <a key={l} href="#" className="text-white/40 no-underline hover:text-white/70 transition-colors">{l}</a>
          ))}
        </div>
      </div>
    </footer>
  )
}
