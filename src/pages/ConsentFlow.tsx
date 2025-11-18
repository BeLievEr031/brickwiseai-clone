function ConsentFlow() {
    return (
        <main className="flex-grow">
            <div className="container mx-auto px-4 py-12 max-w-4xl text-left">
                <h1 className="text-4xl font-bold mb-8">
                    SMS Opt-In and Consent Flow for Alice (Brickwise)
                </h1>
                <div className="prose prose-lg max-w-none text-left">
                    <div className="bg-muted/50 p-6 rounded-lg mb-8">
                        <p className="mb-2">
                            <strong>Brand Name:</strong> Brickwise (Alice AI Property Manager)
                        </p>
                        <p className="mb-2">
                            <strong>Purpose:</strong> 24/7 tenant support, maintenance
                            coordination, rent reminders, and property operations updates.
                        </p>
                        <p className="mb-2">
                            <strong>Message Frequency:</strong> Varies based on tenant activity
                            (transactional/support-based).
                        </p>
                        <p>
                            <strong>Messaging Numbers:</strong> +1 (844) 539-1844
                        </p>
                    </div>
                    <section className="mb-10">
                        <h2 className="text-2xl font-semibold mb-4">Opt-In Process</h2>
                        <p className="mb-4">
                            Our opt-in process is <strong>100% tenant-initiated</strong>. We do
                            not send any messages to a tenant until they have texted our number
                            first.
                        </p>
                        <p className="mb-4">
                            Explicit consent for ongoing, recurring service messages is captured
                            via a keyword (<strong>YES</strong>) confirmation, as detailed in the
                            flow below.
                        </p>
                    </section>
                    <section className="mb-10">
                        <h2 className="text-2xl font-semibold mb-4">
                            Tenant-Initiated Opt-In Flow
                        </h2>
                        <div className="overflow-x-auto mb-6">
                            <table className="w-full border-collapse border border-border">
                                <thead className="bg-muted">
                                    <tr>
                                        <th className="border border-border p-3 text-left">Step</th>
                                        <th className="border border-border p-3 text-left">Sender</th>
                                        <th className="border border-border p-3 text-left">
                                            Message Content / Action
                                        </th>
                                        <th className="border border-border p-3 text-left">
                                            Compliance Analysis
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td className="border border-border p-3">
                                            <strong>1: Initiation (Implied Consent)</strong>
                                        </td>
                                        <td className="border border-border p-3">
                                            <strong>Tenant</strong>
                                        </td>
                                        <td className="border border-border p-3">
                                            Hello, my washing machine has flashing lights, what do they
                                            mean?
                                        </td>
                                        <td className="border border-border p-3">
                                            The user initiated the contact, providing implied consent for
                                            a conversation related only to this specific support issue.
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="border border-border p-3">
                                            <strong>2: Service (Ongoing Transaction)</strong>
                                        </td>
                                        <td className="border border-border p-3">
                                            <strong>Alice/Brickwise</strong>
                                        </td>
                                        <td className="border border-border p-3">
                                            Hi, I'm Alice, your 24/7 AI property manager. I can help with
                                            that. The red light by the padlock typically means the door is
                                            locked. Please try checking if the door is fully closed and
                                            let me know if that works.
                                        </td>
                                        <td className="border border-border p-3">
                                            The service is responding directly to the user's request,
                                            staying within the scope of the implied consent.
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="border border-border p-3">
                                            <strong>3: Service (Ongoing Transaction)</strong>
                                        </td>
                                        <td className="border border-border p-3">
                                            <strong>Tenant</strong>
                                        </td>
                                        <td className="border border-border p-3">
                                            Yes, that fixed it! Thanks.
                                        </td>
                                        <td className="border border-border p-3">
                                            The initial support request is resolved and the transactional
                                            conversation is complete.
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="border border-border p-3">
                                            <strong>4: The Opt-In Offer (Explicit Ask)</strong>
                                        </td>
                                        <td className="border border-border p-3">
                                            <strong>Alice/Brickwise</strong>
                                        </td>
                                        <td className="border border-border p-3">
                                            You're welcome! I'm glad I could help.
                                            <br />
                                            <br />
                                            Separately, I can also send you important property updates,
                                            maintenance alerts, and rent reminders via text.
                                            <br />
                                            <br />
                                            Do you agree to receive these recurring messages from
                                            Brickwise?
                                            <br />
                                            <br />
                                            Reply YES to agree. Approx. 2-5 msgs/month. Msg&amp;Data rates
                                            may apply. Reply STOP to cancel, HELP for help.
                                            T&amp;Cs/Privacy: https://www.brickwiseai.com/consent-flow
                                        </td>
                                        <td className="border border-border p-3">
                                            This is the critical opt-in request, which includes:
                                            <br />
                                            <br />
                                            <strong>Clear Separation:</strong> The term "Separately"
                                            creates a distinct pivot from the prior support conversation.
                                            <br />
                                            <br />
                                            <strong>Explicit Offer:</strong> The message content is
                                            clearly defined ("property updates," etc.).
                                            <br />
                                            <br />
                                            <strong>Unambiguous Action:</strong> A specific keyword
                                            ("YES") is required for a clear call-to-action.
                                            <br />
                                            <br />
                                            <strong>Full Disclosures:</strong> The offer contains all
                                            required compliance elements: Brand Name (Brickwise), Message
                                            Frequency, "Msg&amp;Data rates" disclosure, STOP/HELP
                                            keywords, and a direct link to the Terms &amp; Privacy policy.
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="border border-border p-3">
                                            <strong>5: Confirmation (Explicit Consent Granted)</strong>
                                        </td>
                                        <td className="border border-border p-3">
                                            <strong>Tenant</strong>
                                        </td>
                                        <td className="border border-border p-3">YES</td>
                                        <td className="border border-border p-3">
                                            The user's "YES" response is an unambiguous, documented
                                            agreement to the exact terms presented in the offer (Step 4).
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="border border-border p-3">
                                            <strong>6: The Confirmation Message (Durable Proof)</strong>
                                        </td>
                                        <td className="border border-border p-3">
                                            <strong>Alice/Brickwise</strong>
                                        </td>
                                        <td className="border border-border p-3">
                                            Great, thanks! You are now subscribed to property updates from
                                            Brickwise.
                                            <br />
                                            <br />
                                            Approx. 2-5 msgs/month. Msg&amp;Data rates may apply.
                                            <br />
                                            <br />
                                            Reply STOP to unsubscribe at any time. Reply HELP for
                                            assistance.
                                        </td>
                                        <td className="border border-border p-3">
                                            This confirmation message serves as the durable proof of
                                            consent. It is sent immediately after opt-in and must
                                            reiterate the key terms (Brand, Frequency, Msg Rates,
                                            STOP/HELP) to finalize the compliant opt-in record.
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </section>
                    <section className="mb-10">
                        <h2 className="text-2xl font-semibold mb-4">How to Opt Out</h2>
                        <p className="mb-4">
                            Tenants can opt out of all future SMS communications from
                            Alice/Brickwise at any time by replying with the keyword{" "}
                            <strong>STOP</strong>.
                        </p>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>
                                <strong>STOP:</strong> Unsubscribes the user immediately. Reply:
                                "You have been unsubscribed from Alice by Brickwise messages. You
                                will not receive any further messages. Reply START to re-subscribe
                                or HELP for assistance. Msg&amp;Data rates may apply."
                            </li>
                            <li>
                                <strong>HELP Reply:</strong> "Alice by Brickwise: For support,
                                please email our team at support@brickwiseai.com. Reply STOP to
                                unsubscribe or START to subscribe. Msg&amp;Data rates may apply."
                            </li>
                        </ul>
                    </section>
                </div>
            </div>
        </main>

    )
}

export default ConsentFlow