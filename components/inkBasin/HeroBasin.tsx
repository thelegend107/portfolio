import HeroFilm from "@/components/inkBasin/HeroFilm"
import InkCta from "@/components/inkBasin/InkCta"
import { IconExternal } from "@/components/icons/InkIcon"

export default function HeroBasin() {
    return (
        <section id="intro" className="hero-track">
            <HeroFilm>
                <div className="hero-copy">
                    <div className="hero-block">
                        <h1 className="hero-name hero-rise">Moe Ayoub</h1>
                        <p className="hero-role hero-rise hero-rise-2">
                            Full-Stack Engineer
                        </p>
                        <span className="hero-cue" aria-hidden />
                        <div className="hero-support hero-rise hero-rise-3">
                            <p>
                                Field software and admin tools: MapItFast on
                                iOS, React, and .NET at&nbsp;
                                <span className="font-semibold text-depth">
                                    AgTerra Technologies.
                                </span>
                            </p>
                            <p>
                                Prior systems integrator at Raven Industries.
                            </p>
                        </div>
                        <div className="hero-actions hero-rise hero-rise-4">
                            <InkCta href="mailto:mma.ayoub@outlook.com">
                                Email me
                            </InkCta>
                            <a
                                href="/moe.ayoub_resume.pdf"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="ink-cta-secondary"
                            >
                                Resume
                                <IconExternal size={14} />
                                <span className="sr-only">
                                    {" (opens in a new tab)"}
                                </span>
                            </a>
                        </div>
                    </div>
                </div>
            </HeroFilm>
        </section>
    )
}
