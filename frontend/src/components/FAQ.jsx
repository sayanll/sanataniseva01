import { useState } from 'react'

const faqs = [
  { q: 'Are all products genuinely handmade?', a: 'Yes, every product on Sanatani Sewa is 100% handmade by skilled artisans from Tripura. We personally verify each artisan and their craft before listing their products.' },
  { q: 'How long does delivery take?', a: 'Standard delivery takes 5–7 business days across India. We partner with reliable couriers to ensure your handcrafted treasures arrive safely and on time.' },
  { q: 'What is your return policy?', a: 'We offer a 7-day hassle-free return policy. If you\'re not satisfied with your purchase, contact us within 7 days of delivery and we\'ll arrange a pickup.' },
  { q: 'How do I know my purchase supports artisans?', a: '70% of every sale goes directly to the artisan. We publish monthly impact reports showing how much we\'ve distributed and how many artisan families have benefited.' },
  { q: 'Do you offer bulk or corporate gifting?', a: 'Absolutely! We offer customised gift hampers for corporate gifting, weddings, and festive occasions. Contact us for bulk pricing and custom packaging options.' },
]

export default function FAQ() {
  const [open, setOpen] = useState(null)

  return (
    <section id="faq" className="py-20 px-10">
      <div className="text-center mb-12">
        <div className="text-[12px] uppercase tracking-widest text-saffron font-semibold mb-2">Got Questions?</div>
        <h2 className="font-playfair text-[40px] font-bold text-earth">Frequently Asked</h2>
      </div>

      <div className="max-w-[720px] mx-auto">
        {faqs.map(({ q, a }, i) => (
          <div
            key={i}
            className={`border rounded-[14px] mb-3 bg-white overflow-hidden transition-all ${
              open === i ? 'border-gold/30' : 'border-gold/15 hover:border-gold/30'
            }`}
          >
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="w-full px-6 py-5 flex justify-between items-center cursor-pointer bg-transparent border-none text-left"
            >
              <span className="text-[15px] font-medium text-text-dark">{q}</span>
              <span
                className={`w-7 h-7 rounded-full flex items-center justify-center text-base flex-shrink-0 transition-all ${
                  open === i ? 'bg-saffron text-white' : 'bg-beige text-text-mid'
                }`}
              >
                {open === i ? '−' : '+'}
              </span>
            </button>
            {open === i && (
              <div className="px-6 pb-5 text-[14px] text-text-muted leading-relaxed">{a}</div>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
