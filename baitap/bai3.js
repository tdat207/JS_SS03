let success = 0;
let failure = 0;
while (true) {
    let request = prompt("Có yêu cầu gia hạn mới không ? (có/không)");
    if (request === "không") {
        break;
    }
    if (request === "có") {
        let enterName = prompt("Nhập tên bạn đọc :");
        let bookName = prompt("Nhập tên sách");
        let borrowed = prompt("Nhập số ngày đã mượn hiện tại (số nguyên ≥ 1)");
        let extend = prompt("Nhập số ngày muốn gia hạn thêm (số nguyên ≥ 1)");
        let totalLoan = borrowed + extend;
        if (totalLoan > 60) {
            console.log("Không được gia hạn: Tổng thời gian vượt quá 60 ngày tối đa");
            failure++;
        } else if (totalLoan > 45) {
            console.log("Không được gia hạn: Đã mượn quá lâu (>45 ngày)");
            failure++;
        } else {
            console.log("Gia hạn thành công");
            success++;
        }
    } else {
        console.log("Vui lòng nhập 'có' hoặc 'không'");
    }
}
console.log("Số lần gia hạn thành công", success);
console.log("Số lần gia hạn không thành công", failure);