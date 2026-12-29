# XANH AI DRIVER 2.0

PWA cho tài xế xe máy điện: bản đồ, GPS, mở Google Maps, ghi cuốc, ước tính chi phí/lợi nhuận, nhật ký, sao lưu dữ liệu và trợ lý AI văn bản/giọng nói.

## Triển khai lên Vercel

1. Giải nén ZIP.
2. Tạo một GitHub repository mới (khuyến nghị) hoặc sao lưu repository cũ.
3. Upload **toàn bộ nội dung bên trong** thư mục `xanh-ai-driver-2`, giữ nguyên cấu trúc, đặc biệt thư mục `api`.
4. Import repository vào Vercel hoặc để Vercel tự deploy nếu repo đã kết nối.
5. Trong Vercel → Project → Settings → Environment Variables, thêm:
   - `OPENAI_API_KEY` = API key của bạn
   - `OPENAI_MODEL` = `gpt-4o-mini` (có thể đổi sang model bạn được cấp quyền)
6. Redeploy project. Vào ứng dụng → Cài đặt → Kiểm tra kết nối AI.

**Không đưa API key vào app.js, index.html, GitHub hoặc gửi trong chat.** API usage có thể phát sinh phí riêng; hãy đặt hạn mức chi tiêu tại nhà cung cấp API.

## Cài trên iPhone

Mở URL Vercel bằng Safari → nút Chia sẻ → Thêm vào Màn hình chính.

## Tính năng và giới hạn

- Bản đồ dùng Leaflet + OpenStreetMap; cần Internet để tải bản đồ nền.
- GPS chỉ hoạt động sau khi người dùng cấp quyền và trang được mở qua HTTPS.
- Google Maps mở điều hướng đến ghim đã chọn; nếu GPS chưa được cấp, Google Maps tự chọn điểm xuất phát.
- Các điểm trên bản đồ là điểm tham khảo được khai báo sẵn, không phải dự báo nhu cầu hay dữ liệu điều phối thời gian thực.
- Doanh thu, km, thời gian chờ và quan sát do người dùng tự nhập; dữ liệu được lưu trong localStorage trên trình duyệt hiện tại.
- Voice input dùng Web Speech API tùy hỗ trợ trình duyệt; đọc câu trả lời dùng SpeechSynthesis.
- AI gọi qua `/api/chat` trên Vercel để API key không lộ ở trình duyệt.
- Service worker lưu vỏ ứng dụng để hỗ trợ mở lại; bản đồ, AI và Google Maps cần Internet.
- Đây là ứng dụng độc lập, không phải sản phẩm chính thức của Xanh SM và không đọc dữ liệu nội bộ của Xanh SM.

## Cấu trúc

- `index.html`, `style.css`, `app.js`: PWA frontend
- `api/chat.js`: Vercel serverless endpoint cho AI
- `manifest.webmanifest`, `sw.js`, `icon.svg`: cài đặt và cache PWA
- `package.json`: metadata tối thiểu
