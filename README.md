# Gạo Play — site

Trang giới thiệu, Chính sách quyền riêng tư và Hỗ trợ cho ứng dụng **Gạo Play**
(iOS, `com.gaoplay.app`) — ứng dụng học mà chơi tiếng Việt cho bé 2–5 tuổi.

Repo này chỉ chứa trang web tĩnh. Mã nguồn ứng dụng nằm ở repo riêng.

| Trang | URL |
|---|---|
| Giới thiệu | https://thuann-vn.github.io/gao-play/ |
| Chính sách quyền riêng tư | https://thuann-vn.github.io/gao-play/privacy/ |
| Hỗ trợ | https://thuann-vn.github.io/gao-play/support/ |
| Trò chơi Bãi đỗ xe | https://thuann-vn.github.io/gao-play/games/parking/ |

Hai URL cuối là hai ô **Privacy Policy URL** và **Support URL** khai trong App Store Connect.

## Sửa nội dung

HTML tĩnh thuần, không cần build. Sửa file rồi push lên `main`, GitHub Pages tự
deploy. Mỗi trang chứa cả bản tiếng Việt và tiếng Anh trong DOM; `lang.js` chỉ
ẩn bớt một bản sau khi chạy, nên nếu JavaScript hỏng thì trang hiện cả hai chứ
không trắng.

Khi sửa Chính sách quyền riêng tư, nhớ đổi ngày hiệu lực ở đầu **cả hai** bản.
