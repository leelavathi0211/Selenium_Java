"use strict";
console.log("Hello");
let a = 4;
let b = 5;
console.log(a + b);
//void--doesn't accept return type-CT
function add() {
    console.log("hello");
}
//return type as number--CT
function sub() {
    let num;
    num = a + b;
    return num;
}
//CT type inference as number
function addition(c, d) {
    return c + d;
}
addition(10, 20);
