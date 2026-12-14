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

function filterItems<T>(items: T[], rule: (item: T) => boolean): T[] {
    const result: T[] = [];
    for (const item of items) {
        if (rule(item)) {
            result.push(item);
        }
    }
    return result;
}
function getLast<T>(items: T[]): T | undefined {
    if (items.length !== 0) {
        const lastItem = items[items.length - 1];
        return lastItem;
    }
    return;
}

function findById<T extends { id: number }>(items: T[], id: number): T | undefined {
    return items.find((item) => item.id === id);
}

const categories = ["food", "transport", "fun", "home"];
const numbers = [1, 2, 3, 4, 5, 6, 7, 8];

const over300 = filterItems(expenses, (expense) => expense.amount > 300);
const longCategories = filterItems(categories, (category) => category.length > 4);
const evenNumbers = filterItems(numbers, (num) => num % 2 === 0);

const lastExpense = getLast(expenses);

// console.log(over300);
// console.log(longCategories);
// console.log(evenNumbers);
if (lastExpense !== undefined) {
    console.log(lastExpense.title)
}
let nextId: number;
if (lastExpense === undefined) {
    nextId = 1;
} else {
    nextId = lastExpense.id + 1;
}

console.log(getLast(numbers));
console.log(getLast(categories));
console.log(nextId);
console.log(getLast([]));

const foundExpense = findById(expenses, 3);
if (foundExpense !== undefined) {
    console.log(foundExpense.title);
}