import { useEffect, useRef, useState, type FormEvent, type MouseEvent, type ReactNode, type TouchEvent } from "react";
import { ArrowUpRight, Check, ChevronLeft, ChevronRight, Copy, Download, Loader2, Plus, Send } from "lucide-react";
import {
    profile,
    teachingSkills,
    timeline,
    type ProjectItem,
} from "../data/portfolioData";
import { ProjectVisual } from "./ArchitecturalSketches";

export interface BookSpread {
    label: string;
    left?: ReactNode;
    right: ReactNode;
    isCover?: boolean;
}

interface BookPortfolioProps {
    projects: ProjectItem[];
    currentSpread: number;
    targetSpread: number | null;
    flipDir: "forward" | "backward" | null;
    onFlipTo: (nextSpread: number, immediate?: boolean) => void;
    onFlipEnd?: () => void;
    onOpenProject: (project: ProjectItem) => void;
    onOpenAddModal: () => void;
}

function isInteractiveElement(target: EventTarget | null) {
    if (!(target instanceof Element)) return false;
    return Boolean(target.closest("a, button, input, textarea, select, [data-no-flip]"));
}

function ContactPage({ pageNumber, totalPages }: { pageNumber: number; totalPages: number }) {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
    const [feedback, setFeedback] = useState("");
    const [copied, setCopied] = useState(false);
    const resetTimerRef = useRef<number | null>(null);

    useEffect(() => {
        return () => {
            if (resetTimerRef.current) window.clearTimeout(resetTimerRef.current);
        };
    }, []);

    const handleFieldChange = (setter: (value: string) => void) => (value: string) => {
        if (status !== "idle" || feedback) {
            setStatus("idle");
            setFeedback("");
            if (resetTimerRef.current) {
                window.clearTimeout(resetTimerRef.current);
                resetTimerRef.current = null;
            }
        }
        setter(value);
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        if (status === "submitting") return;

        const trimmedName = name.trim();
        const trimmedEmail = email.trim();
        const trimmedMessage = message.trim();
        if (!trimmedName || !trimmedEmail || !trimmedMessage) return;

        setStatus("submitting");
        setFeedback("");

        const contactEndpoint =
            import.meta.env.VITE_CONTACT_ENDPOINT ||
            `https://formsubmit.co/ajax/${encodeURIComponent(profile.email)}`;

        try {
            const res = await fetch(contactEndpoint, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                },
                body: JSON.stringify({
                    name: trimmedName,
                    email: trimmedEmail,
                    message: trimmedMessage,
                    _subject: `[Portfolio] Liên hệ từ ${trimmedName}`,
                    _replyto: trimmedEmail,
                    _template: "table",
                    _captcha: "false",
                }),
            });

            const data = (await res.json().catch(() => null)) as {
                success?: boolean | string;
                message?: string;
            } | null;

            const isSuccess = res.ok && (data?.success === true || data?.success === "true");

            if (isSuccess) {
                setStatus("success");
                setName("");
                setEmail("");
                setMessage("");
                if (resetTimerRef.current) window.clearTimeout(resetTimerRef.current);
                resetTimerRef.current = window.setTimeout(() => {
                    setStatus("idle");
                    resetTimerRef.current = null;
                }, 5000);
            } else {
                setStatus("error");
                if (data?.message && /activat/i.test(data.message)) {
                    setFeedback(
                        "Vui lòng kiểm tra Gmail (cả mục Spam) và bấm 'Activate Form' để kích hoạt gửi thư lần đầu."
                    );
                } else {
                    setFeedback("Không thể gửi lúc này. Vui lòng thử lại hoặc copy email ở trên.");
                }
            }
        } catch {
            setStatus("error");
            setFeedback("Không thể gửi lúc này. Vui lòng thử lại hoặc copy email ở trên.");
        }
    };

    const handleCopyEmail = async () => {
        try {
            await navigator.clipboard.writeText(profile.email);
            setCopied(true);
            setTimeout(() => setCopied(false), 1800);
        } catch {
            // Bỏ qua nếu không hỗ trợ clipboard
        }
    };

    return (
        <div className="flex h-full min-h-0 flex-col justify-between text-[#231e19]">
            <div className="custom-scroll min-h-0 flex-1 overflow-y-auto pr-1">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#7a6b56] sm:text-[11px]">
                    {String(pageNumber).padStart(2, "0")} / LIÊN HỆ
                </p>
                <h3 className="mt-1.5 font-serif text-xl font-bold text-[#1e1a15] sm:text-2xl">
                    Trao đổi hợp tác
                </h3>
                <p className="mt-1 text-[11px] leading-relaxed text-[#5c5245] sm:text-xs">
                    Rất mong có cơ hội trao đổi về cơ hội học tập, công việc hoặc hợp tác sáng tạo mỹ thuật &amp; kiến trúc.
                </p>

                <div className="mt-3 space-y-1.5 rounded border border-[#c8bca7] bg-[#f7f2e8]/80 px-2.5 py-2 text-[11px]">
                    <div className="flex items-center justify-between gap-2">
                        <span className="truncate font-medium text-[#3b3329]">{profile.email}</span>
                        <button
                            type="button"
                            onClick={handleCopyEmail}
                            className="flex shrink-0 items-center gap-1 rounded border border-[#bfb29c] px-2 py-0.5 text-[10px] hover:bg-[#e7decb]"
                        >
                            {copied ? <Check className="h-3 w-3 text-emerald-700" /> : <Copy className="h-3 w-3" />}
                            {copied ? "Đã copy" : "Copy"}
                        </button>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 border-t border-[#d8cebc]/70 pt-1 text-[10.5px] text-[#564b3e]">
                        <span>SĐT: {profile.phone}</span>
                        <span>{profile.location}</span>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="mt-3 space-y-2 text-[11px] sm:text-xs">
                    <input
                        required
                        name="name"
                        disabled={status === "submitting"}
                        value={name}
                        onChange={(e) => handleFieldChange(setName)(e.target.value)}
                        placeholder="Tên anh/chị hoặc đơn vị liên hệ"
                        className="w-full rounded border border-[#cabfa9] bg-[#faf6ee] px-2.5 py-1.5 outline-none focus:border-[#8c6b42] disabled:opacity-60"
                    />
                    <input
                        required
                        name="email"
                        type="email"
                        disabled={status === "submitting"}
                        value={email}
                        onChange={(e) => handleFieldChange(setEmail)(e.target.value)}
                        placeholder="Email liên hệ"
                        className="w-full rounded border border-[#cabfa9] bg-[#faf6ee] px-2.5 py-1.5 outline-none focus:border-[#8c6b42] disabled:opacity-60"
                    />
                    <textarea
                        required
                        name="message"
                        rows={2}
                        disabled={status === "submitting"}
                        value={message}
                        onChange={(e) => handleFieldChange(setMessage)(e.target.value)}
                        placeholder="Nội dung trao đổi hoặc lời nhắn..."
                        className="w-full resize-none rounded border border-[#cabfa9] bg-[#faf6ee] px-2.5 py-1.5 outline-none focus:border-[#8c6b42] disabled:opacity-60"
                    />
                    <button
                        type="submit"
                        disabled={status === "submitting"}
                        className="flex w-full items-center justify-center gap-1.5 rounded bg-[#231d17] py-2 text-[11px] font-medium text-[#f5efe6] transition hover:bg-[#3d3126] disabled:cursor-not-allowed disabled:opacity-75 sm:text-xs"
                    >
                        {status === "submitting" ? (
                            <>
                                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                                Đang gửi...
                            </>
                        ) : status === "success" ? (
                            <>
                                <Check className="h-3.5 w-3.5" />
                                Đã gửi lời nhắn thành công!
                            </>
                        ) : (
                            <>
                                <Send className="h-3.5 w-3.5" />
                                Gửi lời nhắn
                            </>
                        )}
                    </button>
                    {feedback && (
                        <p className="text-[10px] leading-snug text-[#8f2d1e]">{feedback}</p>
                    )}
                </form>
            </div>

            <div className="mt-2 flex shrink-0 items-center justify-between gap-2 border-t border-[#c7bca7]/80 pt-2.5">
                <a
                    href={profile.cvUrl}
                    download
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#8e7f69] bg-[#efe8da] px-3 py-1 text-[11px] font-medium text-[#221c16] transition hover:bg-[#e1d7c3]"
                >
                    <Download className="h-3 w-3" />
                    Tải CV (PDF)
                </a>
                <span className="text-[11px] text-[#6d6253]">
                    Trang {pageNumber} / {totalPages}
                </span>
            </div>
        </div>
    );
}

