//>>> BALANCE <<<<
let balance = 100;
let balancePreview = 100;

/*
Funciones para permitir a los archivos JavaScript conocer información e interactuar
con la data de saldo real y preview, sin necesitar que este archivo sepa sobre HTML
*/
export function getBalance() {
    return balance;
}
export function getBalancePreview() {
    return balancePreview;
}

//>>>> TRANSACTIONS <<<<
const deposit = 0;
const withdraw = 1;

const stack = [];
let count = 0;

/*
Funciones para permitir a los archivos JavaScript conocer información e interactuar
con la data de transacciones, sin necesitar que este archivo sepa sobre HTML
*/
export function isDeposit(order) {
    return transactionAt(order).type == deposit;
}
export function transactionAt(order) {
    return stack[order];
}

export function addTransaction(isDeposit, amount) {
    const id = count++;
    const type = isDeposit ? deposit : withdraw;
    const balanceBefore = balancePreview;
    const balanceAfter = balancePreview += amount * (isDeposit ? 1 : -1);

    console.log(stack);
    const transaction = {
        id: id,
        order: stack.length,
        type: type,
        amount: amount,
        balanceBefore: balanceBefore,
        balanceAfter: balanceAfter
    };
    stack.push(transaction);
    onAddTransaction(transaction);

    return count;
}

function updateFrom(order) {
    let startBalance = order == 0 ? balance : stack[order - 1].balanceAfter;
    for (let i = order; i < stack.length; i++) {
        const d = stack[i];
        d.order = i;
        d.balanceBefore = startBalance;
        d.balanceAfter = startBalance += d.amount * (isDeposit(i) ? 1 : -1);

        onUpdateTransaction(d);
    }

    balancePreview = startBalance;
}
export function moveTransaction(order, mov) {
    const newOrder = Math.min(Math.max(order + mov, 0), stack.length - 1);

    const d = stack.splice(order, 1)[0];
    stack.splice(newOrder, 0, d);

    updateFrom(Math.min(order, newOrder));
}
export function deleteTransaction(order) {
    onDeleteTransaction(stack[order]);
    stack.splice(order, 1);

    updateFrom(order);
}

function dropStack() {
    stack.forEach(d => onDeleteTransaction(d));
    stack.length = 0;
    count = 0;
}
export function deleteAll() {
    dropStack();
    balancePreview = balance;
}
export function applyAll() {
    for (let i = 0; i < stack.length; i++) {
        if (stack[i].balanceAfter < 0) {
            alert("No se permite saldo negativo en ninguna transaccion");
            return;
        }
    }

    dropStack();
    balance = balancePreview;
}

//>>>> TRANSACTION LISTENERS <<<<
/*
"Listeners" para comunicar a los archivos JavaScript sobre cambios en la 
data de transacciones, sin necesitar que este archivo sepa sobre HTML
*/
let onAddTransaction = () => { };
let onUpdateTransaction = () => { };
let onDeleteTransaction = () => { };
export function onTransaction(event, action) {
    if (event == 'add')
        onAddTransaction = action;
    else if (event == 'update')
        onUpdateTransaction = action;
    else
        onDeleteTransaction = action;
}