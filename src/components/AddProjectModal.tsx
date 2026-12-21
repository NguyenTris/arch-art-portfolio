import { useState, type ChangeEvent, type FormEvent } from "react";
import { Check, Copy, Loader2, Plus, Trash2, Upload, X } from "lucide-react";
import { getSafeExternalUrl, type ProjectCategory, type ProjectItem } from "../data/portfolioData";

const MAX_UPLOAD_BYTES = 15 * 1024 * 1024;
const MAX_IMAGE_DIMENSION = 1280;
const TARGET_DATA_URL_LENGTH = 900_000;

async function compressImageFile(file: File): Promise<string> {
    if (!file.type.startsWith("image/")) {
        throw new Error("Vui lòng chọn đúng tệp hình ảnh (JPG, PNG, WebP...).");
    }
    if (file.size > MAX_UPLOAD_BYTES) {
        throw new Error("Ảnh gốc vượt quá 15MB. Vui lòng chọn ảnh nhẹ hơn.");
    }

    const objectUrl = URL.createObjectURL(file);
    try {
        const img = await new Promise<HTMLImageElement>((resolve, reject) => {
            const el = new Image();
            el.onload = () => resolve(el);
            el.onerror = () => reject(new Error("Không thể đọc tệp ảnh này."));
            el.src = objectUrl;
        });

        const scale = Math.min(
            1,
            MAX_IMAGE_DIMENSION / Math.max(img.naturalWidth || 1, img.naturalHeight || 1)
        );
        const width = Math.max(1, Math.round(img.naturalWidth * scale));
        const height = Math.max(1, Math.round(img.naturalHeight * scale));

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
            throw new Error("Trình duyệt không hỗ trợ xử lý nén ảnh.");
        }
        ctx.fillStyle = "#f4eee3";
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);

        let dataUrl = canvas.toDataURL("image/jpeg", 0.82);
        if (dataUrl.length > TARGET_DATA_URL_LENGTH) {
            dataUrl = canvas.toDataURL("image/jpeg", 0.68);
        }
        return dataUrl;
    } finally {
        URL.revokeObjectURL(objectUrl);
    }
}

interface AddProjectModalProps {
    isOpen: boolean;
    onClose: () => void;
    onAdd: (item: ProjectItem) => { ok: boolean; error?: string };
    customProjects: ProjectItem[];
    onDeleteCustom: (id: string) => void;
}

