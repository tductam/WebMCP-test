# WebMCP Bản xem trước sớm (Early Preview)

**Tác giả:**
- Alexandra Klepper
- Andre Bandarra
- Carlos Giraldo
- François Beaufort

**Liên hệ:**
- Câu hỏi & Phản hồi (Questions & Feedback)
- Báo cáo lỗi (Bug reports)

**Cập nhật:**
10 tháng 2, 2026

## Giới thiệu
WebMCP là một đề xuất tiêu chuẩn web nhằm cung cấp các công cụ có cấu trúc cho các tác nhân AI (AI agents) trên các trang web hiện có. Điều này sẽ thay thế việc "bóc tách dữ liệu màn hình" (screen-scraping) bằng khả năng tương tác trang và trích xuất kiến thức mạnh mẽ, hiệu suất cao. WebMCP cung cấp JavaScript và chú thích các thành phần biểu mẫu HTML để các trình duyệt tự động (agentic browsers) biết chính xác cách tương tác với các tính năng của trang nhằm hỗ trợ trải nghiệm người dùng.

Bằng cách cung cấp các API cho tác nhân trình duyệt, WebMCP cải thiện đáng kể hiệu suất và độ tin cậy khi các tác nhân AI thực hiện hành động.

Dưới đây là một số ví dụ về cách WebMCP có thể được áp dụng cho trang web của bạn:
- Trang web của Example Airline cung cấp một công cụ `book_flight`. Các tác nhân sử dụng công cụ này để gửi trực tiếp dữ liệu hành khách có cấu trúc, thay vì phải đoán cách nhập dữ liệu dựa trên giao diện lịch trình của Example Airline vốn được thiết kế cho người dùng con người.
- Các cổng thông tin y tế hoặc pháp lý phức tạp chú thích các biểu mẫu như một công cụ `submit_application`. Tác nhân có thể ánh xạ dữ liệu vào các trường một cách chính xác và ngay lập tức, thay vì nhập lặp lại dữ liệu ở các trường bị sai. Ví dụ: hệ thống chỉ định rõ một trường yêu cầu họ tên theo pháp luật đầy đủ so với các trường họ và tên riêng biệt.
- Trang cài đặt dành cho nhà phát triển cung cấp công cụ `run_diagnostics`, nhờ đó tác nhân có thể kích hoạt các bản sửa lỗi thường bị ẩn sâu trong các menu lồng nhau.

## Mục đích
WebMCP thu hẹp khoảng cách giữa các ứng dụng web và tác nhân AI bằng cách cung cấp một giao thức tương tác. Thay vì tác nhân phải đoán mục đích của một nút bấm hay cấu trúc của một biểu mẫu, trang web có thể công khai rõ ràng giao diện của nó. Giao thức này định ra:

- **Khám phá (Discovery):** Một cách chuẩn hóa để các tác nhân truy vấn xem trang web có hỗ trợ chính xác những công cụ nào, chẳng hạn như `checkout` (thanh toán) hoặc `filter_results` (lọc kết quả).
- **Lược đồ JSON (JSON Schemas):** Các định nghĩa rõ ràng về đầu vào và kết quả đầu ra dự kiến, nhằm giảm thiểu sự ảo giác (hallucination) hoặc việc hiểu sai của AI.
- **Trạng thái (State):** Sự thống nhất chung về ngữ cảnh hiện tại của trang, nhờ đó tác nhân biết những tài nguyên nào có sẵn để tương tác trong thời gian thực.

## Các mục tiêu của bản xem trước sớm
Mục tiêu của chúng tôi đối với bản xem trước sớm của WebMCP là để nắm bắt các chủ đề sau:

- **Các tình huống sử dụng (Use cases):** Xác định các trường hợp bạn nghĩ mình sẽ sử dụng WebMCP và cách nó hỗ trợ một nhiệm vụ cụ thể.
- **Tính khả dụng và thiết kế API:** Phản hồi về tính trải nghiệm công thái học (ergonomics) của các API WebMCP. Có những hàm nào bạn mong đợi được tìm thấy trong API nhưng chưa tồn tại không?
- **Hệ sinh thái công cụ:** Gỡ lỗi, kiểm thử và xác minh các định nghĩa công cụ bằng các bài đánh giá (evaluations/evals).
- **Các vấn đề về triển khai:** Các lỗi (bugs) hoặc điểm tắc nghẽn trong quá trình triển khai thực tế trên Chrome. Xin lưu ý rằng đây là bản xem trước sớm - sẽ có khả năng cao có lỗi, điểm vấp váp và chúng tôi hy vọng bạn sẽ giúp chúng tôi tìm ra chúng.

