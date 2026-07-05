import Navbar    from '../components/Navbar'
import Hero      from '../components/Hero'
import TrustBar  from '../components/TrustBar'
import Categories from '../components/Categories'
import Products  from '../components/Products'
import About     from '../components/About'
import Artisans  from '../components/Artisans'
import Banner    from '../components/Banner'
import Reviews   from '../components/Reviews'
import FAQ       from '../components/FAQ'
import Community from '../components/Community'
import Footer    from '../components/Footer'

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <TrustBar />
      <Categories />
      <Products />
      <About />
      <Artisans />
      <Banner />
      <Reviews />
      <FAQ />
      <Community />
      <Footer />
    </>
  )
}
