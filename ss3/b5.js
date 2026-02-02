let total = 0;
let success = 0;
let rejected = 0;
let pending = 0;

while (true) {
    let hasRequest = prompt("Có yêu cầu đặt mượn trước mới không? (có/không)");

    if (hasRequest === "không")
        break;
    if (hasRequest !== "có")
        continue;

    total++;

    let readerName = prompt("Tên bạn đọc:");
    let bookCode = prompt("Mã sách:");
    let bookName = prompt("Tên sách:");
    let waitDays = parseInt(prompt("Số ngày dự kiến chờ (>=1):"));
    let priority = parseInt(prompt("Ưu tiên (1-3):"));

    if (waitDays > 45) {
        rejected++;
        console.log("Từ chối: Thời gian chờ quá lâu (>45 ngày)");
    }
    else if (priority === 3) {
        success++;
        console.log("Đặt trước thành công - Ưu tiên đặc cách cao nhất");
    }
    else if (priority === 2 && waitDays <= 30) {
        success++;
        console.log("Đặt trước thành công - Ưu tiên giảng viên/nghiên cứu");
    }
    else if (priority === 1 && waitDays <= 21) {
        success++;
        console.log("Đặt trước thành công");
    }
    else {
        pending++;
        console.log("Đặt trước tạm thời - Chờ xét duyệt thêm");
    }
}

console.log("--- BÁO CÁO CUỐI CA ---");
console.log("Tổng số yêu cầu:", total);
console.log("Đặt trước thành công:", success);
console.log("Bị từ chối:", rejected);
console.log("Chờ xét duyệt:", pending);
