export function DeskEnvironment() {
    return (
        <div className="pointer-events-none fixed inset-0 overflow-hidden select-none">
            {/* Mặt bàn gỗ thông sáng tự nhiên */}
            <div className="wood-desk absolute inset-0" />

            {/* Lớp vân gỗ thông ngang mềm mại & mắt gỗ tự nhiên */}
            <svg
                viewBox="0 0 1440 900"
                preserveAspectRatio="none"
                className="absolute inset-0 h-full w-full opacity-55 mix-blend-multiply"
                fill="none"
            >
                {/* Các dải vân gỗ ngang gợn nhẹ */}
                <path d="M-20 48 C280 34, 520 62, 860 44 C1120 30, 1280 54, 1460 42" stroke="#8a5a34" strokeWidth="10" strokeOpacity="0.22" />
                <path d="M-20 86 C320 100, 620 72, 980 92 C1190 104, 1320 82, 1460 88" stroke="#7f512d" strokeWidth="5" strokeOpacity="0.28" />
                <path d="M-20 128 C240 116, 480 144, 780 124 C1040 108, 1260 138, 1460 126" stroke="#8e5e38" strokeWidth="14" strokeOpacity="0.18" />
                <path d="M-20 176 C310 188, 610 164, 960 178 C1180 186, 1340 168, 1460 174" stroke="#7a4c28" strokeWidth="4" strokeOpacity="0.3" />
                <path d="M-20 226 C260 212, 560 240, 880 220 C1120 206, 1300 232, 1460 218" stroke="#92613b" strokeWidth="9" strokeOpacity="0.2" />
                <path d="M-20 278 C340 294, 650 262, 1010 282 C1210 294, 1350 272, 1460 278" stroke="#7f512d" strokeWidth="6" strokeOpacity="0.24" />
                <path d="M-20 336 C250 322, 530 350, 850 330 C1080 316, 1280 344, 1460 332" stroke="#8a5a34" strokeWidth="12" strokeOpacity="0.18" />
                <path d="M-20 398 C290 412, 580 384, 920 402 C1160 414, 1320 392, 1460 398" stroke="#7a4c28" strokeWidth="5" strokeOpacity="0.26" />
                <path d="M-20 462 C270 446, 550 476, 870 456 C1110 442, 1290 468, 1460 458" stroke="#94623b" strokeWidth="11" strokeOpacity="0.19" />
                <path d="M-20 526 C310 542, 620 510, 960 530 C1180 542, 1330 518, 1460 524" stroke="#784b28" strokeWidth="6" strokeOpacity="0.28" />
                <path d="M-20 594 C240 578, 520 608, 860 588 C1100 574, 1270 602, 1460 590" stroke="#8c5b34" strokeWidth="15" strokeOpacity="0.2" />
                <path d="M-20 662 C330 678, 630 644, 980 666 C1200 680, 1340 656, 1460 664" stroke="#744725" strokeWidth="5" strokeOpacity="0.3" />
                <path d="M-20 732 C260 716, 540 748, 870 726 C1110 712, 1280 742, 1460 730" stroke="#8b5a34" strokeWidth="13" strokeOpacity="0.22" />
                <path d="M-20 804 C300 820, 610 788, 950 808 C1180 822, 1330 798, 1460 806" stroke="#724624" strokeWidth="7" strokeOpacity="0.28" />
                <path d="M-20 864 C280 852, 560 878, 900 862 C1140 850, 1300 872, 1460 864" stroke="#865630" strokeWidth="10" strokeOpacity="0.2" />

                {/* Đường vân mảnh tạo độ thật cho mặt gỗ */}
                <path d="M-20 152 C380 144, 720 162, 1080 148 C1260 142, 1380 156, 1460 152" stroke="#6b4122" strokeWidth="1.5" strokeOpacity="0.3" />
                <path d="M-20 310 C400 320, 760 298, 1120 314 C1280 320, 1390 306, 1460 310" stroke="#6b4122" strokeWidth="1.6" strokeOpacity="0.28" />
                <path d="M-20 494 C360 486, 700 508, 1060 492 C1240 484, 1370 500, 1460 494" stroke="#6b4122" strokeWidth="1.5" strokeOpacity="0.28" />
                <path d="M-20 698 C420 708, 780 684, 1140 702 C1290 710, 1390 692, 1460 698" stroke="#6b4122" strokeWidth="1.8" strokeOpacity="0.3" />

                {/* Mắt gỗ tự nhiên phía bên phải giống ảnh mẫu */}
                <ellipse cx="1186" cy="542" rx="146" ry="20" fill="#6f4322" fillOpacity="0.14" />
                <ellipse cx="1186" cy="542" rx="92" ry="12" stroke="#633a1c" strokeWidth="3" strokeOpacity="0.32" />
                <ellipse cx="1186" cy="542" rx="44" ry="6" fill="#5b3419" fillOpacity="0.28" />

                <ellipse cx="1164" cy="144" rx="132" ry="13" stroke="#6b4122" strokeWidth="2.5" strokeOpacity="0.26" />
                <ellipse cx="1164" cy="144" rx="68" ry="6" fill="#5e371b" fillOpacity="0.24" />

                <ellipse cx="322" cy="792" rx="74" ry="16" stroke="#683e1f" strokeWidth="2.2" strokeOpacity="0.24" />
                <ellipse cx="322" cy="792" rx="28" ry="7" fill="#5d361a" fillOpacity="0.24" />
            </svg>

            {/* Lớp ánh sáng ban ngày dịu nhẹ */}
            <div className="lamp-beam absolute inset-0" />

            {/* Cạnh bàn phím nhôm bạc/trắng nghiêng nhẹ ở mép trên bên trái */}
            <div
                className="hidden md:block absolute -left-24 top-[6%] h-64 w-52 rotate-[64deg] rounded-[16px] border border-[#bdbab4]"
                style={{
                    background: "linear-gradient(160deg, #e7e5e0 0%, #d4d1cb 60%, #b9b5ae 100%)",
                    boxShadow: "10px 18px 30px rgba(72, 46, 22, 0.34), inset 0 1px 0 rgba(255,255,255,0.75)",
                }}
            >
                <div className="grid grid-cols-5 gap-1.5 p-3.5 pt-4">
                    {Array.from({ length: 20 }).map((_, idx) => (
                        <div
                            key={idx}
                            className={`h-9 rounded-[5px] border border-[#c3c0ba] ${
                                idx === 17 ? "col-span-2" : ""
                            }`}
                            style={{
                                background: "linear-gradient(180deg, #f8f7f4 0%, #eae8e3 100%)",
                                boxShadow: "0 2px 3px rgba(60, 48, 36, 0.16), inset 0 1px 0 rgba(255,255,255,0.9)",
                            }}
                        />
                    ))}
                </div>
            </div>

            {/* Chậu sen đá (succulent) nhìn từ trên xuống góc trên bên trái */}
            <div className="hidden sm:block absolute left-[5.5%] -top-11 h-40 w-40">
                <div
                    className="absolute inset-4 translate-x-3 translate-y-4 rounded-full blur-md"
                    style={{ background: "rgba(68, 44, 22, 0.32)" }}
                />
                <svg viewBox="0 0 160 160" className="relative h-full w-full drop-shadow-[4px_10px_12px_rgba(68,44,22,0.28)]">
                    <defs>
                        <radialGradient id="succulentOuter" cx="50%" cy="42%" r="60%">
                            <stop offset="0%" stopColor="#a7b892" />
                            <stop offset="68%" stopColor="#728858" />
                            <stop offset="100%" stopColor="#52643f" />
                        </radialGradient>
                        <radialGradient id="succulentInner" cx="50%" cy="45%" r="55%">
                            <stop offset="0%" stopColor="#cbd5ba" />
                            <stop offset="65%" stopColor="#8fa478" />
                            <stop offset="100%" stopColor="#657a4f" />
                        </radialGradient>
                    </defs>

                    {/* Vòng lá ngoài */}
                    <g fill="url(#succulentOuter)" stroke="#5c6c46" strokeWidth="1" strokeOpacity="0.45">
                        <path d="M80 80 C62 42, 62 18, 80 12 C98 18, 98 42, 80 80 Z" />
                        <path d="M80 80 C106 46, 128 32, 140 46 C142 64, 118 76, 80 80 Z" />
                        <path d="M80 80 C116 74, 144 86, 142 104 C132 118, 108 106, 80 80 Z" />
                        <path d="M80 80 C98 114, 100 142, 80 148 C62 142, 62 116, 80 80 Z" />
                        <path d="M80 80 C52 108, 28 118, 18 102 C16 84, 42 74, 80 80 Z" />
                        <path d="M80 80 C44 68, 20 56, 22 40 C36 28, 60 44, 80 80 Z" />
                    </g>

                    {/* Vòng lá giữa */}
                    <g fill="url(#succulentInner)" stroke="#62734b" strokeWidth="0.9" strokeOpacity="0.4">
                        <path d="M80 80 C58 56, 50 38, 62 32 C76 32, 84 52, 80 80 Z" />
                        <path d="M80 80 C92 48, 110 34, 120 44 C122 58, 104 72, 80 80 Z" />
                        <path d="M80 80 C106 72, 126 82, 122 96 C112 106, 94 98, 80 80 Z" />
                        <path d="M80 80 C90 106, 88 126, 74 126 C62 122, 66 100, 80 80 Z" />
                        <path d="M80 80 C56 96, 38 98, 34 86 C34 72, 54 70, 80 80 Z" />
                        <path d="M80 80 C54 62, 42 46, 50 38 C64 38, 76 56, 80 80 Z" />
                    </g>

                    {/* Nhụy trung tâm */}
                    <g fill="#d5dec6" stroke="#788c63" strokeWidth="0.7" strokeOpacity="0.4">
                        <ellipse cx="80" cy="70" rx="9" ry="15" />
                        <ellipse cx="90" cy="82" rx="14" ry="8" transform="rotate(24 90 82)" />
                        <ellipse cx="70" cy="82" rx="14" ry="8" transform="rotate(-24 70 82)" />
                        <circle cx="80" cy="79" r="6" fill="#c1ccb0" />
                    </g>
                </svg>
            </div>

            {/* Viền bóng rất nhẹ giúp cuốn sách nổi bật trên nền gỗ sáng */}
            <div
                className="absolute inset-0"
                style={{
                    background:
                        "radial-gradient(ellipse 90% 86% at 50% 52%, transparent 62%, rgba(76, 48, 24, 0.22) 100%)",
                }}
            />
        </div>
    );
}
