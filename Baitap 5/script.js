let bookName = prompt("Nhập tên sách")
let statusbook = prompt("Nhập trạng thái sách")
let validatestatusbook = statusbook .trim() .toLowerCase()
let yearPublic = prompt("Nhập năm xuất bản")
const yearNow = 2026

console.log("Tên sách:"+ bookName)
console.log("Năm xuất bản: "+ yearPublic)

if (validatestatusbook === "có sẵn") {
    if(yearPublic <= yearNow && yearPublic >= 2021) {
        console.log("Sách này mới và có sẵn để mượn")
    }else if(yearPublic <=yearNow ) {
        console.log("Sách này có sẵn nhưng lâu năm")
    }else {
        console.log("Sách này chưa ra đời")
    }
}else if (validatestatusbook === "đã mượn") {
    if (yearPublic <= yearNow && yearPublic >= 2016) {
        console.log("Sách này đã mượn nhưng khá mới, có thể mượn lại sau")
    }else if(yearPublic <=yearNow) {
        console.log("Sách này đã mượn và khá cũ")

    }else {
        console.log("sách này chưa ra đời")
    }
}else {
    console.log("Chỉ được nhập là có sẵn hãy đã mượn")
}