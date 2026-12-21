import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Plus, X } from "lucide-react";
import { getSafeExternalUrl, initialProjects, profile, type ProjectItem } from "./data/portfolioData";
import { DeskEnvironment } from "./components/DeskEnvironment";
import { BookPortfolio } from "./components/BookPortfolio";
import { AddProjectModal } from "./components/AddProjectModal";
import { ProjectVisual } from "./components/ArchitecturalSketches";

const STORAGE_KEY = "arch_art_custom_projects_v1";

const VALID_CATEGORIES = new Set<string>([
  "Tranh Phong cảnh",
  "Tranh Tĩnh vật",
  "Minh họa Kỹ thuật số",
  "Đồ án Kiến trúc",
  "Hình họa & Ký họa",
]);

function isValidProjectItem(value: unknown): value is ProjectItem {
  if (!value || typeof value !== "object") return false;
  const item = value as Record<string, unknown>;
  const hasRequiredStrings =
    typeof item.id === "string" &&
    item.id.trim().length > 0 &&
    typeof item.title === "string" &&
    item.title.trim().length > 0 &&
    typeof item.year === "string" &&
    typeof item.category === "string" &&
    VALID_CATEGORIES.has(item.category) &&
    typeof item.description === "string";
  const hasValidTags =
    Array.isArray(item.tags) && item.tags.every((t) => typeof t === "string");
  const hasValidOptionals =
    (item.image === undefined || typeof item.image === "string") &&
    (item.link === undefined || typeof item.link === "string") &&
    (item.sketchPreset === undefined || typeof item.sketchPreset === "string");

  return hasRequiredStrings && hasValidTags && hasValidOptionals;
}

function loadCustomProjects(): ProjectItem[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return [];
    const parsed: unknown = JSON.parse(saved);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isValidProjectItem);
  } catch {
    return [];
  }
}

function getBookMetrics(projectCount: number) {
  const extraPairs = Math.ceil(Math.max(projectCount - 1, 0) / 2);
  const spreadsCount = 3 + extraPairs; // Bìa (1) + Spread 1 (1) + cặp dự án (extraPairs) + Kinh nghiệm & Liên hệ (1)
  const totalPages = 2 + extraPairs * 2 + 2;
  return { extraPairs, spreadsCount, totalPages };
}

