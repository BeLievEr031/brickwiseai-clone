function JapaneseDemo() {
    return (
        <main className="flex-grow">
            <div className="min-h-screen bg-trust-cream py-20 px-4">
                <div className="container mx-auto max-w-4xl">
                    <h1 className="text-4xl md:text-5xl font-bold text-trust-navy mb-4 text-center">
                        アリスと通話する
                    </h1>
                    <p className="text-xl text-trust-charcoal/80 mb-8 text-center">
                        日本語でアリスとお話しください
                    </p>
                    <div className="vapi-widget-wrapper">
                        <div
                            style={{
                                position: "fixed",
                                zIndex: 9999,
                                bottom: "1.5rem",
                                right: "1.5rem"
                            }}
                        >
                            <div
                                className="hover:scale-105 hover:-translate-y-1 hover:shadow-xl "
                                style={{
                                    padding: "1rem 1.5rem",
                                    height: "3.5rem",
                                    borderRadius: "1.5rem",
                                    backgroundColor: "rgb(0, 0, 0)",
                                    boxShadow:
                                        "rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px",
                                    cursor: "pointer",
                                    transition: "0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    position: "relative"
                                }}
                            >
                                <div
                                    className="flex items-center space-x-2"
                                    style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}
                                >
                                    <div className="relative " style={{ width: 28, height: 28 }}>
                                        <svg
                                            width={28}
                                            height={28}
                                            viewBox="0 0 253 254"
                                            fill="none"
                                            xmlns="http://www.w3.org/2000/svg"
                                        >
                                            <circle
                                                cx="126.5"
                                                cy="126.5"
                                                r="96.14"
                                                fill="none"
                                                stroke="#14B8A6"
                                                strokeWidth={1}
                                                opacity="0.05"
                                            />
                                            <rect
                                                x="116.38"
                                                y="6.324999999999999"
                                                width="20.240000000000002"
                                                height="48.07"
                                                rx="10.120000000000001"
                                                fill="#14B8A6"
                                                opacity={1}
                                            />
                                            <rect
                                                x="151.10977378723288"
                                                y="13.665413982712295"
                                                width="20.240000000000002"
                                                height="46.37341176470588"
                                                rx="10.120000000000001"
                                                fill="#14B8A6"
                                                opacity={1}
                                                transform="rotate(21.176470588235304 161.2297737872329 36.852119865065234)"
                                            />
                                            <rect
                                                x="181.14909918018"
                                                y="33.11327093369995"
                                                width="20.240000000000002"
                                                height="44.67682352941176"
                                                rx="10.120000000000001"
                                                fill="#14B8A6"
                                                opacity={1}
                                                transform="rotate(42.352941176470594 191.26909918018 55.45168269840583)"
                                            />
                                            <rect
                                                x="202.44099883087569"
                                                y="62.156596828584796"
                                                width="20.240000000000002"
                                                height="42.98023529411764"
                                                rx="10.120000000000001"
                                                fill="#14B8A6"
                                                opacity={1}
                                                transform="rotate(63.529411764705884 212.5609988308757 83.64671447564362)"
                                            />
                                            <rect
                                                x="212.10988370900463"
                                                y="96.98749639178638"
                                                width="20.240000000000002"
                                                height="41.283647058823526"
                                                rx="10.120000000000001"
                                                fill="#14B8A6"
                                                opacity={1}
                                                transform="rotate(84.70588235294117 222.22988370900464 117.62931992119815)"
                                            />
                                            <rect
                                                x="208.84991733463482"
                                                y="133.01643045376537"
                                                width="20.240000000000002"
                                                height="39.58705882352941"
                                                rx="10.120000000000001"
                                                fill="#14B8A6"
                                                opacity={1}
                                                transform="rotate(105.88235294117648 218.96991733463483 152.80995986553006)"
                                            />
                                            <rect
                                                x="193.10137623072222"
                                                y="165.49205864738406"
                                                width="20.240000000000002"
                                                height="37.890470588235296"
                                                rx="10.120000000000001"
                                                fill="#14B8A6"
                                                opacity={1}
                                                transform="rotate(127.05882352941177 203.22137623072223 184.4372939415017)"
                                            />
                                            <rect
                                                x="166.99118813902902"
                                                y="190.1429342525745"
                                                width="20.240000000000002"
                                                height="36.19388235294117"
                                                rx="10.120000000000001"
                                                fill="#14B8A6"
                                                opacity={1}
                                                transform="rotate(148.23529411764704 177.11118813902903 208.23987542904507)"
                                            />
                                            <rect
                                                x="134.04567864288506"
                                                y="203.75438674478679"
                                                width="20.240000000000002"
                                                height="34.49729411764706"
                                                rx="10.120000000000001"
                                                fill="#14B8A6"
                                                opacity={1}
                                                transform="rotate(169.41176470588238 144.16567864288507 221.00303380361032)"
                                            />
                                            <rect
                                                x="98.71432135711494"
                                                y="203.75438674478679"
                                                width="20.240000000000002"
                                                height="34.49729411764706"
                                                rx="10.120000000000001"
                                                fill="#14B8A6"
                                                opacity={1}
                                                transform="rotate(190.58823529411762 108.83432135711494 221.00303380361032)"
                                            />
                                            <rect
                                                x="65.768811860971"
                                                y="190.14293425257452"
                                                width="20.240000000000002"
                                                height="36.19388235294117"
                                                rx="10.120000000000001"
                                                fill="#14B8A6"
                                                opacity={1}
                                                transform="rotate(211.76470588235293 75.888811860971 208.2398754290451)"
                                            />
                                            <rect
                                                x="39.65862376927777"
                                                y="165.49205864738406"
                                                width="20.240000000000002"
                                                height="37.890470588235296"
                                                rx="10.120000000000001"
                                                fill="#14B8A6"
                                                opacity={1}
                                                transform="rotate(232.94117647058823 49.77862376927777 184.4372939415017)"
                                            />
                                            <rect
                                                x="23.91008266536517"
                                                y="133.01643045376537"
                                                width="20.240000000000002"
                                                height="39.58705882352941"
                                                rx="10.120000000000001"
                                                fill="#14B8A6"
                                                opacity={1}
                                                transform="rotate(254.11764705882354 34.03008266536517 152.80995986553006)"
                                            />
                                            <rect
                                                x="20.650116290995374"
                                                y="96.98749639178642"
                                                width="20.240000000000002"
                                                height="41.283647058823526"
                                                rx="10.120000000000001"
                                                fill="#14B8A6"
                                                opacity={1}
                                                transform="rotate(275.2941176470588 30.770116290995375 117.62931992119819)"
                                            />
                                            <rect
                                                x="30.31900116912428"
                                                y="62.15659682858484"
                                                width="20.240000000000002"
                                                height="42.98023529411764"
                                                rx="10.120000000000001"
                                                fill="#14B8A6"
                                                opacity={1}
                                                transform="rotate(296.4705882352941 40.43900116912428 83.64671447564366)"
                                            />
                                            <rect
                                                x="51.61090081981993"
                                                y="33.113270933699994"
                                                width="20.240000000000002"
                                                height="44.67682352941176"
                                                rx="10.120000000000001"
                                                fill="#14B8A6"
                                                opacity={1}
                                                transform="rotate(317.6470588235294 61.73090081981994 55.451682698405875)"
                                            />
                                            <rect
                                                x="81.65022621276711"
                                                y="13.665413982712295"
                                                width="20.240000000000002"
                                                height="46.37341176470588"
                                                rx="10.120000000000001"
                                                fill="#14B8A6"
                                                opacity={1}
                                                transform="rotate(338.8235294117647 91.77022621276711 36.852119865065234)"
                                            />
                                        </svg>
                                    </div>
                                    <div
                                        style={{
                                            display: "flex",
                                            flexDirection: "column",
                                            alignItems: "flex-start",
                                            justifyContent: "center"
                                        }}
                                    >
                                        <span
                                            style={{
                                                color: "rgb(255, 255, 255)",
                                                fontSize: "0.875rem",
                                                fontWeight: 500,
                                                lineHeight: "1.2"
                                            }}
                                        >
                                            アリスと通話する
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="bg-white rounded-xl p-8 shadow-lg border-2 border-trust-stone mb-8">
                        <h2 className="text-2xl font-bold text-trust-navy mb-6 text-center">
                            アリスはこんな質問に答えられます
                        </h2>
                        <ul className="space-y-4 mb-8 max-w-2xl mx-auto">
                            <li className="flex items-center justify-center gap-4">
                                <div className="w-3 h-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex-shrink-0" />
                                <span className="text-lg text-gray-700">
                                    "キッチンの蛇口が漏れています"
                                </span>
                            </li>
                            <li className="flex items-center justify-center gap-4">
                                <div className="w-3 h-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex-shrink-0" />
                                <span className="text-lg text-gray-700">
                                    "家賃の支払日はいつですか？"
                                </span>
                            </li>
                            <li className="flex items-center justify-center gap-4">
                                <div className="w-3 h-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex-shrink-0" />
                                <span className="text-lg text-gray-700">
                                    "どの光熱費を負担する必要がありますか？"
                                </span>
                            </li>
                        </ul>
                        <div className="space-y-6 max-w-sm mx-auto">
                            <div>
                                <p className="text-sm font-semibold text-trust-navy mb-2 text-center">
                                    Call
                                </p>
                                <a
                                    href="tel:+16503609634"
                                    className="inline-flex items-center justify-center gap-2 whitespace-nowrap ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 px-4 py-2 w-full h-14 bg-trust-navy text-white hover:bg-trust-navy/90 font-bold text-base rounded-xl border-2 border-trust-navy transition-all duration-300 shadow-lg"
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
                                        className="lucide lucide-phone mr-1 h-5 w-5"
                                    >
                                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                                    </svg>
                                    (650) 360 9634
                                </a>
                            </div>
                            <div>
                                <p className="text-sm font-semibold text-trust-navy mb-2 text-center">
                                    WhatsApp
                                </p>
                                <a
                                    href="https://wa.me/447400409786"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center justify-center gap-2 whitespace-nowrap ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover:text-accent-foreground px-4 py-2 w-full h-14 border-2 border-trust-navy text-trust-navy hover:bg-trust-navy/10 font-bold text-base rounded-xl bg-white transition-all duration-300 shadow-lg"
                                >
                                    <svg
                                        className="w-5 h-5 mr-1"
                                        fill="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.785" />
                                    </svg>
                                    +44 7400 409786
                                </a>
                            </div>
                            <div>
                                <p className="text-sm font-semibold text-trust-navy mb-2 text-center">
                                    Email
                                </p>
                                <a
                                    href="mailto:alice@brickwiseai.com"
                                    className="inline-flex items-center justify-center gap-2 whitespace-nowrap ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover:text-accent-foreground px-4 py-2 w-full h-14 border-2 border-trust-navy text-trust-navy hover:bg-trust-navy/10 font-bold text-base rounded-xl bg-white transition-all duration-300 shadow-lg"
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
                                        className="lucide lucide-mail w-5 h-5 mr-1"
                                    >
                                        <rect width={20} height={16} x={2} y={4} rx={2} />
                                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                                    </svg>
                                    alice@brickwiseai.com
                                </a>
                            </div>
                        </div>
                    </div>
                    <div className="rounded-lg text-card-foreground bg-white border-2 border-trust-stone shadow-lg">
                        <div className="flex flex-col space-y-1.5 p-6">
                            <h3 className="tracking-tight text-2xl font-bold text-trust-navy text-center">
                                賃貸借契約書の例
                            </h3>
                        </div>
                        <div className="p-6 pt-0 space-y-3 text-trust-charcoal text-left">
                            <h3 className="font-bold text-lg text-center">借家契約</h3>
                            <div className="space-y-2">
                                <p>
                                    <span className="font-semibold">家主:</span> 田中 太郎
                                </p>
                                <p>
                                    <span className="font-semibold">借主:</span> 中村 健太
                                </p>
                                <p>
                                    <span className="font-semibold">物件住所:</span>{" "}
                                    東京都新宿区西新宿1-2-3
                                </p>
                                <p>
                                    <span className="font-semibold">契約日:</span> 2024年1月10日
                                </p>
                                <p>
                                    <span className="font-semibold">賃貸借契約の種類:</span>{" "}
                                    12ヶ月の定期借家契約
                                </p>
                                <p>
                                    <span className="font-semibold">契約開始日:</span> 2024年1月15日
                                </p>
                                <p>
                                    <span className="font-semibold">契約終了日:</span> 2025年1月14日
                                </p>
                                <p>
                                    <span className="font-semibold">月額家賃:</span> £1,200.00
                                </p>
                                <p>
                                    <span className="font-semibold">家賃支払期日:</span> 毎月15日
                                </p>
                                <p>
                                    <span className="font-semibold">敷金:</span> £1,200.00
                                    (家主は受領後30日以内にTDSに預託する必要あり)
                                </p>
                            </div>
                            <div className="text-left">
                                <p className="font-semibold mb-2">借主の義務:</p>
                                <ul className="list-disc pl-6 space-y-1">
                                    <li>
                                        公共料金（ガス、電気、水道、カウンシルタックス等）の全額支払い
                                    </li>
                                    <li>物件内部を清潔に保ち、良好な状態を維持すること</li>
                                    <li>物件を個人住居としてのみ使用すること（事業不可）</li>
                                    <li>
                                        修繕や内見のため、24時間前の書面通知をもって家主の立ち入りを許可すること
                                    </li>
                                </ul>
                            </div>
                            <div className="text-left">
                                <p className="font-semibold mb-2">借主の禁止事項:</p>
                                <ul className="list-disc pl-6 space-y-1">
                                    <li>物件の転貸（サブレット）や共有は不可</li>
                                    <li>
                                        家主の書面による許可なく、物件の改築や追加をすることは不可
                                    </li>
                                    <li>近隣住民への迷惑行為は不可</li>
                                </ul>
                            </div>
                            <div className="text-left">
                                <p className="font-semibold mb-2">家主の義務:</p>
                                <ul className="list-disc pl-6 space-y-1">
                                    <li>物件の構造（排水溝、雨樋、配管）の維持・修繕</li>
                                    <li>水道、ガス、電気、衛生設備の修繕義務</li>
                                </ul>
                            </div>
                            <div className="text-left">
                                <p className="font-semibold mb-2">契約の終了:</p>
                                <ul className="list-disc pl-6 space-y-1">
                                    <li>
                                        12ヶ月の契約期間中は、どちらの当事者からも早期解約は不可（借主の契約違反または双方の合意がある場合を除く）
                                    </li>
                                    <li>
                                        定期契約終了後、契約は「法廷定期借家契約」（自動更新）に移行する
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>

    )
}

export default JapaneseDemo