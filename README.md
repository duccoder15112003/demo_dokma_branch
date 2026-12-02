# Website thương hiệu Dokma (`dokma.vn`)

Website thương hiệu mẹ và bé Việt Nam **Dokma** (*Chất lượng tạo dựng niềm tin*), xây dựng bằng **HTML, CSS, JavaScript thuần** (không React/Vue/Tailwind), ưu tiên tốc độ tải, khả năng truy cập (WCAG 2.2 AA), thiết kế mobile-first và sẵn sàng mở rộng đa ngôn ngữ (`/`, `/en/`, `/th/`).

> **Lưu ý triển khai**: Đây là website giới thiệu thương hiệu cho đối tác và gia đình, **không bán hàng** (không giá, không giỏ hàng, không nút mua). Mọi trang đều dẫn về mục **Liên hệ**. Toàn bộ bản preview hiện đặt `noindex, nofollow` (cả `<meta name="robots">` và `X-Robots-Tag` trong `vercel.json`) cho tới khi Dokma xác nhận nội dung chính thức.

## Kiến trúc & Công nghệ

- **Frontend thuần**: Semantic HTML5, CSS Custom Properties (BEM, 1 component = 1 file), Vanilla JS (ES Modules, không biến global).
- **Static build thuần Node.js**: `scripts/build.mjs` chỉ dùng module built-in của Node để ghép `src/partials/` + `src/templates/` với nội dung JSON (`src/content/vi.json`) ra thư mục `dist/`.
- **Đa ngôn ngữ sẵn sàng**: Toàn bộ chữ nằm trong `src/content/<lang>.json`. Khi thêm tiếng Anh/Thái chỉ cần thêm `en.json` và `th.json`.
- **Theme dòng cao cấp Judoby**: Ghi đè token thông qua `[data-theme="judoby"]` trong `src/css/tokens.css`.
- **Form Liên hệ**: Validate phía client + honeypot chống spam, gửi `POST /api/contact` (Vercel Function tại `api/contact.js`, cấu hình nhà cung cấp email qua biến môi trường).

## Nguồn thiết kế & Tài liệu

- **Giao diện (Figma)**: `https://www.figma.com/design/qDiYGWeISJGnFf7fL6OtpA` (nguồn chính về tokens, typography, spacing, components và bố cục).
- **Nội dung & nguyên tắc (PDF)**: `Demo_website_dokma_vn.pdf` (27 slide).
- **Quyết định kỹ thuật**: [docs/DECISIONS.md](docs/DECISIONS.md)
- **Điểm chênh lệch & danh sách chờ Dokma xác nhận**: [docs/NOTES.md](docs/NOTES.md)

## Cấu trúc thư mục

```text
.
├── api/contact.js           # Vercel Function xử lý POST /api/contact
├── docs/                    # DECISIONS.md, NOTES.md
├── scripts/                 # build.mjs, dev.mjs, check-links.mjs
├── src/
│   ├── assets/              # img/ (WebP), svg/ (logo, icons)
│   ├── content/vi.json      # Toàn bộ chữ tiếng Việt
│   ├── css/                 # tokens.css, base.css, layout.css, components/, pages/
│   ├── js/                  # main.js và modules/
│   ├── partials/            # head, header, story-nav, cta-band, mobile-contact-bar
│   └── templates/           # Template trang
├── .env.example             # Danh sách biến môi trường mẫu
└── vercel.json              # Cấu hình header bảo mật & noindex
```

## Lệnh phát triển

Yêu cầu: **Node.js >= 20**.

```bash
# Cài devDependencies (ESLint, Stylelint, Prettier)
npm install

# Build tĩnh ra thư mục dist/
npm run build

# Chạy dev server cục bộ (tự build và phục vụ dist/)
npm run dev

# Kiểm tra lint JS & CSS
npm run lint

# Định dạng mã nguồn bằng Prettier
npm run format

# Kiểm tra toàn bộ liên kết nội bộ trong dist/
npm run check:links
```

## Biến môi trường

Sao chép `.env.example` sang `.env.local` (file `.env.local` đã nằm trong `.gitignore`, **không commit**). Khi triển khai lên Vercel, khai báo trực tiếp trong **Project Settings → Environment Variables**.
