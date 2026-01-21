let userName = prompt("Nhập tên người dùng")

let role = prompt("Nhập vai trò của bạn  admin, student, guest")

let sodutaikhoan = prompt("Nhập số dư tài khoản thẻ không có tiền thì để trống")
let statement = prompt ("Nhập trạng thái của thẻ Nhập true nếu đang hoạt động, hoặc để rỗng/nhập khác để coi như bị khóa")
let deadbook = prompt ("số ngày quá hạn trả sách vd(0 là đúng hạn ,1 là quá hạn 1 ngày)")

// Chuẩn hóa
let validaterole = role .trim().toLowerCase()




// Kiểm tra điều kiện mượn sách 



// kiểm tra quá hạn




// In ra màng hình 
console.log ("-----Thời gian trả hạn---------")
console.log ("Người dùng :"+ userName)
switch (validaterole) {
    case "admin" : {
        console.log("Chào Admin, Bạn có toàn quyền hệ thống");
        break;
    }
    case "student": {
        console.log ("Chào sinh viên, bạn có thể mượn sách");
        break;
    }
    case "guest" : {
        console.log("Chào khách, bạn chỉ có thể đọc tại chỗ");
        break;
    }
    default : {
        console.log (
            "Lỗi: Vai trò không hợp lệ!!!");
        break;
    }
}

if (!userName  ) {
    console.log ("Please enter your username")
}else if (!(role ? "admin" :"student")) {
    console.log ("Vai trò của bạn không phù hợp ")

}else if (!(sodutaikhoan && statement)  ) {
    console.log ("Số dư tài khoản của bạn không đủ hoặc trạng thái thẻ bị lỗi")

}else  {
    console.log ("Kết quả mượn :  Điều kiện của bạn hợp lệ để mượn sách")
}

if (!statement) {
    console.log (" Kết quả mượn: Yêu cầu bị từ chối")
}

if (deadbook <= 0) {
    console.log ("Cảm ơn bạn đã trả đúng hạn")
}else if (deadbook > 1 || deadbook <= 5) {
    console.log ("Phạt 5.000đ/ngày")
}else if (deadbook <= 10 ) {
    console.log ("Phạt 10.000đ/ngày")
}else {
    console.log("Phạt 200.000đ (cố định) và in thêm cảnh báo TÀI KHOẢN BỊ KHÓA")
}


console.log ("Tiền phạt :"+deadbook +"000đ"+"/Ngày" )