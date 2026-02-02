let successCount = 0;
let failCount = 0;

while (true) {
    let request = prompt("Có yêu cầu gia hạn mới không? (có/không)");

    if (!request) continue;

    request = request.toLowerCase();

    if (request === "không") {
        break;
    }

    if (request !== "có") {
        console.log("Lựa chọn không hợp lệ, vui lòng nhập lại!");
        continue;
    }

    let readerName = prompt("Nhập tên bạn đọc:");
    let bookName = prompt("Nhập tên sách:");
    let borrowedDays = +prompt("Nhập số ngày đã mượn (>= 1):");
    let extendDays = +prompt("Nhập số ngày muốn gia hạn thêm (>= 1):");

    let totalDays = borrowedDays + extendDays;

    if (totalDays > 60) {
        console.log("Không được gia hạn: Tổng thời gian vượt quá 60 ngày tối đa");
        failCount++;
    }
    else if (borrowedDays > 45) {
        console.log("Không được gia hạn: Đã mượn quá lâu (>45 ngày)");
        failCount++;
    }
    else if (totalDays <= 30) {
        console.log("Gia hạn thành công");
        successCount++;
    }
    else {
        console.log("Gia hạn thành công");
        successCount++;
    }
}

console.log(`--- THỐNG KÊ CA LÀM VIỆC ---`);
console.log(`Số lần gia hạn thành công: ${successCount}`);
console.log(`Số lần gia hạn không thành công: ${failCount}`);
