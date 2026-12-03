# Rạp Đêm — bản HTML từ Figma

HTML, CSS và JavaScript thuần, không cần cài thư viện hoặc build. Giao diện theo bộ **Đối chiếu thiết kế 1–6**: Trang chủ, Xem phim, Dialog tài trợ; hỗ trợ Desktop, Tablet và Mobile.

## Xem trên máy

Mở `index.html`, hoặc chạy `node serve.cjs` và mở `http://127.0.0.1:4173`.

Mặt nạ SVG của banner và thẻ thể loại được đóng gói trực tiếp trong CSS để mở bằng `file://` vẫn hiển thị ảnh. Nếu đang mở bản cũ, nhấn `Ctrl+F5` sau khi thay file `styles.css`.

Các màn hình: `#home`, `#watch`, `#sponsor`. Menu cũng có tìm kiếm, danh mục và phim đã lưu. Nhấn banner hoặc **Liên hệ hợp tác** để xem Dialog tài trợ.

Trang chủ trên Desktop/Tablet hiển thị quảng cáo đầu trang theo Figma; nhấn nút đóng dưới banner để hiện menu. Quảng cáo dọc trên Desktop có nút đóng riêng ở mép trong; bản bên phải được lật ngang đúng theo thiết kế.

Banner tài trợ lớn giữa trang cũng hiện ngay trên trang chủ. Trên Desktop/Tablet, banner nằm dưới các ô thể loại và có nút đóng phía trên; đóng banner sẽ hiện lại cặp quảng cáo nhỏ ở vị trí đó. Mobile dùng dialog tài trợ theo thiết kế riêng.

## Đưa lên GitHub Pages

1. Tạo repository **Public**, ví dụ `rap-dem-demo`.
2. Giải nén file ZIP được giao, đưa **nội dung bên trong** vào gốc repository: `index.html`, `styles.css`, `app.js`, `data.js`, thư mục `assets`, `.nojekyll` và các tệp hướng dẫn. Không upload riêng file ZIP.
3. Commit và push lên nhánh `main` (có thể dùng GitHub Desktop).
4. Trong repository, mở **Settings → Pages**. Chọn **Deploy from a branch**, nhánh **main**, thư mục **/(root)** rồi **Save**.
5. Khi GitHub hoàn tất, mở link Pages trong trang Settings. Với tên repository ví dụ trên, link có dạng `https://TEN-TAI-KHOAN.github.io/rap-dem-demo/`.

Hướng dẫn chính thức: https://docs.github.com/en/pages/quickstart

## Những gì hoạt động

- Carousel hero 7 phim, cuộn các hàng phim và bố cục thích ứng màn hình.
- Tìm kiếm tên phim, lọc danh mục, chuyển sang màn xem phim.
- Lưu/bỏ lưu phim và bình luận bằng localStorage trên trình duyệt.
- Chọn phần, tập, ngôn ngữ, chế độ rạp, tắt đèn, sao chép link và đóng quảng cáo.

Đây là bản demo giao diện: chưa kết nối nguồn video, backend, tài khoản hoặc dịch vụ bình luận. Nút phát giải thích rõ giới hạn này. Lịch phát hành và bình luận ban đầu là nội dung mẫu từ thiết kế; dữ liệu nhập thêm chỉ tồn tại trên trình duyệt đang dùng. Ảnh/icon nằm trong `assets`; font Roboto/Manrope được tải từ Google Fonts, có font dự phòng khi mất mạng.

## Chỉnh sửa

- `styles.css`: màu sắc, khoảng cách và responsive.
- `app.js`: giao diện và tương tác.
- `data.js`: dữ liệu phim và đường dẫn ảnh cục bộ.
- `assets/`: ảnh và SVG xuất từ Figma.

Thư mục `design/` và `data/` là tài liệu làm việc cục bộ, được bỏ qua khi commit; ZIP phát hành không chứa các thư mục này. Bộ CMS cũ ở thư mục cha không thuộc bản phát hành này.
