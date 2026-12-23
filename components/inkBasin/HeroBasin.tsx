import ContactActions from "@/components/contactActions"
import HeroFilm from "@/components/inkBasin/HeroFilm"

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
                        <ContactActions className="hero-actions hero-rise hero-rise-4" />
                    </div>
                </div>
            </HeroFilm>
        </section>
    )
}
