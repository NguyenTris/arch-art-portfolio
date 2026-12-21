import { useId, useState } from "react";
import type { SketchPreset } from "../data/portfolioData";

export function MuseumSketch({ className = "w-full h-full" }: { className?: string }) {
    const uid = useId();
    const skyWashId = `${uid}-skyWash`;
    const grassWashId = `${uid}-grassWash`;
    const wallLightId = `${uid}-wallLight`;
    const wallShadeId = `${uid}-wallShade`;

    return (
        <svg viewBox="0 0 420 190" className={className} fill="none">
            <defs>
                <linearGradient id={skyWashId} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#d7dede" stopOpacity="0.6" />
                    <stop offset="65%" stopColor="#ebe8df" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#f5f0e6" stopOpacity="0" />
                </linearGradient>
                <linearGradient id={grassWashId} x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#c5ccb3" stopOpacity="0.55" />
                    <stop offset="100%" stopColor="#d8d0ba" stopOpacity="0.35" />
                </linearGradient>
                <linearGradient id={wallLightId} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#efeadf" />
                    <stop offset="100%" stopColor="#d7cfc0" />
                </linearGradient>
                <linearGradient id={wallShadeId} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#a79f92" />
                    <stop offset="100%" stopColor="#857d71" />
                </linearGradient>
            </defs>

            <rect width="420" height="190" fill="#f3efe6" />
            <rect x="0" y="0" width="420" height="128" fill={`url(#${skyWashId})`} />
            <path d="M0 135 Q120 124 270 134 T420 132 L420 190 L0 190 Z" fill={`url(#${grassWashId})`} />

            {/* Cây cối hậu cảnh màu nước nhẹ */}
            <g opacity="0.72">
                <path d="M32 132 C22 92 64 76 80 100 C94 84 128 96 116 132 Z" fill="#a8b497" />
                <path d="M312 130 C306 94 342 66 364 82 C384 62 406 88 394 130 Z" fill="#9eac8c" />
                <path d="M342 132 L346 98 M346 112 L334 102 M346 106 L360 94" stroke="#5b5246" strokeWidth="1.2" />
            </g>

            {/* Khối nhà bảo tàng chính */}
            <polygon points="78,94 198,62 198,136 78,136" fill={`url(#${wallLightId})`} stroke="#49423a" strokeWidth="1.2" />
            <polygon points="198,62 288,80 288,136 198,136" fill={`url(#${wallShadeId})`} stroke="#49423a" strokeWidth="1.2" />
            {/* Khối phụ bên phải */}
            <polygon points="274,98 352,102 352,136 274,136" fill="#d9d1c2" stroke="#49423a" strokeWidth="1.1" />
            <polygon points="62,106 164,86 164,136 62,136" fill="#dfd7c8" stroke="#49423a" strokeWidth="1.1" />

            {/* Mảng kính lớn */}
            <polygon points="88,112 152,102 152,136 88,136" fill="#6f7c80" fillOpacity="0.58" stroke="#3c3730" strokeWidth="1" />
            <path d="M108 109 V136 M128 106 V136 M88 122 L152 117" stroke="#e9e4da" strokeWidth="0.8" />
            <polygon points="208,92 268,98 268,136 208,136" fill="#5e686b" fillOpacity="0.6" stroke="#3c3730" strokeWidth="1" />
            <path d="M228 94 V136 M248 96 V136 M208 113 L268 116" stroke="#d5cfc2" strokeWidth="0.8" />

            {/* Cửa sổ ngang tầng 2 */}
            <polygon points="104,96 184,76 184,88 104,104" fill="#657072" fillOpacity="0.65" stroke="#3c3730" strokeWidth="0.9" />
            <polygon points="208,76 274,87 274,94 208,85" fill="#4f5657" fillOpacity="0.55" stroke="#3c3730" strokeWidth="0.9" />

            {/* Đường phối cảnh sân trước & bóng đổ */}
            <polygon points="62,136 352,136 410,162 12,162" fill="#e6dfd1" opacity="0.65" />
            <path d="M0 136 H420 M198 136 L112 178 M288 136 L342 176 M78 136 L24 166" stroke="#5b5247" strokeWidth="0.9" strokeOpacity="0.55" />
            <path d="M198 136 L288 136 L338 158 L220 158 Z" fill="#6e6559" fillOpacity="0.2" />

            {/* Dáng người tỷ lệ */}
            <g stroke="#3e3830" strokeWidth="1.2" strokeLinecap="round">
                <path d="M242 138 V127 M242 133 L239 138 M242 133 L245 138" />
                <circle cx="242" cy="124" r="1.8" fill="#3e3830" />
                <path d="M250 139 V129 M250 134 L247.5 139 M250 134 L252.5 139" />
                <circle cx="250" cy="126.5" r="1.6" fill="#3e3830" />
            </g>

            {/* Nét bút vẽ tay phóng khoáng */}
            <path d="M52 108 L202 58 L296 79" stroke="#3b352e" strokeWidth="0.7" strokeOpacity="0.55" strokeDasharray="3 2" />
        </svg>
    );
}

