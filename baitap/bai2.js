let returnBook = prompt("Hôm nay có bao nhiêu lượt trả sách?");
let totalBookReturn = returnBook;
let count = 0;
for (let i = 1; i <= returnBook; i++) {
    let bookReturner = prompt("Nhập tên người trả :");
    let bookName = prompt("Nhập tên sách :");
    let borrowingDay;
    do {
        borrowingDay = prompt("Nhập số ngày đã mượn (>= 1):");
    } while (isNaN(borrowingDay) || borrowingDay < 1);
    if (borrowingDay <= 14) {
        console.log("Trả đúng hạn");
    } else if (borrowingDay > 14 && borrowingDay <= 21) {
        console.log("Trả muộn nhẹ" + "Phạt nhắc nhở");
    } else {
        console.log("Quá hạn nghiêm trọng" + "Cần ghi biên bản phạt");
        count++;
    }
}
console.log("Tổng số lượt trả sánh là:", totalBookReturn);
console.log("Số lượt trả muộn(>=15 ngày)", latePayment);