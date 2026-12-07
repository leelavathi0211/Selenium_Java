//First call the non initialization(Math) elements and then at the end call the initializations(eng,science)

enum e{
    Math,
    eng=getmarks('eng'),
    science=123,
    Social
}
console.log(e.Math); //return default value as 0
console.log(e.science); //returns the assigned value 123
console.log(e.Social); //return the next value of assigned value 124

function getmarks(subname:String): number{
    if(subname=="eng"){
        return 99;
    }
        return 0;
}
console.log(e.eng);

//String ENUM
enum env{
    a="Dev",
    b="QA",
    c="prod"
}
//can be called in 2ways
console.log(env.a);//return Dev
console.log(env['b']);//return QA