export function HeroArchSketch() {
    return (
        <svg viewBox="0 0 220 130" className="w-full h-full" fill="none">
            {/* Khối kiến trúc nét chì */}
            <g stroke="#38322b" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="32,96 32,48 92,30 154,48 154,96" fill="#ebe5d9" strokeWidth="1.2" />
                <polygon points="92,30 154,48 154,96 92,96" fill="#dcd4c6" strokeWidth="1" />
                <polygon points="154,60 198,64 198,96 154,96" fill="#e5dfd2" strokeWidth="1.1" />
                <path d="M46 66 L84 54 V96 H46 Z" fill="#c7c2b7" fillOpacity="0.55" strokeWidth="1" />
                <path d="M104 54 L144 64 V80 L104 74 Z" fill="#9c968a" fillOpacity="0.4" strokeWidth="0.9" />
                {/* Đường dóng phối cảnh */}
                <path d="M4 96 H216 M32 96 L8 118 M154 96 L186 122 M92 30 L18 10 M92 30 L212 66" strokeWidth="0.65" strokeOpacity="0.48" />
                {/* Gạch bóng nghiêng */}
                <path d="M116 62 L108 74 M126 64 L118 76 M136 66 L128 78 M168 62 V96 M182 63 V96" strokeWidth="0.7" strokeOpacity="0.55" />
            </g>
        </svg>
    );
}

export function BustSketch({ variant = 1 }: { variant?: 1 | 2 }) {
    return (
        <svg viewBox="0 0 110 140" className="w-full h-full" fill="none">
            <g stroke="#3c352d" strokeLinecap="round" strokeLinejoin="round">
                {variant === 1 ? (
                    <>
                        <path d="M42 36 C42 20 68 20 68 38 C68 50 61 58 55 59 C48 58 42 50 42 36 Z" fill="#e7e0d3" strokeWidth="1.2" />
                        <path d="M48 39 H54 M58 39 H63 M55 39 V47 L52 48 M49 52 Q55 54 61 52" strokeWidth="0.95" />
                        <path d="M42 30 C45 22 65 20 69 30 C64 26 48 27 42 30 Z" fill="#b7afa1" strokeWidth="0.9" />
                        <path d="M46 58 C44 68 26 70 24 88 L28 118 L78 122 L86 84 C84 68 68 67 64 58 Z" fill="#e3dccf" strokeWidth="1.2" />
                        <path d="M35 80 C44 88 64 88 74 78 M42 96 C50 102 64 102 72 95" strokeWidth="0.8" strokeOpacity="0.6" />
                        <path d="M55 59 C62 66 74 68 78 90 L76 121 L55 119 Z" fill="#8b8275" fillOpacity="0.28" stroke="none" />
                    </>
                ) : (
                    <>
                        <path d="M50 32 C50 18 72 18 72 34 C72 44 66 50 61 50 C54 50 50 42 50 32 Z" fill="#e7e0d3" strokeWidth="1.2" />
                        <path d="M32 76 C36 58 50 56 61 56 C74 56 84 60 88 78 L80 124 L42 126 Z" fill="#e3dccf" strokeWidth="1.2" />
                        <path d="M38 80 C48 86 68 86 78 78 M46 98 L68 96 M56 62 V118" strokeWidth="0.85" strokeOpacity="0.65" />
                        <path d="M61 56 C72 58 83 62 87 79 L79 124 L61 124 Z" fill="#837b6f" fillOpacity="0.3" stroke="none" />
                        {/* Nét gạch bóng chì */}
                        <path d="M65 72 L76 80 M64 84 L78 92 M64 96 L78 104 M63 108 L76 115" strokeWidth="0.7" strokeOpacity="0.55" />
                    </>
                )}
            </g>
        </svg>
    );
}

