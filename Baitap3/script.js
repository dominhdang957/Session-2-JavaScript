let bookName = prompt("Nhập tên sách")
let validatebookname = bookName .trim().toUpperCase()
let typeBook = prompt("Nhập trạng thái sách")
let validatetypebook = typeBook .trim().toUpperCase()
let statusBook = prompt("Nhập thể loại sách")
let validatestatusbook = statusBook .trim().toLowerCase()


switch (statusBook) {
    case "khoa học" : {
        console.log("Sách này còn trong thư viện")
        break;
    }
    case "lịch sử" : {
        console.log("Sách này không còn trong thư viện")
        break;
    }
    case "văn học","truyện" : {
        console.log("Sách này có thể đọc giải trí")
        break;
    }
}

