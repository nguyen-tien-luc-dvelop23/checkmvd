
 // Chỉnh sửa dữ liệu tại đây, lưu file rồi tải lại trang HTML.
 // Tổng số: 27 data.
 // amount: Tổng số tiền người mua thanh toán (VND).
 // status: "Chờ xử lý", "Đang xử lý", "Hoàn thành", "Đã hủy".
 // paymentStatus: "unpaid", "paid", "unknown".
 // transferred: Số tiền thực tế đã chuyển khoản.
 // fee: Phí đơn hàng.
 // null: Chưa có thông tin.

const ORDER_DATA = [
  { id: "261210H683JXMK", amount: 0, status: "Đã hủy", paymentStatus: "unknown", transferred: null, fee: null },
  { id: "261210HRJXDVCR", amount: 33000, status: "Hoàn thành", paymentStatus: "paid", transferred: null, fee: null },
  { id: "261210HTCGW1Q2", amount: 33000, status: "Đang xử lý", paymentStatus: "unknown", transferred: null, fee: null },
  { id: "261210HTUR77QY", amount: 39000, status: "Đang xử lý", paymentStatus: "unpaid", transferred: null, fee: null },
  { id: "261210HTWDNSYY", amount: 33000, status: "Đang xử lý", paymentStatus: "unknown", transferred: null, fee: null },
  { id: "261210HUEQQW1W", amount: 33000, status: "Đang xử lý", paymentStatus: "unknown", transferred: null, fee: null },
  { id: "261211J163P7X8", amount: 33500, status: "Đang xử lý", paymentStatus: "unknown", transferred: null, fee: null },
  { id: "261211K20B75CA", amount: 33000, status: "Đang xử lý", paymentStatus: "unpaid", transferred: null, fee: null },
  { id: "261211K21050FG", amount: 33500, status: "Đang xử lý", paymentStatus: "unpaid", transferred: null, fee: null },
  { id: "261211K2FAVA3M", amount: 33000, status: "Đang xử lý", paymentStatus: "unpaid", transferred: null, fee: null },
  { id: "261211K2H7WUHD", amount: 67180, status: "Hoàn thành", paymentStatus: "unpaid", transferred: null, fee: null },
  { id: "261211K2H7WUHD", amount: 67180, status: "Hoàn thành", paymentStatus: "unpaid", transferred: null, fee: null },
  { id: "261211KUB20GEC", amount: 33500, status: "Đang xử lý", paymentStatus: "unpaid", transferred: null, fee: null },
  { id: "261211MD9RKSFE", amount: 39000, status: "Đang xử lý", paymentStatus: "paid", transferred: null, fee: null },
  { id: "261211MDF0GJ9W", amount: 62525, status: "Đang xử lý", paymentStatus: "paid", transferred: null, fee: null },
  { id: "261211MDF0GJ9W", amount: 62525, status: "Đang xử lý", paymentStatus: "paid", transferred: null, fee: null },
  { id: "261211MDHS4UKP", amount: 38340, status: "Đang xử lý", paymentStatus: "paid", transferred: null, fee: null },
  { id: "261211MDSQTMRA", amount: 0, status: "Đã hủy", paymentStatus: "unknown", transferred: null, fee: null },
  { id: "261211MDSQTMRA", amount: 0, status: "Đã hủy", paymentStatus: "unknown", transferred: null, fee: null },
  { id: "261211MDUYB5VX", amount: 72500, status: "Đang xử lý", paymentStatus: "paid", transferred: null, fee: null },
  { id: "261211MDUYB5VX", amount: 72500, status: "Đang xử lý", paymentStatus: "paid", transferred: null, fee: null },
  { id: "261212PJMY2N9D", amount: 33000, status: "Đang xử lý", paymentStatus: "unknown", transferred: null, fee: null },
  { id: "2612150F69BFDA", amount: 33000, status: "Đang xử lý", paymentStatus: "unknown", transferred: null, fee: null },
  { id: "2612150FFUET51", amount: 39000, status: "Đang xử lý", paymentStatus: "unknown", transferred: null, fee: null },
  { id: "2612150XKBW3QG", amount: 33000, status: "Đang xử lý", paymentStatus: "unknown", transferred: null, fee: null },
  { id: "2612150XSSVF6V", amount: 39000, status: "Đang xử lý", paymentStatus: "unknown", transferred: null, fee: null },
  { id: "2612150XWSPQ60", amount: 39000, status: "Đang xử lý", paymentStatus: "unknown", transferred: null, fee: null },
];
