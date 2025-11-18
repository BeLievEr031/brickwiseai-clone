
function Home() {
    return (
        <main className="flex-grow">
            <div className="page-home bg-background text-foreground relative overflow-hidden">
                <div className="relative z-10">

                    <Section1 />
                    <Section2 />
                    <Section3 />
                    <Section4 />
                    <Section5 />
                    <Section6 />
                    <section className="py-20 px-4 bg-primary text-white">
                        <div className="w-full px-4 md:px-8 text-center">
                            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 px-6">
                                Stop wasting time. Start getting results.
                            </h2>
                            <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto px-6 md:text-center text-left">
                                Join property managers who have already freed up their time and improved
                                their tenant satisfaction with Alice.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center mx-auto px-6">
                                <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover:text-accent-foreground h-12 md:h-14 rounded-xl font-semibold border-2 border-white bg-white text-primary hover:bg-white/90 px-8 text-lg md:text-xl w-full sm:w-auto">
                                    Try for free
                                </button>
                                <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 h-12 md:h-14 rounded-xl font-semibold bg-white/10 text-white border-2 border-white hover:bg-white/20 px-8 text-lg md:text-xl w-full sm:w-auto">
                                    Book demo
                                </button>
                            </div>
                        </div>
                    </section>

                </div>
            </div>
        </main>
    )
}

const Section1 = () => {
    return <section className="relative overflow-hidden py-12 md:py-32 bg-gradient-to-b from-accent/50 to-transparent">
        <div className="w-full px-4 md:px-8 mx-auto">
            <div
                className="opacity-1 transition-opacity duration-1000 animate-fade-in"
                style={{ opacity: 1 }}
            >
                <div className="flex flex-col items-center text-center max-w-5xl mx-auto mb-4 md:mb-8 px-6">
                    <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-3 md:mb-6 text-trust-charcoal leading-tight pt-[1em]">
                        Your 24/7 AI Property Manager
                    </h1>
                    <p className="text-lg sm:text-xl md:text-2xl text-trust-slate mb-4 md:mb-10 max-w-4xl leading-relaxed px-4 text-center">
                        Automatically handle tenant calls, maintenance requests, and property
                        operations with AI that never sleeps.
                    </p>
                    <div className="mb-4 md:mb-8">
                        <div className="w-full max-w-lg mx-auto flex justify-center mb-3 md:mb-6">
                            <button className="whitespace-nowrap ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover:text-accent-foreground py-2 w-full sm:w-80 h-12 md:h-14 text-base md:text-xl font-semibold border-2 border-trust-navy text-trust-navy hover:bg-trust-navy/10 rounded-xl bg-white min-h-[44px] flex items-center justify-center gap-2 px-8">
                                Try for free
                            </button>
                        </div>
                    </div>
                    <div className="flex flex-col items-center justify-center text-center text-sm md:text-base text-trust-slate mb-4 md:mb-8 leading-relaxed px-4">
                        <span>Backed by</span>
                        <img
                            src="https://www.brickwiseai.com/assets/ycombinator-logo-gx2JGHV2.svg"
                            alt="Y Combinator"
                            className="h-20 md:h-24 -mt-5"
                        />
                    </div>
                </div>
            </div>
        </div>
    </section>
}

const Section2 = () => {
    return <section className="py-20 px-4 bg-gradient-to-b from-accent/50 to-transparent">
        <div className="w-full px-4 md:px-8">
            <div className="w-full max-w-6xl mx-auto">
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-4 text-trust-charcoal leading-tight px-6">
                    Meet Alice: Your AI Property Manager
                </h2>
                <p className="text-base sm:text-lg md:text-xl text-trust-slate text-center mb-8 md:mb-12 max-w-3xl mx-auto leading-relaxed px-6">
                    Alice doesn't just take messages - she actually gets things done
                </p>
                <div className="grid md:grid-cols-[1fr_1.5fr] gap-8 md:gap-12 items-start px-6">
                    <div className="flex flex-col items-center justify-between h-full">
                        <div className="relative mb-8">
                            <span className="relative flex shrink-0 overflow-hidden rounded-full h-40 w-40 sm:h-48 sm:w-48 md:h-56 md:w-56 border-4 border-trust-slate/40">
                                <img
                                    className="aspect-square h-full w-full object-cover object-[center_top]"
                                    alt="Alice"
                                    src="https://www.brickwiseai.com/lovable-uploads/ea8374da-2687-470a-83ba-e35eca3fbad4.png"
                                />
                            </span>
                            <div className="absolute -top-1 -right-1 h-6 w-6 md:h-8 md:w-8 bg-trust-success rounded-full border-3 md:border-4 border-white flex items-center justify-center">
                                <div className="h-3 w-3 md:h-4 md:w-4 bg-white rounded-full animate-pulse" />
                            </div>
                        </div>
                        <div className="grid grid-cols-3 gap-2 md:gap-3 text-center w-full">
                            <div className="bg-white rounded-xl p-5 border border-trust-slate/40 flex flex-col items-center justify-center aspect-square">
                                <div className="text-xl sm:text-2xl md:text-3xl font-bold text-trust-navy leading-tight mb-1">
                                    24/7
                                </div>
                                <div className="text-[10px] sm:text-xs md:text-sm text-trust-slate leading-tight">
                                    Always Available
                                </div>
                            </div>
                            <div className="bg-white rounded-xl p-5 border border-trust-slate/40 flex flex-col items-center justify-center aspect-square">
                                <div className="text-xl sm:text-2xl md:text-3xl font-bold text-trust-navy leading-tight mb-1">
                                    90%
                                </div>
                                <div className="text-[10px] sm:text-xs md:text-sm text-trust-slate leading-tight">
                                    Query Resolution
                                </div>
                            </div>
                            <div className="bg-white rounded-xl p-5 border border-trust-slate/40 flex flex-col items-center justify-center aspect-square">
                                <div className="text-xl sm:text-2xl md:text-3xl font-bold text-trust-navy leading-tight mb-1">
                                    &lt;3sec
                                </div>
                                <div className="text-[10px] sm:text-xs md:text-sm text-trust-slate leading-tight">
                                    Response Time
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="bg-white rounded-xl p-6 md:p-8 border border-trust-slate/40">
                        <h3 className="text-xl md:text-2xl lg:text-3xl font-semibold text-trust-charcoal mb-6 text-left">
                            What Alice does for you:
                        </h3>
                        <ul className="space-y-5">
                            <li className="flex items-start gap-4">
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
                                    className="lucide lucide-phone h-5 w-5 md:h-6 md:w-6 text-trust-success flex-shrink-0 mt-0.5"
                                >
                                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                                </svg>
                                <span className="text-sm md:text-base text-trust-charcoal font-medium leading-relaxed text-left">
                                    Answers tenant calls instantly, day or night
                                </span>
                            </li>
                            <li className="flex items-start gap-4">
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
                                    className="lucide lucide-wrench h-5 w-5 md:h-6 md:w-6 text-trust-success flex-shrink-0 mt-0.5"
                                >
                                    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
                                </svg>
                                <span className="text-sm md:text-base text-trust-charcoal font-medium leading-relaxed text-left">
                                    Logs maintenance requests, chases contractors
                                </span>
                            </li>
                            <li className="flex items-start gap-4">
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
                                    className="lucide lucide-file-text h-5 w-5 md:h-6 md:w-6 text-trust-success flex-shrink-0 mt-0.5"
                                >
                                    <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
                                    <path d="M14 2v4a2 2 0 0 0 2 2h4" />
                                    <path d="M10 9H8" />
                                    <path d="M16 13H8" />
                                    <path d="M16 17H8" />
                                </svg>
                                <span className="text-sm md:text-base text-trust-charcoal font-medium leading-relaxed text-left">
                                    Uses tenancy agreement to answer questions
                                </span>
                            </li>
                            <li className="flex items-start gap-4">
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
                                    className="lucide lucide-scale h-5 w-5 md:h-6 md:w-6 text-trust-success flex-shrink-0 mt-0.5"
                                >
                                    <path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
                                    <path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
                                    <path d="M7 21h10" />
                                    <path d="M12 3v18" />
                                    <path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2" />
                                </svg>
                                <span className="text-sm md:text-base text-trust-charcoal font-medium leading-relaxed text-left">
                                    Is an expert on local regulations
                                </span>
                            </li>
                            <li className="flex items-start gap-4">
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
                                    className="lucide lucide-triangle-alert h-5 w-5 md:h-6 md:w-6 text-trust-success flex-shrink-0 mt-0.5"
                                >
                                    <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
                                    <path d="M12 9v4" />
                                    <path d="M12 17h.01" />
                                </svg>
                                <span className="text-sm md:text-base text-trust-charcoal font-medium leading-relaxed text-left">
                                    Handles emergency situations appropriately
                                </span>
                            </li>
                            <li className="flex items-start gap-4">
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
                                    className="lucide lucide-mail h-5 w-5 md:h-6 md:w-6 text-trust-success flex-shrink-0 mt-0.5"
                                >
                                    <rect width={20} height={16} x={2} y={4} rx={2} />
                                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                                </svg>
                                <span className="text-sm md:text-base text-trust-charcoal font-medium leading-relaxed text-left">
                                    Sends updates directly to your CRM or email
                                </span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    </section>

}