Chúng tôi mong muốn nhận được phản hồi của bạn để định hình xây dựng sự thấu hiểu cho chúng tôi.

## Mức độ khả dụng
WebMCP hiện đang khả dụng dưới dạng được thiết lập qua một cờ (flag) ẩn trong Chrome 146. Tìm hiểu thêm về Chrome flags.

### Yêu cầu
Để sử dụng WebMCP, bạn cần:
- **Chrome:** Phiên bản 146.0.7672.0 trở lên.
- **Flags:** Cờ "WebMCP for testing" phải được bật (Enabled).

### Cài đặt
1. Mở Chrome và đi đến đường dẫn `chrome://flags/#enable-webmcp-testing`
2. Chuyển nút cờ sang mục **Enabled**.
3. Khởi động lại Chrome để áp dụng thay đổi.

## Demo (Bản dùng thử)

### Cài đặt Tiện ích mở rộng Chrome
Cài đặt tiện ích mở rộng **Model Context Tool Inspector Extension** để xem WebMCP hoạt động như thế nào qua bản dùng thử (demo) trực tiếp. Tiện ích này cho phép bạn kiểm tra các hàm đã được đăng ký, thực thi chúng một cách thủ công hoặc cho chạy qua kiểm thử với một tác nhân.

**Liệt kê các công cụ đã được đăng ký**
Tiện ích này đóng vai trò tựa như một giao diện giám sát cho API `navigator.modelContext`, đi cùng API thực nghiệm là `navigator.modelContextTesting`. Nó sẽ cấp một danh sách liệt kê tất cả mọi công cụ được đăng ký có trong tab (thẻ duyệt web) ở trạng thái đang mở.
Tiện ích tự nhận diện được các công cụ đăng ký dưới cả phương pháp lệnh định danh (imperative methods), ví dụ như `registerTool()` và `provideContext()`, cùng phương pháp khai báo (declarative) bằng sử dụng chú giải từ mẫu HTML định sẵn.
Đối với mỗi công cụ đăng ký lên, nó cũng cho hiển thị tên, tóm tắt và lược đồ đầu vào (file JSON) phục vụ công cụ này.

**Gọi thực thi các công cụ theo thủ công**
Một mục tiêu quan trọng dành riêng của công cụ mở rộng này để mang tới cho bạn tự điều hướng nhằm loại tính không rõ ràng từ một bên tác nhân khi mới mẻ kiểm nghiệm cấu trúc ban đầu này.
Bên làm phần mềm hoàn toàn làm được việc tự điền tham trị chỉ phụ thuộc các dữ kiện tại bảng yêu cầu của công cụ bằng trực tiếp bên diện mạo của tiện ích trình duyệt.
Khi thực thi xảy đến, tính năng mở rộng đó sẽ tác động chạy bằng hàm thực hiện (định theo công cụ dạng hàm/imperative) hay ấn điều phối vào biểu mẫu khai định đã giao cấu cho trước nó rồi bày phần được gọi và đáp lên mặt hiển thị (kết xuất giá trị lại).
Tính năng mở rộng đó đem tới bảng lỗi thật sâu cho thông báo sự thể với bảng phụ trợ DevTools hợp lực tại khi việc đó sụp không thành, thì qua vậy bạn biết chuẩn tại mô tả lược đồ đang chưa tốt với lúc nhập vào hay do lúc quá trình bị dính vấn đề trong lúc tiến chạy xử trình.

**Nói chuyện với Tác nhân**
Tiện ích cũng tích hợp hỗ trợ cho Gemini API để mô phỏng những tương tác của máy tác nhân ở trong cảnh ngoài đời.
Người tham gia được quyền nói ra những câu bằng theo tiếng của tự nhiên thường thấy để coi việc chiếc tác nhân có biết tìm để vận hàm các bộ công cụ WebMCP hiệu nghiệm ra sao không.
Hiện ở bước này đã dùng cho truy xuất tới đời model LLM `gemini-2.5-flash`.
Chất lượng tính tạo lập nên thế này đem mang tới cho các lập trình viên gia tốc chất lượng lên các mô hình tóm lướt và dàn lược đồ qua mức máy móc AI biết bật chuẩn những loại thông tính hợp cho thông lượng lệnh đúng với hàm đi theo thực diễn chuẩn.
*(Lưu ý: Cái này không hẳn có quan hệ cấu thành tính năng với chức tính Gemini đang thiết đặt trên thanh Chrome đâu).*

