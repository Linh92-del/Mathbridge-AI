# MathBridge AI — chạy thử, đưa code lên GitHub, mở website

Bản này là **web tĩnh (static website)**: các bài học, câu hỏi, thuật toán và mô phỏng chạy trong trình duyệt. Có thể dùng **GitHub Pages**; không cần Render Web Service, backend hay API key.

Bạn cứ làm **Phần 1 và 2 trước**. Khi test ổn mới chuyển sang Phần 3 và 4.

## Thay đổi trong bản mới

- Chọn **VI / EN** ở thanh trên cùng. Giao diện, 10 bài học, 30 câu hỏi, lời giải, mô phỏng, trò chơi, trợ giảng và học liệu đều có hai ngôn ngữ.
- Font **Nunito** đi kèm code, có dấu tiếng Việt; không cần cài font hoặc tải Google Fonts.
- Bỏ viền đen quanh vùng nội dung chính trong ảnh bạn gửi.
- Tiến độ dùng chung giữa hai ngôn ngữ. Chuyển ngôn ngữ không tạo thêm lượt làm bài.
- Các PDF/Word tải về theo ngôn ngữ đang chọn: 20 tài liệu mỗi ngôn ngữ, mỗi tài liệu có 2 định dạng.

**Nếu đang chạy bản cũ:** quay lại terminal cũ, nhấn **Ctrl+C** rồi mới chạy bản này. Giải nén vào thư mục mới để giữ lại code cũ. Muốn giữ tiến độ thì dùng cùng trình duyệt và đúng địa chỉ **http://localhost:4173/** như trước; `127.0.0.1`, cổng khác hoặc trình duyệt khác là vùng dữ liệu riêng. Có thể xuất JSON ở trang Dữ liệu trước khi đổi bản để dự phòng.

## 1. Giải nén và chạy local

### Chuẩn bị một lần

Cài Node.js bản LTS từ https://nodejs.org/ (cần Node 20 trở lên). Sau khi cài, đóng rồi mở lại terminal. Kiểm tra:

```bash
node --version
npm --version
```

Nếu thấy số phiên bản thì dùng được. Không cần chạy `npm install` để mở website này.

### Windows — PowerShell

Giả sử bạn lưu `mathbridge-ai-bilingual.zip` trong Downloads:

```powershell
cd "$env:USERPROFILE\Downloads"
Expand-Archive -Path .\mathbridge-ai-bilingual.zip -DestinationPath .
cd .\mathbridge-ai-bilingual
npm.cmd start
```

Nếu đã có thư mục `mathbridge-ai-bilingual` từ lần giải nén trước, đổi tên thư mục cũ trước khi giải nén bản mới để tránh ghi đè. Nếu ZIP ở nơi khác, đổi đường dẫn Downloads thành thư mục đó.

Dùng `npm.cmd` trong PowerShell để tránh lỗi “running scripts is disabled” của `npm.ps1`. Không cần thay đổi chính sách bảo mật PowerShell.

### macOS / Linux — Terminal

```bash
cd ~/Downloads
unzip mathbridge-ai-bilingual.zip
cd mathbridge-ai-bilingual
npm start
```

### Mở web

Khi terminal hiện `MathBridge AI: http://localhost:4173/`, mở trình duyệt tại:

**http://localhost:4173/**

Nhấn **VI** hoặc **EN** trên thanh đầu trang để đổi ngôn ngữ. Nếu còn thấy giao diện/font cũ, giữ kết nối mạng và nhấn **Ctrl+Shift+R** (macOS: **Cmd+Shift+R**).

Giữ terminal đang chạy. Nhấn **Ctrl+C** để dừng server.

Không mở bằng cách nhấp đúp `index.html`: đường dẫn `file://` có thể chặn module JavaScript và chế độ ngoại tuyến.

### Nếu máy chỉ có Python

Trong thư mục `mathbridge-ai-bilingual`, có thể dùng:

Windows:

```powershell
py -m http.server 4173 --bind 127.0.0.1
```

macOS / Linux:

