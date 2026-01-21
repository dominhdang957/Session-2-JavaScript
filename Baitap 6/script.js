let bookName = prompt("Nhập tên sách")
let nameborrow = prompt("Nhập tên người mượn")
let statusbook = prompt("Nhập trạng thái sách")
let validatestatusbook = statusbook .trim() .toLowerCase()
let datebook = prompt("Nhập số ngày mượn sách")
let idLibrary = prompt("có thẻ thư viện hay không")
let validateidlibrary = idLibrary .trim() .toLowerCase()

console.log("Tên sách:"+ bookName)


if (!validatestatusbook ) {
    console.log ("Thông tin không hợp lệ, vui lòng nhập lại")
}else {
    if (validatestatusbook === "có sẵn") {
    if(validateidlibrary === "có") {
        console.log("Chúc mừng, bạn có thể mượn sách này")
    }else {
        console.log("Bạn không có thẻ thư viện không mượn được")
    }
    
}else if (validatestatusbook === "đã mượn") {
    if (datebook < 30 ) {
        if (validateidlibrary === "có") {
            console.log("Sách đang được mượn, vui lòng đợi đến khi trả lại")
        }else {
            console.log("Bạn không thể mượn sách nếu không có thẻ thư viện")
        }
    }
   
}else {
    console.log("Sách này hiện tại không có sẵn trong thư viện, bạn có thể đăng ký mượn sau")
}
}