export default function App() {
  const [customProjects, setCustomProjects] = useState<ProjectItem[]>(loadCustomProjects);

  const projects = useMemo(
    () => [...initialProjects, ...customProjects],
    [customProjects]
  );

  const { extraPairs, spreadsCount, totalPages } = getBookMetrics(projects.length);

  // Mở sẵn ở Spread 0 (Bìa sách)
  const [currentSpread, setCurrentSpread] = useState(0);
  const [targetSpread, setTargetSpread] = useState<number | null>(null);
  const [flipDir, setFlipDir] = useState<"forward" | "backward" | null>(null);
  const [pendingFlipSpread, setPendingFlipSpread] = useState<number | null>(null);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const flipTimer = useRef<number | null>(null);
  const pendingTargetRef = useRef<number | null>(null);
  const lightboxCloseRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (activeProject) {
      lightboxCloseRef.current?.focus();
    }
  }, [activeProject]);

  const completeFlip = useCallback(() => {
    const next = pendingTargetRef.current;
    if (next === null) return;
    pendingTargetRef.current = null;
    if (flipTimer.current) {
      window.clearTimeout(flipTimer.current);
      flipTimer.current = null;
    }
    setCurrentSpread(next);
    setTargetSpread(null);
    setFlipDir(null);
  }, []);

  const flipTo = useCallback(
    (next: number, immediate = false) => {
      const clamped = Math.max(0, Math.min(spreadsCount - 1, next));
      if (clamped === currentSpread) return;

      if (immediate) {
        if (flipTimer.current) {
          window.clearTimeout(flipTimer.current);
          flipTimer.current = null;
        }
        pendingTargetRef.current = null;
        setTargetSpread(null);
        setFlipDir(null);
        setCurrentSpread(clamped);
        return;
      }

      if (flipDir !== null) return;
      pendingTargetRef.current = clamped;
      setFlipDir(clamped > currentSpread ? "forward" : "backward");
      setTargetSpread(clamped);

      if (flipTimer.current) window.clearTimeout(flipTimer.current);
      // Fallback nếu onAnimationEnd không bắn (ví dụ khi tab bị ẩn)
      flipTimer.current = window.setTimeout(completeFlip, 700);
    },
    [completeFlip, currentSpread, flipDir, spreadsCount]
  );

  useEffect(() => {
    return () => {
      if (flipTimer.current) window.clearTimeout(flipTimer.current);
    };
  }, []);

  // Nhảy trang sau khi danh sách dự án & spreadsCount đã cập nhật
  useEffect(() => {
    if (pendingFlipSpread === null) return;
    const timer = window.setTimeout(() => {
      if (pendingFlipSpread !== currentSpread) {
        flipTo(pendingFlipSpread);
      }
      setPendingFlipSpread(null);
    }, 120);
    return () => window.clearTimeout(timer);
  }, [pendingFlipSpread, currentSpread, flipTo]);

  // Điều khiển bằng phím mũi tên & ESC
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (e.key === "Escape") {
        setAddModalOpen(false);
        setActiveProject(null);
        return;
      }
      if (addModalOpen || activeProject || tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") {
        return;
      }
      if (e.key === "ArrowRight") flipTo(currentSpread + 1);
      if (e.key === "ArrowLeft") flipTo(currentSpread - 1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [addModalOpen, activeProject, currentSpread, flipTo]);

  const handleAddProject = (item: ProjectItem): { ok: boolean; error?: string } => {
    const updated = [...customProjects, item];
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      return {
        ok: false,
        error:
          "Bộ nhớ trình duyệt đã đầy (giới hạn ~5MB). Hãy xóa bớt dự án tạm hoặc dùng đường dẫn ảnh (/images/... hoặc URL).",
      };
    }
    setCustomProjects(updated);
    const { extraPairs: nextExtraPairs } = getBookMetrics(initialProjects.length + updated.length);
    // Nhảy tới đúng trang vừa thêm dự án mới
    setPendingFlipSpread(1 + nextExtraPairs);
    return { ok: true };
  };

  const handleDeleteCustom = (id: string) => {
    const updated = customProjects.filter((p) => p.id !== id);
    setCustomProjects(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Bỏ qua
    }
    const { spreadsCount: nextSpreadsCount } = getBookMetrics(initialProjects.length + updated.length);
    if (flipTimer.current) {
      window.clearTimeout(flipTimer.current);
      flipTimer.current = null;
    }
    pendingTargetRef.current = null;
    setTargetSpread(null);
    setFlipDir(null);
    setPendingFlipSpread(null);
    setCurrentSpread((prev) => Math.min(prev, nextSpreadsCount - 1));
  };

  const pageRangeText =
    currentSpread === 0
      ? "Bìa sách"
      : `Trang ${currentSpread * 2 - 1}–${Math.min(currentSpread * 2, totalPages)} / ${totalPages}`;
  const spreadLabels = Array.from({ length: spreadsCount }, (_, idx) =>
    idx === 0 ? "Bìa" : String(idx).padStart(2, "0")
  );

  return (
    <div className="relative flex h-dvh w-screen flex-col overflow-hidden">
      <DeskEnvironment />

      {/* Thanh Navbar kính mờ trên cùng */}
      <header className="relative z-30 flex h-12 shrink-0 items-center justify-between border-b border-amber-100/12 bg-[#2b2017]/65 px-3 text-[13px] text-[#f4ede1] backdrop-blur-md sm:px-5">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => flipTo(0)}
            className="font-semibold tracking-wide text-[#faf4ea] transition hover:text-[#e6cfa2]"
          >
            {profile.brand}
          </button>
          <span className="hidden h-4 w-[1px] bg-amber-100/20 md:block" />
          <nav className="hidden items-center gap-3 text-xs text-[#e3d7c6] md:flex">
            <button type="button" onClick={() => flipTo(1)} className="hover:text-white">
              Giới thiệu
            </button>
            <span className="opacity-35">•</span>
            <button type="button" onClick={() => flipTo(extraPairs > 0 ? 2 : 1)} className="hover:text-white">
              Đồ án
            </button>
            <span className="opacity-35">•</span>
            <button
              type="button"
              onClick={() => flipTo(spreadsCount - 1)}
              className="hover:text-white"
            >
              Kinh nghiệm
            </button>
          </nav>
        </div>

        <div className="flex items-center gap-3 text-xs">
          <button
            type="button"
            onClick={() => setAddModalOpen(true)}
            className="inline-flex items-center gap-1 rounded-full border border-amber-200/30 bg-amber-100/10 px-2.5 py-1 text-[#f7eedc] transition hover:bg-amber-100/20"
          >
            <Plus className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Thêm dự án</span>
          </button>
          <button
            type="button"
            onClick={() => flipTo(spreadsCount - 1)}
            className="hidden text-[#e6dac8] hover:text-white sm:inline"
          >
            Liên hệ
          </button>
          <span className="hidden h-3.5 w-[1px] bg-amber-100/20 sm:block" />
          <a
            href={profile.cvUrl}
            download
            className="font-medium text-[#f4e8d1] hover:text-white"
          >
            Tải CV (PDF)
          </a>
        </div>
      </header>

      {/* Khu vực sân khấu trung tâm */}
      <main className="relative z-20 flex flex-1 items-center justify-center">
        {/* Nút gợi ý lật trái nổi */}
        <button
          type="button"
          onClick={() => flipTo(currentSpread - 1)}
          disabled={currentSpread === 0 || flipDir !== null}
          className="fixed left-4 top-1/2 z-30 hidden -translate-y-1/2 items-center gap-2 rounded-full border border-[#f5e7d0]/28 bg-[#574536]/52 px-4 py-2 text-xs text-[#f7f0e4] shadow-lg backdrop-blur-md transition hover:bg-[#6a5442]/75 disabled:pointer-events-none disabled:opacity-0 xl:inline-flex"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Click mép trái để lật về trước
        </button>

        <BookPortfolio
          projects={projects}
          currentSpread={currentSpread}
          targetSpread={targetSpread}
          flipDir={flipDir}
          onFlipTo={flipTo}
          onFlipEnd={completeFlip}
          onOpenProject={setActiveProject}
          onOpenAddModal={() => setAddModalOpen(true)}
        />

        {/* Nút gợi ý lật phải nổi */}
        <button
          type="button"
          onClick={() => flipTo(currentSpread + 1)}
          disabled={currentSpread >= spreadsCount - 1 || flipDir !== null}
          className="fixed right-4 top-1/2 z-30 hidden -translate-y-1/2 items-center gap-2 rounded-full border border-[#f5e7d0]/28 bg-[#4a392b]/60 px-4 py-2 text-xs text-[#f7f0e4] shadow-lg backdrop-blur-md transition hover:bg-[#604a38]/80 disabled:pointer-events-none disabled:opacity-0 xl:inline-flex"
        >
          Click mép phải để lật tiếp
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </main>

      {/* Thanh điều khiển phân trang dưới đáy */}
      <footer className="relative z-30 flex shrink-0 justify-center pb-4 pt-1">
        <div className="flex flex-wrap items-center justify-center gap-2.5 rounded-full border border-[#f4e5cd]/22 bg-[#2d2118]/78 px-4 py-1.5 text-[11px] text-[#e8dcc9] shadow-xl backdrop-blur-md sm:text-xs">
          <div className="flex items-center gap-1.5">
            {spreadLabels.map((label, idx) => (
              <span key={label} className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => flipTo(idx)}
                  className={`transition ${currentSpread === idx
                      ? "font-semibold text-[#fff7e8]"
                      : "text-[#cbbca6] hover:text-white"
                    }`}
                >
                  {label}
                </button>
                {idx < spreadLabels.length - 1 && (
                  <span className="text-[10px] opacity-40">•</span>
                )}
              </span>
            ))}
          </div>

          <span className="h-3.5 w-[1px] bg-amber-100/20" />
          <span className="text-[#f4ead9]">{pageRangeText}</span>
          <span className="hidden h-3.5 w-[1px] bg-amber-100/20 sm:block" />
          <span className="hidden text-[#cfc0aa] sm:inline">
            Dùng mũi tên hoặc click để lật
          </span>
        </div>
      </footer>

      {/* Modal thêm dự án mới */}
      <AddProjectModal
        isOpen={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        onAdd={handleAddProject}
        customProjects={customProjects}
        onDeleteCustom={handleDeleteCustom}
      />

      {/* Lightbox phóng to xem chi tiết dự án */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setActiveProject(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-lightbox-title"
            className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl border border-amber-200/25 bg-[#f4eee3] text-[#241e18] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className={
                activeProject.image
                  ? "relative flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-[#e5dccb] p-4 sm:p-5"
                  : "relative h-64 shrink-0 bg-[#eae2d3] p-4 sm:h-72"
              }
            >
              <ProjectVisual
                preset={activeProject.sketchPreset}
                image={activeProject.image}
                title={activeProject.title}
                fit="contain"
              />
              <button
                ref={lightboxCloseRef}
                type="button"
                onClick={() => setActiveProject(null)}
                className="absolute right-3 top-3 rounded-full bg-[#241b14]/80 p-1.5 text-[#f7f0e4] hover:bg-[#241b14]"
                aria-label="Đóng"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="custom-scroll max-h-[32vh] shrink-0 overflow-y-auto p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7c6a54]">
                {activeProject.category} • {activeProject.year}
              </p>
              <h3
                id="project-lightbox-title"
                className="mt-1 font-serif text-2xl font-bold text-[#1e1812]"
              >
                {activeProject.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4f463a]">
                {activeProject.description}
              </p>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {activeProject.tags.map((t, i) => (
                    <span
                      key={i}
                      className="rounded-full border border-[#c0b39d] bg-[#e9e0d0] px-2.5 py-0.5 text-xs text-[#43392c]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                {(() => {
                  const activeSafeLink = getSafeExternalUrl(activeProject.link);
                  if (!activeSafeLink) return null;
                  return (
                    <a
                      href={activeSafeLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full bg-[#231c15] px-4 py-2 text-xs font-medium text-[#f5efe6] hover:bg-[#3f3224]"
                    >
                      Mở link gốc
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  );
                })()}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}