const Section3 = () => {
    return <section className="relative overflow-hidden bg-gradient-to-b from-accent/50 to-transparent">
        <div className="relative w-full px-4 sm:px-6 lg:px-8 py-12 md:py-16 lg:py-24">
            <div className="mx-auto max-w-4xl text-center mb-12 md:mb-16">
                <h2
                    className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 md:mb-6 leading-tight"
                >
                    How she works
                </h2>
                <p
                    className="text-base md:text-lg lg:text-xl text-muted-foreground leading-relaxed  px-4"
                >
                    Completely hands-free property maintenance
                </p>
            </div>
            <div className="space-y-6 md:space-y-8">
                <div
                    className="grid grid-cols-[auto_1fr] lg:grid-cols-[auto_1fr_1fr] gap-4 md:gap-6 p-3 pl-4 md:p-4 md:pl-6 rounded-2xl border border-border bg-card/70 backdrop-blur-sm shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 "
                    style={{ animationDelay: "600ms", animationFillMode: "forwards" }}
                >
                    <div className="flex items-center pr-2 md:pr-4">
                        <span className="inline-flex h-12 w-12 md:h-14 md:w-14 items-center justify-center rounded-xl bg-primary text-primary-foreground text-2xl md:text-3xl font-bold shadow-sm">
                            1
                        </span>
                    </div>
                    <div className="flex flex-col justify-center gap-2 lg:col-span-1">
                        <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-foreground leading-tight">
                            Instant issue diagnosis
                        </h3>
                        <p className="text-muted-foreground leading-relaxed text-base">
                            A tenant reports an issue. Alice instantly diagnoses the severity,
                            cross-referencing it with local regulations and the tenancy
                            agreement
                        </p>
                    </div>
                    <div className="hidden lg:flex items-center justify-center">
                        <div className="relative w-full aspect-[16/10] rounded-2xl bg-gradient-to-br from-card to-accent/10 shadow-sm border border-border overflow-hidden transition-all duration-300 hover:shadow-trust hover-scale mt-4 sm:mt-0">
                            <div
                                className="absolute -top-10 -left-10 w-40 h-40 rounded-full bg-cta/20 blur-3xl"

                            />
                            <div
                                className="absolute -bottom-10 -right-10 w-40 h-40 rounded-full bg-success/20 blur-3xl"

                            />
                            <div
                                className="absolute inset-4 bg-card/80 rounded-xl p-6 space-y-4  flex flex-col justify-center"
                            >
                                <div className="text-center">
                                    <div className="text-xl md:text-2xl font-bold text-foreground mb-2">
                                        Broken Window
                                    </div>
                                    <div className="text-base md:text-lg text-muted-foreground">
                                        Emergency repair needed
                                    </div>
                                </div>
                                <div className="flex items-center justify-center gap-6">
                                    <div className="flex items-center gap-2">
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
                                            className="lucide lucide-wrench h-5 w-5 text-cta"
                                        >
                                            <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
                                        </svg>
                                        <span className="text-base md:text-lg font-semibold text-foreground">
                                            Urgent
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-2">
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
                                            className="lucide lucide-clock h-5 w-5 text-primary"
                                        >
                                            <circle cx={12} cy={12} r={10} />
                                            <polyline points="12 6 12 12 16 14" />
                                        </svg>
                                        <span className="text-base md:text-lg font-semibold text-foreground">
                                            24h
                                        </span>
                                    </div>
                                </div>
                                <div className="text-center">
                                    <div className="text-base md:text-lg text-success font-medium">
                                        ✓ Landlord notified
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="lg:hidden col-span-2 flex items-center justify-center min-h-[240px]">
                        <div className="relative w-full aspect-[16/10] rounded-2xl bg-gradient-to-br from-card to-accent/10 shadow-sm border border-border overflow-hidden transition-all duration-300 hover:shadow-trust hover-scale mt-4 sm:mt-0">
                            <div
                                className="absolute -top-10 -left-10 w-40 h-40 rounded-full bg-cta/20 blur-3xl"

                            />
                            <div
                                className="absolute -bottom-10 -right-10 w-40 h-40 rounded-full bg-success/20 blur-3xl"

                            />
                            <div
                                className="absolute inset-4 bg-card/80 rounded-xl p-6 space-y-4  flex flex-col justify-center"

                            >
                                <div className="text-center">
                                    <div className="text-xl md:text-2xl font-bold text-foreground mb-2">
                                        Broken Window
                                    </div>
                                    <div className="text-base md:text-lg text-muted-foreground">
                                        Emergency repair needed
                                    </div>
                                </div>
                                <div className="flex items-center justify-center gap-6">
                                    <div className="flex items-center gap-2">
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
                                            className="lucide lucide-wrench h-5 w-5 text-cta"
                                        >
                                            <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
                                        </svg>
                                        <span className="text-base md:text-lg font-semibold text-foreground">
                                            Urgent
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-2">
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
                                            className="lucide lucide-clock h-5 w-5 text-primary"
                                        >
                                            <circle cx={12} cy={12} r={10} />
                                            <polyline points="12 6 12 12 16 14" />
                                        </svg>
                                        <span className="text-base md:text-lg font-semibold text-foreground">
                                            24h
                                        </span>
                                    </div>
                                </div>
                                <div className="text-center">
                                    <div className="text-base md:text-lg text-success font-medium">
                                        ✓ Landlord notified
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div
                    className="grid grid-cols-[auto_1fr] lg:grid-cols-[auto_1fr_1fr] gap-4 md:gap-6 p-3 pl-4 md:p-4 md:pl-6 rounded-2xl border border-border bg-card/70 backdrop-blur-sm shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 "
                    style={{ animationDelay: "800ms", animationFillMode: "forwards" }}
                >
                    <div className="flex items-center pr-2 md:pr-4">
                        <span className="inline-flex h-12 w-12 md:h-14 md:w-14 items-center justify-center rounded-xl bg-primary text-primary-foreground text-2xl md:text-3xl font-bold shadow-sm">
                            2
                        </span>
                    </div>
                    <div className="flex flex-col justify-center gap-2 lg:col-span-1">
                        <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-foreground leading-tight">
                            Contractor booking
                        </h3>
                        <p className="text-muted-foreground leading-relaxed text-base">
                            If a contractor/vendor is required, Alice accesses your
                            pre-configured vendor list (or sources new local pros),
                            automatically requesting quotes, checking availability, and
                            arranging the callout - securing approvals as needed
                        </p>
                    </div>
                    <div className="hidden lg:flex items-center justify-center">
                        <div className="relative w-full aspect-[16/10] md:aspect-[16/10] rounded-2xl bg-gradient-to-br from-card to-accent/10 shadow-sm border border-border p-3 overflow-hidden transition-all duration-300 hover:shadow-trust hover-scale min-h-[350px] md:min-h-0">
                            <div
                                className="absolute -top-12 -left-8 w-48 h-48 rounded-full bg-primary/10 blur-3xl"

                            />
                            <div
                                className="absolute -bottom-12 -right-8 w-48 h-48 rounded-full bg-cta/10 blur-3xl"

                            />
                            <div
                                className="text-sm font-semibold text-foreground mb-3 "

                            >
                                3 Contractors Found
                            </div>
                            <div className="space-y-2">
                                <div
                                    className="flex items-center justify-between p-3 rounded-lg border transition-all  bg-success/5 border-success/20"
                                    style={{
                                        animationDelay: "400ms",
                                        animationFillMode: "forwards"
                                    }}
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 bg-gradient-to-br from-primary/10 to-accent/10 rounded-full flex items-center justify-center">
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
                                                className="lucide lucide-user h-4 w-4 text-foreground"
                                            >
                                                <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                                                <circle cx={12} cy={7} r={4} />
                                            </svg>
                                        </div>
                                        <div>
                                            <div className="text-sm font-semibold text-foreground">
                                                Swift Glass
                                            </div>
                                            <div className="flex items-center gap-2 text-xs">
                                                <div className="flex items-center gap-1">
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
                                                        className="lucide lucide-star h-3 w-3 fill-cta text-cta"
                                                    >
                                                        <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                                                    </svg>
                                                    <span className="font-medium">4.8</span>
                                                </div>
                                                <div className="flex items-center gap-1">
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
                                                        className="lucide lucide-map-pin h-3 w-3 text-muted-foreground"
                                                    >
                                                        <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                                                        <circle cx={12} cy={10} r={3} />
                                                    </svg>
                                                    <span className="text-muted-foreground">0.8mi</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="px-2 py-1 rounded text-xs font-medium bg-success/20 text-success">
                                        Approved
                                    </div>
                                </div>
                                <div
                                    className="flex items-center justify-between p-3 rounded-lg border transition-all  bg-cta/5 border-cta/20"
                                    style={{
                                        animationDelay: "500ms",
                                        animationFillMode: "forwards"
                                    }}
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 bg-gradient-to-br from-primary/10 to-accent/10 rounded-full flex items-center justify-center">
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
                                                className="lucide lucide-user h-4 w-4 text-foreground"
                                            >
                                                <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                                                <circle cx={12} cy={7} r={4} />
                                            </svg>
                                        </div>
                                        <div>
                                            <div className="text-sm font-semibold text-foreground">
                                                Pro Windows
                                            </div>
                                            <div className="flex items-center gap-2 text-xs">
                                                <div className="flex items-center gap-1">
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
                                                        className="lucide lucide-star h-3 w-3 fill-cta text-cta"
                                                    >
                                                        <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                                                    </svg>
                                                    <span className="font-medium">4.6</span>
                                                </div>
                                                <div className="flex items-center gap-1">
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
                                                        className="lucide lucide-map-pin h-3 w-3 text-muted-foreground"
                                                    >
                                                        <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                                                        <circle cx={12} cy={10} r={3} />
                                                    </svg>
                                                    <span className="text-muted-foreground">1.2mi</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="px-2 py-1 rounded text-xs font-medium bg-cta/20 text-cta">
                                        Quote Ready
                                    </div>
                                </div>
                                <div
                                    className="flex items-center justify-between p-3 rounded-lg border transition-all  bg-destructive/5 border-destructive/20"
                                    style={{
                                        animationDelay: "600ms",
                                        animationFillMode: "forwards"
                                    }}
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 bg-gradient-to-br from-primary/10 to-accent/10 rounded-full flex items-center justify-center">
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
                                                className="lucide lucide-user h-4 w-4 text-foreground"
                                            >
                                                <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                                                <circle cx={12} cy={7} r={4} />
                                            </svg>
                                        </div>
                                        <div>
                                            <div className="text-sm font-semibold text-foreground">
                                                Glass Masters
                                            </div>
                                            <div className="flex items-center gap-2 text-xs">
                                                <div className="flex items-center gap-1">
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
                                                        className="lucide lucide-star h-3 w-3 fill-cta text-cta"
                                                    >
                                                        <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                                                    </svg>
                                                    <span className="font-medium">4.3</span>
                                                </div>
                                                <div className="flex items-center gap-1">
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
                                                        className="lucide lucide-map-pin h-3 w-3 text-muted-foreground"
                                                    >
                                                        <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                                                        <circle cx={12} cy={10} r={3} />
                                                    </svg>
                                                    <span className="text-muted-foreground">2.1mi</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="px-2 py-1 rounded text-xs font-medium bg-destructive/20 text-destructive">
                                        Declined
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="lg:hidden col-span-2 flex items-center justify-center min-h-[240px]">
                        <div className="relative w-full aspect-[16/10] md:aspect-[16/10] rounded-2xl bg-gradient-to-br from-card to-accent/10 shadow-sm border border-border p-3 overflow-hidden transition-all duration-300 hover:shadow-trust hover-scale min-h-[350px] md:min-h-0">
                            <div
                                className="absolute -top-12 -left-8 w-48 h-48 rounded-full bg-primary/10 blur-3xl"

                            />
                            <div
                                className="absolute -bottom-12 -right-8 w-48 h-48 rounded-full bg-cta/10 blur-3xl"

                            />
                            <div
                                className="text-sm font-semibold text-foreground mb-3 "

                            >
                                3 Contractors Found
                            </div>
                            <div className="space-y-2">
                                <div
                                    className="flex items-center justify-between p-3 rounded-lg border transition-all  bg-success/5 border-success/20"
                                    style={{
                                        animationDelay: "400ms",
                                        animationFillMode: "forwards"
                                    }}
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 bg-gradient-to-br from-primary/10 to-accent/10 rounded-full flex items-center justify-center">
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
                                                className="lucide lucide-user h-4 w-4 text-foreground"
                                            >
                                                <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                                                <circle cx={12} cy={7} r={4} />
                                            </svg>
                                        </div>
                                        <div>
                                            <div className="text-sm font-semibold text-foreground">
                                                Swift Glass
                                            </div>
                                            <div className="flex items-center gap-2 text-xs">
                                                <div className="flex items-center gap-1">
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
                                                        className="lucide lucide-star h-3 w-3 fill-cta text-cta"
                                                    >
                                                        <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                                                    </svg>
                                                    <span className="font-medium">4.8</span>
                                                </div>
                                                <div className="flex items-center gap-1">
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
                                                        className="lucide lucide-map-pin h-3 w-3 text-muted-foreground"
                                                    >
                                                        <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                                                        <circle cx={12} cy={10} r={3} />
                                                    </svg>
                                                    <span className="text-muted-foreground">0.8mi</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="px-2 py-1 rounded text-xs font-medium bg-success/20 text-success">
                                        Approved
                                    </div>
                                </div>
                                <div
                                    className="flex items-center justify-between p-3 rounded-lg border transition-all  bg-cta/5 border-cta/20"
                                    style={{
                                        animationDelay: "500ms",
                                        animationFillMode: "forwards"
                                    }}
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 bg-gradient-to-br from-primary/10 to-accent/10 rounded-full flex items-center justify-center">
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
                                                className="lucide lucide-user h-4 w-4 text-foreground"
                                            >
                                                <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                                                <circle cx={12} cy={7} r={4} />
                                            </svg>
                                        </div>
                                        <div>
                                            <div className="text-sm font-semibold text-foreground">
                                                Pro Windows
                                            </div>
                                            <div className="flex items-center gap-2 text-xs">
                                                <div className="flex items-center gap-1">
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
                                                        className="lucide lucide-star h-3 w-3 fill-cta text-cta"
                                                    >
                                                        <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                                                    </svg>
                                                    <span className="font-medium">4.6</span>
                                                </div>
                                                <div className="flex items-center gap-1">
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
                                                        className="lucide lucide-map-pin h-3 w-3 text-muted-foreground"
                                                    >
                                                        <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                                                        <circle cx={12} cy={10} r={3} />
                                                    </svg>
                                                    <span className="text-muted-foreground">1.2mi</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="px-2 py-1 rounded text-xs font-medium bg-cta/20 text-cta">
                                        Quote Ready
                                    </div>
                                </div>
                                <div
                                    className="flex items-center justify-between p-3 rounded-lg border transition-all  bg-destructive/5 border-destructive/20"
                                    style={{
                                        animationDelay: "600ms",
                                        animationFillMode: "forwards"
                                    }}
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 bg-gradient-to-br from-primary/10 to-accent/10 rounded-full flex items-center justify-center">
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
                                                className="lucide lucide-user h-4 w-4 text-foreground"
                                            >
                                                <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                                                <circle cx={12} cy={7} r={4} />
                                            </svg>
                                        </div>
                                        <div>
                                            <div className="text-sm font-semibold text-foreground">
                                                Glass Masters
                                            </div>
                                            <div className="flex items-center gap-2 text-xs">
                                                <div className="flex items-center gap-1">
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
                                                        className="lucide lucide-star h-3 w-3 fill-cta text-cta"
                                                    >
                                                        <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                                                    </svg>
                                                    <span className="font-medium">4.3</span>
                                                </div>
                                                <div className="flex items-center gap-1">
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
                                                        className="lucide lucide-map-pin h-3 w-3 text-muted-foreground"
                                                    >
                                                        <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                                                        <circle cx={12} cy={10} r={3} />
                                                    </svg>
                                                    <span className="text-muted-foreground">2.1mi</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="px-2 py-1 rounded text-xs font-medium bg-destructive/20 text-destructive">
                                        Declined
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div
                    className="grid grid-cols-[auto_1fr] lg:grid-cols-[auto_1fr_1fr] gap-4 md:gap-6 p-3 pl-4 md:p-4 md:pl-6 rounded-2xl border border-border bg-card/70 backdrop-blur-sm shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 "
                    style={{ animationDelay: "1000ms", animationFillMode: "forwards" }}
                >
                    <div className="flex items-center pr-2 md:pr-4">
                        <span className="inline-flex h-12 w-12 md:h-14 md:w-14 items-center justify-center rounded-xl bg-primary text-primary-foreground text-2xl md:text-3xl font-bold shadow-sm">
                            3
                        </span>
                    </div>
                    <div className="flex flex-col justify-center gap-2 lg:col-span-1">
                        <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-foreground leading-tight">
                            Follow-up
                        </h3>
                        <p className="text-muted-foreground leading-relaxed text-base">
                            Alice manages all communication between the tenant and the
                            contractor. Once the work is complete, Alice confirms successful
                            resolution with both parties and sends the final summary directly to
                            your CRM
                        </p>
                    </div>
                    <div className="hidden lg:flex items-center justify-center">
                        <div className="relative w-full aspect-[16/10] md:aspect-[16/10] rounded-2xl bg-gradient-to-br from-card to-accent/10 shadow-sm border border-border p-3 sm:p-4 overflow-hidden transition-all duration-300 hover:shadow-trust hover-scale min-h-[380px] md:min-h-0">
                            <div
                                className="absolute -top-12 -left-8 w-44 h-44 rounded-full bg-success/10 blur-3xl"

                            />
                            <div
                                className="absolute -bottom-12 -right-8 w-44 h-44 rounded-full bg-primary/10 blur-3xl"

                            />
                            <div
                                className="text-sm font-semibold text-foreground mb-3 text-left "

                            >
                                Alice's Interactions (4)
                            </div>
                            <div className="space-y-2 mb-6">
                                <div
                                    className="flex items-center gap-2 p-2 rounded-lg border bg-card/50 "
                                    style={{
                                        animationDelay: "400ms",
                                        animationFillMode: "forwards"
                                    }}
                                >
                                    <div className="text-xs font-mono text-muted-foreground w-8 flex-shrink-0 text-left">
                                        10:52
                                    </div>
                                    <div className="flex items-center justify-center w-4 flex-shrink-0">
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
                                            className="lucide lucide-mail h-3 w-3 text-primary"
                                        >
                                            <rect width={20} height={16} x={2} y={4} rx={2} />
                                            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                                        </svg>
                                    </div>
                                    <div className="w-4 flex-shrink-0 text-xs font-medium text-success text-center">
                                        ✓
                                    </div>
                                    <div className="text-xs text-muted-foreground flex-1 text-left">
                                        Quote sent
                                    </div>
                                </div>
                                <div
                                    className="flex items-center gap-2 p-2 rounded-lg border bg-card/50 "
                                    style={{
                                        animationDelay: "500ms",
                                        animationFillMode: "forwards"
                                    }}
                                >
                                    <div className="text-xs font-mono text-muted-foreground w-8 flex-shrink-0 text-left">
                                        11:20
                                    </div>
                                    <div className="flex items-center justify-center w-4 flex-shrink-0">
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
                                            className="lucide lucide-mail h-3 w-3 text-primary"
                                        >
                                            <rect width={20} height={16} x={2} y={4} rx={2} />
                                            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                                        </svg>
                                    </div>
                                    <div className="w-4 flex-shrink-0 text-xs font-medium text-success text-center">
                                        ✓
                                    </div>
                                    <div className="text-xs text-muted-foreground flex-1 text-left">
                                        Quote received
                                    </div>
                                </div>
                                <div
                                    className="flex items-center gap-2 p-2 rounded-lg border bg-card/50 "
                                    style={{
                                        animationDelay: "600ms",
                                        animationFillMode: "forwards"
                                    }}
                                >
                                    <div className="text-xs font-mono text-muted-foreground w-8 flex-shrink-0 text-left">
                                        11:30
                                    </div>
                                    <div className="flex items-center justify-center w-4 flex-shrink-0">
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
                                            className="lucide lucide-mail h-3 w-3 text-primary"
                                        >
                                            <rect width={20} height={16} x={2} y={4} rx={2} />
                                            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                                        </svg>
                                    </div>
                                    <div className="w-4 flex-shrink-0 text-xs font-medium text-success text-center">
                                        ✓
                                    </div>
                                    <div className="text-xs text-muted-foreground flex-1 text-left">
                                        Approved
                                    </div>
                                </div>
                            </div>
                            <div className="absolute bottom-3 left-3 right-3 text-center">
                                <div
                                    className="text-xs text-muted-foreground  bg-card/80 rounded-lg py-2 px-3"
                                    style={{
                                        animationDelay: "800ms",
                                        animationFillMode: "forwards"
                                    }}
                                >
                                    Date accepted: 28 May 2025, 11:30 AM
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="lg:hidden col-span-2 flex items-center justify-center min-h-[240px]">
                        <div className="relative w-full aspect-[16/10] md:aspect-[16/10] rounded-2xl bg-gradient-to-br from-card to-accent/10 shadow-sm border border-border p-3 sm:p-4 overflow-hidden transition-all duration-300 hover:shadow-trust hover-scale min-h-[380px] md:min-h-0">
                            <div
                                className="absolute -top-12 -left-8 w-44 h-44 rounded-full bg-success/10 blur-3xl"

                            />
                            <div
                                className="absolute -bottom-12 -right-8 w-44 h-44 rounded-full bg-primary/10 blur-3xl"

                            />
                            <div
                                className="text-sm font-semibold text-foreground mb-3 text-left "

                            >
                                Alice's Interactions (4)
                            </div>
                            <div className="space-y-2 mb-6">
                                <div
                                    className="flex items-center gap-2 p-2 rounded-lg border bg-card/50 "
                                    style={{
                                        animationDelay: "400ms",
                                        animationFillMode: "forwards"
                                    }}
                                >
                                    <div className="text-xs font-mono text-muted-foreground w-8 flex-shrink-0 text-left">
                                        10:52
                                    </div>
                                    <div className="flex items-center justify-center w-4 flex-shrink-0">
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
                                            className="lucide lucide-mail h-3 w-3 text-primary"
                                        >
                                            <rect width={20} height={16} x={2} y={4} rx={2} />
                                            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                                        </svg>
                                    </div>
                                    <div className="w-4 flex-shrink-0 text-xs font-medium text-success text-center">
                                        ✓
                                    </div>
                                    <div className="text-xs text-muted-foreground flex-1 text-left">
                                        Quote sent
                                    </div>
                                </div>
                                <div
                                    className="flex items-center gap-2 p-2 rounded-lg border bg-card/50 "
                                    style={{
                                        animationDelay: "500ms",
                                        animationFillMode: "forwards"
                                    }}
                                >
                                    <div className="text-xs font-mono text-muted-foreground w-8 flex-shrink-0 text-left">
                                        11:20
                                    </div>
                                    <div className="flex items-center justify-center w-4 flex-shrink-0">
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
                                            className="lucide lucide-mail h-3 w-3 text-primary"
                                        >
                                            <rect width={20} height={16} x={2} y={4} rx={2} />
                                            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                                        </svg>
                                    </div>
                                    <div className="w-4 flex-shrink-0 text-xs font-medium text-success text-center">
                                        ✓
                                    </div>
                                    <div className="text-xs text-muted-foreground flex-1 text-left">
                                        Quote received
                                    </div>
                                </div>
                                <div
                                    className="flex items-center gap-2 p-2 rounded-lg border bg-card/50 "
                                    style={{
                                        animationDelay: "600ms",
                                        animationFillMode: "forwards"
                                    }}
                                >
                                    <div className="text-xs font-mono text-muted-foreground w-8 flex-shrink-0 text-left">
                                        11:30
                                    </div>
                                    <div className="flex items-center justify-center w-4 flex-shrink-0">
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
                                            className="lucide lucide-mail h-3 w-3 text-primary"
                                        >
                                            <rect width={20} height={16} x={2} y={4} rx={2} />
                                            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                                        </svg>
                                    </div>
                                    <div className="w-4 flex-shrink-0 text-xs font-medium text-success text-center">
                                        ✓
                                    </div>
                                    <div className="text-xs text-muted-foreground flex-1 text-left">
                                        Approved
                                    </div>
                                </div>
                            </div>
                            <div className="absolute bottom-3 left-3 right-3 text-center">
                                <div
                                    className="text-xs text-muted-foreground  bg-card/80 rounded-lg py-2 px-3"
                                    style={{
                                        animationDelay: "800ms",
                                        animationFillMode: "forwards"
                                    }}
                                >
                                    Date accepted: 28 May 2025, 11:30 AM
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

}

