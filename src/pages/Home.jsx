import { Helmet } from 'react-helmet-async'
import SEO from '../components/SEO.jsx'
import Hero from '../components/home/Hero.jsx'
import FeaturedCollections from '../components/home/FeaturedCollections.jsx'
import BrandPhilosophy from '../components/home/BrandPhilosophy.jsx'
import SignatureFlavours from '../components/home/SignatureFlavours.jsx'
import WhyPurpleBee from '../components/home/WhyPurpleBee.jsx'
import BespokeEnquiry from '../components/home/BespokeEnquiry.jsx'
import Testimonials from '../components/home/Testimonials.jsx'
import OrderingExperience from '../components/home/OrderingExperience.jsx'
import FounderStory from '../components/home/FounderStory.jsx'
import CTASection from '../components/CTASection.jsx'

// Homepage section order:
// 1. Hero
// 2. Brand Philosophy
// 3. Collections
// 4. Signature Flavours (new)
// 5. Why Purple Bee (new)
// 6. Bespoke Enquiry
// 7. Ordering Experience (new)
// 8. Testimonials
// 9. Founder Story
// 10. Final CTA

export default function Home() {
  return (
    <>
      <Helmet>
        <link
          rel="preload"
          as="image"
          href="/images/hero/img-6550-2-600.webp"
          type="image/webp"
          imagesrcset="/images/hero/img-6550-2-400.webp 400w, /images/hero/img-6550-2-600.webp 600w, /images/hero/img-6550-2-800.webp 800w, /images/hero/img-6550-2-1200.webp 1200w"
          imagesizes="(max-width: 480px) 60vw, (max-width: 768px) 58vw, (max-width: 1024px) 42vw, 580px"
        />
      </Helmet>
      <SEO
        title="Cakes in Abuja"
        description="Purple Bee Cakes crafts beautifully designed celebration, wedding and bespoke cakes in Abuja — thoughtful design, exceptional flavour, for the moments that matter."
        canonicalPath="/"
        structured={[]}
      />
      <Hero />
      <BrandPhilosophy />
      <FeaturedCollections />
      {/* <OrderingExperience /> */}
      <SignatureFlavours />
      {/* <WhyPurpleBee /> */}
      <Testimonials />
      <BespokeEnquiry />
      <FounderStory />
      <CTASection
        secondary={{ label: 'Explore the cakes', to: '/store/' }}
      />
    </>
  )
}
