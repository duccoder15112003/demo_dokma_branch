# Ghi chú chênh lệch & Nội dung chờ Dokma xác nhận

Tài liệu tổng hợp: (1) chênh lệch giữa Figma và PDF, và (2) toàn bộ thông tin còn tạm/placeholder cần Dokma cung cấp hoặc chốt trước khi gỡ `noindex` và lên bản chính thức.

---

## 1. Chênh lệch giữa Figma và PDF

| Hạng mục | Figma (`qDiYGWeISJGnFf7fL6OtpA`) | PDF (`Demo_website_dokma_vn.pdf`) | Cách xử lý hiện tại |
|---|---|---|---|
| Phạm vi frame trên Figma | Đã dựng Foundations + 6 Components + 10 trang (Slide 4–14); 10 trang sau (Slide 15–24) chưa kịp dựng do chạm hạn mức MCP gói Starter (20 lượt/tháng). | Đủ 27 slide (gồm 20 trang desktop Slide 4–24 + 7 slide thuyết trình/mobile Slide 1–3, 25–27). | Dùng toàn bộ tokens & components từ Figma cho cả 20 trang website; bố cục và chữ Slide 15–24 theo PDF. |
| Bộ chuyển ngôn ngữ `VI · EN · TH` | Có đồng nhất trên `Nav / Header Desktop` ở mọi trang. | Chỉ hiện ở Slide 4 (Trang chủ), bị thiếu ở Slide 6–24. | Giữ đồng nhất theo Figma trên tất cả các trang (chữ `VI` đang active, `EN`/`TH` sẵn sàng gắn link khi có bản dịch). |
| Breadcrumb & thanh điều hướng đáy mục Câu chuyện | Đồng nhất ở cả Slide 14 (Hệ thống phân phối) để không đứt mạch đọc. | Slide 14 thiếu breadcrumb và thanh đáy; Slide 15 thiếu thanh đáy. | Giữ đồng nhất theo Figma trên cả 10 trang Câu chuyện. |
| Nhãn thời gian Bộ sưu tập | — | Slide 19 ghi `[MÙA, NĂM]` (dấu phẩy), Slide 20 ghi `[MÙA · NĂM]` (dấu chấm giữa). | Giữ nguyên văn từng trang theo PDF để đối chiếu và chờ chốt format thống nhất. |
| Phần bị cắt ở đáy mockup PDF | — | Slide 20 (hàng 6 sản phẩm trong bộ sưu tập) và Slide 21 (hàng 4 khung ảnh dưới Judoby) bị cắt nửa dưới trong ảnh slide. | Dựng đầy đủ chiều cao thẻ hiển thị sạch sẽ theo hệ thống card của Figma, không để bị cắt chữ/ảnh. |
| Chữ phụ trong 3 mockup điện thoại (Slide 25) | — | Quá nhỏ/mờ trong ảnh PDF, không đọc rõ nguyên văn từng dòng phụ. | Áp dụng đúng 4 nguyên tắc trình bày rõ trên Slide 25 (thanh liên hệ đáy cố định Zalo/Gọi/Liên hệ, nút >= 44px, ảnh tỉ lệ dọc riêng, tối ưu tốc độ) và dùng đúng chữ tiếng Việt từ các trang desktop tương ứng. |
| Footer (chân trang) | Dùng `Nav / Closing CTA Band` màu xanh đậm ở đáy Trang chủ. | Không có mockup chân trang chi tiết; Slide 26 mục 05 hỏi có đặt link website nhà máy ở chân trang hay không. | Dựng `Closing CTA Band` + chân trang gọn tối thiểu (bản quyền, điều hướng nhanh, ghi chú chờ chốt link website nhà máy). |
| Trang chi tiết bài viết Tin tức & Xem chứng nhận | — | Slide 23 chỉ ghi chú bằng chữ về trang bài viết; Slide 22 có nút `Xem chứng nhận →` nhưng không có slide chi tiết. | Không tự bịa trang ngoài PDF/Figma; nút `Xem chứng nhận →` mở modal xem trước placeholder bản gốc, và thẻ tin tức hiển thị rõ nội dung tóm tắt chờ bài viết thật. |

---

## 2. Năm thông tin bắt buộc Dokma xác nhận (Slide 26)

