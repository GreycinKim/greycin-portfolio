import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export function useRevealOnScroll() {
  const location = useLocation()

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>('.fade-up'))
    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) entry.target.classList.add('visible')
        }
      },
      { threshold: 0.08 },
    )

    for (const el of elements) observer.observe(el)

    // Stagger cards (same spirit as template)
    const cards = Array.from(document.querySelectorAll<HTMLElement>('.stagger-card.fade-up'))
    for (const [i, card] of cards.entries()) {
      card.style.transitionDelay = `${i * 0.07}s`
    }

    return () => observer.disconnect()
  }, [location.pathname])
}

