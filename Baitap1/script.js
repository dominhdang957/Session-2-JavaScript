let nameBook = prompt("Nhập tên sách")
let validatenameBook = nameBook.trim().toUpperCase()
let nameAuthor = prompt("Nhập tên tác giả")
let validatenameauthor = nameAuthor.trim().toUpperCase
let yearPublic = prompt("Nhập năm xuất bản")
const yearNow = 2026


console.log ("Tên sách: "+validatenameBook)
console.log("Tên tác giả: "+ nameAuthor)
if (yearPublic >= yearNow) {
    console.log("Đây là sách mới")
}else if(yearPublic > 2021){
    console.log("Đây là sách khá mới")
}else {
    console.log("Sách đã củ")
}