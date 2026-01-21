let nameBook = prompt("Nhập tên sách")
let validatenameBook = nameBook.trim().toUpperCase()
let nameAuthor = prompt("Nhập tên tác giả")
let validatenameauthor = nameAuthor.trim().toUpperCase
let yearPublic = prompt("Nhập năm xuất bản")
let amoutBook = prompt("Nhập số lượng sách")
const yearNow = 2026


console.log ("Tên sách: "+validatenameBook)
console.log("Tên tác giả: "+ nameAuthor)

if (amoutBook < 10 ) {
    console.log ("Thư viện có ít sách")
}else if (amoutBook <= 20) {
    console.log ("Thư viện có số lượng số sách vừa đủ")
}else  {
    console.log("Thư viện có nhiều sách")
}