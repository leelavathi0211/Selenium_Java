//if only
let b: boolean=true;
if(b){
    console.log("optrue");
}

//if-else loop
let a:number=5;

if(a>0){
    console.log("positive number");
}
else
    console.log("negative number");

//even odd number
let c:number=9;
if(c%2==0){
    console.log(c+" is even number");
}
else
    console.log(c+" is odd number");

//if-else-if
let marks:number=48;
if(marks>80){
    console.log("Distinction");
}
else if(marks>60){
    console.log("first");
}
else if(marks>50){
    console.log("second");
}
else
    console.log("fail");

//switch case
let g:String="B";
switch(g){
    case "A":{
        console.log("Excellent");
        break;
    }
    case "B":{
        console.log("first");
        break;
    }
    case "C":{
        console.log("second");
        break;
    }
    case "D":{
        console.log("average");
        break;
    }
    default:{
        console.log("fail");
    }
}


