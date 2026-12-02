# Quyết định kỹ thuật (`dokma.vn`)

Tài liệu ghi lại các quyết định kiến trúc và thiết kế kỹ thuật xuyên suốt quá trình xây dựng website `dokma.vn`.

## 1. Stack & Build System
- **Vanilla HTML + CSS + ES Modules**: Không dùng React, Vue, Tailwind hay bundler nặng nhằm tối ưu PageSpeed Mobile (mục tiêu >= 70, phấn đấu >= 90) và dễ bảo trì lâu dài.
- **Static site generator thuần Node (`scripts/build.mjs`)**: Chỉ sử dụng module có sẵn của Node (`fs/promises`, `path`, `url`), không cài thêm template engine. Ghép `src/partials/` + `src/templates/` với dữ liệu từ `src/content/<lang>.json` để xuất HTML tĩnh vào `dist/`.
- **Clean code**: Registry skill không có sẵn skill `clean-code`, nên đã thiết lập quy tắc trực tiếp tại `.agent/rules/clean-code.md` (BEM, 1 component = 1 file CSS, không `!important`, không inline style, không magic number, ES Modules, không biến global).

## 2. Cấu trúc Route & Tổ chức mục Câu chuyện
- Trong PDF, cả 10 phần của mục Câu chuyện (Slide 6–15) cùng ghi URL `dokma.vn/cau-chuyen`. Để mỗi phần đều có URL rõ ràng, tối ưu SEO, dễ chia sẻ và bám đúng thanh điều hướng `← Trước / Sau →` trong thiết kế, áp dụng cấu trúc route con:
  - `/cau-chuyen/` → Chương 01: Nguồn cội (Slide 6, đồng thời có trang alias `/cau-chuyen/chuong-1-nguon-coi/` với canonical trỏ về `/cau-chuyen/`)
  - `/cau-chuyen/chuong-2-kien-tri/` (Slide 7)
  - `/cau-chuyen/chuong-3-cam-ket-chat-luong/` (Slide 8)
  - `/cau-chuyen/chuong-4-vuon-xa/` (Slide 9)
  - `/cau-chuyen/su-menh/` (Slide 10)
  - `/cau-chuyen/tam-nhin/` (Slide 11)
  - `/cau-chuyen/nen-tang-phat-trien-san-pham/` (Slide 12)
  - `/cau-chuyen/nen-tang-nang-luc-san-xuat/` (Slide 13)
  - `/cau-chuyen/nen-tang-he-thong-phan-phoi/` (Slide 14)
  - `/cau-chuyen/gia-tri-cot-loi/` (Slide 15)

## 3. Đa ngôn ngữ (`/`, `/en/`, `/th/`)
- Toàn bộ văn bản hiển thị (tiêu đề, đoạn văn, nút, nhãn lọc, breadcrumb, meta SEO) lưu tách biệt trong `src/content/vi.json`.
- `scripts/build.mjs` duyệt danh sách locale cấu hình, tự sinh `lang`, `canonical`, và bộ thẻ `hreflang` (`vi`, `en`, `th`, `x-default`).
- Typography: dùng `Be Vietnam Pro` (`font-display: swap`), fallback stack đặt sẵn `"Noto Sans Thai", "Sarabun", sans-serif` để sẵn sàng hiển thị tiếng Thái.

## 4. Design Tokens, UI/UX Pro Max & Judoby Theme
- Đã chạy công cụ gợi ý design system của skill **UI/UX Pro Max** (`.agents/skills/ui-ux-pro-max`) với từ khóa `"mother baby brand trust warm cream green premium B2B partners"`.
  - **Tiếp thu**: mẫu kể chuyện theo chương (progress indicator + CTA cuối mỗi chương + climax CTA), 100% SVG icon (không emoji), transition 150–300ms, contrast AA >= 4.5:1, focus visible, `prefers-reduced-motion`, kiểm tra 375/768/1440px.
  - **Figma thắng khi đối chiếu**: giữ nguyên palette Xanh Dokma (`#0D6E3B` / `#0B4B29`), nền kem ấm (`#F6F2EA`), cát (`#DFCBB0`), Judoby (`#1B1B19` / `#D6C29C`) và font `Be Vietnam Pro` thay vì gợi ý Liquid Glass + Cormorant/Montserrat + đen/vàng của skill.
- Xuất toàn bộ 56 variables + 12 text styles + 2 effect styles từ file Figma `qDiYGWeISJGnFf7fL6OtpA` sang `src/css/tokens.css`.
- Không gian dòng cao cấp **Judoby** dùng thuộc tính `[data-theme="judoby"]` trên thẻ `<body>` (hoặc khối Judoby trên Trang chủ) để ghi đè token nền tối `#1B1B19` và sắc nhấn vàng nhạt `#D6C29C` mà không lặp CSS component.
- Số tạm màu cam dùng class chuyên biệt `.is-temp-value` gắn biến `--color-text-temp-orange` (`#C96A22`) để dễ nhận diện và dọn sạch khi Dokma chốt số thật.

## 5. Responsive Mobile-first (Slide 25) & SEO `noindex`
- Mobile-first từ `375px` → `768px` → `1440px`.
- Thanh liên hệ cố định dưới đáy màn hình trên mobile (`.mobile-contact-bar`: Zalo, Gọi, Liên hệ), mọi nút/chip/liên kết đảm bảo vùng chạm >= `44×44px`.
- Khóa index tìm kiếm toàn site bằng cả `<meta name="robots" content="noindex, nofollow">` và header `X-Robots-Tag: noindex, nofollow` trong `vercel.json` cho đến khi có lệnh gỡ.

## 6. Form Liên hệ & Bảo mật
- Nút *"Hỏi về sản phẩm này"* dẫn tới `/lien-he/?san-pham=<tên-sản-phẩm>` và JS tự điền sẵn tên sản phẩm vào ô *Lời nhắn*.
- Form có honeypot ẩn (`website`), validate client + server (`api/contact.js`), không hard-code bí mật hay API key.