1. **Slogan chính thức**: Chọn giữa `"Chạm vào Dokma – Chạm vào sự an tâm"` hay `"DOKMA – CHÀO BÉ YÊU"`, kèm bản tiếng Anh chính thức (Slide 9 hiện có `"From Vietnam, With Love."`).
2. **Ngôn ngữ mặc định**: Khi truy cập `dokma.vn` thì mở bản tiếng Anh hay tiếng Việt trước (Slide 3 đang ghi `dokma.vn` là Tiếng Việt, `dokma.vn/en` là English).
3. **Số liệu công khai**: Xác nhận số năm hoạt động (`10+ năm`), quy mô (`3 ngành hàng`), và danh sách các thị trường đã có mặt (`Đông Nam Á`…).
4. **Nội dung & nhận diện Judoby**: Câu chuyện, bộ màu/font chính thức, logo vector, ảnh và 3 điểm khác biệt (Chất liệu, Thiết kế, Hoàn thiện).
5. **Website nhà máy**: Quyết định có đặt link sang website nhà máy ở chân trang hay tách hẳn.

---

## 3. Các số màu cam (số tạm — đang giữ style `.is-temp-value`)

- **Slide 12 (Phát triển sản phẩm)**: `200+ mẫu` mới mỗi năm; `30 người` đội thiết kế và phát triển mẫu.
- **Slide 13 (Năng lực sản xuất)**:
  - Nhà máy Bắc Giang: `≈ 50.000 sản phẩm/tháng`, `≈ 1.000 người`, `thời trang bé, đồ lót`, `[ … ] m²`.
  - Nhà máy Thanh Hóa: `≈ 50.000 sản phẩm/tháng`, `≈ 1.000 người`, `phụ kiện, đồ lót`, `[ … ] m²`.
  - Tổng hợp: `≈ 100.000` sản phẩm mỗi tháng, `≈ 2.000` công nhân.
- **Slide 4 (Trang chủ)**: `10+ năm`, `3 ngành hàng`, `Đông Nam Á` (trên slide tô xanh nhưng chú thích đáy ghi *"Con số chờ Dokma xác nhận"*).

---

## 4. Danh sách placeholder `[ ... ]` và tài nguyên đang chờ Dokma cung cấp

- **Nội dung text chưa chốt**:
  - Nguồn gốc tên Dokma (`Đông Mai → Dokma`, Slide 6) & ý nghĩa hình tượng ốc sên (Slide 7).
  - Bản chốt cuối cùng của 5 Giá trị cốt lõi (Slide 15 ghi chú 2 file gốc đang lệch nhau vài câu).
  - Mô tả ngắn của 3 ngành hàng (Slide 16) và bộ lọc/danh sách 6–12 sản phẩm tiêu biểu mỗi ngành (Slide 17).
  - Các placeholder `[ ... ]` ở Slide 5 (`[Tên bộ sưu tập]`), Slide 13 (`[ … ] m²`), Slide 14 (bảng nhà phân phối 5 cột + 6 ô `[Logo]` đối tác đã đồng ý công khai), Slide 17 (`[Tên sản phẩm]`), Slide 18 (thành phần vải, độ tuổi, màu sắc, bảng size, chăm sóc, logo chứng nhận sản phẩm), Slide 19–20 (`[MÙA, NĂM]` / `[MÙA · NĂM]`, `[Tên bộ sưu tập]`, đoạn cảm hứng 3–4 câu), Slide 21 (`[Câu định vị Judoby]` và 3 điểm khác biệt), Slide 22 (danh sách chứng nhận + bản scan gốc PDF/ảnh), Slide 23 (tối thiểu 3 bài tin thật với ngày đăng, hội chợ, bộ sưu tập, quốc gia), Slide 24 (`[X]` ngày làm việc, `[Địa chỉ văn phòng]`, `[Hotline]`, link thật Zalo/WhatsApp/LINE/Email).
- **Tài nguyên đồ họa & kỹ thuật**:
  - Logo vector `.svg` chính thức của **Dokma** và **Judoby**.
  - Ảnh thật sản phẩm, mẹ & bé, nhà máy, lookbook (xuất định dạng **WebP**, có bản cắt riêng cho màn dọc mobile theo Slide 25).
  - Font tiếng Thái chính thức khi bật `/th` (hiện đặt fallback `"Noto Sans Thai", "Sarabun", sans-serif`).
  - Lựa chọn nhà cung cấp dịch vụ email (Resend / SendGrid / SMTP…) cho `/api/contact`.
