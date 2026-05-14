const main = function countUp(n) {
    console.log(n);

    // Base case: stop when we go past 10
    if (n >= 10) {
        return;
    }

    // Recursive call: increase by 1
    countUp(n + 1);
}
main(0);
