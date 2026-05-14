// 1. Empty array to store results
let results = [];

// 2. Loop 10 times
for (let i = 0; i < 10; i++) {

    // First value: i * 5
    let value1 = i * 5;

    // Second value: i * i
    let value2 = i * i;

    // 3–4. Call function and store result
    let response = adder(value1, value2);

    // 5. Push result into array
    results.push(response);
}

// 6. Output final array
console.log(results);
function calculate(a, b, op){
    if (op =="-"){
        return a - b;

    }else{
        return a + b;
    }
}