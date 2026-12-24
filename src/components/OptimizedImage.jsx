import { getPalette } from '../utils/images.js'
import PlaceholderArt from './PlaceholderArt.jsx'

// ============================================================================
// OptimizedImage
// ----------------------------------------------------------------------------
// Renders a responsive, lazy-loaded image. Automatically generates a srcset
// for images that have -400 / -800 / -1200 responsive variants on disk.
// Falls back to PlaceholderArt when no src is provided.
// ============================================================================

// Images that have pre-generated width variants.
// Format: base path → [width list]
const RESPONSIVE_VARIANTS = {
  '/images/cakes/geo_1':        [400, 800, 1200],
  '/images/cakes/geo_2':        [400, 800, 1200],
  '/images/cakes/geo_3':        [400, 800, 1200],
  '/images/cakes/slice-combo':  [400, 800, 1200],
  '/images/cakes/blue_lemon':   [400, 800],
  '/images/cakes/chocolate':    [400, 800],
  '/images/hero/img-6565':      [400, 800, 1200],
  '/images/hero/img-6564':      [400, 800, 1200],
}

// Derive srcset string for images with pre-generated variants.
function getSrcSet(src) {
  if (!src) return null
  // Strip extension to get the base path
  const base = src.replace(/\.(webp|jpe?g|png)$/i, '')
  const widths = RESPONSIVE_VARIANTS[base]
  if (!widths) return null
  // Check if originals are jpg or webp
  const ext = /\.webp$/i.test(src) ? 'webp' : 'jpg'
  return widths.map((w) => `${base}-${w}.${ext} ${w}w`).join(', ')
}

function webpUrlFor(src) {
  if (!src || typeof src !== 'string') return null
  if (src.endsWith('.webp')) return null
  if (/\.(jpe?g|png)$/i.test(src)) {
    return src.replace(/\.(jpe?g|png)$/i, '.webp')
  }
  return null
}

export default function OptimizedImage({
  src,
  imageUrl,
  alt = '',
  paletteKey = 'garden',
  seed = 'purple-bee',
  aspect = '4 / 5',
  priority = false,
  width,
  height,
  className = '',
  imgClassName = '',
  sizes,
}) {
  const palette = getPalette(paletteKey)
  const resolvedSrc = src || imageUrl || null
  const wrapperStyle = { aspectRatio: aspect }

  if (!resolvedSrc) {
    return (
      <div className={`relative overflow-hidden bg-cream ${className}`} style={wrapperStyle}>
        <PlaceholderArt
          seed={seed}
          palette={palette}
          label={alt || 'Cake illustration — development placeholder'}
          className="absolute inset-0 h-full w-full"
        />
      </div>
    )
  }

  const srcSet = getSrcSet(resolvedSrc)
  const webpSrc = webpUrlFor(resolvedSrc)

  // Default sizes if none provided and we have a srcset
  const defaultSizes = srcSet && !sizes
    ? '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw'
    : sizes

  const img = (
    <img
      src={resolvedSrc}
      srcSet={srcSet || undefined}
      sizes={defaultSizes || undefined}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={priority ? 'high' : 'auto'}
      className={`h-full w-full object-cover ${imgClassName}`}
    />
  )

  return (
    <div className={`relative overflow-hidden ${className}`} style={wrapperStyle}>
      {webpSrc && !srcSet ? (
        <picture>
          <source srcSet={webpSrc} type="image/webp" />
          {img}
        </picture>
      ) : img}
    </div>
  )
}
