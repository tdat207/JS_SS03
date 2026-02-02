let totalLoan = 0;

let times = Number(prompt("Hôm nay có bao nhiêu lượt mượn sách?"));

for (let i = 1; i <= times; i++) {
    console.log("----- Lượt mượn thứ " + i + " -----");

    let borrowerName = prompt("Nhập tên người mượn:");
    let bookName = prompt("Nhập tên sách:");
    let loanDays = Number(prompt("Nhập số ngày mượn (1 - 30):"));

    if (loanDays > 14 && loanDays <= 30) {
        console.log("Cảnh báo: Thời gian mượn vượt quy định (tối đa 14 ngày)");
    } else if (loanDays >= 1 && loanDays <= 14) {
        console.log("Mượn thành công");
    } else {
        console.log("Số ngày mượn không hợp lệ");
        continue;
    }

    totalLoan++;
}

console.log("Thống kê cuối ngày");
console.log("Tổng số lượt mượn hợp lệ:", totalLoan);
