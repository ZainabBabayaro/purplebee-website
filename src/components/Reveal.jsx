import { useEffect, useRef, useState } from 'react'

// ============================================================================
// Reveal — gentle entrance animation via a shared IntersectionObserver.
// ----------------------------------------------------------------------------
// One observer instance is shared across all Reveal components to reduce the
// main-thread cost of creating/disconnecting many observers on hydration.
// SSR-safe (no observers created during render) and respects reduced-motion.
// ============================================================================

let sharedObserver = null
let observedCount = 0

function getSharedObserver(threshold) {
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const cb = entry.target.__revealCallback
          if (cb) cb(entry)
        })
      },
      { threshold, rootMargin: '0px 0px -10% 0px' },
    )
  }
  return sharedObserver
}

export default function Reveal({
  as: Tag = 'div',
  children,
  className = '',
  delay = 0,
  threshold = 0.15,
  once = true,
  ...rest
}) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) {
      setVisible(true)
      return
    }

    el.__revealCallback = (entry) => {
      if (entry.isIntersecting) {
        setVisible(true)
        if (once) {
          const observer = getSharedObserver(threshold)
          observer.unobserve(el)
          delete el.__revealCallback
          observedCount -= 1
          if (observedCount === 0 && sharedObserver) {
            sharedObserver.disconnect()
            sharedObserver = null
          }
        }
      } else if (!once) {
        setVisible(false)
      }
    }

    const observer = getSharedObserver(threshold)
    observer.observe(el)
    observedCount += 1

    return () => {
      if (sharedObserver) sharedObserver.unobserve(el)
      delete el.__revealCallback
      observedCount -= 1
      if (observedCount === 0 && sharedObserver) {
        sharedObserver.disconnect()
        sharedObserver = null
      }
    }
  }, [threshold, once])

  const style = delay ? { transitionDelay: `${delay}ms` } : undefined

  return (
    <Tag
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`.trim()}
      style={style}
      {...rest}
    >
      {children}
    </Tag>
  )
}
