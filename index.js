//console.log("Hello, World!");
//การประกาศตัวแปรมี 3 รูปแบบ
let name1 = "John Doe";
let age = 30; //เปลี่ยนค่าได้
let surname = "John Smith";
const PI = 3.14; //ค่าคงที่เปลี่ยนค่าไม่ได้
console.log("Name : %s", name1);
console.log("Age : %d", age);
let a = 5;
let b = 10;
let c = a + b;
console.log(a);
console.log(b);
console.log(c);

if (a > b) {
    console.log("Mugin")
}
else {
    console.log("Hugin")
}

let score = 85;

if (score >= 80) {
    console.log("Grade : A")
}
else if (score >= 70) {
    console.log("Grade : B")
}
else if (score >= 60) {
    console.log("Grade : C")
}
else if (score >= 50) {
    console.log("Grade : D")
}
else if (score < 50) {
    console.log("Grade : F")
}