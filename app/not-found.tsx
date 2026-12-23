import Link from "next/link"

export default function NotFound() {
    return (
        <div className="page-frame flex min-h-[70svh] items-center py-16">
            <div className="max-w-lg">
                <h1 className="type-title">
                    Page not found
                </h1>
                <p className="mt-3">
                    This address does not match a page on the site.
                </p>
                <Link className="btn mt-6" href="/">
                    Return home
                </Link>
            </div>
        </div>
    )
}
