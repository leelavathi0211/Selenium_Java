// unions example
let ID:(String | number);
ID="Leela";
ID=1;

function getinfo(ID:(String|number)){
    if(typeof(ID)==='number'){
        return ID+"number";
    }
    else if(typeof(ID)==='string'){
        return "String_lee";
    }
}
console.log(getinfo("k"));
console.log(getinfo(123));