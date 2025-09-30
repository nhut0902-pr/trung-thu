# 🎵 Hướng dẫn thêm nhạc MP3 vào website Trung Thu

## ⚠️ LỖI THƯỜNG GẶP: "Không tìm thấy file nhạc"

### 🔍 Triệu chứng:
- ❌ Thông báo "Không tìm thấy file: 'nhac trung thu.mp3'"
- 🔄 Website tự động chuyển sang "Nhạc dự phòng"
- 🚨 Popup hỏi có muốn upload file khác không

### 🛠️ CÁCH KHẮC PHỤC:

#### ✅ Giải pháp 1: Đặt đúng file MP3
```
📁 Cấu trúc thư mục ĐÚNG:
trung-thu/
├── index.html
├── nhac trung thu.mp3  ← File này BẮT BUỘC phải có!
├── styles.css
├── creative-styles.css
├── script.js
└── README.md
```

#### ✅ Giải pháp 2: Kiểm tra tên file
- 📝 Tên file PHẢI CHÍNH XÁC: **"nhac trung thu.mp3"**
- 🔤 Chú ý: có dấu CÁCH giữa "nhac" và "trung" và "thu"
- 📱 Đuôi file phải là **.mp3**

#### ✅ Giải pháp 3: Upload file mới
1. Khi thấy popup lỗi, click **"OK"**
2. Chọn file MP3 từ máy tính
3. File sẽ được sử dụng ngay lập tức

### Phương pháp 1: Upload trực tiếp từ giao diện
1. **Mở website** và tìm điều khiển nhạc ở góc trên bên phải
2. **Click vào nút 📁** (nút upload màu xanh)
3. **Chọn file MP3** từ máy tính của bạn
4. **File sẽ được tải lên** và phát ngay lập tức
5. **Tên file** sẽ hiển thị bên dưới nút điều khiển

### Phương pháp 2: Thay thế file MP3 trong code
1. **Đặt file MP3** vào thư mục website (cùng cấp với index.html)
2. **Sửa trong script.js**, tìm dòng:
   ```javascript
   audioElement.src = createTraditionalMelody();
   ```
3. **Thay thế bằng**:
   ```javascript
   audioElement.src = 'ten-file-nhac.mp3'; // Thay bằng tên file của bạn
   ```

## 🎼 Gợi ý nhạc Trung Thu phù hợp:

### Nhạc truyền thống Việt Nam:
- **"Trăng Thu"** - Nhạc dân ca
- **"Đêm Trung Thu"** - Nhạc thiếu nhi
- **"Rước đèn ông sao"** - Nhạc truyền thống
- **"Cung đàn mẹ ru"** - Nhạc ru truyền thống

### Nhạc không lời phù hợp:
- **Nhạc guzheng** (đàn tranh Trung Quốc)
- **Nhạc sáo trúc** truyền thống
- **Nhạc thiền** thanh tịnh
- **Ambient music** với chủ đề trăng/đêm

## ⚙️ Các định dạng được hỗ trợ:
- ✅ **MP3** (khuyên dùng)
- ✅ **WAV**
- ✅ **OGG**
- ✅ **M4A**
- ✅ **FLAC**

## 🔧 Tính năng điều khiển nhạc:

### Nút điều khiển:
- **🎵** = Nhạc đang tắt
- **🎶** = Nhạc đang phát (có animation)

### Thanh âm lượng:
- **Kéo trái/phải** để điều chỉnh âm lượng
- **Mặc định**: 30%
- **Phạm vi**: 0-100%

### Nút upload:
- **📁** = Upload file nhạc mới
- **Màu xanh** = Sẵn sàng upload
- **Animation** khi hover

### Thông tin nhạc:
- **Hiển thị tên file** đang phát
- **"Nhạc mặc định"** = Đang dùng nhạc tự tạo
- **Tên file MP3** = Đang phát file đã upload

## 🎯 Lưu ý quan trọng:

### Về file MP3:
- **Kích thước**: Nên dưới 10MB để tải nhanh
- **Chất lượng**: 128-320 kbps là đủ cho web
- **Thời lượng**: 2-5 phút, nhạc sẽ lặp lại tự động
- **Âm lượng**: File không quá to để tránh làm giật mình người dùng

### Về trải nghiệm:
- **Nhạc tự động lặp** khi hết bài
- **Nhạc dừng** khi chuyển tab (tiết kiệm pin)
- **Nhạc tiếp tục** khi quay lại tab
- **Lưu âm lượng** theo lựa chọn người dùng

### Về tương thích:
- **Desktop**: Hỗ trợ đầy đủ tất cả tính năng
- **Mobile**: Có thể cần tương tác người dùng để bắt đầu phát nhạc
- **Trình duyệt**: Chrome, Firefox, Safari, Edge đều hỗ trợ

## 🚀 Deploy lên Netlify:

Khi deploy website lên Netlify:
1. **File MP3 cứng** (trong code) sẽ được upload cùng
2. **File upload từ giao diện** chỉ tồn tại trong phiên làm việc
3. **Để nhạc vĩnh viễn**: Nên đặt file MP3 trong thư mục và sửa code

## 🎉 Kết quả:

Website của bạn bây giờ có:
- ✅ **Phát nhạc MP3** thật từ file
- ✅ **Upload nhạc mới** trực tiếp từ giao diện  
- ✅ **Điều khiển âm lượng** chính xác
- ✅ **Hiển thị tên bài hát** đang phát
- ✅ **Giao diện đẹp** và dễ sử dụng
- ✅ **Tương thích mobile** hoàn hảo

**Hãy thử tải lên một bài nhạc Trung Thu yêu thích và tận hưởng không khí lễ hội! 🌕🏮**