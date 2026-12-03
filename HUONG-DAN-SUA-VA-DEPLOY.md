# Hướng Dẫn Tự Chỉnh Sửa & Đưa Portfolio Lên Mạng Miễn Phí

Website Portfolio của bạn được thiết kế dạng **tĩnh (HTML/CSS/JS thuần)** nên **không cần cài đặt phần mềm lập trình phức tạp**. Bạn có thể tự sửa nội dung, thay ảnh và cập nhật bất cứ lúc nào.

---

## 1. Cách xem thử ngay trên máy tính
Chỉ cần **nhấp đúp (double-click)** vào file `index.html` để mở trực tiếp trên trình duyệt (Chrome, Safari, Edge).

---

## 2. Cách tự chỉnh sửa chữ, số liệu & thêm dự án mới
Toàn bộ nội dung của website nằm gói gọn trong **1 file duy nhất**: `data.js`.

1. Mở file `data.js` bằng **TextEdit / Notepad** (hoặc VS Code nếu có).
2. Sửa nội dung nằm giữa dấu ngoặc kép `"..."`:
   - `profile`: Đổi tagline, email, số điện thoại, link LinkedIn, đường dẫn file CV PDF.
   - `highlights`: Đổi 4 con số nổi bật ở đầu trang.
   - `projects`: Danh sách các Case Study (đang xếp từ **gần nhất → lâu nhất**).
   - `experience` & `education`: Cập nhật kinh nghiệm làm việc và học vấn.
3. **Muốn thêm dự án mới:** Copy 1 khối `{ id: "...", ... }` trong mục `projects`, dán lên **đầu danh sách** và sửa thông tin bên trong, sau đó nhấn `Cmd + S` (hoặc `Ctrl + S`) để lưu.

---

## 3. Cách gắn ảnh gốc nét cao & link video
Vì bản PDF bạn gửi đã bị nén, website hiện đang hiển thị khung bìa **Editorial Pastel** làm mẫu. Khi muốn gắn ảnh thật nét cao:

1. Copy các ảnh gốc của bạn vào thư mục `assets/` (xem gợi ý tên file trong `assets/README.txt`).
2. Mở `data.js`, tìm các dòng:
   - `avatarImage: ""` → sửa thành `avatarImage: "assets/avatar.jpg"`
   - `coverImage: ""` → sửa thành `coverImage: "assets/kolia-cover.jpg"`
   - Trong phần `gallery` của từng dự án: sửa `image: ""` thành `image: "assets/ten-anh.jpg"`
   - Muốn gắn link video YouTube/Facebook/TikTok vào dự án: thêm vào mục `externalLinks` của dự án đó:
     ```js
     externalLinks: [
       { label: "Xem Video ra mắt Air-Thin mới", url: "https://..." }
     ]
     ```
3. Lưu lại và nhấn F5 (tải lại trang) để xem ảnh thật xuất hiện ngay lập tức.

---

## 4. Cách đưa website lên mạng MIỄN PHÍ để gắn link vào CV (2 phút)

### Cách nhanh nhất: Netlify Drop (Không cần biết Git)
1. Truy cập **https://app.netlify.com/drop** (đăng ký/đăng nhập miễn phí bằng Google).
2. Kéo thả **cả thư mục `khanh-linh-portfolio`** vào khung thả trên web.
3. Sau ~15 giây, Netlify sẽ cấp cho bạn 1 đường link dạng `https://khanhlinh-portfolio.netlify.app` (bạn có thể đổi tên link miễn phí trong *Site settings → Change site name*).
4. Sau này mỗi lần bạn sửa `data.js` hoặc thêm ảnh mới, chỉ cần vào mục **Deploys** trên Netlify và kéo thả lại thư mục là link tự cập nhật!

### Cách 2: GitHub Pages / Vercel
- Đẩy thư mục này lên 1 repository GitHub rồi bật **GitHub Pages** hoặc kết nối **Vercel** — hoàn toàn miễn phí và có thể gắn tên miền riêng (như `khanhlinh.vn`) bất cứ lúc nào.
