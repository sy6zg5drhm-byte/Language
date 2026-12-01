# Lingua Journey V1.1 — bản sắp xếp lại + giao diện Pastel 3D

Mở `index.html` qua một máy chủ web (GitHub Pages, hoặc `python3 -m http.server`).
Cần một file duy nhất (mở thẳng trên điện thoại)? Dùng `dist/lingua-journey-single.html`.

## Cấu trúc theo mục
```
index.html              khung trang, thứ tự nạp CSS/JS
manifest.webmanifest    PWA (thêm vào màn hình chính)
sw.js                   offline (sinh tự động bởi tools/build.mjs)
assets/icons/           logo, favicon, icon PWA
css/
  00-tokens.css         bảng màu, font, bóng đổ 3D (sáng/tối)
  01-base.css           typography, nền aurora
  02-layout.css         header, thanh điều hướng kính mờ, tiêu đề trang
  03-components.css     card gốm, nút đất sét, form, meter, pill, gem icon
  pages/                home · schedule · lessons · progress · menu · reading(+garden, lounge) · studio
js/
  data/                 DỮ LIỆU: lessons/ (710 bài), dialogues, han-characters, exam-bank,
                        reading-stories (300 truyện), sound-bank, studio-topics, …
  core/                 utils, icons, art (hero & hoa 3D), storage, state, router, audio
  features/             mỗi mục một thư mục: home · schedule · lessons · progress · review ·
                        notes · timer · resources · settings · menu · garden · reading ·
                        lounge · studio · exam · writing · practice
  app/                  app.js (đăng ký trang + render), main.js (khởi động, service worker)
tools/build.mjs         sinh sw.js + dist/lingua-journey-single.html
```
Sau khi sửa file, chạy `node tools/build.mjs` để cập nhật service worker và bản một-file.

## Dữ liệu
Dữ liệu học viên vẫn nằm ở khóa `lingua-v1` của localStorage — tiến độ cũ được giữ nguyên.
Các trường mới (`name`, `last`, `sessionDone`, `daily`) được thêm dần, bản sao lưu cũ vẫn khôi phục được.
