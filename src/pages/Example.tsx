
function Example() {
    return (
        <main className="flex-grow">
            <div className="bg-trust-cream min-h-screen">
                <div className="w-full py-8 border-b border-trust-stone/40 bg-trust-cream">
                    <div className="max-w-7xl mx-auto px-4 text-center">
                        <h1 className="text-3xl font-bold text-trust-charcoal mb-2">
                            Upload your tenants, and Alice takes it from here
                        </h1>
                    </div>
                </div>
                <div className="container mx-auto px-4 py-8 md:py-10">
                    <div className="max-w-7xl mx-auto space-y-8">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6">
                            <button
                                aria-label="Properties Managed"
                                className="w-full h-full rounded-xl shadow-sm transition-shadow focus:outline-none border text-left flex flex-col bg-white hover:shadow-md hover:border-trust-navy focus:ring-2 focus:ring-primary cursor-pointer"
                                tabIndex={0}
                                type="button"
                            >
                                <div className="p-3 md:p-6">
                                    <div className="md:hidden flex flex-col items-center justify-center text-center space-y-2 h-full">
                                        <div className="p-2 rounded-lg bg-primary/10">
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
                                                className="lucide lucide-house h-4 w-4 text-primary"
                                            >
                                                <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
                                                <path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                                            </svg>
                                        </div>
                                        <div className="space-y-1 text-center">
                                            <p className="text-xs font-medium text-muted-foreground leading-tight text-center">
                                                Properties Managed
                                            </p>
                                            <p className="text-lg font-bold text-foreground text-center">
                                                48
                                            </p>
                                        </div>
                                    </div>
                                    <div className="hidden md:flex md:items-center md:justify-between">
                                        <div>
                                            <p className="text-sm font-medium text-muted-foreground">
                                                Properties Managed
                                            </p>
                                            <p
                                                className="text-2xl font-bold text-foreground"
                                                id="dashboard-metric-properties"
                                            >
                                                48
                                            </p>
                                            <p className="text-xs text-muted-foreground">
                                                Total properties
                                            </p>
                                        </div>
                                        <div className="p-2 rounded-lg bg-primary/10">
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
                                                className="lucide lucide-house h-5 w-5 text-primary"
                                            >
                                                <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
                                                <path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                                            </svg>
                                        </div>
                                    </div>
                                </div>
                            </button>
                            <button
                                aria-label="Active Tenants"
                                className="w-full h-full rounded-xl shadow-sm transition-shadow focus:outline-none border text-left flex flex-col bg-white hover:shadow-md hover:border-trust-navy focus:ring-2 focus:ring-primary cursor-pointer"
                                tabIndex={0}
                                type="button"
                            >
                                <div className="p-3 md:p-6">
                                    <div className="md:hidden flex flex-col items-center justify-center text-center space-y-2 h-full">
                                        <div className="p-2 rounded-lg bg-primary/10">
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
                                                className="lucide lucide-users h-4 w-4 text-primary"
                                            >
                                                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                                                <circle cx={9} cy={7} r={4} />
                                                <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                                                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                                            </svg>
                                        </div>
                                        <div className="space-y-1 text-center">
                                            <p className="text-xs font-medium text-muted-foreground leading-tight text-center">
                                                Active Tenants
                                            </p>
                                            <p className="text-lg font-bold text-foreground text-center">
                                                102
                                            </p>
                                        </div>
                                    </div>
                                    <div className="hidden md:flex md:items-center md:justify-between">
                                        <div>
                                            <p className="text-sm font-medium text-muted-foreground">
                                                Active Tenants
                                            </p>
                                            <p
                                                className="text-2xl font-bold text-foreground"
                                                id="dashboard-metric-tenants"
                                            >
                                                102
                                            </p>
                                            <p className="text-xs text-muted-foreground">
                                                Current tenants
                                            </p>
                                        </div>
                                        <div className="p-2 rounded-lg bg-primary/10">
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
                                                className="lucide lucide-users h-5 w-5 text-primary"
                                            >
                                                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                                                <circle cx={9} cy={7} r={4} />
                                                <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                                                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                                            </svg>
                                        </div>
                                    </div>
                                </div>
                            </button>
                            <button
                                aria-label="Interactions with Alice"
                                className="w-full h-full rounded-xl shadow-sm transition-shadow focus:outline-none border text-left flex flex-col bg-white hover:shadow-md hover:border-trust-navy focus:ring-2 focus:ring-primary cursor-pointer"
                                tabIndex={0}
                                type="button"
                            >
                                <div className="p-3 md:p-6">
                                    <div className="md:hidden flex flex-col items-center justify-center text-center space-y-2 h-full">
                                        <div className="p-2 rounded-lg bg-primary/10">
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
                                                className="lucide lucide-phone h-4 w-4 text-primary"
                                            >
                                                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                                            </svg>
                                        </div>
                                        <div className="space-y-1 text-center">
                                            <p className="text-xs font-medium text-muted-foreground leading-tight text-center">
                                                Interactions with Alice
                                            </p>
                                            <p className="text-lg font-bold text-foreground text-center">
                                                156
                                            </p>
                                        </div>
                                    </div>
                                    <div className="hidden md:flex md:items-center md:justify-between">
                                        <div>
                                            <p className="text-sm font-medium text-muted-foreground">
                                                Interactions with Alice
                                            </p>
                                            <p
                                                className="text-2xl font-bold text-foreground"
                                                id="dashboard-metric-interactions"
                                            >
                                                156
                                            </p>
                                            <p className="text-xs text-muted-foreground">This month</p>
                                        </div>
                                        <div className="p-2 rounded-lg bg-primary/10">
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
                                                className="lucide lucide-phone h-5 w-5 text-primary"
                                            >
                                                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                                            </svg>
                                        </div>
                                    </div>
                                </div>
                            </button>
                            <button
                                aria-label="Configured Vendors"
                                className="w-full h-full rounded-xl shadow-sm transition-shadow focus:outline-none border text-left flex flex-col bg-white hover:shadow-md hover:border-trust-navy focus:ring-2 focus:ring-primary cursor-pointer"
                                tabIndex={0}
                                type="button"
                            >
                                <div className="p-3 md:p-6">
                                    <div className="md:hidden flex flex-col items-center justify-center text-center space-y-2 h-full">
                                        <div className="p-2 rounded-lg bg-primary/10">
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
                                                className="lucide lucide-wrench h-4 w-4 text-primary"
                                            >
                                                <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
                                            </svg>
                                        </div>
                                        <div className="space-y-1 text-center">
                                            <p className="text-xs font-medium text-muted-foreground leading-tight text-center">
                                                Configured Vendors
                                            </p>
                                            <p className="text-lg font-bold text-foreground text-center">
                                                8
                                            </p>
                                        </div>
                                    </div>
                                    <div className="hidden md:flex md:items-center md:justify-between">
                                        <div>
                                            <p className="text-sm font-medium text-muted-foreground">
                                                Configured Vendors
                                            </p>
                                            <p
                                                className="text-2xl font-bold text-foreground"
                                                id="dashboard-metric-vendors"
                                            >
                                                8
                                            </p>
                                            <p className="text-xs text-muted-foreground">
                                                Active contractors
                                            </p>
                                        </div>
                                        <div className="p-2 rounded-lg bg-primary/10">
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
                                                className="lucide lucide-wrench h-5 w-5 text-primary"
                                            >
                                                <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
                                            </svg>
                                        </div>
                                    </div>
                                </div>
                            </button>
                        </div>
                        <div className="mt-2">
                            <div className="border text-card-foreground shadow-sm bg-white rounded-3xl shadow-soft border-trust-stone/40 flex flex-col min-h-[360px] h-full">
                                <div className="p-0 flex-1 flex flex-col">
                                    <div className="flex items-center justify-between px-6 pt-4 pb-2">
                                        <h2 className="font-semibold text-xl text-trust-charcoal">
                                            Customer Logs
                                        </h2>
                                        <button
                                            type="button"
                                            aria-label="Refresh logs"
                                            className="rounded-full p-1 hover:bg-trust-cream transition"
                                            tabIndex={0}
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
                                                className="lucide lucide-refresh-cw h-5 w-5 text-trust-slate"
                                            >
                                                <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
                                                <path d="M21 3v5h-5" />
                                                <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
                                                <path d="M8 16H3v5" />
                                            </svg>
                                        </button>
                                    </div>
                                    <div className="flex flex-col gap-2 px-6 pb-6 pt-2 flex-1">
                                        <a
                                            className="group bg-trust-cream/60 rounded-xl px-4 py-3 flex flex-col md:flex-row md:items-center md:justify-between shadow-sm hover:shadow-trust transition border border-transparent hover:border-trust-stone focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer"
                                            tabIndex={0}
                                            aria-label="See details for Call ID C-1001"
                                            href="/example/customer-log/C-1001"
                                        >
                                            <div className="flex items-center gap-2">
                                                <span className="font-semibold text-base text-left">
                                                    Call ID: C-1001
                                                </span>
                                            </div>
                                            <div className="flex-1 pl-0 md:pl-4 text-left">
                                                <div className="text-sm text-trust-slate text-left">
                                                    Tenant: Sarah Malik
                                                </div>
                                                <div className="text-sm text-trust-slate text-left">
                                                    Address: 45 Waltham Crescent
                                                </div>
                                                <div className="text-xs text-trust-slate mt-1 text-left">
                                                    Date &amp; Time: 2025-05-26, 11:17 AM
                                                </div>
                                            </div>
                                            <div className="flex items-center mt-3 md:mt-0 md:ml-4 text-trust-navy font-medium group-hover:underline">
                                                View More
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
                                                    className="lucide lucide-arrow-right ml-1 h-4 w-4"
                                                >
                                                    <path d="M5 12h14" />
                                                    <path d="m12 5 7 7-7 7" />
                                                </svg>
                                            </div>
                                        </a>
                                        <a
                                            className="group bg-trust-cream/60 rounded-xl px-4 py-3 flex flex-col md:flex-row md:items-center md:justify-between shadow-sm hover:shadow-trust transition border border-transparent hover:border-trust-stone focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer"
                                            tabIndex={0}
                                            aria-label="See details for Call ID C-1002"
                                            href="/example/customer-log/C-1002"
                                        >
                                            <div className="flex items-center gap-2">
                                                <span className="font-semibold text-base text-left">
                                                    Call ID: C-1002
                                                </span>
                                            </div>
                                            <div className="flex-1 pl-0 md:pl-4 text-left">
                                                <div className="text-sm text-trust-slate text-left">
                                                    Tenant: John Smith
                                                </div>
                                                <div className="text-sm text-trust-slate text-left">
                                                    Address: 88 Kings Road
                                                </div>
                                                <div className="text-xs text-trust-slate mt-1 text-left">
                                                    Date &amp; Time: 2025-05-26, 10:32 AM
                                                </div>
                                            </div>
                                            <div className="flex items-center mt-3 md:mt-0 md:ml-4 text-trust-navy font-medium group-hover:underline">
                                                View More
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
                                                    className="lucide lucide-arrow-right ml-1 h-4 w-4"
                                                >
                                                    <path d="M5 12h14" />
                                                    <path d="m12 5 7 7-7 7" />
                                                </svg>
                                            </div>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>

    )
}

export default Example