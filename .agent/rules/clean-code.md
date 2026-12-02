# Clean Code Rules — dokma.vn

Áp dụng cho toàn bộ mã nguồn HTML, CSS, JavaScript thuần của dự án `dokma.vn`.

## 1. Đặt tên & cấu trúc
- Đặt tên biến, hàm, class, file rõ nghĩa theo miền nghiệp vụ tiếng Anh (ví dụ `distributor-table.js`, `filterByCategory`, `.story-nav__next`).
- Mỗi file và mỗi hàm giữ kích thước nhỏ, chỉ đảm nhiệm **một trách nhiệm duy nhất** (Single Responsibility).
- Không lặp mã (DRY): các thành phần tái sử dụng (header, CTA band, mobile contact bar, story nav, card) tách thành partial HTML, component CSS riêng và module JS riêng.

## 2. CSS & Design System
- **Không magic number**: màu sắc, font, spacing, border-radius, shadow, z-index phải dùng CSS custom properties từ `src/css/tokens.css`.
- **Không `!important`** và **không inline `style="..."`** trong HTML/JS (dùng class hoặc `data-*` attribute/CSS custom properties khi cần trạng thái động).
- Dùng quy ước đặt tên **BEM** (`.block`, `.block__element`, `.block--modifier`), mỗi component một file riêng trong `src/css/components/`.
- Mobile-first: mặc định style cho màn hình nhỏ (`375px`), mở rộng dần bằng `@media (min-width: ...)`.
- Tôn trọng `prefers-reduced-motion: reduce`.

## 3. JavaScript (Vanilla ES Modules)
- Dùng **ES Modules** (`type="module"`), tuyệt đối **không tạo biến global** trên `window`.
- Không cài thư viện ngoài cho tương tác UI khi vanilla JS xử lý gọn (menu mobile, bộ lọc chip, bảng lọc tỉnh thành, lightbox, form validation).
- Xử lý lỗi rõ ràng, không `catch` rỗng; không dùng `innerHTML` với dữ liệu chưa thoát ký tự (dùng `textContent` / DOM API).

## 4. Comment & Git
- Comment bằng tiếng Anh, giải thích **"vì sao" (why)** cho quyết định kỹ thuật hoặc ràng buộc đặc biệt, không lặp lại "cái gì" mà code đã thể hiện rõ.
- Commit nhỏ, tập trung theo **Conventional Commits** (`feat:`, `fix:`, `style:`, `refactor:`, `docs:`, `chore:`) kèm mô tả đầy đủ.
- Không commit file `.env.local`, bí mật, token, hay thư mục `dist/` / `node_modules/`.
