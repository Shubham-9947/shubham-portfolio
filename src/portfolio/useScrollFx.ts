import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { useEffect } from 'react'

gsap.registerPlugin(ScrollTrigger)

/**
 * Smooth scrolling (Lenis) driven by the GSAP ticker, then every scroll
 * animation on the page: heading reveals, annotation draws, parallax,
 * a scroll progress line and staggered project cards.
 */
export function useScrollFx() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    /* The cover reveal runs on load, so a reload always starts at the top. */
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    if (!window.location.hash) window.scrollTo(0, 0)

    const lenis = new Lenis({
      duration: reduce ? 0 : 1.1,
      smoothWheel: !reduce,
      wheelMultiplier: 1,
      touchMultiplier: 1.4,
    })

    const onFrame = (time: number) => lenis.raf(time * 1000)
    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add(onFrame)
    gsap.ticker.lagSmoothing(0)

    const ctx = gsap.context(() => {
      /* progress line under the year */
      const fill = document.querySelector<HTMLElement>('[data-progress]')
      if (fill) {
        gsap.fromTo(
          fill,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: { trigger: document.documentElement, start: 'top top', end: 'bottom bottom', scrub: 0.4 },
          },
        )
      }

      /* let letters leave the word mask once the reveal is done */
      const releaseMasks = (el: HTMLElement) => {
        el.querySelectorAll<HTMLElement>('.word').forEach((word) => {
          word.style.overflow = 'visible'
        })
      }

      /* split headings: words slide up out of a mask */
      gsap.utils.toArray<HTMLElement>('[data-split]').forEach((el) => {
        const words = el.querySelectorAll<HTMLElement>('.word > span')
        if (!words.length) return
        gsap.from(words, {
          yPercent: 118,
          rotate: 4,
          duration: 1.15,
          ease: 'expo.out',
          stagger: 0.055,
          onComplete: () => releaseMasks(el),
          scrollTrigger: { trigger: el, start: 'top 92%', once: true },
        })
      })

      /* phones are narrow, so the cover heading starts sooner and moves faster */
      const phone = window.innerWidth < 640

      /* the cover heading plays at once, no trigger */
      const coverEl = document.querySelector<HTMLElement>('.cover-word')
      const coverWords = document.querySelectorAll<HTMLElement>('.cover-word .word > span')
      gsap.from(coverWords, {
        yPercent: 118,
        rotate: 3,
        duration: phone ? 0.95 : 1.3,
        ease: 'expo.out',
        stagger: phone ? 0.04 : 0.06,
        delay: phone ? 0 : 0.15,
        onComplete: () => coverEl && releaseMasks(coverEl),
      })

      /* every heading loosens as it scrolls away: letters drift, lean and fade */
      /* small screens get a softer drift, so the letters stay readable */
      const drift = phone ? 0.55 : 1
      gsap.utils.toArray<HTMLElement>('[data-split]').forEach((el) => {
        const letters = el.querySelectorAll<HTMLElement>('.letter')
        if (!letters.length) return
        const isCover = el.classList.contains('cover-word')
        gsap.to(letters, {
          y: (i: number) => (i % 2 === 0 ? -1 : 1) * (12 + (i % 4) * 7) * drift,
          x: (i: number) => (i % 2 === 0 ? -1 : 1) * (4 + (i % 3) * 5) * drift,
          rotate: (i: number) => (i % 2 === 0 ? -7 : 7) * drift,
          ease: 'none',
          stagger: 0.04,
          scrollTrigger: {
            trigger: el,
            start: isCover ? 'top top' : 'top 25%',
            end: isCover ? '70% top' : 'top top',
            scrub: 0.6,
          },
        })
        gsap.to(el, {
          scale: 1.03,
          opacity: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: isCover ? '45% top' : 'top top',
            end: 'bottom top',
            scrub: 0.6,
          },
        })
      })

      /* small reveals */
      gsap.utils.toArray<HTMLElement>('[data-up]').forEach((el) => {
        gsap.from(el, {
          y: 34,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 94%', once: true },
        })
      })

      /* rows fade in one after another */
      gsap.utils.toArray<HTMLElement>('[data-stagger]').forEach((group) => {
        gsap.from(Array.from(group.children), {
          y: 28,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.09,
          scrollTrigger: { trigger: group, start: 'top 90%', once: true },
        })
      })

      /* hand-drawn lines draw themselves */
      gsap.utils.toArray<SVGGeometryElement>('[data-draw]')
        .flatMap((svg) => Array.from(svg.querySelectorAll<SVGGeometryElement>('path, ellipse, line')))
        .forEach((path) => {
          const length = path.getTotalLength()
          if (!length) return
          gsap.set(path, { strokeDasharray: length, strokeDashoffset: length })
          gsap.to(path, {
            strokeDashoffset: 0,
            duration: 1.35,
            ease: 'power2.inOut',
            scrollTrigger: { trigger: path.closest('svg') ?? path, start: 'top 95%', once: true },
          })
        })

      /* photo frame ring */
      gsap.utils.toArray<SVGGeometryElement>('.pill-ring path').forEach((path) => {
        const length = path.getTotalLength()
        gsap.set(path, { strokeDasharray: length, strokeDashoffset: length })
        gsap.to(path, {
          strokeDashoffset: 0,
          duration: 1.4,
          ease: 'power2.inOut',
          scrollTrigger: { trigger: '#cover', start: 'top 60%', once: true },
        })
      })

      /* project cards tilting up */
      gsap.utils.toArray<HTMLElement>('[data-deck]').forEach((deck) => {
        gsap.from(Array.from(deck.children), {
          y: 90,
          rotate: (i: number) => (i % 2 === 0 ? 3 : -3),
          opacity: 0,
          duration: 1,
          ease: 'power3.out',
          stagger: 0.08,
          scrollTrigger: { trigger: deck, start: 'top 88%', once: true },
        })
      })

      /* drift on scroll */
      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
        const speed = Number(el.dataset.parallax ?? 0.12)
        gsap.fromTo(
          el,
          { yPercent: -speed * 100 },
          {
            yPercent: speed * 100,
            ease: 'none',
            scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
          },
        )
      })

      /* detail mocks float in */
      gsap.utils.toArray<HTMLElement>('.detail-mock').forEach((el) => {
        gsap.from(el, {
          y: 70,
          scale: 0.94,
          opacity: 0,
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        })
      })

      /* an infinite slow rotation on the sparkles */
      gsap.to('[data-spin]', { rotate: 360, duration: 26, repeat: -1, ease: 'none' })
    })

    /* anchor links go through Lenis */
    const onClick = (event: MouseEvent) => {
      const link = (event.target as HTMLElement | null)?.closest<HTMLAnchorElement>('a[href^="#"]')
      if (!link) return
      const id = link.getAttribute('href')
      if (!id || id === '#') return
      const target = document.querySelector(id)
      if (!target) return
      event.preventDefault()
      lenis.scrollTo(target as HTMLElement, { offset: -62, duration: 1.4 })
    }
    document.addEventListener('click', onClick)

    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 400)

    return () => {
      window.clearTimeout(refresh)
      document.removeEventListener('click', onClick)
      ctx.revert()
      gsap.ticker.remove(onFrame)
      lenis.destroy()
      ScrollTrigger.getAll().forEach((t) => t.kill())
    }
  }, [])
}