```bash
python3 -m http.server 4173 --bind 127.0.0.1
```

Vẫn mở http://localhost:4173/. Các bài kiểm thử tự động cần Node.js.

## 2. Test trước khi đưa lên mạng

| Thử gì | Cách thử | Kết quả mong đợi |
|---|---|---|
| Đổi ngôn ngữ | Nhấn EN rồi VI trên thanh đầu | Tiêu đề, menu, bài học đổi ngôn ngữ; tải lại vẫn nhớ lựa chọn |
| Bài đang làm | Chọn đáp án, đổi ngôn ngữ trước và sau khi nộp | Giữ lựa chọn; điểm/lượt làm không bị nhân đôi |
| Font tiếng Việt | Đọc tiêu đề “Mỗi bài học, một cây cầu vươn xa.” | Dấu tiếng Việt rõ ràng, không bị tách chữ |
| Học liệu tiếng Anh | Chọn EN → Resource Library → tải PDF/Word | Nội dung tài liệu bằng tiếng Anh |
| Thư viện bài học | Vào Học Toán, lọc lớp 6 | Hiện 2 bài: số nguyên và xác suất |
| Nội dung bài | Mở Cộng và trừ phân số | Có lý thuyết, ví dụ 1/2 + 1/3 = 5/6 và nút luyện tập |
| Chấm điểm | Làm 3 câu của bài Cộng phân số | Hiện đáp án, giải thích và kết quả /3 |
| Lưu tiến độ | Sang Tiến độ, tải lại trang | Các lượt trả lời vẫn còn |
| Làm lại | Làm lại cùng 3 câu | Lượt làm tăng; số câu khác nhau không tăng |
| Chẩn đoán | Vào Kiểm tra năng lực | Có 15 câu, phải trả lời đủ trước khi nộp |
| Phân số tương tác | Math Lab, mẫu 8, tử 4 | 4/8 = 1/2, tô một nửa thanh |
| Diện tích | Math Lab, dài 8, rộng 4 | S = 32 m², P = 24 m |
| Đồ thị | Chọn a = 0, b = 2 | Đường nằm ngang tại y = 2 |
| Xác suất | Tung 100 lần | Tổng ngửa + sấp = 100; không bắt buộc 50–50 |
| Trò chơi | Ghép 1/2 với 2/4 | Báo cặp đúng; hai ô được đánh dấu |
| Trợ giảng | Nhập `1/2 + 1/3` | Đưa từng gợi ý; cuối cùng 5/6 |
| Đề không hỗ trợ | Nhập một đoạn văn vào trợ giảng | Báo chưa hỗ trợ, không bịa đáp án |
| Mẫu số bằng 0 | Nhập `1/0 + 1/2` | Báo mẫu số không được bằng 0 |
| Học liệu | Tải PDF và Word của một phiếu | Tệp mở được; đáp án là tài liệu riêng |
| Tạo phiếu | Tạo 10 câu, chưa tích xác nhận | Nút xuất bị khóa |
| Chỉnh bản đã duyệt | Tích xác nhận rồi sửa một câu | Phải xác nhận lại trước khi xuất |
| Xuất Word | Tải Word từ Tạo phiếu | Tệp `.rtf` mở được bằng Word; kho có `.docx` thật |
| Lớp cục bộ | Tạo DEMO-6A và giao bài | Lớp và hạn được lưu trên trình duyệt này |
| Cộng đồng | Soạn đề xuất rồi tải xuống | Tải TXT, không gửi đi đâu |
| Sao lưu | Xuất JSON ở trang Dữ liệu | Có tệp để nhập lại; nhập sẽ hỏi trước khi thay thế |
| Điện thoại | F12 → chế độ thiết bị, rộng 390px | Menu ☰ mở được; nội dung không tràn ngang |
| Ngoại tuyến | Mở web online, lưu PDF ở Kho, rồi bật Offline trong DevTools | Bài học và PDF đã lưu vẫn mở được |

Tự chạy kiểm thử logic và HTTP trong terminal thứ hai:

