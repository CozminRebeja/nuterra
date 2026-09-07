"use client"

import { useEffect } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const DIM = "rgba(255,255,255,0.5)"
const LIT = "rgb(255,255,255)"

/**
 * All page motion, attached by `data-anim` rather than by wrapping components,
 * so the page stays a server component and renders its finished state first.
 *
 * Everything here is an enhancement: each element's authored CSS is its final
 * state, and GSAP only sets a "from" once it has taken over. Under reduced
 * motion no timeline is registered and the hero video is paused on its poster.
 */
export function Motion() {
  useEffect(() => {
    const mm = gsap.matchMedia()

    // A reduced-motion visitor gets the poster frame, not looping footage.
    mm.add("(prefers-reduced-motion: reduce)", () => {
      const video = document.querySelector<HTMLVideoElement>(
        "[data-anim='hero-media']"
      )
      video?.pause()
    })

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const ease = "expo.out"

        // Hero: the footage settles, then the two lines rise.
        gsap.from("[data-anim='hero-media']", {
          scale: 1.08,
          duration: 2.4,
          ease: "expo.out",
        })
        gsap.from(
          [
            "[data-anim='hero-eyebrow']",
            "[data-anim='hero-title']",
            "[data-anim='hero-cta']",
          ],
          {
            y: 28,
            opacity: 0,
            duration: 1.1,
            ease,
            stagger: 0.12,
            delay: 0.15,
          }
        )

        // The numbers count up once the band is on screen.
        gsap.utils.toArray<HTMLElement>("[data-anim='stat']").forEach((el) => {
          const target = parseInt(el.textContent ?? "", 10)
          if (!Number.isFinite(target)) return
          const suffix = (el.textContent ?? "").replace(/^\d+/, "")
          const n = { v: 0 }
          gsap.to(n, {
            v: target,
            duration: 1.4,
            ease: "expo.out",
            onUpdate: () => {
              el.textContent = `${Math.round(n.v)}${suffix}`
            },
            scrollTrigger: { trigger: el, start: "top 90%" },
          })
        })

        // Hero footage drifts slower than the page it sits behind.
        gsap.to("[data-anim='hero-media']", {
          yPercent: 12,
          ease: "none",
          scrollTrigger: {
            trigger: "[data-anim='hero-media']",
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        })

        // The requested one: words pulled from 50% to full white by the scroll.
        const statement = document.querySelector("[data-anim='statement']")
        if (statement) {
          const words = statement.querySelectorAll<HTMLElement>(".word")
          gsap.set(words, { color: DIM })
          gsap.to(words, {
            color: LIT,
            ease: "none",
            stagger: 1,
            scrollTrigger: {
              trigger: statement,
              start: "top 78%",
              end: "bottom 55%",
              scrub: 0.6,
            },
          })
        }

        gsap.utils
          .toArray<HTMLElement>("[data-anim='heading']")
          .forEach((el) => {
            gsap.from(el, {
              y: 32,
              opacity: 0,
              duration: 1,
              ease,
              scrollTrigger: { trigger: el, start: "top 85%" },
            })
          })

        // Cards arrive in the same staircase order they are stacked in.
        gsap.from("[data-anim='card']", {
          y: 56,
          opacity: 0,
          duration: 1.1,
          ease,
          stagger: 0.12,
          scrollTrigger: { trigger: "[data-anim='card']", start: "top 88%" },
        })

        const aboutImg = document.querySelector<HTMLElement>(
          "[data-anim='about-img']"
        )
        if (aboutImg) {
          gsap.fromTo(
            aboutImg,
            { scale: 1.14, yPercent: -4 },
            {
              scale: 1,
              yPercent: 4,
              ease: "none",
              scrollTrigger: {
                trigger: aboutImg.parentElement,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          )
        }

        const aboutText = document.querySelector<HTMLElement>(
          "[data-anim='about-text']"
        )
        if (aboutText) {
          gsap.from(aboutText.children, {
            y: 24,
            opacity: 0,
            duration: 0.9,
            ease,
            stagger: 0.1,
            scrollTrigger: { trigger: aboutText, start: "top 85%" },
          })
        }

        gsap.utils.toArray<HTMLElement>("[data-anim='tile']").forEach((el) => {
          gsap.from(el, {
            y: 48,
            opacity: 0,
            duration: 1,
            ease,
            scrollTrigger: { trigger: el, start: "top 92%" },
          })
        })

        gsap.from("[data-anim='email']", {
          y: 40,
          opacity: 0,
          duration: 1.2,
          ease,
          scrollTrigger: { trigger: "[data-anim='email']", start: "top 90%" },
        })

        gsap.to("[data-anim='foot-img']", {
          yPercent: -10,
          ease: "none",
          scrollTrigger: {
            trigger: "[data-anim='foot-img']",
            start: "top bottom",
            end: "bottom bottom",
            scrub: true,
          },
        })
      })

      return () => ctx.revert()
    })

    return () => mm.revert()
  }, [])

  return null
}
