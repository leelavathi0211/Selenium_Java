// no parameters
function fun1(){
    console.log("Hello");
}
fun1();

//with parameters
function fun2(s1:String,s2:String){
    let s3:String=s1.concat(s2);
    return s3;
}
let s4:String=fun2("hello","world");
console.log(s4);

//void return type
function fun3(a:number,b:number):void{
    let c:number=a+b;
    console.log(c);
    return;//void or blank return
}
fun3(2,3);

//Anonymus functions-without name-store in variable,call using variable only
let f1=function(){
    console.log("Welcome");
}
f1();

let f2=function(n1:number,n2:number){
    let s=n1+n2;
    console.log(s);
}
f2(12,2);