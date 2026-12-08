# Portfolio + CV

Static site, không cần build. 3 file chính:

- `data.js` — **toàn bộ nội dung** (profile, số liệu nổi bật, tech stack, kinh nghiệm, dự án, học vấn). Chỉ cần sửa file này.
- `index.html` — trang portfolio.
- `cv.html` — CV theo Oxford style. Bấm **Export PDF** (hoặc Ctrl/Cmd+P → Save as PDF, khổ A4, tắt Headers and footers).

## Thêm dự án mới
Copy một khối trong `projects` ở `data.js`, sửa nội dung, ảnh chụp màn hình bỏ vào `img/`.
- `type: "company"` hoặc `"personal"`: portfolio hiện tất cả, có tab lọc theo loại.
- `cv: true`: dự án được tick sẵn trong CV. Trên trang CV có bảng chọn để tick/bỏ tick dự án trước khi Export PDF.
Khi đã thay hết nội dung thật, đặt `sample: false` để ẩn dòng "Sample content".

## Deploy lên Cloudflare Pages
1. Đẩy thư mục này lên một GitHub repo.
2. Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git → chọn repo.
3. Framework preset: **None**, Build command: để trống, Build output directory: `/`.
4. Deploy. Mỗi lần push sửa `data.js`, site tự cập nhật.

Hoặc không cần Git: `npx wrangler pages deploy . --project-name=portfolio`.
