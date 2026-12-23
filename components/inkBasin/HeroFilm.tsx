"use client"

import Image from "next/image"
import { useEffect, useRef, useState, type ReactNode } from "react"
import { IconPause, IconPlay } from "@/components/icons/InkIcon"

export default function HeroFilm({ children }: { children: ReactNode }) {
    const videoRef = useRef<HTMLVideoElement>(null)
    const [isReady, setIsReady] = useState(false)
    const [isPaused, setIsPaused] = useState(false)

    useEffect(() => {
        const video = videoRef.current
        if (!video) return
        if (isPaused) {
            video.pause()
            return
        }

        const reduceMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        )
        let isVisible = false
        const syncPlayback = () => {
            if (!isVisible || reduceMotion.matches) video.pause()
            else void video.play().catch(() => {})
        }
        const observer = new IntersectionObserver(([entry]) => {
            isVisible = entry.isIntersecting
            syncPlayback()
        })

        observer.observe(video.parentElement ?? video)
        reduceMotion.addEventListener("change", syncPlayback)
        return () => {
            observer.disconnect()
            reduceMotion.removeEventListener("change", syncPlayback)
        }
    }, [isPaused])

    return (
        <div className="hero-stage">
            <div className="hero-atmosphere" aria-hidden>
                <div className="hero-film">
                    <Image
                        src="/hero-atmosphere-poster.webp"
                        alt=""
                        fill
                        preload
                        unoptimized
                        className="hero-film-media"
                    />
                    <video
                        ref={videoRef}
                        className="hero-film-media hero-film-video"
                        data-ready={isReady}
                        muted
                        loop
                        playsInline
                        preload="none"
                        tabIndex={-1}
                        onPlaying={() => setIsReady(true)}
                    >
                        <source
                            src="/hero-atmosphere-av1.mp4"
                            type='video/mp4; codecs="av01.0.05M.10"'
                        />
                        <source src="/hero-atmosphere.mp4" type="video/mp4" />
                    </video>
                </div>
                <div className="hero-wash" />
            </div>
            {children}
            {isReady ? (
                <button
                    type="button"
                    className="hero-film-toggle"
                    aria-label={
                        isPaused
                            ? "Play background motion"
                            : "Pause background motion"
                    }
                    onClick={() => setIsPaused((value) => !value)}
                >
                    {isPaused ? <IconPlay /> : <IconPause />}
                </button>
            ) : null}
        </div>
    )
}
