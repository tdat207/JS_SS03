let pass = "";
let ok = true;

for (let i = 0; i < 3; i++) {
    pass = prompt("Nhập mật khẩu:");

    if (pass === "admin123") {
        break;
    }

    if (i === 2) {
        ok = false;
        break;
    }

    alert("Sai mật khẩu, còn " + (2 - i) + " lần");
}

if (ok) {
    alert("Đăng nhập thành công");

    while (true) {
        let choose = prompt(
            "MENU\n" +
            "1. Nhập lô sách mới\n" +
            "2. Vẽ sơ đồ kệ sách\n" +
            "3. Thoát"
        );

        if (choose == "1") {
            let n = Number(prompt("Nhập số sách:"));
            let total = 0;

            for (let i = 0; i < n; i++) {
                let price = Number(prompt("Giá sách thứ " + (i + 1)));

                if (price <= 0) {
                    alert("Giá không hợp lệ");
                    continue;
                }

                total += price;
            }

            console.log("Tổng tiền:", total);
        }

        else if (choose == "2") {
            for (let area = 1; area <= 3; area++) {
                for (let shelf = 1; shelf <= 5; shelf++) {

                    if (area == 2 && shelf == 3) {
                        console.log("Khu " + area + " - Kệ " + shelf + " (đang sửa)");
                        continue;
                    }

                    console.log("Khu " + area + " - Kệ " + shelf);
                }
            }
        }

        else if (choose == "3") {
            console.log("Thoát chương trình");
            break;
        }

        else {
            alert("Nhập sai lựa chọn");
        }
    }

} else {
    console.log("Khóa hệ thống");
}
