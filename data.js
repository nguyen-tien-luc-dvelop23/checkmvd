// Chỉnh sửa dữ liệu tại đây, lưu file rồi tải lại trang HTML.
// amount: tổng tiền đơn hàng (VND, không có dấu phân cách).
// status: "Chờ xử lý", "Đang xử lý", "Hoàn thành", "Đã hủy".
// paymentStatus: "unpaid" = chưa thanh toán; "paid" = đã thanh toán;
//                "unknown" = chưa xác định.
// transferred: số tiền thực tế đã chuyển khoản; fee: phí đơn hàng.
// null = chưa có thông tin; 0 = đã xác nhận bằng 0.
// Còn lại sau phí = transferred - fee (HTML tự tính khi có đủ dữ liệu).
const ORDER_DATA = [
  { id: "1", amount: 150000, status: "Hoàn thành", paymentStatus: "unknown", transferred: null, fee: null },
  { id: "261211K21050FG", amount: 33000, status: "Chờ xử lý", paymentStatus: "unpaid", transferred: null, fee: null },
  { id: "261211K20B75CA", amount: 33000, status: "Đang xử lý", paymentStatus: "unpaid", transferred: null, fee: null },
  { id: "261211KUB20GEC", amount: 33000, status: "Đang xử lý", paymentStatus: "unpaid", transferred: null, fee: null },
  { id: "261210HRJXDVCR", amount: 33000, status: "Chờ xử lý", paymentStatus: "unpaid", transferred: null, fee: null },
  { id: "261211K2FAVA3M", amount: 33000, status: "Đang xử lý", paymentStatus: "unpaid", transferred: null, fee: null },
  { id: "261211K2H7WUHD", amount: 67180, status: "Đang xử lý", paymentStatus: "unpaid", transferred: null, fee: null },
  { id: "261211MD9RKSFE", amount: 39000, status: "Chờ xử lý", paymentStatus: "unpaid", transferred: null, fee: null },
  { id: "261211MDF0GJ9W", amount: 62525, status: "Chờ xử lý", paymentStatus: "unpaid", transferred: null, fee: null },
  { id: "261211MDHS4UKP", amount: 38340, status: "Chờ xử lý", paymentStatus: "unpaid", transferred: null, fee: null },
  { id: "261210HTUR77QY", amount: 39000, status: "Chờ xử lý", paymentStatus: "unpaid", transferred: null, fee: null },
  { id: "261211MDUYB5VX", amount: 72500, status: "Chờ xử lý", paymentStatus: "unpaid", transferred: null, fee: null },
  // Thêm đơn mới tại đây. Dòng có id rỗng sẽ không hiển thị.
  { id: "", amount: 0, status: "Chờ xử lý", paymentStatus: "unpaid", transferred: null, fee: null },
];
