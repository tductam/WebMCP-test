### Yêu cầu

Để sử dụng WebMCP, bạn cần:

- **Chrome:** Phiên bản 146.0.7672.0 trở lên.
- **Flags:** Cờ "WebMCP for testing" phải được bật (Enabled).

### Cài đặt

1. Tải Chrome Beta [https://www.google.com/chrome/beta/](https://www.google.com/chrome/beta/)
2. Mở Chrome và đi đến đường dẫn `chrome://flags/#enable-webmcp-testing`
3. Chuyển nút cờ sang mục **Enabled**.
4. Khởi động lại Chrome để áp dụng thay đổi.

### Cài đặt Extension Chrome

Cài đặt extension **Model Context Tool Inspector Extension** [https://chromewebstore.google.com/detail/model-context-tool-inspec/](https://chromewebstore.google.com/detail/model-context-tool-inspec/gbpdfapgefenggkahomfgkhfehlcenpd) để xem WebMCP hoạt động như thế nào qua bản dùng thử (demo) trực tiếp. Tiện ích này cho phép kiểm tra các tool đã được đăng ký, thực thi chúng một cách thủ công hoặc cho chạy qua kiểm thử với api gemini.

### Chạy WebMCP Demo của project 

```bash
npx --yes serve -p 8080
```

### WebMCP Demo sẵn có

- [Travel Demo (React) | WebMCP Imperative Demo](https://googlechromelabs.github.io/webmcp-tools/demos/react-flightsearch/)
- [Le Petit Bistro | WebMCP Declarative Demo](https://googlechromelabs.github.io/webmcp-tools/demos/react-form/)