const Section4 = () => {
    return <section className="py-20 px-4 bg-gradient-to-b from-accent/50 to-transparent">
        <div className="w-full px-4 md:px-8">
            <div className="w-full max-w-6xl mx-auto px-4">
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-8 md:mb-12 text-trust-charcoal leading-tight">
                    Multiple Communication Channels
                </h2>
                <div className="hidden lg:grid grid-cols-1 md:grid-cols-4 gap-6 lg:gap-8">
                    <div className="flex flex-col items-start">
                        <div className="w-full h-48 md:h-64 mb-4 md:mb-6 rounded-xl overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4 relative border border-gray-200/50">
                            <div className="w-full h-full bg-slate-800 rounded-2xl p-6 flex flex-col justify-center items-center relative overflow-hidden">
                                <div className="text-center space-y-4 animate-fade-in">
                                    <div className="text-gray-300 text-sm font-medium">
                                        Incoming call from
                                    </div>
                                    <div className="text-white text-lg font-semibold">
                                        +44 7911 123456
                                    </div>
                                    <div className="flex justify-center space-x-8 mt-6">
                                        <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center shadow-lg hover:scale-105 transition-transform">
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
                                                className="lucide lucide-phone h-6 w-6 text-white transform rotate-[135deg]"
                                            >
                                                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                                            </svg>
                                        </div>
                                        <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center shadow-lg animate-pulse">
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
                                                className="lucide lucide-phone h-6 w-6 text-white"
                                            >
                                                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                                            </svg>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <h3 className="text-xl md:text-2xl lg:text-3xl font-semibold mb-2 md:mb-3 text-trust-charcoal flex items-center gap-2 text-left">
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
                                className="lucide lucide-phone h-5 w-5 md:h-6 md:w-6 text-emerald-600"
                            >
                                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                            </svg>{" "}
                            Voice
                        </h3>
                        <p className="text-sm md:text-base text-trust-slate leading-relaxed text-left">
                            Answers calls 24/7 with no hold time and can even make outbound
                            calls.
                        </p>
                    </div>
                    <div className="flex flex-col items-start">
                        <div className="w-full h-48 md:h-64 mb-4 md:mb-6 rounded-xl overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4 relative border border-gray-200/50">
                            <div className="w-full h-full bg-slate-700 rounded-2xl p-4 flex flex-col justify-start relative overflow-hidden">
                                <div className="space-y-3">
                                    <div className="flex justify-end">
                                        <div className="text-white text-xs px-3 py-2 rounded-2xl max-w-[85%] text-left bg-blue-500 rounded-br-md">
                                            There is a heating issue in apartment 3B.
                                        </div>
                                    </div>
                                    <div className="flex justify-start">
                                        <div className="text-white text-xs px-3 py-2 rounded-2xl max-w-[85%] text-left bg-gray-600 rounded-bl-md">
                                            I will send a heating engineer on Thursday at 2pm.
                                        </div>
                                    </div>
                                    <div className="flex justify-end">
                                        <div className="text-white text-xs px-3 py-2 rounded-2xl max-w-[85%] text-left bg-blue-500 rounded-br-md">
                                            Perfect! Thank you so much for the quick response.
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <h3 className="text-xl md:text-2xl lg:text-3xl font-semibold mb-2 md:mb-3 text-trust-charcoal flex items-center gap-2 text-left">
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
                                className="lucide lucide-message-square h-5 w-5 md:h-6 md:w-6 text-blue-600"
                            >
                                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                            </svg>{" "}
                            Text
                        </h3>
                        <p className="text-sm md:text-base text-trust-slate leading-relaxed text-left">
                            Reaches out via SMS, making communications easy, even on-the-go.
                        </p>
                    </div>
                    <div className="flex flex-col items-start">
                        <div className="w-full h-48 md:h-64 mb-4 md:mb-6 rounded-xl overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4 relative border border-gray-200/50">
                            <div className="w-full h-full bg-white rounded-2xl p-4 flex flex-col justify-start space-y-2 relative overflow-hidden border border-gray-200">
                                <div className="border-b border-gray-200 pb-2 animate-fade-in">
                                    <div className="text-right text-xs text-gray-500">10:23 AM</div>
                                    <div className="text-xs text-gray-600 text-left">
                                        From: alice@brickwiseai.com
                                    </div>
                                    <div className="text-xs text-gray-600 text-left">
                                        To: tenant@example.com
                                    </div>
                                    <div className="text-xs font-medium text-gray-800 text-left">
                                        Plumber Confirmed ✓
                                    </div>
                                </div>
                                <div className="text-xs text-gray-800 space-y-2 flex-1 text-left transition-opacity duration-1000 opacity-100">
                                    <div>Hi there,</div>
                                    <div>
                                        I have scheduled the plumber to visit your property on Friday
                                        between 10am and 12pm.
                                    </div>
                                    <div>Please confirm if this time works for you.</div>
                                    <div className="pt-2">
                                        Best regards,
                                        <br />
                                        <span className="font-medium">Alice</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <h3 className="text-xl md:text-2xl lg:text-3xl font-semibold mb-2 md:mb-3 text-trust-charcoal flex items-center gap-2 text-left">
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
                                className="lucide lucide-mail h-5 w-5 md:h-6 md:w-6 text-purple-600"
                            >
                                <rect width={20} height={16} x={2} y={4} rx={2} />
                                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                            </svg>{" "}
                            Email
                        </h3>
                        <p className="text-sm md:text-base text-trust-slate leading-relaxed text-left">
                            Manages inboxes, responds to incoming messages and can handle
                            following up.
                        </p>
                    </div>
                    <div className="flex flex-col items-start">
                        <div className="w-full h-48 md:h-64 mb-4 md:mb-6 rounded-xl overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4 relative border border-gray-200/50">
                            <div className="w-full h-full bg-slate-800 rounded-2xl p-4 flex flex-col justify-start relative overflow-hidden">
                                <div className="flex items-center space-x-3 border-b border-gray-600 pb-2 mb-3 animate-fade-in">
                                    <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center">
                                        <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                                    </div>
                                    <div>
                                        <div className="text-white text-sm font-medium">
                                            Alice - Property Manager
                                        </div>
                                        <div className="text-green-400 text-xs">online</div>
                                    </div>
                                </div>
                                <div className="space-y-2 flex-1">
                                    <div className="flex justify-start animate-fade-in">
                                        <div className="text-white text-xs px-3 py-2 rounded-lg max-w-[85%] text-left bg-gray-600 rounded-bl-sm">
                                            I would like to book a viewing for the Baker Street
                                            apartment.
                                        </div>
                                    </div>
                                    <div className="flex justify-end animate-fade-in">
                                        <div className="text-white text-xs px-3 py-2 rounded-lg max-w-[85%] text-left bg-green-600 rounded-br-sm">
                                            Yes please! When are you available?
                                        </div>
                                    </div>
                                    <div className="flex justify-start animate-fade-in">
                                        <div className="text-white text-xs px-3 py-2 rounded-lg max-w-[85%] text-left bg-gray-600 rounded-bl-sm">
                                            Tomorrow at 3pm would work perfectly.
                                        </div>
                                    </div>
                                </div>
                                <div
                                    className="mt-2 pt-2 border-t border-gray-600 animate-fade-in"
                                    style={{ animationDelay: "1s" }}
                                >
                                    <div className="bg-gray-700 text-gray-400 text-xs px-3 py-2 rounded-full text-left">
                                        Type a message...
                                    </div>
                                </div>
                            </div>
                        </div>
                        <h3 className="text-xl md:text-2xl lg:text-3xl font-semibold mb-2 md:mb-3 text-trust-charcoal flex items-center gap-2 text-left">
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
                                className="lucide lucide-message-square-code h-5 w-5 md:h-6 md:w-6 text-green-600"
                            >
                                <path d="M10 7.5 8 10l2 2.5" />
                                <path d="m14 7.5 2 2.5-2 2.5" />
                                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                            </svg>{" "}
                            WhatsApp
                        </h3>
                        <p className="text-sm md:text-base text-trust-slate leading-relaxed text-left">
                            Responds to requests from prospects and residents right from your
                            website.
                        </p>
                    </div>
                </div>
                <div className="lg:hidden relative">
                    <div
                        className="relative w-full"
                        role="region"
                        aria-roledescription="carousel"
                    >
                        <div className="overflow-hidden">
                            <div
                                className="flex -ml-2 md:-ml-4"
                                style={{ transform: "translate3d(0px, 0px, 0px)" }}
                            >
                                <div
                                    role="group"
                                    aria-roledescription="slide"
                                    className="min-w-0 shrink-0 grow-0 pl-2 md:pl-4 basis-full sm:basis-1/2 md:basis-1/3"
                                >
                                    <div className="flex flex-col items-start h-full">
                                        <div className="w-full h-48 mb-4 rounded-xl overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4 relative border border-gray-200/50">
                                            <div className="w-full h-full bg-slate-800 rounded-2xl p-6 flex flex-col justify-center items-center relative overflow-hidden">
                                                <div className="text-center space-y-4 animate-fade-in">
                                                    <div className="text-gray-300 text-sm font-medium">
                                                        Incoming call from
                                                    </div>
                                                    <div className="text-white text-lg font-semibold">
                                                        +44 7911 123456
                                                    </div>
                                                    <div className="flex justify-center space-x-8 mt-6">
                                                        <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center shadow-lg hover:scale-105 transition-transform">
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
                                                                className="lucide lucide-phone h-6 w-6 text-white transform rotate-[135deg]"
                                                            >
                                                                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                                                            </svg>
                                                        </div>
                                                        <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center shadow-lg animate-pulse">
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
                                                                className="lucide lucide-phone h-6 w-6 text-white"
                                                            >
                                                                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                                                            </svg>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <h3 className="text-xl md:text-2xl lg:text-3xl font-semibold mb-2 text-trust-charcoal flex items-center gap-2 text-left">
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
                                                className="lucide lucide-phone h-5 w-5 md:h-6 md:w-6 text-emerald-600"
                                            >
                                                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                                            </svg>{" "}
                                            Voice
                                        </h3>
                                        <p className="text-sm text-trust-slate leading-relaxed text-left">
                                            Answers calls 24/7 with no hold time and can even make
                                            outbound calls.
                                        </p>
                                    </div>
                                </div>
                                <div
                                    role="group"
                                    aria-roledescription="slide"
                                    className="min-w-0 shrink-0 grow-0 pl-2 md:pl-4 basis-full sm:basis-1/2 md:basis-1/3"
                                >
                                    <div className="flex flex-col items-start h-full">
                                        <div className="w-full h-48 mb-4 rounded-xl overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4 relative border border-gray-200/50">
                                            <div className="w-full h-full bg-slate-700 rounded-2xl p-4 flex flex-col justify-start relative overflow-hidden">
                                                <div className="space-y-3">
                                                    <div className="flex justify-end">
                                                        <div className="text-white text-xs px-3 py-2 rounded-2xl max-w-[85%] text-left bg-blue-500 rounded-br-md">
                                                            There is a heating issue in apartment 3B.
                                                        </div>
                                                    </div>
                                                    <div className="flex justify-start">
                                                        <div className="text-white text-xs px-3 py-2 rounded-2xl max-w-[85%] text-left bg-gray-600 rounded-bl-md">
                                                            I will send a heating engineer on Thursday at 2pm.
                                                        </div>
                                                    </div>
                                                    <div className="flex justify-end">
                                                        <div className="text-white text-xs px-3 py-2 rounded-2xl max-w-[85%] text-left bg-blue-500 rounded-br-md">
                                                            Perfect! Thank you so much for the quick response.
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <h3 className="text-xl md:text-2xl lg:text-3xl font-semibold mb-2 text-trust-charcoal flex items-center gap-2 text-left">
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
                                                className="lucide lucide-message-square h-5 w-5 md:h-6 md:w-6 text-blue-600"
                                            >
                                                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                                            </svg>{" "}
                                            Text
                                        </h3>
                                        <p className="text-sm text-trust-slate leading-relaxed text-left">
                                            Reaches out via SMS, making communications easy, even
                                            on-the-go.
                                        </p>
                                    </div>
                                </div>
                                <div
                                    role="group"
                                    aria-roledescription="slide"
                                    className="min-w-0 shrink-0 grow-0 pl-2 md:pl-4 basis-full sm:basis-1/2 md:basis-1/3"
                                >
                                    <div className="flex flex-col items-start h-full">
                                        <div className="w-full h-48 mb-4 rounded-xl overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4 relative border border-gray-200/50">
                                            <div className="w-full h-full bg-white rounded-2xl p-4 flex flex-col justify-start space-y-2 relative overflow-hidden border border-gray-200">
                                                <div className="border-b border-gray-200 pb-2 animate-fade-in">
                                                    <div className="text-right text-xs text-gray-500">
                                                        10:23 AM
                                                    </div>
                                                    <div className="text-xs text-gray-600 text-left">
                                                        From: alice@brickwiseai.com
                                                    </div>
                                                    <div className="text-xs text-gray-600 text-left">
                                                        To: tenant@example.com
                                                    </div>
                                                    <div className="text-xs font-medium text-gray-800 text-left">
                                                        Plumber Confirmed ✓
                                                    </div>
                                                </div>
                                                <div className="text-xs text-gray-800 space-y-2 flex-1 text-left transition-opacity duration-1000 opacity-100">
                                                    <div>Hi there,</div>
                                                    <div>
                                                        I have scheduled the plumber to visit your property on
                                                        Friday between 10am and 12pm.
                                                    </div>
                                                    <div>Please confirm if this time works for you.</div>
                                                    <div className="pt-2">
                                                        Best regards,
                                                        <br />
                                                        <span className="font-medium">Alice</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <h3 className="text-xl md:text-2xl lg:text-3xl font-semibold mb-2 text-trust-charcoal flex items-center gap-2 text-left">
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
                                                className="lucide lucide-mail h-5 w-5 md:h-6 md:w-6 text-purple-600"
                                            >
                                                <rect width={20} height={16} x={2} y={4} rx={2} />
                                                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                                            </svg>{" "}
                                            Email
                                        </h3>
                                        <p className="text-sm text-trust-slate leading-relaxed text-left">
                                            Manages inboxes, responds to incoming messages and can
                                            handle following up.
                                        </p>
                                    </div>
                                </div>
                                <div
                                    role="group"
                                    aria-roledescription="slide"
                                    className="min-w-0 shrink-0 grow-0 pl-2 md:pl-4 basis-full sm:basis-1/2 md:basis-1/3"
                                >
                                    <div className="flex flex-col items-start h-full">
                                        <div className="w-full h-48 mb-4 rounded-xl overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4 relative border border-gray-200/50">
                                            <div className="w-full h-full bg-slate-800 rounded-2xl p-4 flex flex-col justify-start relative overflow-hidden">
                                                <div className="flex items-center space-x-3 border-b border-gray-600 pb-2 mb-3 animate-fade-in">
                                                    <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center">
                                                        <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                                                    </div>
                                                    <div>
                                                        <div className="text-white text-sm font-medium">
                                                            Alice - Property Manager
                                                        </div>
                                                        <div className="text-green-400 text-xs">online</div>
                                                    </div>
                                                </div>
                                                <div className="space-y-2 flex-1">
                                                    <div className="flex justify-start animate-fade-in">
                                                        <div className="text-white text-xs px-3 py-2 rounded-lg max-w-[85%] text-left bg-gray-600 rounded-bl-sm">
                                                            I would like to book a viewing for the Baker Street
                                                            apartment.
                                                        </div>
                                                    </div>
                                                    <div className="flex justify-end animate-fade-in">
                                                        <div className="text-white text-xs px-3 py-2 rounded-lg max-w-[85%] text-left bg-green-600 rounded-br-sm">
                                                            Yes please! When are you available?
                                                        </div>
                                                    </div>
                                                    <div className="flex justify-start animate-fade-in">
                                                        <div className="text-white text-xs px-3 py-2 rounded-lg max-w-[85%] text-left bg-gray-600 rounded-bl-sm">
                                                            Tomorrow at 3pm would work perfectly.
                                                        </div>
                                                    </div>
                                                </div>
                                                <div
                                                    className="mt-2 pt-2 border-t border-gray-600 animate-fade-in"
                                                    style={{ animationDelay: "1s" }}
                                                >
                                                    <div className="bg-gray-700 text-gray-400 text-xs px-3 py-2 rounded-full text-left">
                                                        Type a message...
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <h3 className="text-xl md:text-2xl lg:text-3xl font-semibold mb-2 text-trust-charcoal flex items-center gap-2 text-left">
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
                                                className="lucide lucide-message-square-code h-5 w-5 md:h-6 md:w-6 text-green-600"
                                            >
                                                <path d="M10 7.5 8 10l2 2.5" />
                                                <path d="m14 7.5 2 2.5-2 2.5" />
                                                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                                            </svg>{" "}
                                            WhatsApp
                                        </h3>
                                        <p className="text-sm text-trust-slate leading-relaxed text-left">
                                            Responds to requests from prospects and residents right from
                                            your website.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border hover:bg-accent hover:text-accent-foreground absolute h-8 w-8 rounded-full top-1/2 -translate-y-1/2 left-0 -translate-x-1/2 bg-white shadow-lg border-trust-navy/20">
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
                                className="lucide lucide-arrow-left h-4 w-4"
                            >
                                <path d="m12 19-7-7 7-7" />
                                <path d="M19 12H5" />
                            </svg>
                            <span className="sr-only">Previous slide</span>
                        </button>
                        <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border hover:bg-accent hover:text-accent-foreground absolute h-8 w-8 rounded-full top-1/2 -translate-y-1/2 right-0 translate-x-1/2 bg-white shadow-lg border-trust-navy/20">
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
                                className="lucide lucide-arrow-right h-4 w-4"
                            >
                                <path d="M5 12h14" />
                                <path d="m12 5 7 7-7 7" />
                            </svg>
                            <span className="sr-only">Next slide</span>
                        </button>
                    </div>
                    <div className="flex items-center justify-center mt-4 text-sm text-trust-slate">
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
                            className="lucide lucide-chevron-left h-4 w-4"
                        >
                            <path d="m15 18-6-6 6-6" />
                        </svg>
                        <span className="mx-2">Swipe to see more</span>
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
                            className="lucide lucide-chevron-right h-4 w-4"
                        >
                            <path d="m9 18 6-6-6-6" />
                        </svg>
                    </div>
                </div>
            </div>
        </div>
    </section>

}

