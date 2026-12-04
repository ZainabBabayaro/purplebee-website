import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import SEO, { breadcrumbLd } from '../components/SEO.jsx'
import PageHero from '../components/PageHero.jsx'
import OptimizedImage from '../components/OptimizedImage.jsx'
import Reveal from '../components/Reveal.jsx'
import { useCatalogue } from '../services/catalogue.js'

export default function Collections() {
  const { visibleCollections, loading } = useCatalogue()

  return (
    <>
      <SEO
        title="Cake Collections Abuja"
        description="Browse all Purple Bee Cakes collections in Abuja — bespoke cakes, signature designs, celebration cakes, wedding cakes, cake slices and loaf cakes."
        canonicalPath="/collections/"
        structured={[breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Collections', path: '/collections/' }])]}
      />
      <PageHero
        eyebrow="What we make"
        title="Our collections"
        intro="Browse by collection or explore everything we offer. Click any collection to see all the designs inside and add them to your basket."
        trail={[{ name: 'Home', to: '/' }, { name: 'Collections', to: '/collections/' }]}
      />

      <section className="section-y bg-ivory pt-0">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          {loading && visibleCollections.length === 0 ? (
            <div className="flex items-center justify-center py-24">
              <div className="h-10 w-10 animate-spin rounded-full border-2 border-plum-200 border-t-plum-600" />
            </div>
          ) : (
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 md:gap-10">
              {visibleCollections.map((c, i) => (
                <Reveal key={c.slug} delay={(i % 2) * 100}>
                  <Link to={`/collections/${c.slug}/`} className="group block">
                    <div className="relative overflow-hidden rounded-2xl">
                      {c.bannerImage ? (
                        <picture>
                          <source
                            srcSet={`${c.bannerImage.replace('.webp', '-640.webp')} 640w, ${c.bannerImage.replace('.webp', '-1280.webp')} 1280w`}
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
                            type="image/webp"
                          />
                          <img
                            src={c.bannerImage}
                            alt={`${c.name} collection — ${c.subtitle}`}
                            loading="lazy"
                            decoding="async"
                            className="w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                            style={{ aspectRatio: '16 / 11' }}
                          />
                        </picture>
                      ) : (
                        <OptimizedImage
                          src={c.bannerImage}
                          seed={`collection-${c.slug}`}
                          paletteKey={c.paletteKey}
                          alt={`${c.name} collection — ${c.subtitle}, design direction illustration`}
                          aspect="16 / 11"
                          width={640}
                          height={440}
                          className="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                        />
                      )}
                      <span className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-ivory/90 text-plum-700 opacity-0 transition-all duration-500 group-hover:opacity-100">
                        <ArrowUpRight size={20} strokeWidth={1.6} />
                      </span>
                    </div>
                    <div className="mt-6 max-w-lg">
                      <h2 className="font-display text-2xl font-medium text-ink transition-colors group-hover:text-plum-600 md:text-3xl">
                        {c.name}
                      </h2>
                      <p className="mt-1 text-sm uppercase tracking-wide text-plum-600">{c.subtitle}</p>
                      <p className="mt-4 text-pretty leading-relaxed text-stone">{c.description}</p>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
