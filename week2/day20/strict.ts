export { };

function double(value: number) {
    return value * 2;
}

const numbers = [1, 2, 3];
const found = numbers.find((n) => n > 5);

console.log(double(6));
if (found === undefined) {
    console.log("Number not found");
} else {
    console.log(found.toFixed(2));
}