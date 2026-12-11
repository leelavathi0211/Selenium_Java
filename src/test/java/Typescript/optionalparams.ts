//optional parameters--?
function opparams(name:String,age?:number){
console.log(name+" "+age);
}
opparams("lee");
opparams("lee",25);

function defaultparms(fname:string,id:number=123):string{
    return fname+' '+id;
}
console.log(defaultparms('kaki'));//takes default value(123)
console.log(defaultparms('kaki',234));//priority will be given to passed value(234)
console.log(defaultparms('kaki',undefined));//compares undefined and 123 and takes 123 only