const Section5 = () => {
    return <section className="py-20 px-4 bg-gradient-to-b from-accent/50 to-transparent">
        <div className="w-full px-4 md:px-8">
            <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-trust-stone/20">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div className="space-y-6 order-2 lg:order-1">
                        <div
                            className="relative w-full h-64 md:h-80 rounded-2xl overflow-hidden bg-gradient-to-br from-trust-cream to-amber-50"
                            style={{ opacity: 1, transform: "none" }}
                        >
                            <div className="absolute inset-0">
                                <div className="absolute top-8 right-8 w-32 h-32 rounded-full bg-gradient-to-br from-amber-200/60 to-amber-300/40" />
                                <div className="absolute bottom-12 left-12 w-20 h-20 rounded-full bg-gradient-to-br from-rose-200/50 to-rose-300/30" />
                                <div className="absolute top-20 left-20 w-16 h-16 rounded-full bg-gradient-to-br from-blue-200/40 to-blue-300/20" />
                                <div className="absolute bottom-20 right-24 w-8 h-8 rounded-full bg-amber-300/50" />
                                <div className="absolute top-32 right-16 w-6 h-6 rounded-full bg-rose-300/40" />
                                <div className="absolute bottom-32 left-32 w-4 h-4 rounded-full bg-blue-300/30" />
                                <div className="absolute top-16 left-8 w-24 h-12 bg-gradient-to-r from-green-200/30 to-emerald-200/20 rounded-full transform rotate-12" />
                                <div className="absolute bottom-16 right-12 w-20 h-8 bg-gradient-to-l from-purple-200/25 to-violet-200/15 rounded-full transform -rotate-6" />
                                <div className="absolute inset-0 bg-gradient-to-t from-white/20 to-transparent" />
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                            <div
                                className="text-center p-4 rounded-xl bg-trust-cream/50"
                                style={{ opacity: 1, transform: "none" }}
                            >
                                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100 text-amber-700 mb-2">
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
                                        className="lucide lucide-clock h-8 w-8"
                                    >
                                        <circle cx={12} cy={12} r={10} />
                                        <polyline points="12 6 12 12 16 14" />
                                    </svg>
                                </div>
                                <div className="font-semibold text-trust-charcoal text-sm mb-1">
                                    We chase
                                </div>
                                <div className="text-xs text-trust-slate">Zero calls</div>
                            </div>
                            <div
                                className="text-center p-4 rounded-xl bg-trust-cream/50"
                                style={{ opacity: 1, transform: "none" }}
                            >
                                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100 text-amber-700 mb-2">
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
                                        className="lucide lucide-calendar h-8 w-8"
                                    >
                                        <path d="M8 2v4" />
                                        <path d="M16 2v4" />
                                        <rect width={18} height={18} x={3} y={4} rx={2} />
                                        <path d="M3 10h18" />
                                    </svg>
                                </div>
                                <div className="font-semibold text-trust-charcoal text-sm mb-1">
                                    Auto-schedule
                                </div>
                                <div className="text-xs text-trust-slate">Hands-free</div>
                            </div>
                            <div
                                className="text-center p-4 rounded-xl bg-trust-cream/50"
                                style={{ opacity: 1, transform: "none" }}
                            >
                                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100 text-amber-700 mb-2">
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
                                        className="lucide lucide-zap h-8 w-8"
                                    >
                                        <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" />
                                    </svg>
                                </div>
                                <div className="font-semibold text-trust-charcoal text-sm mb-1">
                                    Fast fixes
                                </div>
                                <div className="text-xs text-trust-slate">No waiting</div>
                            </div>
                            <div
                                className="text-center p-4 rounded-xl bg-trust-cream/50"
                                style={{ opacity: 1, transform: "none" }}
                            >
                                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100 text-amber-700 mb-2">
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
                                        className="lucide lucide-users h-8 w-8"
                                    >
                                        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                                        <circle cx={9} cy={7} r={4} />
                                        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                                        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                                    </svg>
                                </div>
                                <div className="font-semibold text-trust-charcoal text-sm mb-1">
                                    Trusted pros
                                </div>
                                <div className="text-xs text-trust-slate">Pre-vetted</div>
                            </div>
                        </div>
                    </div>
                    <div className="space-y-6 order-1 lg:order-2">
                        <div>
                            <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-trust-charcoal mb-2">
                                Unlimited repairs
                            </h3>
                            <p className="text-xl text-trust-slate font-medium">
                                No call-out fee. Ever.
                            </p>
                        </div>
                        <p className="text-lg text-trust-slate leading-relaxed">
                            One simple plan that covers the hassles: we triage issues, book
                            trusted contractors, and keep you updated. You just approve and get
                            on with your day.
                        </p>
                        <div className="pt-2">
                            <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border hover:text-accent-foreground h-11 rounded-md px-8 w-full bg-white text-trust-charcoal border-trust-stone hover:bg-trust-cream">
                                Find out more
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

}

