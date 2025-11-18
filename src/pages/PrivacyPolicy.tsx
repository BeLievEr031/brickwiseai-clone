
function PrivacyPolicy() {
    return (
        <main className="flex-grow">
            <div className="min-h-screen bg-trust-cream">
                <div className="container mx-auto px-4 py-8">
                    <div className="max-w-4xl mx-auto space-y-6">
                        <div className="flex items-center gap-4">
                            <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover:text-accent-foreground h-9 rounded-md px-3 text-trust-charcoal hover:bg-trust-stone/20">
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
                                    className="lucide lucide-arrow-left h-4 w-4 mr-2"
                                >
                                    <path d="m12 19-7-7 7-7" />
                                    <path d="M19 12H5" />
                                </svg>
                                Back to Home
                            </button>
                        </div>
                        <div className="text-center space-y-4">
                            <div className="flex items-center justify-center gap-3">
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
                                    className="lucide lucide-shield h-8 w-8 text-primary"
                                >
                                    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                                </svg>
                                <h1 className="text-3xl font-bold text-trust-charcoal">
                                    Privacy Policy
                                </h1>
                            </div>
                            <p className="text-trust-slate">Last updated: November 11, 2025</p>
                        </div>
                        <div className="rounded-lg border text-card-foreground shadow-sm bg-white border-trust-stone">
                            <div className="p-8">
                                <div className="text-left max-w-none">
                                    <h1 className="text-2xl font-bold text-trust-charcoal mb-4 text-left">
                                        Brickwise AI Privacy Policy
                                    </h1>
                                    <h2 className="text-xl font-semibold text-trust-charcoal mb-3 text-left">
                                        1. Introduction
                                    </h2>
                                    <p className="text-trust-slate leading-relaxed mb-4 text-left">
                                        Brickwise AI ("Brickwise," "we," "us," or "our") respects your
                                        privacy and is committed to protecting your personal data.
                                    </p>
                                    <p className="text-trust-slate leading-relaxed mb-4 text-left">
                                        This Privacy Policy explains how we collect, use, disclose, and
                                        safeguard information when you use our platform, websites, APIs,
                                        and related services (the "Services").
                                    </p>
                                    <p className="text-trust-slate leading-relaxed mb-4 text-left">
                                        Brickwise is a trading name of Ismail Jeilani (sole trader),
                                        based in London, United Kingdom.
                                    </p>
                                    <h2 className="text-xl font-semibold text-trust-charcoal mb-3 text-left">
                                        2. Scope
                                    </h2>
                                    <p className="text-trust-slate leading-relaxed mb-4 text-left">
                                        This Privacy Policy applies to:
                                    </p>
                                    <ul className="list-disc list-inside text-trust-slate space-y-2 mb-4 ml-4 text-left">
                                        <li className="text-trust-slate text-left">
                                            Account users (landlords, agents, or other platform users).
                                        </li>
                                        <li className="text-trust-slate text-left">
                                            Contacts uploaded by users (e.g., tenants, contractors,
                                            landlords).
                                        </li>
                                        <li className="text-trust-slate text-left">
                                            Visitors to our website and demo pages.
                                        </li>
                                    </ul>
                                    <h2 className="text-xl font-semibold text-trust-charcoal mb-3 text-left">
                                        3. Roles and Responsibilities
                                    </h2>
                                    <ul className="list-disc list-inside text-trust-slate space-y-2 mb-4 ml-4 text-left">
                                        <li className="text-trust-slate text-left">
                                            For your account data (e.g., your email, phone, subscription
                                            details), Brickwise acts as a data controller.
                                        </li>
                                        <li className="text-trust-slate text-left">
                                            For uploaded tenant/contractor/landlord data, you (the
                                            landlord or agent) are the data controller and Brickwise acts
                                            as your data processor. We process that data solely to provide
                                            the Services in accordance with your instructions.
                                        </li>
                                    </ul>
                                    <h2 className="text-xl font-semibold text-trust-charcoal mb-3 text-left">
                                        4. Information We Collect
                                    </h2>
                                    <h3 className="text-lg font-medium text-trust-charcoal mb-3 text-left">
                                        a. Information You Provide
                                    </h3>
                                    <ul className="list-disc list-inside text-trust-slate space-y-2 mb-4 ml-4 text-left">
                                        <li className="text-trust-slate text-left">
                                            <strong className="font-semibold text-trust-charcoal">
                                                Account data:
                                            </strong>{" "}
                                            Name, email, phone, company, password.
                                        </li>
                                        <li className="text-trust-slate text-left">
                                            <strong className="font-semibold text-trust-charcoal">
                                                Billing data:
                                            </strong>{" "}
                                            Payment method, billing address, subscription history
                                            (processed via Stripe).
                                        </li>
                                        <li className="text-trust-slate text-left">
                                            <strong className="font-semibold text-trust-charcoal">
                                                Contacts you upload:
                                            </strong>{" "}
                                            Tenant, landlord, or contractor details (names, emails, phone
                                            numbers, addresses, lease details, rent/deposit amounts,
                                            contractor contact information).
                                        </li>
                                        <li className="text-trust-slate text-left">
                                            <strong className="font-semibold text-trust-charcoal">
                                                Communications:
                                            </strong>{" "}
                                            Calls,{" "}
                                            <strong className="font-semibold text-trust-charcoal">
                                                SMS messages (including content, metadata, and
                                                opt-in/opt-out status)
                                            </strong>
                                            , WhatsApp, emails (including metadata, transcripts,
                                            recordings, and summaries).
                                        </li>
                                        <li className="text-trust-slate text-left">
                                            <strong className="font-semibold text-trust-charcoal">
                                                Support and demo requests:
                                            </strong>{" "}
                                            Details you provide when contacting us.
                                        </li>
                                    </ul>
                                    <h3 className="text-lg font-medium text-trust-charcoal mb-3 text-left">
                                        b. Information Collected Automatically
                                    </h3>
                                    <ul className="list-disc list-inside text-trust-slate space-y-2 mb-4 ml-4 text-left">
                                        <li className="text-trust-slate text-left">
                                            <strong className="font-semibold text-trust-charcoal">
                                                Device and usage data:
                                            </strong>{" "}
                                            Browser type, IP address, operating system, pages visited.
                                        </li>
                                        <li className="text-trust-slate text-left">
                                            <strong className="font-semibold text-trust-charcoal">
                                                Analytics:
                                            </strong>{" "}
                                            User events, actions, and attributes (via Mixpanel, GA4,
                                            Microsoft Clarity).
                                        </li>
                                        <li className="text-trust-slate text-left">
                                            <strong className="font-semibold text-trust-charcoal">
                                                Logs:
                                            </strong>{" "}
                                            Requests to our servers and edge functions, which may include
                                            identifiers (e.g., email, phone, tenant IDs).
                                        </li>
                                    </ul>
                                    <h3 className="text-lg font-medium text-trust-charcoal mb-3 text-left">
                                        c. Information From Third Parties
                                    </h3>
                                    <ul className="list-disc list-inside text-trust-slate space-y-2 mb-4 ml-4 text-left">
                                        <li className="text-trust-slate text-left">
                                            <strong className="font-semibold text-trust-charcoal">
                                                Contractor data:
                                            </strong>{" "}
                                            Fetched from Google Places API (ratings, reviews, contact
                                            info).
                                        </li>
                                        <li className="text-trust-slate text-left">
                                            <strong className="font-semibold text-trust-charcoal">
                                                CRM integrations:
                                            </strong>{" "}
                                            HubSpot, Salesforce, or other CRMs you connect.
                                        </li>
                                        <li className="text-trust-slate text-left">
                                            <strong className="font-semibold text-trust-charcoal">
                                                Scheduling:
                                            </strong>{" "}
                                            Calendly (name, email, phone when booking a demo).
                                        </li>
                                        <li className="text-trust-slate text-left">
                                            <strong className="font-semibold text-trust-charcoal">
                                                Payment processing:
                                            </strong>{" "}
                                            Stripe (card details processed directly by Stripe, not stored
                                            by us).
                                        </li>
                                    </ul>
                                    <h2 className="text-xl font-semibold text-trust-charcoal mb-3 text-left">
                                        5. How We Use Information
                                    </h2>
                                    <p className="text-trust-slate leading-relaxed mb-4 text-left">
                                        We process data for the following purposes:
                                    </p>
                                    <ul className="list-disc list-inside text-trust-slate space-y-2 mb-4 ml-4 text-left">
                                        <li className="text-trust-slate text-left">
                                            <strong className="font-semibold text-trust-charcoal">
                                                To provide our Services:
                                            </strong>{" "}
                                            Managing tenants, handling calls, tracking issues, sending
                                            communications, recommending contractors.
                                        </li>
                                        <li className="text-trust-slate text-left">
                                            <strong className="font-semibold text-trust-charcoal">
                                                To contact uploaded individuals on your behalf:
                                            </strong>{" "}
                                            Sending maintenance updates,{" "}
                                            <strong className="font-semibold text-trust-charcoal">
                                                rent reminders
                                            </strong>
                                            , scheduling notifications, issue status updates, or other
                                            service-related communications{" "}
                                            <strong className="font-semibold text-trust-charcoal">
                                                (including via SMS, subject to consent)
                                            </strong>
                                            .
                                        </li>
                                        <li className="text-trust-slate text-left">
                                            <strong className="font-semibold text-trust-charcoal">
                                                To manage billing and subscriptions:
                                            </strong>{" "}
                                            Charging fees, handling trials, enforcing usage limits.
                                        </li>
                                        <li className="text-trust-slate text-left">
                                            <strong className="font-semibold text-trust-charcoal">
                                                To improve our Services:
                                            </strong>{" "}
                                            Troubleshooting, analytics, product development.
                                        </li>
                                        <li className="text-trust-slate text-left">
                                            <strong className="font-semibold text-trust-charcoal">
                                                To comply with legal obligations:
                                            </strong>{" "}
                                            Tax, regulatory, or fraud-prevention requirements.
                                        </li>
                                        <li className="text-trust-slate text-left">
                                            <strong className="font-semibold text-trust-charcoal">
                                                For marketing to account users:
                                            </strong>{" "}
                                            With your consent (or as allowed by law), we may send you
                                            product updates and promotions.
                                        </li>
                                    </ul>
                                    <p className="text-trust-slate leading-relaxed mb-4 text-left">
                                        We do not use uploaded tenant/contractor contact details for
                                        Brickwise's own marketing unless those individuals independently
                                        opt in.
                                    </p>
                                    <h2 className="text-xl font-semibold text-trust-charcoal mb-3 text-left">
                                        6. SMS Communications Policy
                                    </h2>
                                    <p className="text-trust-slate leading-relaxed mb-4 text-left">
                                        This section applies specifically to SMS (text message)
                                        communications with individuals such as tenants.
                                    </p>
                                    <ul className="list-disc list-inside text-trust-slate space-y-2 mb-4 ml-4 text-left">
                                        <li className="text-trust-slate text-left">
                                            <strong className="font-semibold text-trust-charcoal">
                                                Purpose:
                                            </strong>{" "}
                                            We use SMS to provide 24/7 tenant support, maintenance
                                            coordination, rent reminders, and important property operation
                                            updates on behalf of your (the account user's) instructions.
                                        </li>
                                        <li className="text-trust-slate text-left">
                                            <strong className="font-semibold text-trust-charcoal">
                                                Consent:
                                            </strong>{" "}
                                            We only send recurring service messages to individuals who
                                            have given their explicit, documented consent. Our standard
                                            opt-in process is user-initiated (e.g., a tenant texts us
                                            first for support). After resolving their initial query, we
                                            will send a separate, explicit offer to receive future
                                            recurring messages. Consent is only granted if the user
                                            replies with a specific keyword (e.g., "YES") to that offer.
                                        </li>
                                        <li className="text-trust-slate text-left">
                                            <strong className="font-semibold text-trust-charcoal">
                                                Opt-Out:
                                            </strong>{" "}
                                            You may opt out of SMS communications at any time by replying{" "}
                                            <strong className="font-semibold text-trust-charcoal">
                                                STOP
                                            </strong>{" "}
                                            to any message you receive from us. You will receive one final
                                            confirmation message confirming your unsubscription.
                                        </li>
                                        <li className="text-trust-slate text-left">
                                            <strong className="font-semibold text-trust-charcoal">
                                                Help:
                                            </strong>{" "}
                                            For assistance or more information, reply{" "}
                                            <strong className="font-semibold text-trust-charcoal">
                                                HELP
                                            </strong>{" "}
                                            to any message.
                                        </li>
                                        <li className="text-trust-slate text-left">
                                            <strong className="font-semibold text-trust-charcoal">
                                                Cost and Frequency:
                                            </strong>{" "}
                                            Message and data rates may apply. Message frequency varies
                                            based on user activity and settings (e.g., maintenance
                                            requests). Recurring alerts are typically 2-5 messages per
                                            month.
                                        </li>
                                        <li className="text-trust-slate text-left">
                                            <strong className="font-semibold text-trust-charcoal">
                                                Non-Sharing:
                                            </strong>{" "}
                                            We do not sell, rent, or share mobile phone numbers collected
                                            for SMS communications with third parties or affiliates for
                                            their own marketing purposes.
                                        </li>
                                    </ul>
                                    <h2 className="text-xl font-semibold text-trust-charcoal mb-3 text-left">
                                        7. Legal Bases for Processing (UK/EU GDPR)
                                    </h2>
                                    <p className="text-trust-slate leading-relaxed mb-4 text-left">
                                        We rely on the following lawful bases:
                                    </p>
                                    <ul className="list-disc list-inside text-trust-slate space-y-2 mb-4 ml-4 text-left">
                                        <li className="text-trust-slate text-left">
                                            <strong className="font-semibold text-trust-charcoal">
                                                Contract:
                                            </strong>{" "}
                                            To provide the Services you request.
                                        </li>
                                        <li className="text-trust-slate text-left">
                                            <strong className="font-semibold text-trust-charcoal">
                                                Legitimate Interests:
                                            </strong>{" "}
                                            Service improvement, security, fraud prevention.
                                        </li>
                                        <li className="text-trust-slate text-left">
                                            <strong className="font-semibold text-trust-charcoal">
                                                Consent:
                                            </strong>{" "}
                                            Where required for analytics, marketing, non-essential
                                            cookies, or{" "}
                                            <strong className="font-semibold text-trust-charcoal">
                                                to send recurring SMS messages
                                            </strong>
                                            .
                                        </li>
                                        <li className="text-trust-slate text-left">
                                            <strong className="font-semibold text-trust-charcoal">
                                                Legal Obligation:
                                            </strong>{" "}
                                            Compliance with applicable laws.
                                        </li>
                                    </ul>
                                    <p className="text-trust-slate leading-relaxed mb-4 text-left">
                                        When processing uploaded tenant/contractor data, we act as a
                                        processor on the basis of your instructions.
                                    </p>
                                    <h2 className="text-xl font-semibold text-trust-charcoal mb-3 text-left">
                                        8. Sharing and Disclosure
                                    </h2>
                                    <p className="text-trust-slate leading-relaxed mb-4 text-left">
                                        We may share personal data with:
                                    </p>
                                    <ul className="list-disc list-inside text-trust-slate space-y-2 mb-4 ml-4 text-left">
                                        <li className="text-trust-slate text-left">
                                            Service providers and sub-processors (for hosting, payments,
                                            analytics, communications, AI, etc.).
                                        </li>
                                        <li className="text-trust-slate text-left">
                                            Third-party integrations you choose to enable (e.g., HubSpot).
                                        </li>
                                        <li className="text-trust-slate text-left">
                                            Contractors suggested via Google Places, if you choose to
                                            share tenant issues with them.
                                        </li>
                                        <li className="text-trust-slate text-left">
                                            Legal authorities, where required by law or to protect rights
                                            and safety.
                                        </li>
                                        <li className="text-trust-slate text-left">
                                            <strong className="font-semibold text-trust-charcoal">
                                                Mobile Phone Numbers:
                                            </strong>{" "}
                                            We do not sell, rent, or share mobile phone numbers collected
                                            for SMS communications with unaffiliated third parties for
                                            their own marketing or promotional purposes.
                                        </li>
                                    </ul>
                                    <h3 className="text-lg font-medium text-trust-charcoal mb-3 text-left">
                                        Current Sub-Processors
                                    </h3>
                                    <ul className="list-disc list-inside text-trust-slate space-y-2 mb-4 ml-4 text-left">
                                        <li className="text-trust-slate text-left">
                                            <strong className="font-semibold text-trust-charcoal">
                                                Supabase
                                            </strong>{" "}
                                            (authentication, database, hosting – globally, primarily
                                            EU/US).
                                        </li>
                                        <li className="text-trust-slate text-left">
                                            <strong className="font-semibold text-trust-charcoal">
                                                Stripe
                                            </strong>{" "}
                                            (payments – US/EU).
                                        </li>
                                        <li className="text-trust-slate text-left">
                                            <strong className="font-semibold text-trust-charcoal">
                                                Google Maps/Places
                                            </strong>{" "}
                                            (address autocomplete, contractor data – US).
                                        </li>
                                        <li className="text-trust-slate text-left">
                                            <strong className="font-semibold text-trust-charcoal">
                                                HubSpot
                                            </strong>{" "}
                                            (CRM – US/EU).
                                        </li>
                                        <li className="text-trust-slate text-left">
                                            <strong className="font-semibold text-trust-charcoal">
                                                Mixpanel
                                            </strong>{" "}
                                            (analytics – US/EU).
                                        </li>
                                        <li className="text-trust-slate text-left">
                                            <strong className="font-semibold text-trust-charcoal">
                                                Google Analytics 4
                                            </strong>{" "}
                                            (analytics – US).
                                        </li>
                                        <li className="text-trust-slate text-left">
                                            <strong className="font-semibold text-trust-charcoal">
                                                Microsoft Clarity
                                            </strong>{" "}
                                            (analytics – US).
                                        </li>
                                        <li className="text-trust-slate text-left">
                                            <strong className="font-semibold text-trust-charcoal">
                                                Resend
                                            </strong>{" "}
                                            (email delivery – US).
                                        </li>
                                        <li className="text-trust-slate text-left">
                                            <strong className="font-semibold text-trust-charcoal">
                                                OpenAI &amp; Hugging Face
                                            </strong>{" "}
                                            (AI processing – US/EU).
                                        </li>
                                        <li className="text-trust-slate text-left">
                                            <strong className="font-semibold text-trust-charcoal">
                                                Calendly
                                            </strong>{" "}
                                            (scheduling – US).
                                        </li>
                                        <li className="text-trust-slate text-left">
                                            <em>
                                                (Note: A communications sub-processor like Twilio for SMS
                                                would also be listed here).
                                            </em>
                                        </li>
                                    </ul>
                                    <p className="text-trust-slate leading-relaxed mb-4 text-left">
                                        We enter into Data Processing Agreements (DPAs) and Standard
                                        Contractual Clauses (SCCs) where required for international
                                        transfers.
                                    </p>
                                    <h2 className="text-xl font-semibold text-trust-charcoal mb-3 text-left">
                                        9. International Transfers
                                    </h2>
                                    <p className="text-trust-slate leading-relaxed mb-4 text-left">
                                        Your data may be transferred to and processed in countries
                                        outside your own, including the United States. Where required,
                                        we use legal safeguards such as Standard Contractual Clauses
                                        (SCCs) or equivalent frameworks to protect personal data.
                                    </p>
                                    <h2 className="text-xl font-semibold text-trust-charcoal mb-3 text-left">
                                        10. Data Retention
                                    </h2>
                                    <ul className="list-disc list-inside text-trust-slate space-y-2 mb-4 ml-4 text-left">
                                        <li className="text-trust-slate text-left">
                                            <strong className="font-semibold text-trust-charcoal">
                                                Account data:
                                            </strong>{" "}
                                            Retained for as long as your account is active.
                                        </li>
                                        <li className="text-trust-slate text-left">
                                            <strong className="font-semibold text-trust-charcoal">
                                                Tenant/contractor data:
                                            </strong>{" "}
                                            Retained until you delete it or close your account.
                                        </li>
                                        <li className="text-trust-slate text-left">
                                            <strong className="font-semibold text-trust-charcoal">
                                                SMS messages, call logs, transcripts, recordings:
                                            </strong>{" "}
                                            Retained up to 24 months (unless you delete them sooner).
                                        </li>
                                        <li className="text-trust-slate text-left">
                                            <strong className="font-semibold text-trust-charcoal">
                                                Analytics data:
                                            </strong>{" "}
                                            Retained in Mixpanel/GA4 according to their default retention
                                            (12–26 months).
                                        </li>
                                        <li className="text-trust-slate text-left">
                                            <strong className="font-semibold text-trust-charcoal">
                                                Logs:
                                            </strong>{" "}
                                            Retained for troubleshooting and security, then deleted or
                                            anonymized.
                                        </li>
                                    </ul>
                                    <h2 className="text-xl font-semibold text-trust-charcoal mb-3 text-left">
                                        11. Your Rights
                                    </h2>
                                    <p className="text-trust-slate leading-relaxed mb-4 text-left">
                                        Depending on your jurisdiction, you may have rights to:
                                    </p>
                                    <ul className="list-disc list-inside text-trust-slate space-y-2 mb-4 ml-4 text-left">
                                        <li className="text-trust-slate text-left">
                                            Access your data.
                                        </li>
                                        <li className="text-trust-slate text-left">
                                            Correct inaccuracies.
                                        </li>
                                        <li className="text-trust-slate text-left">
                                            Request deletion ("right to be forgotten").
                                        </li>
                                        <li className="text-trust-slate text-left">
                                            Restrict or object to processing.
                                        </li>
                                        <li className="text-trust-slate text-left">
                                            Data portability.
                                        </li>
                                        <li className="text-trust-slate text-left">
                                            <strong className="font-semibold text-trust-charcoal">
                                                Withdraw consent
                                            </strong>{" "}
                                            (where processing is based on consent). For SMS messages, you
                                            can withdraw consent at any time by replying{" "}
                                            <strong className="font-semibold text-trust-charcoal">
                                                STOP
                                            </strong>
                                            .
                                        </li>
                                        <li className="text-trust-slate text-left">
                                            File a complaint with a supervisory authority.
                                        </li>
                                    </ul>
                                    <p className="text-trust-slate leading-relaxed mb-4 text-left">
                                        To exercise these rights, contact us at privacy@brickwiseai.com.
                                    </p>
                                    <p className="text-trust-slate leading-relaxed mb-4 text-left">
                                        If you uploaded third-party data (e.g., tenants), you are
                                        responsible for honoring their rights requests. Brickwise will
                                        assist where possible.
                                    </p>
                                    <h2 className="text-xl font-semibold text-trust-charcoal mb-3 text-left">
                                        12. Security
                                    </h2>
                                    <p className="text-trust-slate leading-relaxed mb-4 text-left">
                                        We implement appropriate technical and organizational measures,
                                        including:
                                    </p>
                                    <ul className="list-disc list-inside text-trust-slate space-y-2 mb-4 ml-4 text-left">
                                        <li className="text-trust-slate text-left">
                                            Encryption of data in transit and at rest.
                                        </li>
                                        <li className="text-trust-slate text-left">
                                            Role-based access controls and Row-Level Security (RLS).
                                        </li>
                                        <li className="text-trust-slate text-left">
                                            Token storage protections (with plans to migrate OAuth tokens
                                            to secure vaults).
                                        </li>
                                        <li className="text-trust-slate text-left">
                                            Monitoring and logging for suspicious activity.
                                        </li>
                                    </ul>
                                    <p className="text-trust-slate leading-relaxed mb-4 text-left">
                                        No system is 100% secure, but we work to minimize risks.
                                    </p>
                                    <h2 className="text-xl font-semibold text-trust-charcoal mb-3 text-left">
                                        13. Children's Privacy
                                    </h2>
                                    <p className="text-trust-slate leading-relaxed mb-4 text-left">
                                        Our Services are not directed to individuals under 18. We do not
                                        knowingly collect data from children. If we become aware that
                                        data has been provided about a minor without proper authority,
                                        we will delete it.
                                    </p>
                                    <h2 className="text-xl font-semibold text-trust-charcoal mb-3 text-left">
                                        14. Changes to This Policy
                                    </h2>
                                    <p className="text-trust-slate leading-relaxed mb-4 text-left">
                                        We may update this Privacy Policy from time to time. Significant
                                        changes will be notified by email or in-app notice. Continued
                                        use after updates indicates acceptance.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>

    )
}

export default PrivacyPolicy