```bash
npm run check
npm test
```

Windows PowerShell có thể thay `npm` bằng `npm.cmd`.

Bộ test logic/HTTP đã chạy trong lúc đóng gói. Kiểm thử thao tác trình duyệt tự động chưa chạy được trong môi trường đóng gói; bảng trên giúp bạn kiểm tra trực tiếp trên máy của mình.

## 3. Đưa code lên GitHub — sau khi test ổn

### Tạo repository

1. Cài Git nếu chưa có từ https://git-scm.com/downloads và kiểm tra `git --version`.
2. Đăng nhập https://github.com/.
3. Tạo repository tên **mathbridge-ai**.
4. Chọn **Public** để dùng cách GitHub Pages thông thường cho repository công khai. Code và tài liệu sẽ xem được công khai.
5. Để repo rỗng: không tích tạo README, .gitignore hoặc license trên GitHub, vì bộ code đã có các tệp cần thiết.

### Push từ terminal

Mở terminal trong thư mục có `package.json`, `index.html`:

```bash
git init
git add .
git commit -m "Build MathBridge AI static learning prototype"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/mathbridge-ai.git
git push -u origin main
```

**Đổi `YOUR_USERNAME` thành username GitHub thật của bạn trước khi chạy.** Không gõ nguyên placeholder này.

Nếu Git báo chưa có tên/email, cấu hình trong repo rồi chạy lại commit và push:

```bash
git config user.name "TEN_CUA_BAN"
git config user.email "EMAIL_GITHUB_CUA_BAN"
```

Nếu Git mở trình duyệt để đăng nhập thì hoàn tất đăng nhập tài khoản GitHub của bạn. Không dán mật khẩu hoặc token vào source code. Nếu terminal hỏi mật khẩu GitHub qua HTTPS, dùng trình quản lý đăng nhập của Git/GitHub hoặc token theo hướng dẫn chính thức, không dùng mật khẩu tài khoản thường.

Nếu `origin already exists`, kiểm tra trước bằng `git remote -v`; chỉ sửa khi bạn chắc đây đúng là project này:

```bash
git remote set-url origin https://github.com/YOUR_USERNAME/mathbridge-ai.git
```

Không dùng `--force` để giải quyết lỗi push. Nếu repo GitHub đã có file từ trước, dừng và kiểm tra lịch sử trước khi gộp.

## 4. Chạy website công khai trên GitHub Pages

1. Mở repository **mathbridge-ai** trên GitHub.
2. Vào **Settings → Pages**.
3. Trong **Build and deployment**, chọn **Source: Deploy from a branch**.
4. Chọn **Branch: main**, thư mục **/(root)**.
5. Bấm **Save**.
6. Theo dõi tác vụ triển khai ở tab **Actions**. Khi thành công, Pages sẽ hiển thị liên kết website.

Địa chỉ dự kiến theo mẫu:

```text
https://YOUR_USERNAME.github.io/mathbridge-ai/
```

Dùng liên kết GitHub trả về, vì username/tên repo của bạn có thể khác ví dụ. Chưa có website công khai nào được tạo khi bạn nhận bộ ZIP này.

Tệp `.nojekyll` đã có sẵn. Không cần `npm run build`, không cần cài framework. Các route dùng dấu `#`, ví dụ `.../mathbridge-ai/#lab`, nên tải lại trang con không cần cấu hình rewrite.

Nếu muốn website ở `https://YOUR_USERNAME.github.io/` thì tên repo phải là **YOUR_USERNAME.github.io**. Code vẫn chạy vì dùng đường dẫn tài nguyên tương đối.

Tài liệu chính thức: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## 5. Cập nhật sau này

Chỉnh code local và test trước, rồi:

```bash
git add .
git commit -m "Update MathBridge lessons and interface"
git push
```

