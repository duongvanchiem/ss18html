let totalBooks = 0;
let lostBooks = 0;
let outOfStockBooks = 0;
let highStockBooks = 0;
let normalStockBooks = 0;
while (true) {
    let continueCheck = prompt(
        "Tiếp tục kiểm kê sách tiếp theo? (có/không)"
    );

    if (!continueCheck) {
        break;
    }
    continueCheck = continueCheck.toLowerCase();
    if (continueCheck === "không") {
        break;
    }
    if (continueCheck !== "có") {
        console.log("Vui lòng nhập 'có' hoặc 'không'.");
        continue;
    }
    let bookCode;
    do {
        bookCode = prompt("Nhập mã sách (không được để trống):");
    } while (!bookCode || bookCode.trim() === "");
    let bookName = prompt("Nhập tên sách:");
    let quantity;
    do {
        quantity = parseInt(
            prompt("Nhập số lượng thực tế trong kho (>= 0):")
        );
    } while (isNaN(quantity) || quantity < 0);
    let status;
    do {
        status = parseInt(
            prompt(
                "Nhập tình trạng sách:\n1 - Bình thường\n2 - Mất"
            )
        );
    } while (status !== 1 && status !== 2);
    if (status === 2) {
        console.log("Kết quả: Sách mất");
        lostBooks++;
    } else if (status === 1 && quantity === 0) {
        console.log("Kết quả: Sách hết hàng");
        outOfStockBooks++;
    } else if (status === 1 && quantity >= 10) {
        console.log("Kết quả: Sách tồn kho nhiều");
        highStockBooks++;
    } else if (status === 1 && quantity >= 1 && quantity <= 9) {
        console.log("Kết quả: Sách tồn kho bình thường");
        normalStockBooks++;
    }
    totalBooks++;
    console.log("-----------------------------");
}
console.log("===== BÁO CÁO KIỂM KÊ =====");
console.log("Tổng số sách đã kiểm kê:", totalBooks);
console.log("Số sách mất:", lostBooks);
console.log("Số sách hết hàng:", outOfStockBooks);
