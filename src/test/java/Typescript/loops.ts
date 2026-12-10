//while-printing numbers
let n:number=1;
while(n<=10){
    console.log(n);
    n++;
}
//do-while
var nu:number = 10;
do { 
   console.log(nu); 
   nu--; 
} while(nu>=0); 


//for loop
let forn:number=20
for(let i=1;i<=forn;i++){
if(i%2==0){
    console.log(i);
}
}
//for of
let arr:String[]=["a","b","c","d"];
for(let j in arr){
    console.log(arr[j]);
}
//for in
let a1:number[]=[123,345,67,876];
for(let k in a1){
    console.log(a1[k]);
}