let totalReturn = +prompt("Hôm nay có bao nhiêu lượt trả sách?");

let lateCount = 0;

for (let i = 1; i <= totalReturn; i++) {
    console.log(`--- Lượt trả thứ ${i} ---`);

    let returnerName = prompt("Nhập tên người trả:");
    let bookName = prompt("Nhập tên sách:");

    let borrowedDays;

    while (true) {
        borrowedDays = +prompt("Nhập số ngày đã mượn (>= 1):");
        if (borrowedDays >= 1 && Number.isInteger(borrowedDays)) {
            break;
        }
        console.log("Số ngày không hợp lệ, vui lòng nhập lại!");
    }

    if (borrowedDays <= 14) {
        console.log("Trả đúng hạn");
    } 
    else if (borrowedDays <= 21) {
        console.log("Trả muộn nhẹ - Phạt nhắc nhở");
        lateCount++;
    } 
    else {
        console.log("Quá hạn nghiêm trọng - Cần ghi biên bản phạt");
        lateCount++;
    }
}

console.log(`--- THỐNG KÊ CUỐI NGÀY ---`);
console.log(`Tổng số lượt trả sách: ${totalReturn}`);
console.log(`Số lượt trả muộn (≥ 15 ngày): ${lateCount}`);
