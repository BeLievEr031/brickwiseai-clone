
function ExampleService() {
    return <main className="flex-grow">
        <div className="container mx-auto py-10 px-4 md:px-6 max-w-4xl animate-fade-in">
            <h1 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">
                Call Summary: Tenant Inquiry
            </h1>
            <div className="rounded-lg border bg-card text-card-foreground mb-8 glass-card shadow-lg shadow-primary/5 border-opacity-30 backdrop-blur-lg transition-all duration-300 hover:shadow-xl">
                <div className="flex flex-col space-y-1.5 p-6">
                    <h3 className="text-2xl font-semibold leading-none tracking-tight flex items-center gap-2">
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
                            className="lucide lucide-file-text h-6 w-6 text-primary"
                        >
                            <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
                            <path d="M14 2v4a2 2 0 0 0 2 2h4" />
                            <path d="M10 9H8" />
                            <path d="M16 13H8" />
                            <path d="M16 17H8" />
                        </svg>
                        <span>Call Information</span>
                    </h3>
                </div>
                <div className="p-6 pt-0">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="flex items-center gap-3">
                            <div className="p-2 rounded-full bg-primary/10">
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
                                    className="lucide lucide-calendar h-5 w-5 text-primary"
                                >
                                    <path d="M8 2v4" />
                                    <path d="M16 2v4" />
                                    <rect width={18} height={18} x={3} y={4} rx={2} />
                                    <path d="M3 10h18" />
                                </svg>
                            </div>
                            <span className="text-sm text-muted-foreground">Date:</span>
                            <span className="font-medium">23 May 2025</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="p-2 rounded-full bg-primary/10">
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
                            </div>
                            <span className="text-sm text-muted-foreground">Time:</span>
                            <span className="font-medium">11:17 AM</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="p-2 rounded-full bg-primary/10">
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
                                    className="lucide lucide-user h-5 w-5 text-primary"
                                >
                                    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                                    <circle cx={12} cy={7} r={4} />
                                </svg>
                            </div>
                            <span className="text-sm text-muted-foreground">Caller Name:</span>
                            <span className="font-medium">Sarah Malik</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="p-2 rounded-full bg-primary/10">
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
                            <span className="text-sm text-muted-foreground">
                                Tenant number:
                            </span>
                            <span className="font-medium">07978678678</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="p-2 rounded-full bg-primary/10">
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
                            <span className="text-sm text-muted-foreground">Address: </span>
                            <span className="font-medium">45 Waltham Crescent, E17 4BX</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="p-2 rounded-full bg-primary/10">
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
                            </div>
                            <span className="text-sm text-muted-foreground">
                                Call Duration:
                            </span>
                            <span className="font-medium">5 min 22 sec</span>
                        </div>
                    </div>
                </div>
            </div>
            <div className="rounded-lg border bg-card text-card-foreground mb-8 glass-card shadow-lg shadow-primary/5 border-opacity-30 backdrop-blur-lg transform transition-all duration-300 hover:shadow-xl">
                <div className="flex flex-col space-y-1.5 p-6">
                    <h3 className="text-2xl font-semibold leading-none tracking-tight flex items-center gap-2">
                        <div className="p-2 rounded-full bg-primary/10">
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
                                className="lucide lucide-search h-6 w-6 text-primary"
                            >
                                <circle cx={11} cy={11} r={8} />
                                <path d="m21 21-4.3-4.3" />
                            </svg>
                        </div>
                        <span>Key Points from the Call</span>
                    </h3>
                </div>
                <div className="p-6 pt-0 space-y-6">
                    <div className="p-4 rounded-lg bg-dark-background/30 border border-dark-border/20">
                        <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                            Inquiry Type
                        </h3>
                        <p className="ml-4">
                            Availability and viewing request for a 2-bed flat
                        </p>
                    </div>
                    <div className="p-4 rounded-lg bg-dark-background/30 border border-dark-border/20">
                        <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                            Tenant Status
                        </h3>
                        <p className="ml-4">
                            Currently renting in the area; looking to move by mid-June
                        </p>
                    </div>
                    <div className="p-4 rounded-lg bg-dark-background/30 border border-dark-border/20">
                        <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                            Key Requirements
                        </h3>
                        <ul className="ml-4 space-y-2">
                            <li className="flex items-center gap-2">
                                <span className="h-1 w-1 rounded-full bg-primary" />
                                Must allow a small dog
                            </li>
                            <li className="flex items-center gap-2">
                                <span className="h-1 w-1 rounded-full bg-primary" />
                                Ideally with a garden or outdoor space
                            </li>
                            <li className="flex items-center gap-2">
                                <span className="h-1 w-1 rounded-full bg-primary" />
                                Budget around £1,900/month
                            </li>
                        </ul>
                    </div>
                    <div className="p-4 rounded-lg bg-dark-background/30 border border-dark-border/20">
                        <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                            Availability Info Shared
                        </h3>
                        <ul className="ml-4 space-y-2">
                            <li className="flex items-center gap-2">
                                <span className="h-1 w-1 rounded-full bg-primary" />
                                Confirmed the property is available
                            </li>
                            <li className="flex items-center gap-2">
                                <span className="h-1 w-1 rounded-full bg-primary" />
                                Explained that viewings are open starting from Saturday
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
            <div className="rounded-lg border bg-card text-card-foreground mb-8 glass-card shadow-lg shadow-primary/5 border-opacity-30 backdrop-blur-lg transform transition-all duration-300 hover:shadow-xl">
                <div className="flex flex-col space-y-1.5 p-6">
                    <h3 className="text-2xl font-semibold leading-none tracking-tight flex items-center gap-2">
                        <div className="p-2 rounded-full bg-primary/10">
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
                                className="lucide lucide-flag h-6 w-6 text-primary"
                            >
                                <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
                                <line x1={4} x2={4} y1={22} y2={15} />
                            </svg>
                        </div>
                        <span>Follow-Up Notes</span>
                    </h3>
                </div>
                <div className="p-6 pt-0">
                    <div className="bg-dark-background/30 rounded-lg p-4 border border-dark-border/20">
                        <ul className="space-y-3">
                            <li className="flex items-start gap-3">
                                <div className="mt-1 h-2 w-2 rounded-full bg-primary" />
                                <span>Sarah seemed keen and responsive</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <div className="mt-1 h-2 w-2 rounded-full bg-primary" />
                                <span>Flagged as a high-interest lead</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <div className="mt-1 h-2 w-2 rounded-full bg-primary" />
                                <span>Add to CRM under "Active Viewing – May 2025"</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <div className="mt-1 h-2 w-2 rounded-full bg-primary" />
                                <span>
                                    Mention pet-friendly properties in future calls if this one
                                    falls through
                                </span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
            <div className="rounded-lg border bg-card text-card-foreground glass-card shadow-lg shadow-primary/5 border-opacity-30 backdrop-blur-lg transform transition-all duration-300 hover:shadow-xl">
                <div className="flex flex-col space-y-1.5 p-6">
                    <h3 className="text-2xl font-semibold leading-none tracking-tight flex items-center gap-2">
                        <div className="p-2 rounded-full bg-primary/10">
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
                                className="lucide lucide-square-check-big h-6 w-6 text-primary"
                            >
                                <path d="M21 10.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h12.5" />
                                <path d="m9 11 3 3L22 4" />
                            </svg>
                        </div>
                        <span>Action Items</span>
                    </h3>
                </div>
                <div className="p-6 pt-0">
                    <div className="bg-dark-background/30 rounded-lg p-4 border border-dark-border/20">
                        <div className="space-y-4">
                            <div className="flex items-center space-x-3 transition-all duration-200 hover:bg-dark-background/50 p-2 rounded-md">
                                <button
                                    type="button"
                                    role="checkbox"
                                    aria-checked="false"
                                    data-state="unchecked"
                                    value="on"
                                    className="peer h-4 w-4 shrink-0 rounded-sm border ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:text-primary-foreground border-primary data-[state=checked]:bg-primary"
                                    id="action-1"
                                />
                                <label
                                    htmlFor="action-1"
                                    className="text-md cursor-pointer transition-colors "
                                >
                                    Booked viewing for Saturday at 10:30 AM
                                </label>
                            </div>
                            <div className="flex items-center space-x-3 transition-all duration-200 hover:bg-dark-background/50 p-2 rounded-md">
                                <button
                                    type="button"
                                    role="checkbox"
                                    aria-checked="false"
                                    data-state="unchecked"
                                    value="on"
                                    className="peer h-4 w-4 shrink-0 rounded-sm border ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:text-primary-foreground border-primary data-[state=checked]:bg-primary"
                                    id="action-2"
                                />
                                <label
                                    htmlFor="action-2"
                                    className="text-md cursor-pointer transition-colors "
                                >
                                    Send confirmation email and WhatsApp message
                                </label>
                            </div>
                            <div className="flex items-center space-x-3 transition-all duration-200 hover:bg-dark-background/50 p-2 rounded-md">
                                <button
                                    type="button"
                                    role="checkbox"
                                    aria-checked="false"
                                    data-state="unchecked"
                                    value="on"
                                    className="peer h-4 w-4 shrink-0 rounded-sm border ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:text-primary-foreground border-primary data-[state=checked]:bg-primary"
                                    id="action-3"
                                />
                                <label
                                    htmlFor="action-3"
                                    className="text-md cursor-pointer transition-colors "
                                >
                                    Flag pet policy with landlord for approval
                                </label>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </main>

}

export default ExampleService