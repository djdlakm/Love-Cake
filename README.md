# Love Cake

Love Cake là website bán bánh và thiết kế bánh theo yêu cầu, được xây dựng bằng HTML, CSS và JavaScript thuần. Giao diện hỗ trợ responsive và lưu trữ dữ liệu demo bằng trình duyệt.

## Tính năng

- Trang chủ với banner, danh mục bánh, sản phẩm nổi bật và khuyến mãi
- Danh mục sản phẩm, tìm kiếm, lọc theo danh mục/dịp/khoảng giá
- Trang chi tiết sản phẩm với thông tin nguyên liệu, cách dùng và phụ kiện
- Công cụ tự thiết kế bánh: kích thước, cốt, nhân kem, lớp phủ, topping, ảnh và lời chúc
- Giỏ hàng: thêm, xóa, cập nhật số lượng và xem tổng tiền
- Quy trình thanh toán và lưu đơn hàng
- Đăng ký, đăng nhập, ghi nhớ phiên và quên mật khẩu
- Trang tài khoản: cập nhật hồ sơ và xem lịch sử đơn hàng
- Trang quản trị: thống kê, biểu đồ doanh thu và cập nhật trạng thái đơn hàng

## Công nghệ

- HTML5
- CSS3
- JavaScript ES6
- JSON
- `localStorage` và `sessionStorage`
- Font Awesome

Dự án không sử dụng framework và không cần backend để chạy demo.

## Cấu trúc thư mục

```text
Love Cake/
├── index.html
├── product.html
├── product-detail.html
├── builder.html
├── cart.html
├── checkout.html
├── auth.html
├── account.html
├── admin.html
├── about.html
├── contact.html
├── policy.html
├── assets/
├── css/
└── js/
    ├── products-data.json
    └── *.js
```

## Tài khoản demo

Tài khoản quản trị được tự động tạo khi mở trang đăng nhập:

```text
Email: admin@lovecake.vn
Mật khẩu: admin123
```

Người dùng thường có thể đăng ký trực tiếp tại trang đăng nhập/đăng ký.

## Lưu trữ dữ liệu

Do là dự án frontend demo, dữ liệu được lưu trong trình duyệt:

- Giỏ hàng: `cart`
- Tài khoản: `LOVE_CAKE_USERS`
- Phiên đăng nhập: `LOVE_CAKE_CURRENT_USER`
- Đơn hàng: `LOVE_CAKE_ORDERS`

Xóa dữ liệu của trang trong DevTools hoặc dùng tính năng xóa dữ liệu trang để đặt lại toàn bộ demo.

## Ghi chú

- Thanh toán và tài khoản chỉ là luồng demo phía giao diện.
- Dữ liệu không được đồng bộ giữa các máy hoặc thiết bị.
- Thông tin đăng nhập quản trị chỉ dành cho mục đích học tập và kiểm thử.
