import Image from "next/image"
import Link from "next/link"
import Navbar from "@/components/header/navbar"
import SideBar from "@/components/header/sideBar"
import ThemeToggle from "@/components/header/themeToggle"

export default function Header() {
    return (
        <header className="site-header">
            <div className="page-frame relative flex h-full items-center justify-between">
                <Navbar className="site-header-nav hidden md:block" />
                <SideBar />
                <Link
                    href="/#top"
                    prefetch={false}
                    aria-label="Moe Ayoub, back to top"
                    className="site-logo"
                >
                    <Image
                        alt=""
                        src="/moeAyoub_logo.png"
                        width={36}
                        height={36}
                        loading="eager"
                    />
                </Link>
                <ThemeToggle />
            </div>
        </header>
    )
}