const Section6 = () => {
    return <section className="py-20 px-0 md:px-4 bg-gradient-to-b from-accent/50 to-transparent">
        <div className="w-full px-4 md:px-8">
            <div className="w-full max-w-6xl mx-auto px-4">
                <div className="text-center mb-12 animate-fade-in">
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-trust-charcoal">
                        Why landlords choose Alice
                    </h2>
                    <p className="text-lg text-trust-charcoal/70 max-w-2xl mx-auto">
                        Transform your property management with AI that never sleeps
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div
                        className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 p-6 text-white transform transition-all duration-300 hover:scale-105 hover:shadow-2xl cursor-pointer animate-fade-in"
                        style={{ animationDelay: "0ms" }}
                    >
                        <div className="absolute inset-0 bg-white/5 backdrop-blur-sm" />
                        <div className="relative z-10">
                            <div className="flex items-start justify-between mb-6">
                                <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center backdrop-blur-sm">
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
                                        className="lucide lucide-zap h-6 w-6 text-white"
                                    >
                                        <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" />
                                    </svg>
                                </div>
                                <div className="text-xs font-semibold bg-white/20 px-3 py-1 rounded-full backdrop-blur-sm">
                                    95% faster processing
                                </div>
                            </div>
                            <h3 className="text-xl md:text-2xl lg:text-3xl font-bold mb-3 group-hover:text-white transition-colors">
                                Smart Automation
                            </h3>
                            <p className="text-white/90 mb-6 leading-relaxed text-sm md:text-base">
                                AI-powered workflows that handle screening, maintenance, and rent
                                collection automatically.
                            </p>
                            <div className="mt-4 transform transition-all duration-300 group-hover:scale-110">
                                <div className="flex items-center justify-center space-x-2">
                                    <div className="flex items-center">
                                        <div
                                            className="w-3 h-3 rounded-full bg-trust-success transition-all duration-300"
                                            style={{ animationDelay: "0ms" }}
                                        >
                                            <div className="w-full h-full rounded-full bg-trust-success animate-pulse" />
                                        </div>
                                        <div className="w-4 h-0.5 bg-white/30 mx-1">
                                            <div
                                                className="h-full bg-trust-success transition-all duration-500"
                                                style={{
                                                    width: "100%",
                                                    animation:
                                                        "0.8s ease-out 0s infinite normal none running slide-in-right"
                                                }}
                                            />
                                        </div>
                                    </div>
                                    <div className="flex items-center">
                                        <div
                                            className="w-3 h-3 rounded-full bg-trust-success transition-all duration-300"
                                            style={{ animationDelay: "200ms" }}
                                        >
                                            <div className="w-full h-full rounded-full bg-trust-success animate-pulse" />
                                        </div>
                                        <div className="w-4 h-0.5 bg-white/30 mx-1">
                                            <div
                                                className="h-full bg-trust-success transition-all duration-500"
                                                style={{
                                                    width: "100%",
                                                    animation:
                                                        "0.8s ease-out 0s infinite normal none running slide-in-right"
                                                }}
                                            />
                                        </div>
                                    </div>
                                    <div className="flex items-center">
                                        <div
                                            className="w-3 h-3 rounded-full bg-trust-success transition-all duration-300"
                                            style={{ animationDelay: "400ms" }}
                                        >
                                            <div className="w-full h-full rounded-full bg-trust-success animate-pulse" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                    </div>
                    <div
                        className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-green-600 to-teal-600 p-6 text-white transform transition-all duration-300 hover:scale-105 hover:shadow-2xl cursor-pointer animate-fade-in"
                        style={{ animationDelay: "150ms" }}
                    >
                        <div className="absolute inset-0 bg-white/5 backdrop-blur-sm" />
                        <div className="relative z-10">
                            <div className="flex items-start justify-between mb-6">
                                <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center backdrop-blur-sm">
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
                                        className="lucide lucide-message-square h-6 w-6 text-white"
                                    >
                                        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                                    </svg>
                                </div>
                                <div className="text-xs font-semibold bg-white/20 px-3 py-1 rounded-full backdrop-blur-sm">
                                    4 channels, 1 platform
                                </div>
                            </div>
                            <h3 className="text-xl md:text-2xl lg:text-3xl font-bold mb-3 group-hover:text-white transition-colors">
                                Multi-Channel Hub
                            </h3>
                            <p className="text-white/90 mb-6 leading-relaxed text-sm md:text-base">
                                Phone, SMS, email, and WhatsApp - Alice speaks every tenant's
                                language.
                            </p>
                            <div className="mt-4 transform transition-all duration-300 group-hover:scale-110">
                                <div className="flex justify-center space-x-3">
                                    <div
                                        className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center transform hover:scale-110 transition-all duration-300"
                                        style={{ animationDelay: "0ms" }}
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
                                            className="lucide lucide-phone w-4 h-4 text-white animate-pulse"
                                        >
                                            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                                        </svg>
                                    </div>
                                    <div
                                        className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center transform hover:scale-110 transition-all duration-300"
                                        style={{ animationDelay: "200ms" }}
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
                                            className="lucide lucide-message-square w-4 h-4 text-white animate-pulse"
                                        >
                                            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                                        </svg>
                                    </div>
                                    <div
                                        className="w-8 h-8 bg-red-500 rounded-lg flex items-center justify-center transform hover:scale-110 transition-all duration-300"
                                        style={{ animationDelay: "400ms" }}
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
                                            className="lucide lucide-mail w-4 h-4 text-white animate-pulse"
                                        >
                                            <rect width={20} height={16} x={2} y={4} rx={2} />
                                            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                                        </svg>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                    </div>
                    <div
                        className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-orange-600 to-red-600 p-6 text-white transform transition-all duration-300 hover:scale-105 hover:shadow-2xl cursor-pointer animate-fade-in"
                        style={{ animationDelay: "300ms" }}
                    >
                        <div className="absolute inset-0 bg-white/5 backdrop-blur-sm" />
                        <div className="relative z-10">
                            <div className="flex items-start justify-between mb-6">
                                <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center backdrop-blur-sm">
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
                                        className="lucide lucide-clock h-6 w-6 text-white"
                                    >
                                        <circle cx={12} cy={12} r={10} />
                                        <polyline points="12 6 12 12 16 14" />
                                    </svg>
                                </div>
                                <div className="text-xs font-semibold bg-white/20 px-3 py-1 rounded-full backdrop-blur-sm">
                                    0 missed requests
                                </div>
                            </div>
                            <h3 className="text-xl md:text-2xl lg:text-3xl font-bold mb-3 group-hover:text-white transition-colors">
                                Always Available
                            </h3>
                            <p className="text-white/90 mb-6 leading-relaxed text-sm md:text-base">
                                24/7 monitoring ensures no tenant request goes unanswered, ever.
                            </p>
                            <div className="mt-4 transform transition-all duration-300 group-hover:scale-110">
                                <div className="relative w-12 h-12 mx-auto">
                                    <div className="w-12 h-12 rounded-full border-2 border-trust-success bg-trust-success/20 animate-pulse" />
                                    <div className="absolute inset-0 flex items-center justify-center">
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
                                            className="lucide lucide-clock w-6 h-6 text-trust-success animate-spin"
                                            style={{ animationDuration: "3s" }}
                                        >
                                            <circle cx={12} cy={12} r={10} />
                                            <polyline points="12 6 12 12 16 14" />
                                        </svg>
                                    </div>
                                    <div className="absolute -inset-1 rounded-full border border-trust-success/50 animate-ping" />
                                </div>
                            </div>
                        </div>
                        <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                    </div>
                    <div
                        className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-purple-600 to-pink-600 p-6 text-white transform transition-all duration-300 hover:scale-105 hover:shadow-2xl cursor-pointer animate-fade-in"
                        style={{ animationDelay: "450ms" }}
                    >
                        <div className="absolute inset-0 bg-white/5 backdrop-blur-sm" />
                        <div className="relative z-10">
                            <div className="flex items-start justify-between mb-6">
                                <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center backdrop-blur-sm">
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
                                        className="lucide lucide-chart-column h-6 w-6 text-white"
                                    >
                                        <path d="M3 3v16a2 2 0 0 0 2 2h16" />
                                        <path d="M18 17V9" />
                                        <path d="M13 17V5" />
                                        <path d="M8 17v-3" />
                                    </svg>
                                </div>
                                <div className="text-xs font-semibold bg-white/20 px-3 py-1 rounded-full backdrop-blur-sm">
                                    Real-time data
                                </div>
                            </div>
                            <h3 className="text-xl md:text-2xl lg:text-3xl font-bold mb-3 group-hover:text-white transition-colors">
                                Live Analytics
                            </h3>
                            <p className="text-white/90 mb-6 leading-relaxed text-sm md:text-base">
                                Real-time insights into property performance and tenant
                                satisfaction.
                            </p>
                            <div className="mt-4 transform transition-all duration-300 group-hover:scale-110">
                                <div className="flex items-end justify-center space-x-1 h-12">
                                    <div
                                        className="w-2 bg-gradient-to-t from-trust-success to-trust-success/60 rounded-t transition-all duration-500"
                                        style={{
                                            height: 16,
                                            animation:
                                                "0.6s ease-out 0s infinite alternate none running scale-in"
                                        }}
                                    />
                                    <div
                                        className="w-2 bg-gradient-to-t from-trust-success to-trust-success/60 rounded-t transition-all duration-500"
                                        style={{
                                            height: 28,
                                            animation:
                                                "0.6s ease-out 0s infinite alternate none running scale-in"
                                        }}
                                    />
                                    <div
                                        className="w-2 bg-gradient-to-t from-trust-success to-trust-success/60 rounded-t transition-all duration-500"
                                        style={{
                                            height: 20,
                                            animation:
                                                "0.6s ease-out 0s infinite alternate none running scale-in"
                                        }}
                                    />
                                    <div
                                        className="w-2 bg-gradient-to-t from-trust-success to-trust-success/60 rounded-t transition-all duration-500"
                                        style={{
                                            height: 32,
                                            animation:
                                                "0.6s ease-out 0s infinite alternate none running scale-in"
                                        }}
                                    />
                                    <div
                                        className="w-2 bg-gradient-to-t from-trust-success to-trust-success/60 rounded-t transition-all duration-500"
                                        style={{
                                            height: 24,
                                            animation:
                                                "0.6s ease-out 0s infinite alternate none running scale-in"
                                        }}
                                    />
                                    <div
                                        className="w-2 bg-gradient-to-t from-trust-success to-trust-success/60 rounded-t transition-all duration-500"
                                        style={{
                                            height: 36,
                                            animation:
                                                "0.6s ease-out 0s infinite alternate none running scale-in"
                                        }}
                                    />
                                    <div
                                        className="w-2 bg-gradient-to-t from-trust-success to-trust-success/60 rounded-t transition-all duration-500"
                                        style={{
                                            height: 28,
                                            animation:
                                                "0.6s ease-out 0s infinite alternate none running scale-in"
                                        }}
                                    />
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
                                        className="lucide lucide-trending-up w-4 h-4 text-trust-success ml-2 animate-bounce"
                                    >
                                        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                                        <polyline points="16 7 22 7 22 13" />
                                    </svg>
                                </div>
                            </div>
                        </div>
                        <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                    </div>
                </div>
            </div>
        </div>
    </section>

}
export default Home