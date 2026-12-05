//generic arrays

let arr1:number[]=[1,2,3,4];
console.log(arr1[0]);

let alpha:Array<String>=["a","b","c"];
let beta:Array<number>=[1,2,3,4];
let gama:Array<any>=[1,"ab",true,null];


//multitype array
let a1:Array<String|number>=["a",1,"b",2];
let a2:(String|number)[]=[12,"asdf",13];

let a3:Array<String>; //initialization
a3=["ad","asdf","sdf"]; //declaration


//iterating through loops-index based
for(let i=0;i<a3.length;i++){
    console.log(a3[i]);
}

//for in loop
for(let i in a3){
    console.log("forin "+a3[i]);
}

