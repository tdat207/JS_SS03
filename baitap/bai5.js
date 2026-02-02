let total = 0;
let success = 0;
let reject = 0;
let pending = 0;

let requestCount = Number(prompt("Nhập số yêu cầu đặt mượn:"));

for (let i = 0; i < requestCount; i++) {

    let readerName = prompt("Tên bạn đọc:");
    let bookCode = prompt("Mã sách:");
    let bookName = prompt("Tên sách:");
    let waitDays = Number(prompt("Số ngày chờ:"));
    let priority = Number(prompt("Mức ưu tiên (1-SV, 2-GV, 3-NV):"));

    total++;

    if (waitDays > 45) {
        console.log("Từ chối vì chờ quá lâu");
        reject++;
    }
    else if (priority == 3) {
        console.log("Đặt trước thành công");
        success++;
    }
    else if (priority == 2 && waitDays <= 30) {
        console.log("Đặt trước thành công");
        success++;
    }
    else if (priority == 1 && waitDays <= 21) {
        console.log("Đặt trước thành công");
        success++;
    }
    else {
        console.log("Chờ xét duyệt");
        pending++;
    }
}

console.log("Tổng yêu cầu:", total);
console.log("Thành công:", success);
console.log("Từ chối:", reject);
console.log("Chờ duyệt:", pending);
