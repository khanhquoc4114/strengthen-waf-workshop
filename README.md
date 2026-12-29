# Strengthen your web application defenses with AWS WAF

Workshop AWS WAF viết bằng Docusaurus. Nội dung chuyển từ bản Hugo [AWS_Workshop_StrengthenWAF](https://github.com/PNg-HA/AWS_Workshop_StrengthenWAF), chỉ có tiếng Anh.

## Nội dung

| Module | Chủ đề |
|--------|--------|
| 1 | Giới thiệu AWS WAF, yêu cầu và danh sách lab |
| 2 | Triển khai môi trường và đánh giá ứng dụng web |
| 3 | Chặn tấn công bằng AWS WAF |
| 4 | Phân tích log AWS WAF với Athena |
| 5 | Lab tùy chọn: CloudWatch alarm, Bot Control dashboard, CAPTCHA |
| 6 | Dọn tài nguyên |

## Chạy thử

Cần Node.js 20 trở lên.

```bash
cd docusaurus
npm ci
npm start        # xem trước khi viết
npm run build    # kiểm tra trước khi push, link hỏng sẽ báo lỗi
```

## Quy ước

- **Module:** mỗi module là một folder đánh số (`docs/2/`), có `index.md` làm mục lục và các bài `2.1.md`, `2.2.md`.
- **Thêm bài:** thêm link vào `index.md` của module và một dòng vào bảng trong `1-Workshop-Instructions.md`.
- **Ảnh:** đặt ở `docs/img/<module>/<bài>/s<bước>.png`, gọi bằng `@site/docs/img/...`. Ảnh không thuộc bước nào thì đặt tên theo nội dung. Alt text mô tả nội dung ảnh.
- **Số bước:** đánh liên tục trong cả bài, kể cả khi qua tiêu đề mới. Thêm hoặc bớt bước thì đổi tên ảnh theo.
- **Khung ghi chú:** `:::info` cho tình huống, `:::tip` cho mẹo, `:::warning` cho chi phí hoặc rủi ro.

## Deploy lên GitHub Pages

Tên repo GitHub phải trùng `REPO_NAME` trong `docusaurus/docusaurus.config.ts`, nếu không trang sẽ mất CSS.

Push lên `main` thì `.github/workflows/deploy.yaml` tự build và đẩy sang nhánh `gh-pages`. Sau lần chạy đầu tiên, vào **Settings > Pages** của repo và chọn nhánh `gh-pages`, thư mục `/ (root)`.
