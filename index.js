//Date

let myDate= new Date()
console.log(myDate.toString());
console.log(myDate.toDateString());
console.log(myDate.toISOString());
console.log(myDate.toLocaleDateString());
console.log(myDate.toTimeString());
console.log(myDate.toLocaleString());
console.log(myDate.toLocaleTimeString());
console.log(myDate.toTimeString());
console.log(myDate.toLocaleString());

console.log(typeof myDate);

let myCreatedDate = new Date(2024, 0, 18)                 //for print particular date and months start with 0 in js
console.log(myCreatedDate.toDateString());

let createdDate = new Date("2024-01-12")                 //for print particular date and  in this format months start with 1 in js
console.log(createdDate.toLocaleString());



