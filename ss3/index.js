/*
What's loop? Công việc hay đoạn logic thực hiện lặp đi lặp lại

1. for
    dùng khi biết trước số lần lặp
    gòm 3 phần: các phần ngăn cách nhau với nhau bằng dấu phẩy
    p1: giá trị khởi tạo
    p2: điều kiện
    p3: bước nhảy
    đầu tiên lấy giá trị khởi tạo đi kiểm tra điều kiện
    + nếu điều kiện sai ==> dừng vòng lặp
    + nếu điều kiện đúng ==> thực hiện thân for ==> quay về bước nhảy ==> check đk 
2. while
    dùng khi không biết trước số lần lặp
    cú pháp: while (điều kiện) {
    }

3.do-while
    khi cần lặp ít nhất 1 lần 
    thường dùng trong các bài toán dạng menu 
cú pháp: 
    do {
    }while ()
    luồng thực thi chạy khi điều kiện trong while là đúng 
    chạy ít nhất 1 lần

*/

let password = "";
password = prompt("Nhập password: ");
let count = 3;
while (password != "admin123") {
    if (count == 1) {
        break;
    }
    password=prompt(`Nhập mật khẩu còn ${count - 1} lần nhập `);
    count--;
}