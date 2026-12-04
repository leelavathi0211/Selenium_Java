console.log("Hello")



//void--doesn't accept return type-CT
function funcheck():void{
console.log("hello");
}

// return type as number--CT
function check():number{
    let num:number;
    num=a+b;
    return num;
}

//CT type inference as number
function fun(c:number,d:number):number{
    return c+d;
}