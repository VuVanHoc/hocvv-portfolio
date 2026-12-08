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

## Deploy lên Cloudflare
Repo đã có sẵn `wrangler.jsonc` (static assets, không build).

**Workers (luồng mặc định của Cloudflare):** Workers & Pages → Create → Import a repository → chọn repo.
Build command: để trống. Deploy command: `npx wrangler deploy`.

**Hoặc Pages:** Create → "Looking to deploy Pages? Get started" → Import Git repository.
Framework preset: None, Build command: để trống, Build output directory: `/`.

Mỗi lần push lên `main`, site tự deploy lại.

## Trang admin (chọn dự án cho CV)
`/admin` — đăng nhập bằng secret, tick dự án muốn đưa vào CV, bấm Save. CV công khai đọc lựa chọn này.
Cần cấu hình trên Cloudflare Pages (Settings → Variables and Secrets / Bindings):
- Secret `ADMIN_SECRET`: mật khẩu admin (chỉ anh biết, không để trong repo).
- KV namespace binding tên `CV_CONFIG`.
Code server nằm trong `functions/` (Pages Functions).