export function PerspectiveCorridorSketch() {
    return (
        <svg viewBox="0 0 220 130" className="w-full h-full" fill="none">
            <rect width="220" height="130" fill="#f3eee4" />
            <g stroke="#3d362d" strokeWidth="1" strokeLinecap="round">
                {/* Điểm tụ giữa (110, 62) */}
                <line x1="0" y1="0" x2="110" y2="62" strokeOpacity="0.55" />
                <line x1="220" y1="0" x2="110" y2="62" strokeOpacity="0.55" />
                <line x1="0" y1="130" x2="110" y2="62" strokeOpacity="0.55" />
                <line x1="220" y1="130" x2="110" y2="62" strokeOpacity="0.55" />
                <rect x="86" y="42" width="48" height="44" fill="#d8d1c4" />
                {/* Hàng cột vòm trái */}
                <path d="M18 119 V24 Q34 14 44 30 V102" fill="#e6dfd2" />
                <path d="M48 100 V34 Q60 28 66 40 V88" fill="#ddd5c7" />
                <path d="M69 86 V42 Q76 38 80 46 V78" fill="#d4cbbd" />
                {/* Hàng cột phải */}
                <path d="M202 119 V24 Q186 14 176 30 V102" fill="#d8d0c1" />
                <path d="M172 100 V34 Q160 28 154 40 V88" fill="#cfc6b7" />
                <path d="M151 86 V42 Q144 38 140 46 V78" fill="#c7beae" />
                {/* Đường gạch sàn */}
                <line x1="28" y1="130" x2="94" y2="86" strokeOpacity="0.35" />
                <line x1="68" y1="130" x2="102" y2="86" strokeOpacity="0.35" />
                <line x1="152" y1="130" x2="118" y2="86" strokeOpacity="0.35" />
                <line x1="192" y1="130" x2="126" y2="86" strokeOpacity="0.35" />
                <line x1="18" y1="112" x2="202" y2="112" strokeOpacity="0.35" />
                <line x1="48" y1="98" x2="172" y2="98" strokeOpacity="0.35" />
                {/* Đường chân trời */}
                <line x1="0" y1="62" x2="220" y2="62" strokeDasharray="3 3" strokeOpacity="0.38" />
            </g>
        </svg>
    );
}

export function PortraitStudyRow() {
    const portraits = [
        { hair: "M24 38 C24 14 76 14 76 42 C78 60 80 78 72 90 C68 78 66 56 64 46 C58 34 38 36 33 50 C30 62 30 78 24 88 C18 76 20 52 24 38 Z", shade: "rgba(92,82,70,0.22)" },
        { hair: "M28 36 C28 16 74 16 74 36 C74 42 70 46 68 44 C64 30 38 30 34 45 C30 46 28 42 28 36 Z", shade: "rgba(86,78,68,0.28)" },
        { hair: "M27 38 C27 18 72 16 74 38 C76 48 69 52 66 44 C62 32 42 30 35 44 C31 50 26 46 27 38 Z", shade: "rgba(88,80,68,0.25)" },
    ];

    return (
        <div className="grid grid-cols-3 gap-2">
            {portraits.map((p, idx) => (
                <div
                    key={idx}
                    className="relative aspect-[4/4.2] overflow-hidden rounded-[2px] border border-[#b5aa98]/60 bg-[#eae3d6] shadow-inner"
                >
                    <svg viewBox="0 0 100 108" className="h-full w-full" fill="none">
                        <rect width="100" height="108" fill="#ece5d8" />
                        {/* Nền gạch chì */}
                        <path d="M8 18 L24 6 M8 32 L32 8 M74 14 L92 32 M78 6 L94 22" stroke="#9e9485" strokeWidth="0.6" strokeOpacity="0.4" />
                        {/* Cổ & vai */}
                        <path d="M38 78 L34 108 H66 L62 78 Z" fill="#dcd4c6" stroke="#484037" strokeWidth="0.9" />
                        {/* Khuôn mặt */}
                        <path
                            d="M32 40 C32 28 68 28 68 42 C68 62 60 80 50 82 C40 80 32 62 32 40 Z"
                            fill="#f1ece2"
                            stroke="#3a332b"
                            strokeWidth="1.05"
                        />
                        {/* Khối bóng đổ nửa mặt */}
                        <path
                            d={idx === 1 ? "M50 30 C64 30 68 42 68 46 C67 64 59 80 50 82 Z" : "M32 42 C33 62 41 80 50 82 V30 C39 30 32 34 32 42 Z"}
                            fill={p.shade}
                        />
                        {/* Mắt, mũi, miệng tối giản kiểu nghiên cứu khối */}
                        <path d="M39 50 Q43 48 47 50 M53 50 Q57 48 61 50" stroke="#332d26" strokeWidth="1.1" strokeLinecap="round" />
                        <circle cx="43" cy="52.5" r="1.4" fill="#332d26" />
                        <circle cx="57" cy="52.5" r="1.4" fill="#332d26" />
                        <path d="M50 51 V64 L47 65 M44 71 Q50 74 56 71" stroke="#3f372e" strokeWidth="1" strokeLinecap="round" />
                        {/* Tóc */}
                        <path d={p.hair} fill="#7d7468" fillOpacity="0.58" stroke="#3a332b" strokeWidth="0.95" />
                    </svg>
                </div>
            ))}
        </div>
    );
}

