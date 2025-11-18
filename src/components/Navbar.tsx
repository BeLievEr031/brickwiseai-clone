
function Navbar() {
    return (
        <header className="py-3 px-2 md:py-4 md:px-6 border-b border-dark-border/40 bg-dark-background sticky top-0 z-50 backdrop-blur-lg">
            <div className="w-full px-4 md:px-8">
                <div className="flex items-center justify-between">
                    <a
                        className="text-xl md:text-2xl font-bold text-primary hover:text-primary/90 transition-colors min-h-11 flex items-center"
                        href="/"
                    >
                        Brickwise
                    </a>
                    <nav className="hidden md:flex items-center gap-2 md:gap-6">
                        <a
                            className="inline-flex items-center justify-center gap-2 whitespace-nowrap ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover:bg-accent h-9 rounded-md text-sm font-medium text-trust-charcoal hover:text-primary transition-colors min-h-11 px-4"
                            href="/example"
                        >
                            Demo
                        </a>
                        <a
                            className="inline-flex items-center justify-center gap-2 whitespace-nowrap ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover:bg-accent h-9 rounded-md text-sm font-medium text-trust-charcoal hover:text-primary transition-colors min-h-11 px-4"
                            href="/blog"
                        >
                            Blog
                        </a>
                        <a
                            className="inline-flex items-center justify-center gap-2 whitespace-nowrap ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border bg-background h-9 rounded-md text-sm font-medium text-primary border-primary hover:bg-primary hover:text-white transition-colors min-h-11 px-4"
                            href="/auth"
                        >
                            Sign In
                        </a>
                        <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 bg-primary text-primary-foreground hover:bg-primary/90 h-9 rounded-md text-sm font-medium min-h-11 px-4">
                            Book Demo
                        </button>
                    </nav>
                    <div className="md:hidden flex items-center gap-2">
                        <button
                            className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover:bg-accent hover:text-accent-foreground rounded-md min-h-11 w-10 h-10 p-0"
                            type="button"
                            id="radix-:r0:"
                            aria-haspopup="menu"
                            aria-expanded="false"
                            data-state="closed"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width={24}
                                height={24}
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth={2}
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="lucide lucide-menu h-5 w-5"
                            >
                                <line x1={4} x2={20} y1={12} y2={12} />
                                <line x1={4} x2={20} y1={6} y2={6} />
                                <line x1={4} x2={20} y1={18} y2={18} />
                            </svg>
                            <span className="sr-only">Toggle menu</span>
                        </button>
                    </div>
                </div>
            </div>
        </header>

    )
}

export default Navbar