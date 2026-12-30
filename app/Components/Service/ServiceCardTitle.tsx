"use client"

import { useEffect, useRef, useState } from "react"

const DESKTOP_SHIFT_PX = 48
const DESKTOP_SCALE = 1.1
const VIEWPORT_PAD_PX = 8

function canUseHoverMotion() {
    return window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 768px)").matches
}

function prefersReducedMotion() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

function textInkRect(title: HTMLElement) {
    const range = document.createRange()
    range.selectNodeContents(title)
    const ink = range.getBoundingClientRect()
    return ink.width > 0 ? ink : title.getBoundingClientRect()
}

function fittedTransform(title: HTMLElement, direction: "away-right" | "away-left") {
    const previous = title.style.transform
    title.style.transform = "none"
    const box = title.getBoundingClientRect()
    const ink = textInkRect(title)
    title.style.transform = previous

    const sign = direction === "away-right" ? 1 : -1
    const originX = box.left + box.width / 2
    let scale = DESKTOP_SCALE
    let shift = DESKTOP_SHIFT_PX

    const fits = (nextShift: number, nextScale: number) => {
        const left = originX + (ink.left - originX) * nextScale + sign * nextShift
        const right = originX + (ink.right - originX) * nextScale + sign * nextShift
        return left >= VIEWPORT_PAD_PX && right <= window.innerWidth - VIEWPORT_PAD_PX
    }

    while (shift > 0 && !fits(shift, scale)) {
        shift -= 1
    }
    while (scale > 1 && !fits(shift, scale)) {
        scale = Math.max(1, Number((scale - 0.01).toFixed(2)))
    }

    return `translateX(${sign * shift}px) scale(${scale})`
}

export function ServiceCardTitle({
    name,
    direction,
    headingLevel = 2,
}: {
    name: string
    direction: "away-right" | "away-left"
    headingLevel?: 2 | 3
}) {
    const titleRef = useRef<HTMLHeadingElement>(null)
    const [scrollRevealed, setScrollRevealed] = useState(false)

    useEffect(() => {
        const title = titleRef.current
        const card = title?.closest("article")
        if (!title || !card) return

        const hoverQuery = window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 768px)")
        const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
        let observer: IntersectionObserver | null = null

        const syncObserver = () => {
            observer?.disconnect()
            observer = null
            setScrollRevealed(false)
            title.style.transform = ""

            if (prefersReducedMotion() || canUseHoverMotion()) return

            observer = new IntersectionObserver(
                ([entry]) => {
                    setScrollRevealed(Boolean(entry?.isIntersecting))
                },
                { rootMargin: "-28% 0px -28% 0px", threshold: 0 },
            )
            observer.observe(card)
        }

        syncObserver()
        hoverQuery.addEventListener("change", syncObserver)
        motionQuery.addEventListener("change", syncObserver)

        return () => {
            observer?.disconnect()
            hoverQuery.removeEventListener("change", syncObserver)
            motionQuery.removeEventListener("change", syncObserver)
        }
    }, [])

    useEffect(() => {
        const title = titleRef.current
        if (!title) return

        if (!scrollRevealed || prefersReducedMotion() || canUseHoverMotion()) {
            title.style.transform = ""
            return
        }

        const apply = () => {
            title.style.transform = fittedTransform(title, direction)
        }
        apply()
        window.addEventListener("resize", apply)
        return () => window.removeEventListener("resize", apply)
    }, [direction, scrollRevealed])

    const hoverShift = direction === "away-right"
        ? "motion-safe:[@media(hover:hover)_and_(pointer:fine)_and_(min-width:768px)]:group-hover:translate-x-12"
        : "motion-safe:[@media(hover:hover)_and_(pointer:fine)_and_(min-width:768px)]:group-hover:-translate-x-12"

    const Heading = headingLevel === 3 ? "h3" : "h2"

    return (
        <Heading
            ref={titleRef}
            className={`mt-3 text-3xl font-handrawn leading-10 tracking-wide text-yellow-800 transition duration-300 ease-in-out motion-reduce:transform-none motion-reduce:transition-none motion-safe:[@media(hover:hover)_and_(pointer:fine)_and_(min-width:768px)]:group-hover:scale-110 ${hoverShift}`}
        >
            {name}
        </Heading>
    )
}
