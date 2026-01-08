# Thư Gửi Thảo 💌

Trang web lãng mạn với hiệu ứng đặc biệt dành tặng người yêu.

## Cấu trúc thư mục

```
thaoiu/
├── index.html          # File HTML chính
├── style.css           # File CSS styling
├── script.js           # File JavaScript xử lý logic
├── music.mp3           # File nhạc nền (cần thêm)
├── images/             # Thư mục chứa ảnh
│   ├── photo1.jpg
│   ├── photo2.jpg
│   ├── photo3.jpg
│   ├── photo4.jpg
│   ├── photo5.jpg
│   ├── photo6.jpg
│   ├── photo7.jpg
│   └── photo8.jpg
└── README.md           # File hướng dẫn này
```

## Hướng dẫn sử dụng

### 1. Thêm nhạc nền

- Đặt file nhạc với tên `music.mp3` vào thư mục gốc (cùng cấp với `index.html`)
- File nhạc sẽ tự động phát khi người dùng click vào phong bì

### 2. Thêm ảnh

- Đặt 8 bức ảnh vào thư mục `images/`
- Đặt tên file theo thứ tự: `photo1.jpg`, `photo2.jpg`, ..., `photo8.jpg`
- Khuyến nghị: Ảnh có tỷ lệ 4:3 hoặc 3:4 để hiển thị đẹp nhất
- Định dạng: JPG, PNG, hoặc WebP

### 3. Chạy trang web

- Mở file `index.html` bằng trình duyệt web
- Hoặc sử dụng local server (khuyến nghị):
  ```bash
  # Với Python
  python -m http.server 8000
  
  # Với Node.js (npx)
  npx http-server
  ```

### 4. Sử dụng

1. Nhập tên: "Hà Thu Thảo" (không phân biệt hoa thường)
2. Xem hiệu ứng loading với trái tim đập
3. Click vào phong bì để mở thư
4. Thưởng thức bức thư chạy chữ và gallery ảnh

## Tùy chỉnh

### Thay đổi nội dung thư

Mở file `script.js` và chỉnh sửa biến `letterContent` ở đầu file:

```javascript
const letterContent = `Nội dung thư của bạn ở đây...`;
```

### Thay đổi tên đăng nhập

Mở file `script.js` và chỉnh sửa biến `correctName`:

```javascript
const correctName = 'Tên của bạn';
```

### Thay đổi tốc độ gõ chữ

Trong hàm `typeWriter()` ở file `script.js`, thay đổi giá trị `50` (milliseconds):

```javascript
setTimeout(typeWriter, 50); // Thay đổi 50 thành giá trị khác
```

## Tính năng

- ✅ Màn hình đăng nhập với xác thực tên
- ✅ Hiệu ứng loading với trái tim đập
- ✅ Phong bì thư có thể click để mở
- ✅ Hiệu ứng typewriter cho nội dung thư
- ✅ Gallery ảnh Polaroid style với hiệu ứng treo dây
- ✅ Nhạc nền tự động phát khi mở thư
- ✅ Responsive design cho mobile và desktop
- ✅ Phong cách lãng mạn với màu hồng pastel

## Lưu ý

- Trình duyệt có thể chặn autoplay nhạc, nên nhạc chỉ phát khi người dùng click vào phong bì
- Nếu ảnh không tìm thấy, khung ảnh sẽ tự động ẩn
- Đảm bảo file nhạc và ảnh có quyền truy cập đúng

## Hỗ trợ trình duyệt

- Chrome/Edge (khuyến nghị)
- Firefox
- Safari
- Opera

---

Made with ❤️ for Thảo

