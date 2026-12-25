export { };

type Category = "food" | "transport" | "fun" | "home" ;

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

type NewExpense =  Omit<Expense, "id">
type ExpenseChanges = Partial<NewExpense>;

function addExpense (expenses: Expense[], newExpense: NewExpense) : Expense[]{
    const createdExpense: Expense = {id: expenses[expenses.length - 1].id + 1, ...newExpense};
    return [...expenses, createdExpense];
}

function updateExpense (expenses: Expense[], id: number, changes: ExpenseChanges ) : Expense[]{
    return expenses.map((expense) =>
        expense.id === id ? {...expense, ...changes} : expense);
}

function getTotalsByCategory(expenses: Expense[]) : Record<Category, number>{
    const totals: Record <Category, number> = {food: 0, transport: 0, fun: 0, home: 0};
    for(const expense of expenses){
        totals[expense.category] += expense.amount;
    }
    return totals;
}
// const newFood = addExpense(expenses, {title: "Burger", amount: 220, category: "food"});
// console.log(newFood);

// const updated = updateExpense(expenses, 1, {amount: 300});
// console.log(updated);
// console.log(expenses);

const totals = getTotalsByCategory(expenses);
console.log(totals);
console.log(totals["food"]);

