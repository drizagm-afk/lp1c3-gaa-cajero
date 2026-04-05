import * as Data from './data.js';

const error = '<i class="fa-solid fa-circle-exclamation"></i>&nbsp;';

//>>>> BALANCE <<<<
const $balance = document.getElementById("balance");
const $balancePreview = document.getElementById("balance-preview");

let balance = Data.getBalance();
let balancePreview = Data.getBalancePreview();

/*
Función de interpolación lineal
para la transición entre el antiguo y nuevo saldo
*/
function lerp(start, end) {
    const res = start + (end - start) * 0.1;

    //Para evitar el lerp infito
    if (Math.abs(end - res) <= 0.1)
        return end;
    else
        return res;
}

function render() {
    balance = lerp(balance, Data.getBalance());
    balancePreview = lerp(balancePreview, Data.getBalancePreview());

    $balance.textContent = `Saldo: ${balance.toFixed(2)}$`;
    $balancePreview.innerHTML
        = (Data.getBalancePreview() < 0 ? error + " " : "")
        + `Saldo (Preview): ${balancePreview.toFixed(2)}$`;

    /*
    Colocando el color del texto en base
    a la diferencia del saldo de vista previa y el real
    */
    let color = "black";
    if (balancePreview > balance)
        color = "green";
    else if (balancePreview < balance)
        color = "red"
    $balancePreview.style.color = color;
    $balancePreview.style.fontWeight = balancePreview != balance ? 800 : 500;

    /*
    Usando RequestAnimationFrame() para que se ejecute constantemente
    Pero que sea eficiente la renderización
    */
    requestAnimationFrame(render);
}
render();

//>>>> INPUT <<<<
const $amount = document.getElementById("input-amount");
function changeBalance(isDeposit) {
    /*
    Evaluando el "input" del depósito o retiro, 
    de ser invalido (negativo o no numero), se impedirá la transacción y se alertará al usuario
    */
    const amount = parseFloat($amount.value);
    try {
        if (Number.isNaN(amount))
            throw Error(`El monto ingresado "${$amount.value}" no es un Numero`);
        if (amount < 0)
            throw Error(`El monto ingresado "${$amount.value}" no puede ser Negativo`);
    } catch (e) {
        alert(e.message);
        return;
    }

    /*
    De ser un retiro, y el monto a retirar es mayor al saldo (de vista previa), 
    se impedirá la transacción y se alertará al usuario
    */
    if (!isDeposit && Data.getBalancePreview() < amount) {
        alert("Saldo insuficiente");
        return;
    }

    Data.addTransaction(isDeposit, amount);
}

//>>>> BUTTON LISTENERS <<<<
//Event Listeners para los botones de Depósito (deposit) y Retiro (withdraw)
document.getElementById("input-deposit")
    .addEventListener('click', () => changeBalance(true));
document.getElementById("input-withdraw")
    .addEventListener('click', () => changeBalance(false));