GitHub Pages sẽ triển khai lại theo cấu hình đã chọn. Nếu bản cũ vẫn xuất hiện, kết nối mạng, tải lại trang, rồi kiểm tra Actions. Khi cập nhật một bộ tài nguyên mới, tăng hậu tố phiên bản `CACHE` trong `sw.js` và push cùng lần. Không xóa dữ liệu học tập để sửa lỗi giao diện nếu chưa sao lưu.

## 6. Render — lựa chọn thay thế

Bản hiện tại chỉ cần **Render Static Site**, không cần **Web Service**.

Trong Render: New → Static Site → nối repo GitHub, chọn nhánh main, rồi đặt:

| Trường | Giá trị |
|---|---|
| Root directory | Để trống nếu code ở gốc repo |
| Build command | `echo "Static site - no build required"` |
| Publish directory | `.` |

Có sẵn `render.yaml` nếu bạn muốn dùng Blueprint thay vì nhập tay. Kiểm tra cấu hình dịch vụ và giá hiển thị trên tài khoản trước khi triển khai. Dùng URL `onrender.com` do Render cấp.

Tài liệu chính thức: https://render.com/docs/static-sites

## 7. Những giới hạn cần hiểu

- Đây là phiên bản static MVP có thêm mô phỏng và demo các chức năng mở rộng; không phải toàn bộ hệ thống V2 trong đề án.
- Tiến độ ở một trình duyệt, không có tài khoản hoặc đồng bộ giữa nhiều học sinh.
- Mã lớp chỉ là nhãn demo. Không thể gửi mã này cho học sinh để tự tham gia từ máy khác.
- Trợ giảng và tạo phiếu dùng quy tắc, không phải ChatGPT/LLM. Không có API key hoặc phí AI.
- Các bài giảng, đáp án và học liệu là bản mẫu có AI hỗ trợ, chưa được giáo viên xác nhận. Không ghi “đã thẩm định” khi chưa có người thẩm định thực tế.
- 20 tài liệu nghĩa là 10 phiếu + 10 đáp án; mỗi tài liệu có PDF và DOCX ở cả hai ngôn ngữ (80 tệp tổng cộng). Không phải 20 bài học khác nhau.
- Trang cộng đồng có kế hoạch dự kiến, chưa có đối tác, số người dùng hay kết quả tác động được xác nhận.
- Nếu cần AI chat tự do, đăng nhập, lớp thật và thống kê cả lớp, bước tiếp theo là xây backend có phân quyền; khi đó mới cần dịch vụ như Render Web Service và cơ sở dữ liệu.

Khi đổi ngôn ngữ, ván trò chơi đang chơi sẽ bắt đầu lại. Phiếu học tập đã tạo/đang sửa giữ nguyên chữ bạn đã soạn; muốn phiếu ở ngôn ngữ mới, tạo một phiếu mới. Tên lớp và nội dung tự nhập không tự dịch. Việc khôi phục biểu mẫu khi đổi ngôn ngữ cần trình duyệt cho phép session storage.

## 8. Xử lý lỗi nhanh

| Vấn đề | Cách xử lý |
|---|---|
| `node` hoặc `npm` không được nhận diện | Cài Node.js LTS rồi mở lại terminal |
| `npm.ps1 cannot be loaded` | Dùng `npm.cmd start` trong PowerShell |
| `package.json not found` | `cd` vào đúng thư mục mathbridge-ai-bilingual có package.json |
| Trang trắng khi mở index.html | Dùng server và địa chỉ http://localhost:4173/ |
| `EADDRINUSE` | Dừng server đang chiếm cổng, hoặc đổi PORT bên dưới |
| PDF không mở khi mất mạng | Kết nối mạng rồi lưu 20 PDF trong Kho học liệu trước |
| Pages báo 404 | Kiểm tra source main /(root), file index.html ở gốc và trạng thái Actions |
| Tiến độ biến mất khi đổi máy | Dữ liệu chỉ lưu cục bộ; dùng xuất/nhập JSON |

Đổi cổng trên PowerShell:

```powershell
$env:PORT=4174
npm.cmd start
```

macOS / Linux:

```bash
PORT=4174 npm start
```

Sau đó mở http://localhost:4174/.
