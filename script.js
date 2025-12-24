//Проверка статуса клиента
function isVip (purchase) {
    return purchase > 20;
}

console.log(isVip(21))

//Высчитывание скидки
function getDiscount(purchase, total) {
    if (isVip="true" && total > 1000);
    return total*0.9;
}

console.log(getDiscount(21, 1500));

//Подсчёт итоговой суммы
function getTotalPrice() {
    return total - getDiscount;
}

const discount = 150;
const total = 1500;
console.log(getTotalPrice(discount, total));

function formatPrice(name, price) {
    return `${name}, стоимость заказа ${price} руб.`;
}

console.log(formatPrice("Lorem ipsum", 1350))