import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function Blog() {
  return (
    <>
      <Navbar />
      <main className="flex-1 flex items-center justify-center min-h-screen relative text-center px-5 pt-28 pb-10">
        {/* Background pattern */}
        <div
          className="absolute inset-0 opacity-[0.04] z-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23C8922A' fill-opacity='1'%3E%3Cpath d='M30 30 L35 20 L40 30 L35 40 Z M20 30 L25 20 L30 30 L25 40 Z M40 30 L45 20 L50 30 L45 40 Z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
        <div className="relative z-10">
          <h1 className="font-playfair text-[48px] font-bold text-earth mb-4">Our Blog</h1>
          <p className="text-lg text-text-muted max-w-[480px] mx-auto">
            Stories of culture, craft, and the artisans of Tripura are coming soon.
          </p>
          <Link
            to="/"
            className="inline-block mt-8 bg-saffron text-white px-8 py-3.5 rounded-full text-[15px] font-medium no-underline hover:bg-saffron-dark hover:-translate-y-0.5 transition-all"
          >
            Return Home
          </Link>
        </div>
      </main>
      <Footer />
    </>
  )
}
