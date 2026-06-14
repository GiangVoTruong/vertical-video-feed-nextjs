# VideoFeed — Vertical Scroll

Trang web xem video cuộn dọc (kiểu TikTok) xây dựng bằng Next.js App Router, TypeScript và Tailwind CSS.

## Chạy dự án

```bash
pnpm install
pnpm dev
```

Mở [http://localhost:3000](http://localhost:3000).

## Logic Play/Pause khi cuộn trang

Logic nằm trong `components/video/VideoCard.tsx`, dùng **Intersection Observer API** để theo dõi từng thẻ `<video>`:

1. Khi component mount, tạo `IntersectionObserver` với `threshold: [0, 0.6, 1]` — tức là callback được gọi khi video hiển thị 0%, 60% hoặc 100% trong viewport.
2. Nếu video **đang nằm trong viewport** (`isIntersecting`) **và** hiển thị **≥ 60%** diện tích (`intersectionRatio >= 0.6`) → gọi `videoElement.play()`.
3. Ngược lại (video bị cuộn ra ngoài hoặc chỉ lộ một phần nhỏ) → gọi `videoElement.pause()`.

Nhờ vậy, mỗi lần cuộn sang video mới, video cũ tự dừng và video đang xem tự phát — không cần lắng nghe sự kiện `scroll` thủ công.

**Play/Pause bằng tay:** Người dùng click vào video để bật/tắt phát; logic này độc lập với Intersection Observer.

**Lưu ý:** Video được đặt `muted` và `playsInline` để trình duyệt cho phép autoplay khi cuộn.

## Cấu trúc chính

| File | Mô tả |
|------|-------|
| `lib/mock-videos.ts` | Dữ liệu video giả |
| `components/video/VideoFeed.tsx` | Container cuộn dọc (scroll-snap) |
| `components/video/VideoCard.tsx` | Video player + auto play/pause |
| `components/video/ActionBar.tsx` | Nút Tim, Bình luận, Chia sẻ |
| `components/navigation/MainNav.tsx` | Sidebar (PC) / Bottom nav (mobile) |
