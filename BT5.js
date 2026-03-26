let totalRequests = 0;
let approvedRequests = 0;
let rejectedRequests = 0;
let pendingRequests = 0;
while (true) {
    let hasRequest = prompt(
        "Có yêu cầu đặt mượn trước mới không? (có/không)"
    );

    if (!hasRequest) {
        break;
    }
    hasRequest = hasRequest.toLowerCase();
    if (hasRequest === "không") {
        break;
    }
    if (hasRequest !== "có") {
        console.log("Vui lòng nhập 'có' hoặc 'không'.");
        continue;
    }
    let readerName = prompt("Nhập tên bạn đọc:");
    let bookCode = prompt("Nhập mã sách muốn đặt trước:");
    let bookName = prompt("Nhập tên sách (tham khảo):");

    let waitingDays;
    do {
        waitingDays = parseInt(
            prompt("Nhập số ngày dự kiến chờ (>= 1):")
        );
    } while (isNaN(waitingDays) || waitingDays < 1);

    let priority;
    do {
        priority = parseInt(
            prompt(
                "Nhập mức ưu tiên:\n" +
                "1 - Sinh viên bình thường\n" +
                "2 - Giảng viên / Nghiên cứu sinh\n" +
                "3 - Nhân viên thư viện / Đặc cách"
            )
        );
    } while (![1, 2, 3].includes(priority));
    totalRequests++;
    if (waitingDays > 45) {
        console.log(
            "Từ chối: Thời gian chờ quá lâu (>45 ngày)"
        );
        rejectedRequests++;
    } else if (priority === 3) {
        console.log(
            "Đặt trước thành công - Ưu tiên đặc cách cao nhất"
        );
        approvedRequests++;
    } else if (priority === 2 && waitingDays <= 30) {
        console.log(
            "Đặt trước thành công - Ưu tiên giảng viên/nghiên cứu"
        );
        approvedRequests++;
    } else if (priority === 1 && waitingDays <= 21) {
        console.log("Đặt trước thành công");
        approvedRequests++;
    } else {
        console.log(
            "Đặt trước tạm thời - Chờ xét duyệt thêm"
        );
        pendingRequests++;
    }
    console.log("-----------------------------------");
}
console.log("===== BÁO CÁO CUỐI CA =====");
console.log("Tổng số yêu cầu đã xử lý:", totalRequests);
console.log("Số yêu cầu được đặt trước thành công:", approvedRequests);
console.log("Số yêu cầu bị từ chối:", rejectedRequests);
console.log("Số yêu cầu chờ xét duyệt:", pendingRequests);
