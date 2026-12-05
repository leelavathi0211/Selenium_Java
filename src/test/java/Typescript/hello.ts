console.log("Hello")

//var declaration
let num:number=10;
let emp:String="Leela";
let info:any="add";


//void--doesn't accept return type-CT
function funcheck():void{
console.log("hello");
}

// return type as number--CT
function check(a:number,b:number):number{
    let num:number;
    num=a+b;
    return num;
}

//CT type inference as number
function fun(c:number,d:number):number{
    return c+d;
}