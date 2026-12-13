export { };

type Category = "food" | "transport" | "fun" | "home";

interface Expense {
    id: number;
    title: string;
    amount: number;
    category: Category;
    note?: string;
}

const expenses: Expense[] = [
    { id: 1, title: "Coffee", amount: 250, category: "food" },
    { id: 2, title: "Bus ticket", amount: 600, category: "transport" },
    { id: 3, title: "Game on Steam", amount: 500, category: "fun" },
    { id: 4, title: "Items for home", amount: 1200, category: "home", note: "dish soap, laundry detergent, household supplies" },
];

for (const expense of expenses) {
    printExpense(expense);
}

function printExpense(expense: Expense): void {
    if (expense.note === undefined)
        console.log(`# ${expense.id}: ${expense.title} ${expense.amount} (${expense.category})`)
    else
        console.log(`# ${expense.id}: ${expense.title} ${expense.amount} (${expense.category}) | NOTE: ${expense.note.toUpperCase()}`)
}

function getTotal(expenses: Expense[]): number {
    const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);
    return total;
}

function addExpense(expenses: Expense[], title: string, amount: number, category: Category, note?: string): Expense[] {
    const newExpense: Expense = { id: expenses[expenses.length - 1].id + 1, title, amount, category, note };
    return [...expenses, newExpense];
}

const updated = addExpense(expenses, "Sweets", 400, "food");
for (const expense of updated) {
    printExpense(expense);
}

function isFood(expense: Expense): boolean {
    return expense.category === "food";
}


function filterExpenses(expenses: Expense[], rule: (expense: Expense) => boolean) : Expense[]{
    const result: Expense[] = [];
    for (const expense of expenses) {
        if (rule(expense)) {
            result.push(expense);
        }
    }
    return result;
}

console.log("Food:");

const foodExpenses = filterExpenses(updated, isFood);
for(const expense of foodExpenses){
    printExpense(expense);
}

console.log("Amount more than 500:");
const bigExpenses = filterExpenses(updated, (expense) => expense.amount > 500);
for(const expense of bigExpenses){
    printExpense(expense);
}   
console.log("-----");
console.log(`Total: ${getTotal(updated)}`);
console.log(expenses.length);