### Bản Demo dùng thử trực tiếp
Cùng thám hiểm với các công dụng từ WebMCP mang thông qua bản dùng trang để book du lịch của bên hãng tôi:
[https://googlechromelabs.github.io/webmcp-tools/demos/react-flightsearch/](https://googlechromelabs.github.io/webmcp-tools/demos/react-flightsearch/)

**Xem các nhóm thiết kế công cụ đăng lên**
Khởi tính qua cái tiện ích đi liền tên **Model Context Tool Inspector** sau để nó tại trình, rẽ tiến tới web kia ở trên (https://googlechromelabs.github.io/webmcp-tools/demos/react-flightsearch/).
Tiện ích cũng sẽ nháy sáng thể hiện có đồ nghề chức năng của trang đưa có vào tại vùng làm web hiển hiện.
Bấm thẳng chuột lại cái tiện ích. Ngươi nhìn sẽ ngó luôn 1 lô gồm loại này những danh chức năng mà trong nó để sẵn kèm theo cả bảng nhập biến đi vào làm khuôn diễn tả.
*Những sự xảy đến:* Cái Model Context Tool Inspector kia vừa thực đem hút lấy được thứ cài gọi qua bằng hàm `registerTool` hay là từ `providedContext`, ứng cho sự đi theo cùng danh hình, tóm dòng và thêm thông tính định dữ liệu mang. Thể giúp tính năng lợi ích dành kiểm thử (debug) phần mềm tại cách các dòng mã có đang gọi xuất ứng hoàn theo phần diện mặt tại trang không.

**Thực gọi chạy công cụ searchFlights kiểu tay**
Với tiện ích Model Context Tool Inspector Extension đã lập đặt cho duyệt trang, chuyển sang đi đến web (như trên), tiến mở tính trên duyệt trang.
Tại bề diện bên phía cuối màn đồ xài, thì cái chữ ghi phần xài cho `searchFlights` ắt theo chiều nhận ra sẵn khi trúng mục trên đó rồi. Nếu nó mà chửa bật lên trúng, nên nhớ tìm tự thay giá biến theo để trong khung ô thả mang là chữ tên “searchFlights”.
Bổ túc lượng chữ định bằng code xuống mảng trống “Input Arguments”:
```json
{
   "origin": "LON",
   "destination": "NYC",
   "tripType": "round-trip",
   "outboundDate": "2026-06-10",
   "inboundDate": "2026-06-17",
   "passengers": 2
}
```
Sau đó bấm vào chức “Execute Tool”.
*(Cần thiết nhớ: Cái mô phỏng web đó nay chỉ đem được cái gọi nhận qua bay đoạn từ LON kéo đến NYC đi quay cả chiều mà thôi. Có sửa giá dữ biến gì nó cũng có bật kêu tới hàm kia gọi vào trúng thôi, điều nó trả về thì sẽ im bặt hông cấp lên diện web biểu)*
*Cái sự việc là này nè:* Bộ phần bên mở rộng trình này đã khởi gọi thi bằng chĩa lệnh luôn thẳng tại tên dùng dữ đưa, thay qua biến thay số đưa tới ứng. Tính hiệu năng mang lại từ trò trên sẽ dùng xem chức gọi cho phần tay xây ứng vào như kia chuẩn theo định chưa, không dồn phần đó chạy lên qua ngôn ngữ siêu rộng (như LLM) tự diễn tiếng nói ta qua đi bằng gọi tới số vô hàm được đâu.

**Thi hành searchFlights dùng gọi điệp tự nhiên**
Bên với bộ mở tính dùng trình Model Context kia đang bật định, mở theo trang web lúc kia xong sau cùng khích mục mở ứng trình trên màn duyệt xài.
Ấn xài chức năng cất **Set a Gemini API key** bỏ cái khoá Gemini API để vận bật con người AI kia. Lấy key (khoá) ở đâu thì qua AI Studio.
Thảy mảng chữ tự văn này tại ô để “User Prompt” kéo click Send là Gửi đi:
> Search flights from LON to NYC leaving next Monday and returning after a week for 2 passengers.
*(Lưu ý: Web tính năng test trên thì phục gọi bay chỉ quanh 1 vòng đi khứ đoạn LON và NYC hồi mà nha).*
*Việc được tính là thế ra:* Cái ứng chức tại kia mang câu gọi văn yêu lệnh kia thẳng vào đến máy lớn Gemini 2.5 Flash, cùng tính được phần quy cho tên của cái Function Calling có của Web. Model (mô lớn ngôn tự) đã truyền đáp đợt chức ở trang lấy hàm vào định theo đi cùng cả biến lượng dữ vô xong qua cuối cái ứng gọi nó.

### Tài nguyên để tìm Demo
Nguồn tài ví dụ đã được chốt và mở lên trên cho theo dạng cách làm code bằng gọi mệnh hay ghi diễn báo thì cho vào phần này ở dưới:
- [Travel Demo (React) | WebMCP Imperative Demo](https://googlechromelabs.github.io/webmcp-tools/demos/react-flightsearch/)
- [Le Petit Bistro | WebMCP Declarative Demo](https://googlechromelabs.github.io/webmcp-tools/demos/react-form/)
Bạn cứ việc tham, soi cũng có thể quậy khám bên mảng gốc nơi đó có tạ GitHub.

## Lược độ tổng của API
Tại đây cho chạy đi trên bằng 2 loại:
- API theo định (với API Mệnh Lệnh/Imperative API)
- API bằng tính (với API Khai báo/Declarative API)

### API Mệnh lệnh (Imperative API)
Đưa cái loại này để rào tính năng và gọi xài từ mảng tiêu cho JS (Javascript).

**registerTool**
Sử dụng hàm `registerTool` để đút đi theo luôn chức ứng đơn mới với cái cục bộ chung đi mà lại không triệt các công năng nọ.
```javascript
window.navigator.modelContext.registerTool({
  name: "addTodo",
  description: "Add a new item to the todo list",
  inputSchema: {
    type: "object",
    properties: {
      text: { type: "string" }
    }
  },  
  annotations: {
    readOnlyHint: "true"
  },
  execute: ({ text }) => {
    return { content: [{ type: "text", text: `Added todo: ${text}` }] };
  }
});
```

**unregisterTool**
Dùng hàm `unregisterTool` cho việc gỡ gọi từ loại tính nào qua bằng lấy chữ theo gọi cho đúng.
```javascript
window.navigator.modelContext.unregisterTool("addTodo");
```

**provideContext**
`provideContext` ở dạng này theo hàm được cho là để thay tạo cái chức bộ nhiều luôn các mục ứng tại đi 1 lần gộp lại. Khi như theo vậy nó bọc và tháo dỡ toàn bản có trước cho đăng lại để có độ định tuỳ nếu ở môi lúc tính cách hoạt động theo app có ứng chuyển nhiều theo lớn.
```javascript
window.navigator.modelContext.provideContext({
  tools: [{
    name: "addTodo",
    description: "Add a new item to the todo list",
    inputSchema: {
      type: "object",
      properties: {
        text: { type: "string" }
      }
    },
    execute: ({ text }) => {
      return { content: [{ type: "text", text: `Added todo: ${text}` }] };
    }
  }, {
    name: "markComplete",
    description: "Mark a todo item as complete",
    inputSchema: {
      type: "object",
      properties: {
        id: { type: "string" }
      }
    },
    execute: ({ id }) => {
      return { content: [{ type: "text", text: `Marked ${id} as complete` }] };
    }
  }]
});
```

**clearContext**
Xài qua lệnh gọi lại cho hàm cái thứ đó tức thào rời cho đi toàn diện theo tập đi cùng 1 đợt.
```javascript
window.navigator.modelContext.clearContext()
```

### API Khai báo (Declarative API)
Lấy bộ trên để nhằm dịch chuyển đi theo cách không xài người bằng tự ứng qua đổi từ mẫu nhập vào (form) tiêu chuẩn tại HTML biến hoá làm công vụ WebMCP thì bằng việc lấy qua bộ điểm phụ giải (annotations) cho vào đi cùng. Chú lại thế này diễn định ra chữ hiệu và điểm cần dùng nhằm công cụ cho tới theo 2 thứ tính: `toolname` cùng `tooldescription` có ở mảng khối thẻ bao HTML `<form>`, lại để các phân định nhập (form fields) thì xài tạo với tính y như là dữ đi điệm (parameter) từ khối công có. Cái bên hệ trình chạy duyện web thì đi tiếp tự biến tụi cấu ở kia cho vào có cho một mô kết rành mạch ra mà thứ AI đọc tiếp định giải tự nhận thấy vận theo như làm, nó thì lại cũng hao như thứ làm với API mệnh được nhận nọ kia vậy.

Lúc cái chú công AI đi ra hiệu bộ dùng thì qua bằng danh nhận đi cùng do biến từ tính ghi mang vào bằng hiệu là `toolname`, thì máy duyệt sẽ đi qua luôn rọi theo tiêu nét tới nơi đi liền qua ngay nó cho mang rọt phần nhập theo. Mặc theo là việc thì mảng ghi biểu ấy ở còn phô bày được để tới con đời khách tiếp đi tiếp thao để họ làm nhấn thẳng cái cút đi (tức là lệnh <form>’s Submit) rành rọt lại để cho thông tin bay làm tiếp, loại trường nếu thêm tính từ chữ xài này cho vào HTML có `toolautosubmit` vào thì thôi chả cần. Hồi sau theo khi xong kết sẽ hiển được ở trang mạng đương diễn tiến đó, nhưng như có việc là ấn nó chuyển dời trỏ bay ở (navigation) thì thành ứng báo sẽ chả được trỏ ở mặt đích diễn đó.

Người cũng theo quyền dùng kèm thêm cho tính của form HTML là thế dưới:
- `toolparamtitle`: Đặc dạng từ cách có thay đổi tuỳ thêm có để theo chốt JSON rọi phần định (json-schema property key). Hết mà thiếu cái đó đi thì nó quy là mang ra tên chuẩn có ở mảng khối chữ mang cho định input vào rồi.
- `toolparamdescription`: Tuỳ tính thêm thay được để chuyển nó bám điểm giới của property định ở trong với chuẩn JSON có đó. Sự tại lúc nếu cũng thiếu nốt thì quy browser (tìm duyệt web) ứng là nó đè đoạn hiển nội có trên của nhãn thẻ đi ở `<label>` chung luôn, mà lơ cho khỏi cho con nhánh nào đi cho làm nhãn lọt và tính luôn đến, chưa kể do chẳng thấy cái chi `label` thì đè tới có loại xài theo kiểu gọi cho aria-description. 

**LỖI BIẾT CHUNG VỚI ĐƯỢC:** Phục vụ mang theo móc 1 phần cho đống nhóm `<input type=radio>` (hoặc dòng như kia) về một cái ứng mang chữ của `toolparamdescription` thì đến cùng vẫn yêu tay xài gán tới dòng có cái trên nhất ở `<input>` thuộc dòng kia thôi. Nó tới về cái tính áp cho nguyên khối theo cụm cục bộ mang cả tính làm tổng cục đó.
```html
<form toolname="my_tool" tooldescription="A simple declarative tool" action="/submit">
  <label for="text">text label</label>
  <input type=text name=text>
  <select name="select" required toolparamtitle="Possible Options" 
                                 toolparamdescription="A nice description">
    <option value="Option 1">This is option 1</option>
    <option value="Option 2">This is option 2</option>
    <option value="Option 3">This is option 3</option>
  </select>
  <button type=submit>Submit</button>
</form>
```

Đoạn HTML code ở vừa thì ứng làm lại kết thu có định tên gọi này, kể diễn cùng thông loại JSON của sơ lược vào đem chạy tính nội vùng theo kiểu định API báo khai (declarative).
```json
[
  {
    "name": "my_tool",
    "description": "A simple declarative tool",
    "inputSchema": {
      "type": "object",
      "properties": {
        "text": {
          "type": "string",
          "description": "text label"
        },
        "select": {
          "type": "string",
          "oneOf": [
            {
              "const": "Option 1",
              "title": "This is option 1"
            },
            {
              "const": "Option 2",
              "title": "This is option 2"
            },
            {
              "const": "Option 3",
              "title": "This is option 3"
            }
          ],
          "enum": [
            "Option 1",
            "Option 2",
            "Option 3"
          ],
          "title": "Possible Options",
          "description": "A nice description"
        }
      },
      "required": [
        "select"
      ]
    }
  }
]
```

Bảng Giao mang tên `SubmitEvent` nay ra lò cùng thông gắn kiểu dạng biến quy chữ (boolean attribute) loại là `agentInvoked`. Giá này bám định với quy là `true` cứ những lúc gì mà bảng điền biểu nhập vào qua do một bên thứ AI người nhân điêu tạo được trỏ đến, nhằm qua đó quy tính đặc độ điều xử tính tại ứng duyệt web cho phù dành tới vụ chuyên dùng có của sự làm việc tương liên kết tới loại tác nhân tự hoạt này.
Thêm chuyện từ đây, thì `SubmitEvent` kia đã gộp theo hàm xài từ cách gọi vào là có kiểu mang mang tính `respondWith(Promise<any>)` gọi để bạn thả được đi 1 cái gọi ứng hẹn chờ ở duyệt nhằm cho xong đoạn báo kết cuối thông dữ đó (resolve with the form’s results data). Từ có ra sau sẽ tạo biến dạng văn chuỗi ra rồi trả thu đi cho model lại dùng xem ứng cuối tại hàm công dùng được. Vậy muốn ứng xài thì việc bạn kêu gọi tại chỗ hàm của bạn tính ở chạy chữ mang bằng `preventDefault()` tại phía phần trước hết vào, nhắm chặn cái mặc nhiên báo tính do trình duyệt đem xài đưa thông làm lúc nhấn đi.

```html
<form toolautosubmit toolname="search_tool" tooldescription="Search the web" action="/search">
  <input type=text name=query>
</form>
<script>
  document.querySelector("form").addEventListener("submit", (e) => {
    e.preventDefault();
    if (!myFormIsValid()) {
      if (e.agentInvoked) { e.respondWith(myFormValidationErrorPromise) };
      return;
    }
    if (e.agentInvoked) { e.respondWith(Promise.resolve("Search is done!")); }
  });
</script>
```

Tín chạy duyệt của trình báo AI lúc nào tiến gọi làm, được lấy qua bằng hàm là gọi sự là: "toolactivated", hoạt sự tính bắn mở lên cái ô (window) đó khi những thông số biểu điền đưa có lót dữ rồi. Cho làm ngược tính khi người ta chặn cái thao của máy và dùng ấn qua kêu gọi cái tính năng đưa của phương gọi đi `reset()` vào đoạn form đó, tính sự theo đó quy đi là "toolcancel" nổ tung mở. Gộp cho cả 2 này chả làm cách huỷ đi (non-cancelable) cho lại đem thêm cung cho 1 biến gọi "toolName" nằm mục làm cho truy dấu ra.

```javascript
window.addEventListener('toolactivated', ({ toolName }) => {
  console.log(`the tool "${toolName}" execution was activated.`);
  // TODO: Update UI or validate form if needed.
});

window.addEventListener('toolcancel', ({ toolName }) => {
  console.log(`the tool "${toolName}" execution was cancelled.`);
  // TODO: Let the user know. Update UI.
});
```

Sau hồi AI cho công kích có ra, quy nhắm cho điểm tới đúng trúng ở nơi biểu và đẩy chữ thông báo chui theo ô định trước (auto-populates its fields), cho phía của duyết ứng thì ra kích nổ một chuỗi quy giả của diện hiển CSS pseudo-classes về có thể thấy của màng diện màn sau là:
- `:tool-form-active` đem dùng vào đúng form biểu tại thẻ mang lên HTML của công đó xài.
- `:tool-submit-active` thì đẩy vô nơi ứng để cho cái nút submit vào đúng tại nhóm biểu.

Lấy cả 2 thì ngắt mất lúc cái biểu mẫu cho lên, thì lúc AI bãi đi thao nó lại chạy, hay lại khi khách nhấn cho reset trở không về thì bỏ.
Cái ở đây theo tính thay chuẩn là định mốc tuỳ chốn ở Google Chrome.
```css
form:tool-form-active {
  outline: light-dark(blue, cyan) dashed 1px;
  outline-offset: -1px;
}
input:tool-submit-active {
  outline: light-dark(red, pink) dashed 1px;
  outline-offset: -1px;
}
```

## Các thực tiễn tốt nhất cho việc khai báo công cụ (Tool declaration best practices)
Một khai báo của phía công cho nó sẽ có mạch rành, với cho việc nhà phần mền đọc hiểu sao tính đó vận diễn lúc thực, mà rồi lại ứng xài xài tại trong luôn mà hạn bớt bỏ ra mớ nhòm xem có đầu trỏ ra sau mà cứ lại rò ra. Dưới thì được là 1 một phần làm những lời đúng giúp hiện làm tính này trên có tại hiện:

### 1. Đặt tên và ngữ nghĩa
Mục tiêu: Đảm tính trong theo khung mục và cũng hướng đến theo lúc cần tại sao.
- **Nguyên tắc: Tách rạch đoạn làm tại lúc mở màn**
  Bỏ cái theo vận từ nào đi mô tả trúng vào gì mà sự việc xảy hiện nó.
  - Ví dụ: Dùng vô để chốt tại cho liền "create-event" tạo việc lẹ, ở ngoài khi công dùng nó đó mang dẫn điều đẩy ai sang UI form ngoài gọi cho "start-event-creation-process".
- **Nguyên tắc: Tích trong cho tích sự có rõ ràng lời chữ thuật**
  Viết nên chỉ ra tại lúc khi tới chi công dùng, đi tới dịp có vô cái lúc nào xài.
  Nhắm ưu cho sự thuật ngữ rành để mở tính năng đi mạnh, dọn cất dớ nói theo lối giảm chê.
  - Tốt điển: "Đưa tool xài nhằm vô ra sự ở dạng lịch để dành việc ở cho đi về lúc điểm có giờ rành"...
  - Dở: "Đừng bỏ theo cho chuyện làm tại thời thiết"... (định đi dở theo nó dọn tại cái tính khi cho nghĩa ở điểm rõ lời nó có hàm đó).

### 2. Thiết kế lược đồ và xử lý đầu vào
Mục tiêu: Giảm thiểu chuyện tính ở đầu xử về máy AI (hiểu tính của nhận vào đầu/model).
- **Nguyên tắc: Nhận các nguồn người chữ tay tự xài nhập vào**
  Gạt không kêu nó - mô hình tính tự xử phần trừ trừ rồi mới nhè đưa.
  - Ví dụ: Người tự chữ báo "11:00 đến 15:00", thì lúc nó tiếp cũng chả ra "11:00" cùng "15:00", không làm kêu đi tự theo tính trừ để thành là 660 làm sao (tính tại về).
- **Nguyên tắc: Để định hệ đúng tại biến của nhóm ứng tính luật tại doanh (business logic)**
  Mấy loại dữ tham chỉ nên thuộc về mảng đi rành tại loại (theo dạng: string, number, hay cho enum).
  Trả bằng cất chuyện lấy từ gốc ở "vì sao" có tuỳ vậy, chẳng cho gọi dạo ở phần qua loa.
  - Ví dụ: "Bỏ loại theo shipping='EXPRESS' có khách yêu cho chuyến lấy của đợt ngay của một liền sáng nay nọ, nên đổi qua dạng không rõ ràng ở tham shipping_id=1.

### 3. Độ tin cậy và khôi phục lỗi
Mục tiêu: Dồn mấy lần xịt sang dạng quy tự nặn biến trở chuẩn đi.
- **Nguyên tắc: So chặt vô tận phần từ code mã trong, thả mở vào có trong cái biểu JSON nhập.**
  Bởi do các định tại lược này chẳng phải mang tính cho quy được bảo vững đâu.
  - Test kẹp ở vô luật trong tính phần tính từ hàm theo hàm xài thì ứng đi về cùng loại chữ mô chỉ rõ vấn lỗi tới. Cũng do vậy mà nhường tính làm tự biết chữa (self-correct) lèo thêm ở đầu vào có định đúng về từ mô hình xài cái tham đó.
- **Nguyên tắc: Bỏ dở với chuẩn nhẹ ở bị tại dội trạm của gọi quá giới (rate limits).**
  Cho đi theo tính lúc làm lúc xài bị theo một dạng quá lấn đều với độ. 
  - Đụng nhầm vô quy độ vấp, trả luôn tiếng kêu chi tiết có ứng ý tại khuyên cho tay người dùng họ chuyển ở việc tay thay đổi.
- **Nguyên tắc: Đáp lúc dọn UI chuyển đổi lúc cho xài.**
  Các đại tác lúc họ múa có thể là lấy dọn tính ở có từ ứng qua dùng lấy chạy dặn ở để định cho việc hành gọi làm gì để sau.
  - Đáp chạy ở sau những khúc đi bộ cùng qua đồng đều nhau.

### 4. Chiến lược và triết lý công cụ
Mục tiêu: Tìm những tạo loại công cho đi tự lập với lại kết được với lại vô cùng đống loại cùng theo (composable).
- **Nguyên tắc: Đơn chuẩn tính với thể đồng trộn.**
  Tránh gọi tại mấy nhóm loại cùng từ na cho nhau ứng đi những khác thì dị dị thôi. Gom nhét trong đúng chỉ có 1 công cũng tại thêm dòng có để từ số lấy đầu biến đó vô coi.
  Nên một loại cho theo như phần chỉ một khối chức làm.
- **Nguyên tắc: Hãy có quy đặt tại cách múa với cái bộ làm gọi đó trúng.**
  Tại chớ để mớ kiểu đi gọi là dặn lại "Không kêu qua B đi với A xài qua".
  Đó vốn dĩ đâu có chuyện ở bổn chuyện tại đi công cụ đó phải đi trông cả mớ điều đi làm.

## Những giới hạn điểm trừ mắc (Limitations)
- **Buộc tìm phần ngữ cảnh (Browsing context required):** Những từ hồi của gọi do làm được từ ở bộ nền quy bằng JS tạo thì cái ngữ phần lúc kiếm bắt buộc tại qua mạng này (giống ứng 1 khung ứng ở mạng lưới tab hay mở khung webview xài). Hoàn thì đây không mạn bộ để đưa các hệ khách đi đến đi xài lúc gọi bộ không có cho diện hiển "headlessly", đồng tính qua luôn khi hổng chừa móng phần diện mạo qua UI.
- **Sự động UI bám:** Đi với sự kết đến cùng thì về đít việc dân tự phần tạo web họ ôm bám quy chốt sao diện đó mang mảng phản hồi cho những gì mà đúng ở lúc chạy, kể lúc từ là người làm thay hay qua tại máy công kia gọi lệnh xài. 
- **Mảng khó lót lên:** Có điểm nhiều phía nhà tính xài diện rình khó thay quá thì nhóm code có việc sửa lớn (refactor) còn ôm dậm JS cho mảng bộ cùng lấy ở ứng UI trả về có số đúng lúc đưa đi ra thôi.
- **Biết tới công chỗ đó:** Bỏ trống một nhóm tính quy gốc có trên máy từ lúc tìm ra để nó coi là trang nọ kia có hỗ luôn mớ này xài liền ở để hông đi mò coi vô tới không. Công máy tìm kiếm ở loại này cũng ứng đưa qua chỉ mang cách nào qua việc nó biết là lúc có tại trang nó cấp không. Mấy nhóm này vẫn đương đi tìm tòi mà chẳng ôm khẳng bảo điều chi lúc ấy hết này.

## Phản hồi
Phân cho với ở đây là nhóm hỏi có ở Dev Preview Group.
Hay có báo mảng bug lỗi: [https://crbug.com/new?component=2021259](https://crbug.com/new?component=2021259)

## Câu hỏi thường gặp
**Điểm chia tách để cho khác của ở đoạn MCP và nhóm loại WebMCP?**
Loại Model Context Protocol (MCP) ứng định qua máy nhân đi vô tạo ở theo chuẩn mang do một chiều mảng bên bộ chủ quy Server chốt. Nhà xài mảng việc code tự dựng công đưa cung ở họ vào là đưa cho tại bộ mảng chủ.
WebMCP đây thì tựa lúc trên mang thì lại đi giúp mấy mảng làm ứng được từ Web cho gọi lúc trình mở mạng. Trợ tính cho việc lúc nhóm code có làm bằng lấy client (tức trình hiển) đem mảng qua loại dạng Khai đó ở API (declarative) đi cùng app bên trên luôn, lúc mà mấy loại máy AI ở trình nó múa lót giỏi với ở tại đó rồi xài luôn.

**Tôi xài WebMCP tại bên mấy chỗ khác được không ngoài của Google Chrome?**
Vốn thì ở đây đề đi tại nhóm là kiểu Web xài điểm tiêu chốt chung vậy. Mục ở bộ tới tạo API cho hết nẻo đi đâu ở có của trình đem theo phần agent lấp tính chạy tại làm cũng ứng tốt liền từ là lúc dùng thôi. Bản đợt thử lúc đây hiện với Chrome là chỉ cho là đi xem lấy vậy.
Cứ theo tại một dãy cách ở cái kia đưa liền trên GitHub cũng tốt xài.

## Bảng theo ghi thay loại (Changelog)
| Thời điểm | Những sửa lúc có |
| --- | --- |
| Ngày 10 tháng 2, 2026 | Sửa nhẹ tại khai API loại Declarative. Đưa thêm vào mảng Demo resources. |
| Ngày 9 tháng 2, 2026 | Bộ đầu mới ban đầu làm chạy. |
