let val = 1000;
(function(){
    let val ="100";
    console.log(val);
}) ();
let result =(function(){
    let val ="Cassey";
    return val;
})();
console.log(result);
console.log(val);
//IIFE with parameter
(function(val){
    console.log(`my name is ${val}`);
})("Cassey");