export function UrbanSketch() {
    return (
        <svg viewBox="0 0 360 185" className="w-full h-full" fill="none">
            <rect width="360" height="185" fill="#f3eee5" />
            <rect width="360" height="118" fill="#dbe2e1" fillOpacity="0.52" />
            {/* Nhà phố kiến trúc thuộc địa */}
            <g stroke="#3c352d" strokeWidth="1.05" strokeLinejoin="round">
                <rect x="26" y="64" width="92" height="90" fill="#e6cfa9" fillOpacity="0.72" />
                <rect x="118" y="42" width="106" height="112" fill="#e7ded0" />
                <rect x="224" y="72" width="110" height="82" fill="#d9cab2" fillOpacity="0.78" />
                {/* Mái ngói */}
                <polygon points="18,64 72,38 126,64" fill="#b77f5b" fillOpacity="0.65" />
                <polygon points="112,42 171,18 230,42" fill="#a87050" fillOpacity="0.62" />
                {/* Cửa vòm & ban công */}
                <path d="M44 108 V86 Q56 74 68 86 V108 Z M82 108 V86 Q94 74 106 86 V108 Z" fill="#6f7c78" fillOpacity="0.55" />
                <path d="M134 86 V64 Q146 52 158 64 V86 Z M178 86 V64 Q190 52 202 64 V86 Z" fill="#6a7578" fillOpacity="0.58" />
                <rect x="128" y="92" width="86" height="12" fill="#b8afa0" />
                <path d="M136 154 V120 Q171 106 206 120 V154 Z" fill="#6c5e50" fillOpacity="0.5" />
                {/* Vỉa hè & cây */}
                <line x1="0" y1="154" x2="360" y2="154" />
                <line x1="118" y1="154" x2="24" y2="185" strokeOpacity="0.45" />
                <line x1="224" y1="154" x2="332" y2="185" strokeOpacity="0.45" />
                <path d="M276 154 C266 112 316 94 334 118 C346 108 358 122 350 154 Z" fill="#90a07d" fillOpacity="0.65" />
            </g>
        </svg>
    );
}

export function ProjectVisual({
    preset,
    image,
    title,
    fit = "cover",
}: {
    preset?: SketchPreset;
    image?: string;
    title: string;
    fit?: "cover" | "contain";
}) {
    const [failedSrc, setFailedSrc] = useState<string | null>(null);

    if (image) {
        if (failedSrc === image) {
            return (
                <div className="flex h-full min-h-[120px] w-full flex-col items-center justify-center rounded-[2px] border border-dashed border-[#b6a78f] bg-[#efe9dc] px-4 py-6 text-center text-[#6b5e4c]">
                    <p className="text-xs font-medium text-[#4a4033]">
                        Không tải được ảnh tác phẩm
                    </p>
                    <p className="mt-1 line-clamp-2 text-[11px] text-[#7a6b56]">{title}</p>
                </div>
            );
        }

        if (fit === "contain") {
            return (
                <img
                    src={image}
                    alt={title}
                    decoding="async"
                    onError={() => setFailedSrc(image)}
                    className="h-auto max-h-[56vh] w-auto max-w-full rounded-[2px] object-contain shadow-sm"
                />
            );
        }
        return (
            <img
                src={image}
                alt={title}
                decoding="async"
                onError={() => setFailedSrc(image)}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
        );
    }

    switch (preset) {
        case "bust-study":
            return (
                <div className="grid h-full w-full grid-cols-2 items-center gap-1 bg-[#efe9dc] p-2">
                    <BustSketch variant={1} />
                    <BustSketch variant={2} />
                </div>
            );
        case "perspective":
            return <PerspectiveCorridorSketch />;
        case "urban-sketch":
            return <UrbanSketch />;
        case "museum-featured":
        default:
            return (
                <div className="flex h-full w-full flex-col gap-2">
                    <div className="h-[58%] overflow-hidden rounded-[2px] border border-[#b8ad99]/55">
                        <MuseumSketch />
                    </div>
                    <div className="flex-1">
                        <PortraitStudyRow />
                    </div>
                </div>
            );
    }
}