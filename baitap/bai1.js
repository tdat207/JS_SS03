let bookBorrowing = prompt("Hôm nay có bao nhiêu lượt mượn sách?: ");
let totalLoan = 0;
for (let i = 1; i <= total bookBorrowing; i++) {
    let borrowerName = prompt("Nhập tên người mượn sách: ");
    let bookName = prompt("Nhập tên sách: ");
    let loanDate = prompt("Nhập số ngày mượn: ");
    if (loanDate < 1 && > 30) {
        console.log("Số ngày mượn không hợp lệ");
        continue;
    }
    if (loanDate > 14) {
        console.log("Cảnh báo: Thời gian mượn vượt quy định (tối đa 14 ngày)");
    } else {
        console.log("Mượn thành công");
    }
    totalLoan++;
}
console.log("Tổng số lượt mượn", totalLoan);

