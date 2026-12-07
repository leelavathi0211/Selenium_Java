
let sub : [String,number]=["math",1]; // order and size should be as per the mentioned
console.log(sub[0]);


let sub3 : [String,number,String,number]=["math",1,"ss",2]; // order and size should be as per the mentioned

console.log(sub3);
sub3.push("trig",3); //push or append to existing tuple
console.log(sub3);
sub3.pop(); //removes the last element only irrespective of pair ex.only 3 removes
console.log(sub3);


let sub2 : [String,number,String,boolean]=["math",1,"eng",true];

//key pairs of different datatypes
let math: [String,number][]=[["CD",1],["Alg",2],["RN",3]];
console.log(math[1][0])
