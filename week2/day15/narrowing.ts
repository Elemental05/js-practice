export{};

interface Rate{
    code: string;
    value: number;
}

const rates: Rate[] = [
    {code: "USD", value: 1},
    {code: "UAH", value: 45.5},
    {code: "EUR", value: 0.89},
];

type ConversionResult = 
 | {ok: true; converted: number}
 | {ok: false; error: string };

function getRateValue(code: string): number | undefined{
    const rate = rates.find((r) => r.code === code);
    if (rate === undefined){
        console.log(`Rate for ${code} not found`);
        return;
    }
    return rate.value;
}

function parseAmount(input: string | number): number | undefined{
    if (typeof input === "number"){
        return input;
    }
    const trimmed = input.trim();
    if(trimmed === "") return undefined;
    const amount = Number(trimmed);
    if(Number.isNaN(amount)) return undefined;
    return amount;
}

function convert(rawAmount: string | number, code: string): ConversionResult{
    const amount = parseAmount(rawAmount);
    if (amount === undefined){
        return {ok: false, error: "Invalid amount"};
    }
    const rate = getRateValue(code);
    if (rate === undefined){
        return {ok: false, error: `Unknown currency: ${code}`};
    }
    return {ok: true, converted: amount * rate};
}

function printResult(result: ConversionResult){
    if(result.ok){
        console.log(result.converted);
    }
    else{
        console.log("Error: " + result.error);
    }
}

// console.log(getRateValue("UAH"));
// console.log(getRateValue("PLN"));

// console.log(parseAmount(42));
// console.log(parseAmount("  100  "));
// console.log(parseAmount(""));
// console.log(parseAmount("abc"));

const uahResult = convert(100, "UAH");
const invalidAmountResult = convert("abc", "UAH");
const unknownCurrecyResult = convert(100, "PLN");
printResult(uahResult);
printResult(invalidAmountResult);
printResult(unknownCurrecyResult);
