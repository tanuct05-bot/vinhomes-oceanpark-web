# Ocean Park Homes

Website giới thiệu, mua bán & cho thuê căn hộ tại Vinhomes Ocean Park (Ocean Park 1, Ocean Park 2 - The Empire,
Ocean Park 3 - The Crown). Next.js 16 + Tailwind 4, không dùng database — dữ liệu căn hộ lưu tại
[`data/listings.json`](data/listings.json) trong chính repo này.

## Chạy local

```bash
npm install
cp .env.example .env.local   # rồi điền các biến bên dưới
npm run dev
```

## Biến môi trường (`.env.local`)

| Biến | Ý nghĩa |
| --- | --- |
| `APP_PASSWORD` | Mật khẩu đăng nhập `/admin` |
| `AUTH_SECRET` | Chuỗi ngẫu nhiên dùng ký JWT phiên đăng nhập |
| `GITHUB_TOKEN` | Personal Access Token (fine-grained, quyền Contents Read & write trên repo này) |
| `GITHUB_OWNER` / `GITHUB_REPO` | Chủ sở hữu / tên repo GitHub (đích ghi `data/listings.json`) |
| `NEXT_PUBLIC_SITE_URL` | URL public của site (dùng cho sitemap/OG) |
| `NEXT_PUBLIC_CONTACT_PHONE` / `NEXT_PUBLIC_CONTACT_ZALO` | Số điện thoại/Zalo hiển thị trên site |

## Luồng cập nhật dữ liệu

1. Đăng nhập `/admin` bằng `APP_PASSWORD`.
2. Tải file mẫu Excel (nút "Tải file mẫu" ở `/admin`) hoặc dùng file đang quản lý sẵn.
3. Vào `/admin/upload`, chọn file Excel để xem trước danh sách căn hộ đã đọc được.
4. Bấm "Đăng lên GitHub" — hệ thống ghi đè `data/listings.json` trong repo qua GitHub Contents API.
5. Vercel (đã kết nối Git) tự động build lại và cập nhật website sau khoảng 30-60 giây.

**Lưu ý:** mỗi lần đăng sẽ **thay thế toàn bộ** danh sách căn hộ hiện tại — file Excel tải lên cần chứa đầy đủ các
căn còn muốn hiển thị, không phải chỉ phần thêm mới.

## Deploy

Repo này kết nối trực tiếp với Vercel — mọi commit lên nhánh `main` (kể cả do `/admin` tự động push) sẽ tự trigger
build & deploy mới.
