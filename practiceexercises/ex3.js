const a = 10;
const b =20;
let operat ="-";
function calculate(a, b, op) {

    if (op == "-") {
         console.log(a - b);
    } else {
        console.log(a+b);
    }
}
calculate(a,b,calculate);
