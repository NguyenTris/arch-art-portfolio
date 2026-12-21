export type ProjectCategory =
    | "Tranh Phong cảnh"
    | "Tranh Tĩnh vật"
    | "Minh họa Kỹ thuật số"
    | "Đồ án Kiến trúc"
    | "Hình họa & Ký họa";

export type SketchPreset =
    | "museum-featured"
    | "bust-study"
    | "perspective"
    | "urban-sketch";

export interface ProjectItem {
    id: string;
    title: string;
    year: string;
    tags: string[];
    category: ProjectCategory;
    description: string;
    image?: string;
    sketchPreset?: SketchPreset;
    link?: string;
}

export interface TimelineItem {
    year: string;
    title: string;
    place: string;
    detail: string;
}

export const profile = {
    brand: "Nhật Tân • Portfolio",
    name: "VÕ NHẬT TÂN",
    role: "Trường Cao đẳng Kiến trúc Xây dựng TP.HCM",
    tagline:
        "Kết hợp tư duy không gian kiến trúc vào phương pháp giảng dạy mỹ thuật trực quan.",
    email: "nhattanvo624@gmail.com",
    phone: "0376 384 707",
    location: "Tân Thới Hiệp, TP.HCM",
    cvUrl: "/cv.pdf",
};

export const initialProjects: ProjectItem[] = [
    {
        id: "p1",
        title: "Ngày mùa",
        year: "2026",
        category: "Tranh Phong cảnh",
        tags: ["Phong cảnh", "Acrylic on Canvas", "Ánh sáng & Màu sắc"],
        description:
            "Tác phẩm khai thác tương phản giữa khối núi trầm sẫm phía sau và sắc vàng ấm của cánh đồng lúa chín, tạo điểm nhấn vào hai dáng người thu hoạch dưới nắng chiều.",
        image: "/images/1797860769168_3046532503277055417_3046532503277055417_f8f1065dac6222814b47a3b45b1d085c.jpg",
    },
    {
        id: "p2",
        title: "Cỏ khô",
        year: "2026",
        category: "Tranh Phong cảnh",
        tags: ["Phong cảnh", "Cảm thụ ánh sáng", "Bố cục không gian"],
        description:
            "Nghiên cứu chiều sâu không gian ngoài trời qua đường dẫn xéo giữa thảm cỏ khô, mảng rặng cây nhiều lớp xanh và bầu trời mây trắng thoáng đãng.",
        image: "/images/1797860769221_3046532503277055417_3046532503277055417_3b5b5bf380f42409cd7a791b44d1fd8e.jpg",
    },
    {
        id: "p3",
        title: "Red Rose",
        year: "2023",
        category: "Tranh Tĩnh vật",
        tags: ["Tĩnh vật", "Acrylic on Canvas", "Nghiên cứu chất liệu"],
        description:
            "Bài nghiên cứu sắc độ và chất liệu giữa cánh hoa hồng đỏ rực nổi bật trên nền tối, kết hợp hiệu ứng ánh sáng hắt trên bề mặt bình gốm nâu đồng.",
        image: "/images/1797860769279_3046532503277055417_3046532503277055417_a3e2952197c4db1412d790715563fa78.jpg",
    },
    {
        id: "p4",
        title: "Phố Asahi Chuo ngày cuối đông",
        year: "2025",
        category: "Minh họa Kỹ thuật số",
        tags: ["Digital Painting", "Phối cảnh phố", "Ánh sáng đêm"],
        description:
            "Tranh minh họa góc phố mùa đông phủ tuyết với ánh đèn vàng ấm hắt từ cửa kính, kết hợp phối cảnh hút sâu và nhịp điệu bóng người đi bộ trong tuyết.",
        image: "/images/1797860769328_3046532503277055417_3046532503277055417_b2700ffc9de3a8f2f7adaf945af6c013.jpg",
    },
];

export const timeline: TimelineItem[] = [
    {
        year: "Hiện tại",
        title: "Sinh viên ngành Kiến trúc Xây dựng",
        place: "Trường Cao đẳng Kiến trúc Xây dựng TP.HCM",
        detail:
            "Theo học kiến thức nền tảng về kiến trúc, hình khối, màu sắc, ánh sáng và rèn luyện tư duy không gian sáng tạo.",
    },
    {
        year: "2024 — 2026",
        title: "Học tập & Làm việc tại Nhật Bản",
        place: "Nhật Bản",
        detail:
            "Tích lũy kinh nghiệm làm việc thực tế, rèn tác phong kỷ luật, khả năng thích ứng nhanh, làm việc nhóm và giao tiếp tiếng Nhật trình độ N4–N3.",
    },
];

export const teachingSkills = [
    "Cảm thụ màu sắc, ánh sáng & hình khối",
    "Tiếng Nhật giao tiếp (N4–N3)",
    "Tin học văn phòng cơ bản",
    "Sáng tạo & tư duy không gian",
    "Làm việc nhóm & giao tiếp",
    "Học hỏi nhanh & thích ứng tốt",
];

export function getSafeExternalUrl(raw?: string): string | undefined {
    const trimmed = raw?.trim();
    if (!trimmed) return undefined;
    try {
        const parsed = new URL(trimmed);
        if (parsed.protocol === "http:" || parsed.protocol === "https:") {
            return parsed.href;
        }
        return undefined;
    } catch {
        return undefined;
    }
}
