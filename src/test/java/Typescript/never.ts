//always return error only
function throwError(message: string): never {
    throw new Error(message);
}
// infinite loop with no ending or condition
function infiniteloop():never{
    while(true){
        console.log("Hi");
    }
}
infiniteloop();