export function AddProjectModal({
    isOpen,
    onClose,
    onAdd,
    customProjects,
    onDeleteCustom,
}: AddProjectModalProps) {
    const [title, setTitle] = useState("");
    const [category, setCategory] = useState<ProjectCategory>("Tranh Phong cảnh");
    const [year, setYear] = useState("2026");
    const [tagsText, setTagsText] = useState("Đồ án Kiến trúc, Hình họa");
    const [description, setDescription] = useState("");
    const [imageUrl, setImageUrl] = useState("");
    const [link, setLink] = useState("");
    const [copiedId, setCopiedId] = useState<string | null>(null);
    const [isProcessingImage, setIsProcessingImage] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");
    const [failedPreviewUrl, setFailedPreviewUrl] = useState<string | null>(null);

    if (!isOpen) return null;

    const handleFileUpload = async (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        e.target.value = "";
        if (!file) return;

        setErrorMessage("");
        setIsProcessingImage(true);
        try {
            const compressed = await compressImageFile(file);
            setImageUrl(compressed);
        } catch (err) {
            setErrorMessage(
                err instanceof Error ? err.message : "Không thể xử lý ảnh. Vui lòng thử lại."
            );
        } finally {
            setIsProcessingImage(false);
        }
    };

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        if (!title.trim() || isProcessingImage) return;

        setErrorMessage("");
        const rawLink = link.trim();
        const safeLink = rawLink ? getSafeExternalUrl(rawLink) : undefined;
        if (rawLink && !safeLink) {
            setErrorMessage("Link chi tiết phải là đường dẫn hợp lệ bắt đầu bằng http:// hoặc https://.");
            return;
        }

        const tags = tagsText
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean);

        const newItem: ProjectItem = {
            id: `custom-${Date.now()}`,
            title: title.trim(),
            year: year.trim() || "2026",
            category,
            tags: tags.length ? tags : [category],
            description:
                description.trim() ||
                "Tác phẩm và tài liệu giảng dạy được bổ sung vào portfolio cá nhân.",
            image: imageUrl.trim() || undefined,
            sketchPreset: imageUrl.trim() ? undefined : "perspective",
            link: safeLink,
        };

        const result = onAdd(newItem);
        if (!result.ok) {
            setErrorMessage(
                result.error || "Không thể lưu dự án vào bộ nhớ trình duyệt. Vui lòng thử lại."
            );
            return;
        }

        setTitle("");
        setDescription("");
        setImageUrl("");
        setLink("");
        setErrorMessage("");
        onClose();
    };

    const copySnippet = async (item: ProjectItem) => {
        const mediaLine = item.image
            ? `\n  image: ${JSON.stringify(
                  item.image.startsWith("data:") ? "/images/ten-anh-cua-ban.jpg" : item.image
              )},`
            : item.sketchPreset
              ? `\n  sketchPreset: ${JSON.stringify(item.sketchPreset)},`
              : "";
        const safeLink = getSafeExternalUrl(item.link);
        const linkLine = safeLink ? `\n  link: ${JSON.stringify(safeLink)},` : "";

        const snippet = `{
  id: ${JSON.stringify(item.id)},
  title: ${JSON.stringify(item.title)},
  year: ${JSON.stringify(item.year)},
  category: ${JSON.stringify(item.category)},
  tags: ${JSON.stringify(item.tags)},
  description: ${JSON.stringify(item.description)},${mediaLine}${linkLine}
},`;
        try {
            await navigator.clipboard.writeText(snippet);
            setCopiedId(item.id);
            setTimeout(() => setCopiedId(null), 1800);
        } catch {
            // Bỏ qua nếu trình duyệt chặn clipboard
        }
    };

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
            onClick={onClose}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="add-project-modal-title"
                className="custom-scroll max-h-[88vh] w-full max-w-lg overflow-y-auto rounded-xl border border-amber-200/20 bg-[#231912] p-6 text-[#f5efe6] shadow-2xl"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="mb-4 flex items-center justify-between border-b border-amber-100/15 pb-3">
                    <div>
                        <h2
                            id="add-project-modal-title"
                            className="font-serif text-xl font-semibold text-[#f7f0e4]"
                        >
                            Thêm tác phẩm / dự án mới
                        </h2>
                        <p className="mt-0.5 text-xs text-[#cbbda8]">
                            Sách sẽ tự động tạo trang mới và cập nhật số trang ngay lập tức.
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        className="rounded-full p-1.5 text-[#cbbda8] transition hover:bg-white/10 hover:text-white"
                        aria-label="Đóng"
                    >
                        <X className="h-5 w-5" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-3.5 text-sm">
                    <div>
                        <label htmlFor="project-title" className="mb-1 block text-xs text-[#d6c6b0]">
                            Tên dự án / bài mẫu *
                        </label>
                        <input
                            id="project-title"
                            autoFocus
                            required
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="VD: Bài mẫu chì than Tượng David (Khối V)"
                            className="w-full rounded-lg border border-amber-100/20 bg-[#17100b] px-3 py-2 text-[#f5efe6] outline-none focus:border-amber-300/60"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label htmlFor="project-category" className="mb-1 block text-xs text-[#d6c6b0]">
                                Phân loại
                            </label>
                            <select
                                id="project-category"
                                value={category}
                                onChange={(e) => setCategory(e.target.value as ProjectCategory)}
                                className="w-full rounded-lg border border-amber-100/20 bg-[#17100b] px-3 py-2 text-[#f5efe6] outline-none focus:border-amber-300/60"
                            >
                                <option value="Tranh Phong cảnh">Tranh Phong cảnh</option>
                                <option value="Tranh Tĩnh vật">Tranh Tĩnh vật</option>
                                <option value="Minh họa Kỹ thuật số">Minh họa Kỹ thuật số</option>
                                <option value="Đồ án Kiến trúc">Đồ án Kiến trúc</option>
                                <option value="Hình họa & Ký họa">Hình họa &amp; Ký họa</option>
                            </select>
                        </div>
                        <div>
                            <label htmlFor="project-year" className="mb-1 block text-xs text-[#d6c6b0]">
                                Năm thực hiện
                            </label>
                            <input
                                id="project-year"
                                value={year}
                                onChange={(e) => setYear(e.target.value)}
                                placeholder="2026"
                                className="w-full rounded-lg border border-amber-100/20 bg-[#17100b] px-3 py-2 text-[#f5efe6] outline-none focus:border-amber-300/60"
                            />
                        </div>
                    </div>

                    <div>
                        <label htmlFor="project-tags" className="mb-1 block text-xs text-[#d6c6b0]">
                            Nhãn hiển thị (ngăn cách bởi dấu phẩy)
                        </label>
                        <input
                            id="project-tags"
                            value={tagsText}
                            onChange={(e) => setTagsText(e.target.value)}
                            placeholder="Đồ án Kiến trúc, Giáo án mẫu"
                            className="w-full rounded-lg border border-amber-100/20 bg-[#17100b] px-3 py-2 text-[#f5efe6] outline-none focus:border-amber-300/60"
                        />
                    </div>

                    <div>
                        <label htmlFor="project-image-url" className="mb-1 block text-xs text-[#d6c6b0]">
                            Ảnh tác phẩm (link URL hoặc tải trực tiếp từ máy)
                        </label>
                        <div className="flex gap-2">
                            <input
                                id="project-image-url"
                                value={imageUrl.startsWith("data:") ? "" : imageUrl}
                                onChange={(e) => setImageUrl(e.target.value)}
                                placeholder="/images/bai-mau.jpg hoặc https://..."
                                className="flex-1 rounded-lg border border-amber-100/20 bg-[#17100b] px-3 py-2 text-[#f5efe6] outline-none focus:border-amber-300/60"
                            />
                            <label
                                className={`flex items-center gap-1.5 rounded-lg border border-amber-200/30 bg-amber-100/10 px-3 py-2 text-xs text-[#f3e7d3] transition ${
                                    isProcessingImage
                                        ? "cursor-wait opacity-70"
                                        : "cursor-pointer hover:bg-amber-100/20"
                                }`}
                            >
                                {isProcessingImage ? (
                                    <>
                                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                                        Đang nén...
                                    </>
                                ) : (
                                    <>
                                        <Upload className="h-3.5 w-3.5" />
                                        Chọn ảnh
                                    </>
                                )}
                                <input
                                    type="file"
                                    accept="image/*"
                                    disabled={isProcessingImage}
                                    onChange={handleFileUpload}
                                    className="hidden"
                                />
                            </label>
                        </div>
                        {imageUrl &&
                            (failedPreviewUrl === imageUrl ? (
                                <p className="mt-2 rounded border border-dashed border-amber-200/30 bg-[#17100b] px-3 py-2 text-xs text-[#cbbda8]">
                                    Không tải được ảnh xem trước từ đường dẫn này.
                                </p>
                            ) : (
                                <img
                                    src={imageUrl}
                                    alt="Preview"
                                    onError={() => setFailedPreviewUrl(imageUrl)}
                                    className="mt-2 h-24 w-full rounded border border-amber-100/15 object-cover"
                                />
                            ))}
                    </div>

                    <div>
                        <label htmlFor="project-description" className="mb-1 block text-xs text-[#d6c6b0]">
                            Mô tả ngắn
                        </label>
                        <textarea
                            id="project-description"
                            rows={2}
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Phương pháp hướng dẫn, chất liệu sử dụng, hoặc ý tưởng không gian..."
                            className="w-full rounded-lg border border-amber-100/20 bg-[#17100b] px-3 py-2 text-[#f5efe6] outline-none focus:border-amber-300/60"
                        />
                    </div>

                    <div>
                        <label htmlFor="project-link" className="mb-1 block text-xs text-[#d6c6b0]">
                            Link chi tiết (Behance / Google Drive / tùy chọn)
                        </label>
                        <input
                            id="project-link"
                            type="url"
                            value={link}
                            onChange={(e) => setLink(e.target.value)}
                            placeholder="https://behance.net/..."
                            className="w-full rounded-lg border border-amber-100/20 bg-[#17100b] px-3 py-2 text-[#f5efe6] outline-none focus:border-amber-300/60"
                        />
                    </div>

                    {errorMessage && (
                        <p className="rounded-lg border border-red-400/35 bg-red-950/50 px-3 py-2 text-xs leading-relaxed text-red-200">
                            {errorMessage}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={isProcessingImage}
                        className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#d9bf94] py-2.5 text-sm font-semibold text-[#1e150e] transition hover:bg-[#e5cfab] disabled:cursor-not-allowed disabled:opacity-65"
                    >
                        <Plus className="h-4 w-4" />
                        Chèn vào cuốn sách Portfolio
                    </button>
                </form>

                {customProjects.length > 0 && (
                    <div className="mt-5 border-t border-amber-100/15 pt-4">
                        <p className="mb-2 text-xs font-medium text-[#d6c6b0]">
                            Dự án bạn vừa thêm (lưu tạm trên trình duyệt):
                        </p>
                        <div className="space-y-2">
                            {customProjects.map((item) => (
                                <div
                                    key={item.id}
                                    className="flex items-center justify-between gap-2 rounded-lg border border-amber-100/15 bg-[#17100b] px-3 py-2 text-xs"
                                >
                                    <span className="truncate font-medium">{item.title}</span>
                                    <div className="flex shrink-0 items-center gap-1.5">
                                        <button
                                            type="button"
                                            onClick={() => copySnippet(item)}
                                            className="flex items-center gap-1 rounded bg-white/10 px-2 py-1 text-[11px] hover:bg-white/20"
                                            title="Copy code dán vào src/data/portfolioData.ts để lưu vĩnh viễn trên Vercel"
                                        >
                                            {copiedId === item.id ? (
                                                <>
                                                    <Check className="h-3 w-3 text-emerald-300" /> Đã copy
                                                </>
                                            ) : (
                                                <>
                                                    <Copy className="h-3 w-3" /> Copy TS
                                                </>
                                            )}
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => onDeleteCustom(item.id)}
                                            className="rounded p-1 text-red-300/80 hover:bg-red-500/15 hover:text-red-200"
                                            aria-label="Xóa"
                                        >
                                            <Trash2 className="h-3.5 w-3.5" />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <p className="mt-2 text-[11px] text-[#aa9a84]">
                            Mẹo: Khi deploy Vercel để người xem thấy cố định, bấm <b>Copy TS</b> rồi dán vào mảng{" "}
                            <code className="text-[#e7cf9e]">initialProjects</code> trong{" "}
                            <code className="text-[#e7cf9e]">src/data/portfolioData.ts</code>.
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}