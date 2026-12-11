//Arrow function : => fat arrow or lambda function
//anonymus function : without name
// ######remove function word and keep arroe after the ()
// let f1=function(){
//     console.log("Welcome");
// }
// f1();
let arrowfun=()=>{
    console.log("hi");
}
arrowfun();
//or this is also correct
let arrowf=()=> console.log("hello");
arrowf();

//params
let af1=(x:number,y:number):number=>{
return x+y;
}
console.log(af1(1,2));

//single line
let tot=(a:number,b:number):number=>a-b;
console.log(tot(10,5));


//class
class Person{
    pname:String;
     page:number;
    constructor(pname:String,page:number){
        this.pname=pname;
        this.page=page;
    }
    show=()=> console.log(this.pname+" "+this.page);
}
let p =new Person("xyz",24);//object
p.show();