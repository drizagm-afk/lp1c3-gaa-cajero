import * as Data from './data.js';

const error = '<i class="fa-solid fa-circle-exclamation"></i>&nbsp;';
const stonksUp = '<i class="fa-solid fa-arrow-trend-up"></i>&nbsp;&nbsp;';
const stonksDown = '<i class="fa-solid fa-arrow-trend-down"></i>&nbsp;&nbsp;';

//>>>> TRANSACTION <<<<
const $container = document.getElementById("tx");
const $stack = document.getElementById("tx-stack");
const $template = document.getElementById("tx-bp");

/*
Creando el "Id" del elemento basado en su ID en la data
De esta forma, obtener el elemento únicamente con la data es sencillo
*/
function setId($elem, id) {
    $elem.id = `tx-card-at-${id}`;
}
function getElem(id) {
    return document.getElementById(`tx-card-at-${id}`);
}

function render($elem, d) {
    $elem.style.order = d.order;

    //Colocando el texto y estilos en base a si es un depósito o retiro
    const isDeposit = Data.isDeposit(d.order);
    if (isDeposit)
        $elem.classList.add("isDeposit");
    else
        $elem.classList.remove("isDeposit");

    const $title = $elem.querySelector(".tx-title");
    $title.innerHTML
        = (!isDeposit && d.balanceAfter < 0 ? error + " " : "")
        + `#${d.order + 1} ${isDeposit ? "Deposito " + stonksUp : "Retiro " + stonksDown} `
        + `(${isDeposit ? "+" : "-"}${d.amount}$)`;

    const $balance = $elem.querySelector(".tx-balance");
    $balance.innerHTML = `De <b> ${d.balanceBefore}$</b> a <b> ${d.balanceAfter}$</b>`;
}

//>>>> TRANSACTION SELECT <<<<
let $selection = null;
function selectionOrd() {
    return parseInt($selection.style.order);
}

//Lógica para selección y deselección de tarjetas de transacción
function isSelected($elem) {
    return $selection == $elem;
}
function select($elem) {
    if ($selection != null)
        $selection.classList.remove("select");

    $selection = $elem;
    $selection.classList.add("select");
    $container.classList.add("select");
}
function unselect() {
    if ($selection != null)
        $selection.classList.remove("select");

    $selection = null;
    $container.classList.remove("select");
}

//>>>> BUTTON LISTENERS <<<<
//Event Listeners para los botones cuando una tarjeta está seleccionada
document.getElementById("tx-moveup")
    .addEventListener('click', () => Data.moveTransaction(selectionOrd(), -1));
document.getElementById("tx-movedown")
    .addEventListener('click', () => Data.moveTransaction(selectionOrd(), 1));
document.getElementById("tx-delete")
    .addEventListener('click', () => Data.deleteTransaction(selectionOrd()));

//Event Listeners para los botones cuando ninguna tarjeta está seleccionada
document.getElementById("tx-applyall")
    .addEventListener('click', () => Data.applyAll());
document.getElementById("tx-deleteall")
    .addEventListener('click', () => Data.deleteAll());

//>>>> DATA LISTENERS <<<<
Data.onTransaction('add', d => {
    /*
    A partir del <template> en index.html, se duplica
    para crear una nueva tarjeta de transacción
    */
    const clone = $template.content.cloneNode(true);
    const $elem = clone.firstElementChild;

    setId($elem, d.id);
    render($elem, d);

    //Event Listener para detectar click en el elemento y cambiar los botones
    $elem.addEventListener('click', () => {
        if (!isSelected($elem))
            select($elem);
        else
            unselect();
    });

    //Se esconde el mensaje "placeholder", y se añade la tarjeta creada
    $stack.classList.remove('none');
    $stack.appendChild($elem);
});
Data.onTransaction('update', d => render(getElem(d.id), d));
Data.onTransaction('delete', d => {
    unselect();
    getElem(d.id).remove();

    //Si el mensaje "placeholder" es el único hijo, se muestra el mensaje
    if ($stack.childElementCount == 1) {
        $stack.classList.add('none');
    }
});