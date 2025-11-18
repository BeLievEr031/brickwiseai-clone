
function Auth() {
    return (
        <main className="flex-grow">
            <div className="page-auth">
                <div className="min-h-screen flex items-center justify-center bg-trust-cream px-4 py-8">
                    <div className="rounded-lg text-card-foreground w-full max-w-md bg-white border border-trust-stone/20 shadow-xl">
                        <div className="flex flex-col p-6 text-center space-y-2">
                            <h3 className="tracking-tight text-2xl font-bold text-trust-charcoal">
                                Welcome to Brickwise
                            </h3>
                            <p className="text-trust-charcoal/70">
                                Enter your email to get a magic link
                            </p>
                        </div>
                        <div className="p-6 pt-0 space-y-6">
                            <form className="space-y-4">
                                <div className="space-y-2">
                                    <div className="relative">
                                        <input
                                            type="email"
                                            className="flex h-10 w-full rounded-md border px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 bg-white border-trust-stone/30 text-trust-charcoal focus:border-primary"
                                            id="email"
                                            required
                                            placeholder="Enter your email"
                                            defaultValue=""
                                        />
                                    </div>
                                </div>
                                <button
                                    className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 h-10 px-4 py-2 w-full bg-trust-charcoal hover:bg-trust-charcoal/90 text-white"
                                    type="submit"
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
                                        className="lucide lucide-mail mr-2 h-4 w-4"
                                    >
                                        <rect width={20} height={16} x={2} y={4} rx={2} />
                                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                                    </svg>
                                    Send Magic Link
                                </button>
                            </form>
                            <div className="text-center space-y-2">
                                <div className="space-y-2">
                                    <button
                                        id="use-password"
                                        type="button"
                                        className="text-sm text-primary hover:underline"
                                    >
                                        Prefer to use a password? Sign in
                                    </button>
                                    <br />
                                    <span className="text-sm text-trust-charcoal/70">
                                        Don't have an account?{" "}
                                        <button type="button" className="text-primary hover:underline">
                                            Sign up
                                        </button>
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>

    )
}

export default Auth