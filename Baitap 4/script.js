let bookName = prompt("Nhập tên sách")
let peopleBorrow = prompt("Nhập tên người mượn")
let levelPreference = prompt("Nhập vào mức độ yêu thích từ 1 đến 5")




console.log("Tên sách :"+ bookName)
console.log("Tên người mượn :" + peopleBorrow)
switch (levelPreference) {
    case "5","4":{
        console.log("Đây là cuốn sách yêu thích của bạn, hãy đọc ngay!");
        break;
    }
    case 3: {
        console.log("Sách này khá ổn, có thể mượn")
        break;
    }
    case 2,1: {
        console.log("Sách này bạn có thể cân nhắc mượn lại sau")
        break;
    }
    default : {
        console.log ("Lỗi error:Không có mức độ này")
    }
}

