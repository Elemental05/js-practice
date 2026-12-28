export { };

// const value: unknown = JSON.parse("250");

// if (typeof value === "number") {
//     console.log(value + 100);
// }
function parseAmount(value: unknown): number | undefined {
    if (typeof value === "number") return value;
    if (typeof value === "string") {
        if (value.trim() === "") return undefined;
        const numberValue = Number(value);
        if (Number.isNaN(numberValue)) {
            return undefined;
        }
        return numberValue;
    }
    return undefined;
}

interface ParsedExpense{
    title: string;
    amount: number;
}

function parseExpense(data: unknown): ParsedExpense | undefined{
    if (typeof data!== "object" || data === null) return undefined;
    if(!("title" in data)) return undefined;
    if(typeof data.title !== "string") return undefined;
    if(!("amount" in data)) return undefined;
    const amount = parseAmount(data.amount);
    if(amount === undefined) return undefined;
    return {title: data.title, amount: amount};
}

function loadExpenses(raw: string): ParsedExpense[]{
    let data: unknown;
    try{
        data = JSON.parse(raw);
    } catch (error){
        if(error instanceof Error){
            console.log(error.message);
        }
        return [];
    }
    if(!Array.isArray(data)) return [];
    const expenses: ParsedExpense[] = [];
    for(const item of data){
        const expense = parseExpense(item);
        if(expense !== undefined){
            expenses.push(expense);
        }
    }
    return expenses;
}
// console.log(parseAmount(250));    // 250
// console.log(parseAmount("250"));  // 250
// console.log(parseAmount("abc"));  // undefined
// console.log(parseAmount(null));   // undefined
// console.log(parseAmount("   "));

// console.log(parseExpense(JSON.parse('{"title":"Coffee","amount":"250"}'))); // { title: 'Coffee', amount: 250 }
// console.log(parseExpense(JSON.parse('{"title":"Coffee"}')));                // undefined
// console.log(parseExpense(JSON.parse('{"title":42,"amount":100}')));         // undefined
// console.log(parseExpense(JSON.parse('null')));                              // undefined

const raw = `[
    {"title":"Coffee","amount":"250"},
    {"title":"Bus ticket"},
    {"title":"Game","amount":500},
    null
]`;

console.log(loadExpenses(raw));    // Coffee 250 и Game 500
console.log(loadExpenses('{}'));   // []
console.log(loadExpenses("oops{"));