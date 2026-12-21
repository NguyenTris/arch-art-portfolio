# Võ Nhật Tân • Portfolio — Kiến trúc & Mỹ thuật

Trang portfolio cá nhân được thiết kế theo dạng **cuốn sách mở trên bàn gỗ sáng** (flat-lay), sử dụng **React 19 + TypeScript + Vite + Tailwind CSS v4**.

## Tính năng chính

- **Lật trang 3D mượt mà trên cả Desktop & Mobile**
  - Desktop/Tablet: hiển thị đôi trang song song, bấm trực tiếp lên trang trái/phải, dùng phím mũi tên (`←` / `→`), vuốt ngang hoặc thanh điều hướng.
  - Mobile (`< 768px`): chế độ đọc 1 trang vừa màn hình kèm hiệu ứng lật 3D, vuốt trái/phải và nút điều hướng bên dưới.
- **Lightbox tự động fit tranh dọc / ngang**: bấm **"Xem chi tiết"** ở từng tác phẩm để xem trọn vẹn đúng tỷ lệ gốc.
- **Thêm dự án nhanh & nén ảnh tự động**: tải ảnh từ máy (tự resize ≤ `1280px` & nén JPEG chống tràn `localStorage`) hoặc dán URL, kiểm tra an toàn giao thức `http://` / `https://`, hỗ trợ **Copy TS** để lưu vĩnh viễn vào mã nguồn.
- **Form Liên hệ gửi thẳng Gmail** qua AJAX của [FormSubmit](https://formsubmit.co/).

## Chạy dự án trên máy (Local)

```bash
npm install
npm run dev       # Chạy dev server
npm run lint      # Kiểm tra code với oxlint
npm run build     # Kiểm tra TypeScript & build production vào dist/
npm run preview   # Xem thử bản build production
```

## Cập nhật nội dung cá nhân

- **Hồ sơ, học vấn, kỹ năng & danh sách tác phẩm:** chỉnh trong [src/data/portfolioData.ts](src/data/portfolioData.ts).
- **Ảnh tác phẩm:** bỏ file ảnh vào `public/images/` và khai báo đường dẫn `/images/<ten-file>`.
- **File CV:** dán file PDF vào `public/cv.pdf` (các nút **Tải CV (PDF)** tự động trỏ tới `/cv.pdf`).

## Cấu hình Form Liên hệ & Deploy Vercel

- Mặc định form gửi POST tới `https://formsubmit.co/ajax/<email>`. Ở **lần gửi đầu tiên**, mở Gmail nhận thông báo (kiểm tra cả mục **Spam**) và bấm **`Activate Form`** một lần duy nhất.
- *(Tùy chọn)* Tạo biến môi trường `VITE_CONTACT_ENDPOINT` (local trong `.env` hoặc trên Vercel Project Settings) nếu muốn dùng endpoint hash riêng của FormSubmit thay vì hiển thị email trong request.
- Deploy trên Vercel: import repository từ GitHub, giữ cấu hình mặc định (**Vite** • Build: `npm run build` • Output: `dist`).