const INTRO_IMAGES = [
    "/images/1797861871854_3046532503277055417_3046532503277055417_b560f4f8509292ac1461c5f4e099bb02.jpg",
    "/images/1797861871966_3046532503277055417_3046532503277055417_55d44d4fb3a448bcfefc2f73a9837d3f.jpg",
];

type MobileFlipState = {
    fromSpread: number;
    fromSide: "left" | "right";
    toSpread: number;
    toSide: "left" | "right";
    dir: "forward" | "backward";
};

export function BookPortfolio({
    projects,
    currentSpread,
    targetSpread,
    flipDir,
    onFlipTo,
    onFlipEnd,
    onOpenProject,
    onOpenAddModal,
}: BookPortfolioProps) {
    const wrapperRef = useRef<HTMLDivElement>(null);
    const touchStartRef = useRef<{ x: number; y: number } | null>(null);
    const [isMobile, setIsMobile] = useState(
        () => typeof window !== "undefined" && window.matchMedia("(max-width: 767px)").matches
    );
    const [mobileFocus, setMobileFocus] = useState<{ spread: number; side: "left" | "right" }>({
        spread: currentSpread,
        side: "right",
    });
    const [mobileFlip, setMobileFlip] = useState<MobileFlipState | null>(null);
    const mobileFlipRef = useRef<MobileFlipState | null>(null);
    const mobileFlipTimerRef = useRef<number | null>(null);

    const isFlippingState = flipDir !== null && targetSpread !== null;
    const isFlippingRef = useRef(isFlippingState);

    useEffect(() => {
        isFlippingRef.current = isFlippingState;
    }, [isFlippingState]);

    useEffect(() => {
        return () => {
            if (mobileFlipTimerRef.current) {
                window.clearTimeout(mobileFlipTimerRef.current);
            }
        };
    }, []);

    useEffect(() => {
        const mq = window.matchMedia("(max-width: 767px)");
        const handleChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
        mq.addEventListener("change", handleChange);
        return () => mq.removeEventListener("change", handleChange);
    }, []);

    // Preload trước ảnh tác phẩm & ảnh giới thiệu để không bị khựng khi lật trang
    useEffect(() => {
        const urls = new Set<string>(INTRO_IMAGES);
        for (const p of projects) {
            if (p.image) urls.add(p.image);
        }
        urls.forEach((src) => {
            const img = new Image();
            img.decoding = "async";
            img.src = src;
        });
    }, [projects]);

    // Hiệu ứng nghiêng nhẹ theo con trỏ chuột (chỉ bật khi chuột di chuyển & không bật giảm chuyển động)
    useEffect(() => {
        const isFinePointer = window.matchMedia("(pointer: fine)").matches;
        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (!isFinePointer || reducedMotion) return;

        let rx = 0;
        let ry = 0;
        let trx = 0;
        let tryY = 0;
        let raf: number | null = null;

        const animate = () => {
            if (isFlippingRef.current) {
                raf = null;
                return;
            }
            rx += (trx - rx) * 0.1;
            ry += (tryY - ry) * 0.1;
            if (wrapperRef.current) {
                wrapperRef.current.style.setProperty("--tilt-x", `${rx.toFixed(2)}deg`);
                wrapperRef.current.style.setProperty("--tilt-y", `${ry.toFixed(2)}deg`);
            }
            if (Math.abs(trx - rx) > 0.01 || Math.abs(tryY - ry) > 0.01) {
                raf = requestAnimationFrame(animate);
            } else {
                raf = null;
            }
        };

        const handleMove = (e: globalThis.MouseEvent) => {
            if (isFlippingRef.current) return;
            const nx = e.clientX / window.innerWidth - 0.5;
            const ny = e.clientY / window.innerHeight - 0.5;
            tryY = nx * 4.2;
            trx = -ny * 3.2;
            if (raf === null) {
                raf = requestAnimationFrame(animate);
            }
        };

        window.addEventListener("mousemove", handleMove, { passive: true });
        return () => {
            window.removeEventListener("mousemove", handleMove);
            if (raf !== null) cancelAnimationFrame(raf);
        };
    }, []);

    // Tự động chia trang từ mảng projects
    const featured = projects[0];
    const restProjects = projects.slice(1);
    const projectPairs: [ProjectItem, ProjectItem | null][] = [];
    for (let i = 0; i < restProjects.length; i += 2) {
        projectPairs.push([restProjects[i], restProjects[i + 1] ?? null]);
    }

    // Tổng số trang bên trong = 2 (Giới thiệu + Nổi bật) + 2 * số cặp dự án còn lại + 2 (Kinh nghiệm + Liên hệ)
    const totalPages = 2 + projectPairs.length * 2 + 2;

    const renderProjectPage = (item: ProjectItem, pageNumber: number) => (
        <div className="group flex h-full flex-col justify-between text-[#241f19]">
            <div className="flex min-h-0 flex-1 flex-col">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#7a6b56] sm:text-[11px]">
                    {String(pageNumber).padStart(2, "0")} / {item.category.toUpperCase()}
                </p>

                <div className="mt-2.5 min-h-0 flex-1 overflow-hidden rounded-[2px] border border-[#bdb19e]/60 bg-[#f0eae0] p-1.5 shadow-inner">
                    <ProjectVisual preset={item.sketchPreset} image={item.image} title={item.title} />
                </div>

                <h3 className="mt-2.5 line-clamp-2 font-serif text-[14px] font-semibold leading-snug text-[#1f1a15] sm:text-[16px]">
                    {item.title} ({item.year})
                </h3>

                <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {item.tags.slice(0, 3).map((tag, idx) => (
                        <span
                            key={idx}
                            className="rounded-full border border-[#bfb39f] bg-[#efe8db]/85 px-2.5 py-0.5 text-[10px] font-medium text-[#4a4033]"
                        >
                            {tag}
                        </span>
                    ))}
                </div>

                {pageNumber !== 2 && (
                    <p className="mt-1.5 line-clamp-2 text-[11px] leading-relaxed text-[#5e5446]">
                        {item.description}
                    </p>
                )}
            </div>

            <div className="mt-2.5 flex items-center justify-between pt-1">
                <button
                    type="button"
                    onClick={() => onOpenProject(item)}
                    className="inline-flex items-center gap-1 rounded-full border border-[#a99b86] bg-[#f4eee2] px-3 py-1 text-[11px] font-medium text-[#2c251d] transition hover:bg-[#e7decb]"
                >
                    Xem chi tiết
                    <ArrowUpRight className="h-3 w-3" />
                </button>
                <span className="text-[11px] text-[#6d6253]">
                    Trang {pageNumber} / {totalPages}
                </span>
            </div>
        </div>
    );

    const spreads: BookSpread[] = [
        // Spread 0: Bìa sách đóng
        {
            label: "Bìa",
            isCover: true,
            right: (
                <div className="flex h-full flex-col justify-between p-7 text-[#f5efe4] sm:p-10">
                    <div className="flex items-center justify-between border-b border-[#d8be8a]/30 pb-3">
                        <span className="text-[10px] uppercase tracking-[0.26em] text-[#e0c998]">
                            Monograph &amp; Sketchbook
                        </span>
                        <span className="text-[10px] tracking-[0.18em] text-[#cbb689]">2026</span>
                    </div>

                    <div>
                        <p className="text-[11px] uppercase tracking-[0.22em] text-[#c7b89c]">
                            Kiến trúc &amp; Giảng dạy Mỹ thuật
                        </p>
                        <h1 className="mt-3 font-serif text-3xl font-bold leading-tight tracking-wide text-[#f7f1e6] sm:text-4xl">
                            {profile.name}
                        </h1>
                        <p className="mt-2.5 text-sm text-[#cfc4b2]">{profile.role}</p>
                        <div className="mt-5 h-[1px] w-16 bg-[#d8be8a]/65" />
                    </div>

                    <div className="flex items-center justify-between border-t border-[#d8be8a]/25 pt-4 text-xs text-[#e0c998]">
                        <span>Bấm vào bìa để mở sách</span>
                        <span className="text-base">→</span>
                    </div>
                </div>
            ),
        },

        // Spread 1: Giới thiệu & Đồ án nổi bật (mô phỏng trực tiếp ảnh mẫu)
        {
            label: "01",
            left: (
                <div className="flex h-full flex-col justify-between gap-2.5 text-[#231e19]">
                    <div className="shrink-0">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#7a6b56] sm:text-[11px]">
                            01 / GIỚI THIỆU &amp; TRIẾT LÝ
                        </p>
                        <h2 className="mt-2 font-serif text-2xl font-bold tracking-[0.02em] text-[#1c1814] sm:text-[29px] sm:leading-[1.1]">
                            {profile.name}
                        </h2>
                        <p className="mt-1 text-xs font-medium text-[#4f463a] sm:text-[13px]">
                            {profile.role}
                        </p>
                    </div>

                    {/* Bộ đôi ảnh thật: chân dung tác giả & kiến trúc Nhật Bản */}
                    <div className="grid min-h-0 flex-1 grid-cols-2 gap-2.5">
                        <div className="h-full overflow-hidden rounded-[2px] border border-[#bdb19e]/65 bg-[#efe9dd] p-1 shadow-inner">
                            <img
                                src={INTRO_IMAGES[0]}
                                alt="Võ Nhật Tân bên hồ núi xanh"
                                decoding="async"
                                className="h-full w-full object-cover object-bottom"
                            />
                        </div>
                        <div className="h-full overflow-hidden rounded-[2px] border border-[#bdb19e]/65 bg-[#efe9dd] p-1 shadow-inner">
                            <img
                                src={INTRO_IMAGES[1]}
                                alt="Chi tiết kiến trúc mái gỗ truyền thống Nhật Bản"
                                decoding="async"
                                className="h-full w-full object-cover object-center"
                            />
                        </div>
                    </div>

                    <div className="shrink-0 space-y-1.5">
                        <p className="text-[11px] leading-relaxed text-[#433b30] sm:text-[12.5px]">
                            {profile.tagline}
                        </p>
                        <div className="flex justify-end">
                            <span className="text-[11px] text-[#6d6253]">
                                Trang 1 / {totalPages}
                            </span>
                        </div>
                    </div>
                </div>
            ),
            right: featured ? renderProjectPage(featured, 2) : <div />,
        },

        // Các spread dự án tự động sinh thêm
        ...projectPairs.map(([leftProj, rightProj], pairIdx) => {
            const leftPageNum = 3 + pairIdx * 2;
            const rightPageNum = leftPageNum + 1;
            return {
                label: String(pairIdx + 2).padStart(2, "0"),
                left: renderProjectPage(leftProj, leftPageNum),
                right: rightProj ? (
                    renderProjectPage(rightProj, rightPageNum)
                ) : (
                    <div className="flex h-full flex-col items-center justify-center rounded border border-dashed border-[#b6a78f] bg-[#efe9dc]/55 p-6 text-center text-[#4f4437]">
                        <p className="text-[11px] uppercase tracking-[0.2em] text-[#7f6e58]">
                            Trang trống chờ tác phẩm mới
                        </p>
                        <h3 className="mt-2 font-serif text-xl font-semibold">
                            Bổ sung dự án tiếp theo
                        </h3>
                        <p className="mt-2 max-w-[240px] text-xs leading-relaxed text-[#6b5e4c]">
                            Thêm đồ án kiến trúc, bài mẫu hình họa hoặc giáo án mới trực tiếp tại đây — sách sẽ tự cập nhật mục lục.
                        </p>
                        <button
                            type="button"
                            onClick={onOpenAddModal}
                            className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#241d16] px-4 py-2 text-xs font-medium text-[#f5efe6] transition hover:bg-[#3f3225]"
                        >
                            <Plus className="h-3.5 w-3.5" />
                            Thêm dự án mới
                        </button>
                    </div>
                ),
            };
        }),

        // Spread cuối: Học vấn / Kinh nghiệm & Liên hệ / Tải CV
        {
            label: String(projectPairs.length + 2).padStart(2, "0"),
            left: (
                <div className="flex h-full min-h-0 flex-col justify-between text-[#231e19]">
                    <div className="custom-scroll min-h-0 flex-1 overflow-y-auto pr-1">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#7a6b56] sm:text-[11px]">
                            {String(totalPages - 1).padStart(2, "0")} / HỌC VẤN &amp; KINH NGHIỆM
                        </p>
                        <h3 className="mt-1.5 font-serif text-xl font-bold text-[#1e1a15] sm:text-2xl">
                            Con đường học vấn
                        </h3>

                        <div className="mt-4 space-y-3 border-l-2 border-[#a88d63]/60 pl-3.5">
                            {timeline.map((item, idx) => (
                                <div key={idx} className="relative">
                                    <span className="absolute -left-[19px] top-1.5 h-2 w-2 rounded-full bg-[#8c6e42]" />
                                    <p className="text-[10px] font-semibold tracking-wider text-[#82643a]">
                                        {item.year}
                                    </p>
                                    <p className="text-xs font-semibold text-[#1f1a14] sm:text-[13px]">
                                        {item.title}
                                    </p>
                                    <p className="text-[11px] font-medium text-[#5e5344]">{item.place}</p>
                                    <p className="mt-0.5 text-[10.5px] leading-snug text-[#6b6051]">
                                        {item.detail}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="mt-3 shrink-0 border-t border-[#c7bca7]/80 pt-2.5">
                        <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#746652]">
                            Kỹ năng &amp; Năng lực
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                            {teachingSkills.map((skill, idx) => (
                                <span
                                    key={idx}
                                    className="rounded-full border border-[#bfb29d] bg-[#efe8db]/80 px-2 py-0.5 text-[10px] text-[#3d352a]"
                                >
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            ),
            right: <ContactPage pageNumber={totalPages} totalPages={totalPages} />,
        },
    ];

    const safeCurrent = Math.min(currentSpread, spreads.length - 1);
    const safeTarget = targetSpread !== null ? Math.min(targetSpread, spreads.length - 1) : null;

    const isFlipping = flipDir !== null && safeTarget !== null;
    const activeIsClosed = isFlipping ? safeTarget === 0 : safeCurrent === 0;

    // Nội dung underlay & lá trang đang lật
    const staticLeft =
        isFlipping && flipDir === "backward"
            ? spreads[safeTarget].left
            : spreads[safeCurrent].left;

    const staticRight =
        isFlipping && flipDir === "forward"
            ? spreads[safeTarget].right
            : spreads[safeCurrent].right;

    const isStaticRightCover =
        isFlipping && flipDir === "forward"
            ? Boolean(spreads[safeTarget].isCover)
            : Boolean(spreads[safeCurrent].isCover);

    const isOpeningFromCover = isFlipping && safeCurrent === 0 && flipDir === "forward";
    const showOpenChrome = !activeIsClosed && !isOpeningFromCover;

    const canFlipLeft = !isFlipping && safeCurrent > 0;
    const canFlipRight = !isFlipping && (safeCurrent === 0 || safeCurrent < spreads.length - 1);

    const handleLeftClick = (e: MouseEvent<HTMLDivElement>) => {
        if (!canFlipLeft || isInteractiveElement(e.target)) return;
        onFlipTo(safeCurrent - 1);
    };

    const handleRightClick = (e: MouseEvent<HTMLDivElement>) => {
        if (!canFlipRight || isInteractiveElement(e.target)) return;
        onFlipTo(safeCurrent === 0 ? 1 : safeCurrent + 1);
    };

    const currentSpreadObj = spreads[safeCurrent];
    const activeMobileSide: "left" | "right" = currentSpreadObj.isCover
        ? "right"
        : mobileFocus.spread === safeCurrent
          ? mobileFocus.side
          : currentSpreadObj.left
            ? "left"
            : "right";

    const canMobilePrev =
        safeCurrent > 0 || (activeMobileSide === "right" && Boolean(currentSpreadObj.left));
    const canMobileNext =
        activeMobileSide === "left" || safeCurrent < spreads.length - 1;

    const completeMobileFlip = () => {
        const pending = mobileFlipRef.current;
        if (!pending) return;
        mobileFlipRef.current = null;
        if (mobileFlipTimerRef.current) {
            window.clearTimeout(mobileFlipTimerRef.current);
            mobileFlipTimerRef.current = null;
        }
        setMobileFlip(null);
        setMobileFocus({ spread: pending.toSpread, side: pending.toSide });
        if (pending.toSpread !== safeCurrent) {
            onFlipTo(pending.toSpread, true);
        }
    };

    const startMobileFlip = (
        toSpread: number,
        toSide: "left" | "right",
        dir: "forward" | "backward"
    ) => {
        if (mobileFlipRef.current || isFlipping) return;
        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (reducedMotion) {
            setMobileFocus({ spread: toSpread, side: toSide });
            if (toSpread !== safeCurrent) onFlipTo(toSpread, true);
            return;
        }
        const nextFlip: MobileFlipState = {
            fromSpread: safeCurrent,
            fromSide: activeMobileSide,
            toSpread,
            toSide,
            dir,
        };
        mobileFlipRef.current = nextFlip;
        setMobileFlip(nextFlip);
        if (mobileFlipTimerRef.current) window.clearTimeout(mobileFlipTimerRef.current);
        mobileFlipTimerRef.current = window.setTimeout(completeMobileFlip, 600);
    };

    const goMobileNext = () => {
        if (mobileFlip || isFlipping) return;
        if (activeMobileSide === "left") {
            startMobileFlip(safeCurrent, "right", "forward");
            return;
        }
        if (safeCurrent < spreads.length - 1) {
            const next = safeCurrent + 1;
            startMobileFlip(next, spreads[next].left ? "left" : "right", "forward");
        }
    };

    const goMobilePrev = () => {
        if (mobileFlip || isFlipping) return;
        if (activeMobileSide === "right" && currentSpreadObj.left) {
            startMobileFlip(safeCurrent, "left", "backward");
            return;
        }
        if (safeCurrent > 0) {
            const prev = safeCurrent - 1;
            startMobileFlip(prev, "right", "backward");
        }
    };

    const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
        if (e.target instanceof Element && e.target.closest("input, textarea, select")) {
            touchStartRef.current = null;
            return;
        }
        const touch = e.touches[0];
        if (touch) {
            touchStartRef.current = { x: touch.clientX, y: touch.clientY };
        }
    };

    const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
        const start = touchStartRef.current;
        touchStartRef.current = null;
        if (!start) return;
        const touch = e.changedTouches[0];
        if (!touch) return;
        const dx = touch.clientX - start.x;
        const dy = touch.clientY - start.y;
        if (Math.abs(dx) < 48 || Math.abs(dx) <= Math.abs(dy) * 1.3) return;

        if (dx < 0) {
            if (isMobile) goMobileNext();
            else if (!isFlipping) onFlipTo(safeCurrent + 1);
        } else {
            if (isMobile) goMobilePrev();
            else if (!isFlipping) onFlipTo(safeCurrent - 1);
        }
    };

    if (isMobile) {
        // Hỗ trợ cả lật trang nội bộ mobile lẫn nhảy trang từ Header / Footer
        const externalFlip: MobileFlipState | null =
            !mobileFlip && isFlipping && safeTarget !== null && flipDir !== null
                ? {
                      fromSpread: safeCurrent,
                      fromSide: activeMobileSide,
                      toSpread: safeTarget,
                      toSide: spreads[safeTarget].isCover
                          ? "right"
                          : spreads[safeTarget].left
                            ? "left"
                            : "right",
                      dir: flipDir,
                  }
                : null;
        const activeFlip = mobileFlip ?? externalFlip;
        const isMobileAnimating = activeFlip !== null;

        const finishActiveFlip = () => {
            if (mobileFlip) completeMobileFlip();
            else onFlipEnd?.();
        };

        const renderMobileSurface = (spreadIdx: number, side: "left" | "right") => {
            const sp = spreads[spreadIdx];
            const isCover = Boolean(sp.isCover);
            const content = side === "left" && sp.left ? sp.left : sp.right;
            return { isCover, content };
        };

        const underlayTarget = activeFlip
            ? activeFlip.dir === "forward"
                ? { spread: activeFlip.toSpread, side: activeFlip.toSide }
                : { spread: activeFlip.fromSpread, side: activeFlip.fromSide }
            : { spread: safeCurrent, side: activeMobileSide };
        const underlay = renderMobileSurface(underlayTarget.spread, underlayTarget.side);

        const turningTarget = activeFlip
            ? activeFlip.dir === "forward"
                ? { spread: activeFlip.fromSpread, side: activeFlip.fromSide }
                : { spread: activeFlip.toSpread, side: activeFlip.toSide }
            : null;
        const turning = turningTarget
            ? renderMobileSurface(turningTarget.spread, turningTarget.side)
            : null;

        const isCoverPage = Boolean(currentSpreadObj.isCover);

        return (
            <div
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
                className="relative z-10 flex w-full flex-col items-center justify-center gap-3 px-4"
            >
                <div className="book-stage-perspective relative flex items-center justify-center">
                    <div className="preserve-3d relative h-[min(72dvh,600px)] w-[min(92vw,420px)]">
                        {/* Bóng đổ & độ dày xấp giấy mép phải */}
                        <div
                            style={{ transform: "translateZ(-2px)" }}
                            className="pointer-events-none absolute -bottom-3 -left-1 -right-1 top-2 rounded-[10px] bg-black/45 blur-lg"
                        />
                        <div
                            style={{ transform: "translateZ(-2px)" }}
                            className={`page-stack-right pointer-events-none absolute bottom-1 right-[-5px] top-1 w-2 rounded-r-[4px] transition-opacity duration-300 ${
                                underlay.isCover ? "opacity-0" : "opacity-100"
                            }`}
                        />

                        {/* Trang nền bên dưới */}
                        <div
                            onClick={(e) => {
                                if (isMobileAnimating || isInteractiveElement(e.target)) return;
                                if (isCoverPage) goMobileNext();
                            }}
                            style={{ transform: "translateZ(0px)" }}
                            className={`absolute inset-0 overflow-hidden rounded-[8px] shadow-2xl ${
                                underlay.isCover
                                    ? "book-cover-leather cursor-pointer border-l-[6px] border-[#0c130f]"
                                    : "page-right-surface paper-grain p-5"
                            }`}
                        >
                            {underlay.content}
                        </div>

                        {/* Lá trang đang lật 3D trên mobile */}
                        {activeFlip && turning && (
                            <div
                                key={`m-${activeFlip.dir}-${activeFlip.fromSpread}-${activeFlip.fromSide}-${activeFlip.toSpread}-${activeFlip.toSide}`}
                                onAnimationEnd={(e) => {
                                    if (e.target === e.currentTarget) finishActiveFlip();
                                }}
                                className={`pointer-events-none absolute inset-0 overflow-hidden rounded-[8px] shadow-2xl ${
                                    activeFlip.dir === "forward"
                                        ? "animate-mobile-flip-forward"
                                        : "animate-mobile-flip-backward"
                                } ${
                                    turning.isCover
                                        ? "book-cover-leather border-l-[6px] border-[#0c130f]"
                                        : "page-right-surface paper-grain p-5"
                                }`}
                            >
                                {turning.content}
                                <div className="flip-shadow-overlay pointer-events-none absolute inset-0 bg-[#1a120a]" />
                            </div>
                        )}
                    </div>
                </div>

                <div className="flex w-[min(92vw,420px)] items-center justify-between gap-2 text-xs">
                    <button
                        type="button"
                        onClick={goMobilePrev}
                        disabled={!canMobilePrev || isMobileAnimating}
                        className="inline-flex items-center gap-1 rounded-full border border-[#f5e7d0]/30 bg-[#2d2118]/78 px-3.5 py-1.5 text-[#f7f0e4] shadow backdrop-blur-md transition hover:bg-[#3f2f23] disabled:opacity-40"
                    >
                        <ChevronLeft className="h-3.5 w-3.5" />
                        Trang trước
                    </button>
                    <span className="text-[11px] font-medium text-[#2d2118]/85 drop-shadow-[0_1px_1px_rgba(255,248,236,0.6)]">
                        Vuốt trái / phải
                    </span>
                    <button
                        type="button"
                        onClick={goMobileNext}
                        disabled={!canMobileNext || isMobileAnimating}
                        className="inline-flex items-center gap-1 rounded-full border border-[#f5e7d0]/30 bg-[#2d2118]/78 px-3.5 py-1.5 text-[#f7f0e4] shadow backdrop-blur-md transition hover:bg-[#3f2f23] disabled:opacity-40"
                    >
                        {isCoverPage ? "Mở sách" : "Trang sau"}
                        <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="book-stage-perspective pointer-events-none relative z-10 flex w-full items-center justify-center px-4"
        >
            {/* Lớp ngoài: chỉ dịch chuyển ngang khi mở/đóng bìa */}
            <div
                style={{
                    transform: `translateX(${activeIsClosed ? "-25%" : "0%"})`,
                    transition: "transform 0.58s cubic-bezier(0.45, 0.05, 0.25, 1)",
                }}
                className="preserve-3d pointer-events-none relative aspect-[1.52/1] w-[min(86vw,1000px)] max-h-[71vh]"
            >
                {/* Lớp trong: luôn nổi trên Z=30px để không bao giờ bị mất click khi nghiêng 3D */}
                <div
                    ref={wrapperRef}
                    style={{
                        transform: "translateZ(30px) rotateX(var(--tilt-x, 0deg)) rotateY(var(--tilt-y, 0deg))",
                    }}
                    className="preserve-3d absolute inset-0"
                >
                    {/* Hai lớp bóng đổ cố định chuyển đổi bằng opacity (GPU, không re-blur khi mở bìa) */}
                    <div
                        style={{ transform: "translateZ(-4px)" }}
                        className={`pointer-events-none absolute -bottom-5 left-[51%] right-[-1.5%] top-3 rounded-lg bg-black/55 blur-xl transition-opacity duration-500 ${activeIsClosed ? "opacity-100" : "opacity-0"
                            }`}
                    />
                    <div
                        style={{ transform: "translateZ(-4px)" }}
                        className={`pointer-events-none absolute -bottom-5 -left-3 -right-3 top-3 rounded-lg bg-black/55 blur-xl transition-opacity duration-500 ${activeIsClosed ? "opacity-0" : "opacity-100"
                            }`}
                    />

                    {/* Viền bìa da xanh rêu đậm ôm quanh cuốn sách mở */}
                    <div
                        style={{ transform: "translateZ(-4px)" }}
                        className={`pointer-events-none absolute -inset-x-[1.6%] -bottom-[3.2%] -top-[1.8%] rounded-[6px] border border-[#2d3b33]/75 transition-opacity duration-500 ${activeIsClosed ? "opacity-0" : "opacity-100 book-cover-leather"
                            }`}
                    />

                    {/* Độ dày xấp giấy hai bên rìa */}
                    <div
                        style={{ transform: "translateZ(-4px)" }}
                        className={`page-stack-left pointer-events-none absolute bottom-[-0.8%] left-[-1.1%] top-[0.6%] w-[1.3%] rounded-l-[2px] transition-opacity duration-300 ${showOpenChrome ? "opacity-100" : "opacity-0"
                            }`}
                    />
                    <div
                        style={{ transform: "translateZ(-4px)" }}
                        className={`page-stack-right pointer-events-none absolute bottom-[-0.8%] right-[-1.2%] top-[0.6%] w-[1.5%] rounded-r-[2px] transition-opacity duration-500 ${activeIsClosed ? "opacity-0" : "opacity-100"
                            }`}
                    />

                    {/* Phần trang trái nền */}
                    {Boolean(staticLeft) && (
                        <div
                            onClick={handleLeftClick}
                            className={`page-left-surface paper-grain pointer-events-auto absolute bottom-0 left-0 right-1/2 top-0 overflow-hidden rounded-l-[5px] p-5 sm:p-7 ${canFlipLeft ? "cursor-pointer" : "cursor-default"
                                }`}
                        >
                            {staticLeft}
                        </div>
                    )}

                    {/* Phần trang phải nền */}
                    <div
                        onClick={handleRightClick}
                        className={`pointer-events-auto absolute bottom-0 left-1/2 right-0 top-0 overflow-hidden rounded-r-[6px] ${isStaticRightCover
                                ? "book-cover-leather border-l-[6px] border-[#0c130f]"
                                : "page-right-surface paper-grain p-5 sm:p-7"
                            } ${canFlipRight ? "cursor-pointer" : "cursor-default"}`}
                    >
                        {staticRight}
                    </div>

                    {/* Rãnh gáy sách giữa 2 trang */}
                    {showOpenChrome && (
                        <div
                            className="pointer-events-none absolute bottom-0 left-1/2 top-0 w-8 -translate-x-1/2"
                            style={{
                                transform: "translateZ(1px)",
                                background:
                                    "linear-gradient(90deg, transparent 0%, rgba(28,19,10,0.28) 46%, rgba(16,10,5,0.44) 50%, rgba(28,19,10,0.24) 54%, transparent 100%)",
                            }}
                        />
                    )}

                    {/* Lá trang đang lật 3D (tiến) */}
                    {isFlipping && flipDir === "forward" && (
                        <div
                            key={`forward-${safeCurrent}-${safeTarget}`}
                            onAnimationEnd={(e) => {
                                if (e.target === e.currentTarget) onFlipEnd?.();
                            }}
                            className="preserve-3d animate-flip-forward pointer-events-none absolute bottom-0 left-1/2 right-0 top-0"
                        >
                            <div
                                style={{ transform: "rotateY(0deg) translateZ(0.15px)" }}
                                className={`backface-hidden absolute inset-0 overflow-hidden rounded-r-[6px] ${spreads[safeCurrent].isCover
                                        ? "book-cover-leather border-l-[6px] border-[#0c130f]"
                                        : "page-right-surface paper-grain p-5 sm:p-7"
                                    }`}
                            >
                                {spreads[safeCurrent].right}
                                <div className="flip-shadow-overlay pointer-events-none absolute inset-0 bg-[#1a120a]" />
                            </div>
                            <div
                                style={{ transform: "rotateY(180deg) translateZ(0.15px)" }}
                                className="backface-hidden page-left-surface paper-grain absolute inset-0 overflow-hidden rounded-l-[5px] p-5 sm:p-7"
                            >
                                {spreads[safeTarget].left}
                                <div className="flip-shadow-overlay pointer-events-none absolute inset-0 bg-[#1a120a]" />
                            </div>
                        </div>
                    )}

                    {/* Lá trang đang lật 3D (lùi) */}
                    {isFlipping && flipDir === "backward" && (
                        <div
                            key={`backward-${safeCurrent}-${safeTarget}`}
                            onAnimationEnd={(e) => {
                                if (e.target === e.currentTarget) onFlipEnd?.();
                            }}
                            className="preserve-3d animate-flip-backward pointer-events-none absolute bottom-0 left-0 right-1/2 top-0"
                        >
                            <div
                                style={{ transform: "rotateY(0deg) translateZ(0.15px)" }}
                                className="backface-hidden page-left-surface paper-grain absolute inset-0 overflow-hidden rounded-l-[5px] p-5 sm:p-7"
                            >
                                {spreads[safeCurrent].left}
                                <div className="flip-shadow-overlay pointer-events-none absolute inset-0 bg-[#1a120a]" />
                            </div>
                            <div
                                style={{ transform: "rotateY(180deg) translateZ(0.15px)" }}
                                className={`backface-hidden absolute inset-0 overflow-hidden rounded-r-[6px] ${spreads[safeTarget].isCover
                                        ? "book-cover-leather border-l-[6px] border-[#0c130f]"
                                        : "page-right-surface paper-grain p-5 sm:p-7"
                                    }`}
                            >
                                {spreads[safeTarget].right}
                                <div className="flip-shadow-overlay pointer-events-none absolute inset-0 bg-[#1a120a]" />
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}