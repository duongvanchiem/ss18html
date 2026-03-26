let totalFeedback = 0;
let seriousComplaints = 0;   
let mediumComplaints = 0;   
let minorComplaints = 0;   

let improvementSuggestions = 0;
let positiveFeedbacks = 0;
while (true) {
    let hasFeedback = prompt(
        "Có khiếu nại/phản hồi mới từ bạn đọc không? (có/không)"
    );

    if (!hasFeedback) break;

    hasFeedback = hasFeedback.toLowerCase();
    if (hasFeedback === "không") {
        break;
    }
    if (hasFeedback !== "có") {
        console.log("Vui lòng nhập 'có' hoặc 'không'.");
        continue;
    }
    let readerName;
    do {
        readerName = prompt("Nhập tên bạn đọc (không được để trống):");
    } while (!readerName || readerName.trim() === "");

    let readerCardCode = prompt(
        "Nhập mã thẻ bạn đọc (có thể để trống):"
    );

    let feedbackType;
    do {
        feedbackType = parseInt(
            prompt(
                "Nhập loại phản hồi:\n" +
                "1 - Phàn nàn / Khiếu nại\n" +
                "2 - Đề xuất cải thiện\n" +
                "3 - Phản hồi tích cực / Khen ngợi"
            )
        );
    } while (![1, 2, 3].includes(feedbackType));

    let severityLevel = null;
    if (feedbackType === 1) {
        do {
            severityLevel = parseInt(
                prompt(
                    "Nhập mức độ nghiêm trọng:\n" +
                    "1 - Nhẹ\n" +
                    "2 - Trung bình\n" +
                    "3 - Nghiêm trọng"
                )
            );
        } while (![1, 2, 3].includes(severityLevel));
    }

    let shortContent = prompt(
        "Nhập nội dung ngắn gọn (tham khảo):"
    );

    totalFeedback++;
    if (feedbackType === 1 && severityLevel === 3) {
        console.log(
            "→ Chuyển ngay lãnh đạo - Khiếu nại nghiêm trọng"
        );
        seriousComplaints++;

    } else if (feedbackType === 1 && severityLevel === 2) {
        console.log(
            "→ Ghi nhận, sẽ xử lý trong ngày - Khiếu nại trung bình"
        );
        mediumComplaints++;

    } else if (feedbackType === 1 && severityLevel === 1) {
        console.log(
            "→ Xử lý ngay tại quầy - Khiếu nại nhẹ"
        );
        minorComplaints++;

    } else if (feedbackType === 2) {
        console.log(
            "→ Cảm ơn! Đề xuất đã được ghi nhận"
        );
        improvementSuggestions++;

    } else if (feedbackType === 3) {
        console.log(
            "→ Cảm ơn bạn đã phản hồi tích cực!"
        );
        positiveFeedbacks++;
    }
    console.log("------------------------------------");
}
console.log("===== BÁO CÁO CUỐI CA =====");
console.log("Tổng số phản hồi/khiếu nại:", totalFeedback);
console.log("Số khiếu nại nghiêm trọng (mức 3):", seriousComplaints);
console.log("Số khiếu nại trung bình (mức 2):", mediumComplaints);
console.log("Số khiếu nại nhẹ (mức 1):", minorComplaints);
console.log("Số đề xuất cải thiện:", improvementSuggestions);
console.log("Số phản hồi tích cực:", positiveFeedbacks);
