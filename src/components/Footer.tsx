
function Footer() {
    return (
        <footer className="py-8 md:py-12 border-t border-dark-border/40 bg-dark-background">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 md:gap-10 text-left">
                    <div className="space-y-4 sm:col-span-2 lg:col-span-1">
                        <h2 className="text-lg md:text-xl font-bold text-primary text-left">
                            Brickwise
                        </h2>
                        <p className="text-sm text-gray-400 mt-1 max-w-xs leading-relaxed text-left">
                            AI-powered property management that revolutionizes how agents handle
                            inquiries and manage properties.
                        </p>
                    </div>
                    <div className="space-y-4 text-left">
                        <h3 className="text-sm font-semibold text-foreground text-left">
                            Resources
                        </h3>
                        <ul className="space-y-2 text-left">
                            <li>
                                <a
                                    className="text-sm text-gray-400 hover:text-primary transition-colors"
                                    href="/"
                                >
                                    Home
                                </a>
                            </li>
                            <li>
                                <a
                                    className="text-sm text-gray-400 hover:text-primary transition-colors"
                                    href="/blog"
                                >
                                    Blog
                                </a>
                            </li>
                            <li>
                                <a
                                    className="text-sm text-gray-400 hover:text-primary transition-colors"
                                    href="/example-summary"
                                >
                                    Example Call Summary
                                </a>
                            </li>
                            <li>
                                <a
                                    className="text-sm text-gray-400 hover:text-primary transition-colors"
                                    href="/consent-flow"
                                >
                                    SMS Consent Flow
                                </a>
                            </li>
                            <li>
                                <a
                                    className="text-sm text-gray-400 hover:text-primary transition-colors"
                                    href="/demos/japanese"
                                >
                                    Japanese Demo
                                </a>
                            </li>
                            <li>
                                <a
                                    href="#"
                                    className="text-sm text-gray-400 hover:text-primary transition-colors"
                                >
                                    Documentation
                                </a>
                            </li>
                        </ul>
                    </div>
                    {/* <div className="space-y-4 text-left">
                        <h3 className="text-sm font-semibold text-foreground text-left">
                            Popular Locations
                        </h3>
                        <ul className="space-y-2 text-left">
                            <li>
                                <a
                                    className="text-sm text-gray-400 hover:text-primary transition-colors"
                                    href="/ai-property-manager/london"
                                >
                                    London
                                </a>
                            </li>
                            <li>
                                <a
                                    className="text-sm text-gray-400 hover:text-primary transition-colors"
                                    href="/ai-property-manager/manchester"
                                >
                                    Manchester
                                </a>
                            </li>
                            <li>
                                <a
                                    className="text-sm text-gray-400 hover:text-primary transition-colors"
                                    href="/ai-property-manager/birmingham"
                                >
                                    Birmingham
                                </a>
                            </li>
                            <li>
                                <a
                                    className="text-sm text-gray-400 hover:text-primary transition-colors"
                                    href="/ai-property-manager/leeds"
                                >
                                    Leeds
                                </a>
                            </li>
                            <li>
                                <a
                                    className="text-sm text-gray-400 hover:text-primary transition-colors"
                                    href="/ai-property-manager/bristol"
                                >
                                    Bristol
                                </a>
                            </li>
                            <li>
                                <a
                                    className="text-sm text-primary hover:text-primary/80 transition-colors font-medium"
                                    href="/ai-property-manager/locations"
                                >
                                    View All Locations →
                                </a>
                            </li>
                        </ul>
                    </div> */}
                    <div className="space-y-4 sm:col-span-2 lg:col-span-1 text-left">
                        <h3 className="text-sm font-semibold text-foreground text-left">
                            Company
                        </h3>
                        <ul className="space-y-2 text-left">
                            <li>
                                <a
                                    href="#"
                                    className="text-sm text-gray-400 hover:text-primary transition-colors"
                                >
                                    About Us
                                </a>
                            </li>
                            <li>
                                <a
                                    className="text-sm text-gray-400 hover:text-primary transition-colors"
                                    href="/blog"
                                >
                                    Blog
                                </a>
                            </li>
                            <li>
                                <a
                                    className="text-sm text-gray-400 hover:text-primary transition-colors"
                                    href="/careers"
                                >
                                    Careers
                                </a>
                            </li>
                        </ul>
                    </div>
                    <div className="space-y-4 sm:col-span-2 lg:col-span-1 text-left">
                        <h3 className="text-sm font-semibold text-foreground text-left">
                            Contact
                        </h3>
                        <ul className="space-y-2 text-left">
                            <li className="flex items-center gap-2">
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
                                    className="lucide lucide-mail h-4 w-4 text-primary shrink-0"
                                >
                                    <rect width={20} height={16} x={2} y={4} rx={2} />
                                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                                </svg>
                                <a
                                    href="mailto:sales@brickwiseai.com"
                                    className="text-sm text-gray-400 hover:text-primary transition-colors break-all"
                                >
                                    sales@brickwiseai.com
                                </a>
                            </li>
                            <li className="flex items-center gap-2">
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
                                    className="lucide lucide-map-pin h-4 w-4 text-primary shrink-0"
                                >
                                    <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                                    <circle cx={12} cy={10} r={3} />
                                </svg>
                                <span className="text-sm text-gray-400">
                                    London, United Kingdom
                                </span>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="mt-8 md:mt-10 pt-6 border-t border-dark-border/20 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-left">
                    <p className="text-sm text-gray-400 text-left">
                        © 2025 Brickwise. All rights reserved.
                    </p>
                    <div className="flex flex-wrap justify-start md:justify-end gap-4 md:gap-6">
                        <a
                            className="text-xs text-gray-400 hover:text-primary transition-colors"
                            href="/privacy-policy"
                        >
                            Privacy Policy
                        </a>
                        <a
                            className="text-xs text-gray-400 hover:text-primary transition-colors"
                            href="/terms-conditions"
                        >
                            Terms of Service
                        </a>
                        <a
                            className="text-xs text-gray-400 hover:text-primary transition-colors"
                            href="/cookie-policy"
                        >
                            Cookie Policy
                        </a>
                    </div>
                </div>
            </div>
        </footer>

    )
}

export default Footer