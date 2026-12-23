import "./globals.scss"
import { DM_Sans, Outfit } from "next/font/google"
import type { Metadata, Viewport } from "next"
import Header from "@/components/header"
import Footer from "@/components/footer"
import generateMetadata from "@/utils/generateMetadata"
import JsonLd from "@/components/JsonLd"
import { themeColors, themeScript } from "@/utils/theme"
import { Analytics } from "@vercel/analytics/react"
import { SpeedInsights } from "@vercel/speed-insights/next"

const display = Outfit({
    subsets: ["latin"],
    variable: "--font-display",
    display: "swap",
})

const sans = DM_Sans({
    subsets: ["latin"],
    variable: "--font-sans",
    display: "swap",
})

export const metadata: Metadata = generateMetadata({
    creator: "Moe Ayoub",
    description:
        "Moe Ayoub is a Full-Stack Engineer at AgTerra Technologies in Sheridan, Wyoming. MapItFast on iOS, native Apple development in SwiftUI, and React/.NET admin work, with prior ERP, Salesforce, and Azure experience at Raven Industries. Portfolio, resume, and contact.",
    applicationName: "Moe Ayoub Portfolio",
    images: ["/og-image.webp"],
})

export const viewport: Viewport = { themeColor: themeColors }

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html
            lang="en"
            className={`${display.variable} ${sans.variable} font-sans`}
            data-scroll-behavior="smooth"
            suppressHydrationWarning
        >
            <head>
                <JsonLd />
                <script
                    dangerouslySetInnerHTML={{
                        __html: themeScript,
                    }}
                />
            </head>
            <body id="top">
                <a className="skip-link" href="#content">
                    Skip to content
                </a>
                <SpeedInsights />
                <Analytics debug={false} />
                <Header />
                <main id="content" tabIndex={-1}>
                    {children}
                </main>
                <Footer />
            </body>
        </html>
    )
}
