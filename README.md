# 🌕 Tết Trung Thu - Trang Web Lễ Hội Trăng Rằm

Một trang web tĩnh đẹp, tương thích đa thiết bị, kỷ niệm Tết Trung Thu của người Việt Nam. Trang web này có truyền thuyết Chú Cuội, phong tục truyền thống, và các yếu tố tương tác để giới thiệu lễ hội văn hóa được yêu thích này.

## ✨ Tính năng

- **Thiết kế tương thích**: Hoạt động hoàn hảo trên tất cả các thiết bị (máy tính, máy tính bảng, điện thoại)
- **Các yếu tố tương tác**: Đèn lồng bay, hạt bụi lơ lửng, và cuộn trơn mượt mà
- **🎵 Nhạc nền**: Nhạc truyền thống với điều khiển âm lượng
- **🕒 Đếm ngược Trung Thu**: Đồng hồ đếm ngược thời gian thực đến Tết Trung Thu 2024
- **🎮 Trò chơi tìm Chú Cuội**: Game tương tác với điểm số và hiệu ứng đặc biệt
- **🎨 Khu vực sáng tạo**: Bao gồm 4 tính năng sáng tạo tuyệt vời:
  - **🏮 Viết lời chúc**: Viết lời chúc lên đèn lồng với animation đẹp
  - **💬 Thiệp điện tử**: Tạo thiệp chúc mừng với nhiều template
  - **🎨 Tô màu**: Trang tô màu tương tác cho trẻ em
  - **📷 Khung ảnh**: Chụp selfie với khung ảnh Trung Thu
- **Nội dung văn hóa**: 
  - Truyền thuyết Chú Cuội (Người trên mặt trăng)
  - Phong tục và đồ ăn truyền thống
  - Các hình ảnh đẹp mắt
- **Công nghệ web hiện đại**: HTML5, CSS3, JavaScript ES6, Web Audio API, Canvas API
- **Tối ưu hóa cho Netlify**: Sẵn sàng triển khai ngay lập tức

## 🚀 Triển khai nhanh lên Netlify

### Phương pháp 1: Kéo và thả (Dễ nhất)
1. Truy cập [Netlify](https://www.netlify.com/)
2. Đăng ký hoặc đăng nhập vào tài khoản của bạn
3. Kéo và thả toàn bộ thư mục dự án vào khu vực triển khai
4. Trang web của bạn sẽ hoạt động trong vài phút!

### Phương pháp 2: Kho lưu trữ Git
1. Đẩy mã này lên kho GitHub của bạn
2. Kết nối tài khoản GitHub với Netlify
3. Chọn kho lưu trữ này để triển khai
4. Netlify sẽ tự động triển khai khi bạn đẩy thay đổi

### Phương pháp 3: Netlify CLI
```bash
# Cài đặt Netlify CLI
npm install -g netlify-cli

# Đăng nhập vào Netlify
netlify login

# Triển khai trang web
netlify deploy --prod --dir .
```

## 📁 Cấu trúc dự án

```
trang-web-trung-thu/
├── index.html              # Tập tin HTML chính
├── styles.css              # Kiểu CSS chính và hoạt ảnh
├── creative-styles.css     # Kiểu CSS cho các tính năng sáng tạo
├── script.js               # Chức năng JavaScript đầy đủ
├── netlify.toml            # Cấu hình Netlify
└── README.md               # Tài liệu dự án
```

## 🎨 Tính năng thiết kế

- **Bảng màu**: Nền gradient với màu sắc truyền thống Việt Nam
- **Kiểu chữ**: Playfair Display cho tiêu đề, Inter cho nội dung
- **Hoạt ảnh**: 
  - Đèn lồng bay lơ lửng
  - Ngôi sao nhấp nháy
  - Chuyển đổi pha trăng
  - Hiệu ứng cuộn trơn mượt mà
  - Trạng thái hover tương tác

## 📱 Điểm ngắt tương thích

- **Máy tính**: 1200px trở lên
- **Máy tính bảng**: 768px - 1199px
- **Điện thoại**: Dưới 768px

## 🌟 Các yếu tố tương tác

1. **Điều hướng**: Cuộn trơn mượt mà giữa các phần
2. **Phần Hero**: Pha trăng hoạt ảnh và đếm ngược thời gian thực
3. **🎵 Nhạc nền**: Điều khiển phát/tạm dừng nhạc truyền thống
4. **Phần câu chuyện**: Hình minh họa mặt trăng tương tác với nhân vật
5. **Thẻ truyền thống**: Hiệu ứng hover và hoạt ảnh click
6. **Thư viện**: Hình ảnh giữ chỗ tương tác
7. **🎮 Trò chơi tìm Chú Cuội**: Game với điểm số, thời gian, và hiệu ứng particle
8. **🎨 Khu vực sáng tạo**: 4 tính năng sáng tạo cho mọi lứa tuổi:
   - **🏮 Viết lời chúc**: Tạo lời chúc cá nhân trên đèn lồng
   - **💬 Thiệp điện tử**: Thiết kế và tải xuống thiệp chúc mừng
   - **🎨 Tô màu**: Trải nghiệm tô màu kỹ thuật số cho trẻ em
   - **📷 Khung ảnh**: Chụp ảnh selfie với camera và khung Trung Thu
9. **Menu di động**: Menu hamburger cho thiết bị di động

## 🛠️ Tùy chỉnh

### Thay đổi màu sắc
Chỉnh sửa các biến CSS trong `styles.css`:
```css
:root {
  --primary-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  --accent-gradient: linear-gradient(45deg, #f093fb 0%, #f5576c 100%);
}
```

### Thêm nội dung
- **Câu chuyện**: Thêm chương mới trong phần `.story-chapters`
- **Truyền thống**: Thêm thẻ mới trong `.traditions-grid`
- **Thư viện**: Thêm mục mới trong `.gallery-grid`

### Tối ưu hóa hiệu suất
Trang web đã được tối ưu hóa với:
- Hình ảnh nén (dựa trên emoji để tải ngay lập tức)
- CSS và JavaScript đã thu gọn
- Tiêu đề cache phù hợp trong `netlify.toml`
- Cấu trúc thân thiện với SEO

## 🌐 Hỗ trợ trình duyệt

- Chrome (mới nhất)
- Firefox (mới nhất)
- Safari (mới nhất)
- Edge (mới nhất)
- Trình duyệt di động (iOS Safari, Chrome Mobile)

## 📄 Giấy phép

Dự án này là mã nguồn mở và có sẵn theo [Giấy phép MIT](LICENSE).

## 🤝 Đóng góp

Hãy thoải mái đóng góp cho dự án này bằng cách:
1. Thêm thêm câu chuyện truyền thống
2. Cải thiện hoạt ảnh
3. Thêm hỗ trợ đa ngôn ngữ
4. Tăng cường khả năng tiếp cận

## 🎉 Demo trực tuyến

Sau khi triển khai trên Netlify, trang web của bạn sẽ có URL như:
`https://ten-trang-web-cua-ban.netlify.app`

---

**Được tạo với ❤️ vì văn hóa Việt Nam và truyền thống đẹp đế của Tết Trung Thu**

## 👨‍💻 Tác giả

**Created by @Nhutcoder**
- ✨ Developed with passion for Vietnamese culture
- 🌕 Interactive Mid-Autumn Festival Experience  
- 💻 Full-stack web development with modern technologies
- 🎨 Creative features for all ages

---

🏮 Chúc mừng Tết Trung Thu! 🌕