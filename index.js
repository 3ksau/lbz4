// Работа с обьектами и обращение к свойствам по переменной
const auto = {
    model: "Lada Priora",
    color: "Black",
    year: 2020
};
const field = prompt("Введите название свойства (model, color или year):");
if (field in auto) {
    console.log(auto[field]);
}
else {
    console.log("Not found");
}
//
const autoo = {
    model: "Lada Priora",
    color: "Black",
    year: 2020
};
const input = prompt('Введите строку в формате "ключ: значение"');
const [key, value] = input.split(":").map(item => item.trim());
if (!key) {
    console.log("Некорректный ввод!");
}
else if (value === "null") {
    delete autoo[key];
    console.log('Свойство "${key}" удалено.');
}
else {
    autoo[key] = value;
    console.log('Свойство "${key}" обновлено или добавлено.');
}
console.log(autoo);
// Копирование обьектов и работы с методом Object.assign()
const storeGood = {
number: 101,
place: "A-12",
weight: 15
};
const shopGood = Object.assign({}, storeGood, {price: 2999});
shopGood.number = 202;
console.log("Товар на складе:", storeGood);
console.log("Товар в магазине:", shopGood);
// Деструктуризация обьекта 
const person = {
    name: "Alex",
    years: 25
};
const { name = null, years = null, height = null } = person;
console.log("name", name);
console.log("years", years);
console.log("height", height);
// Прототипное наследование 
String.prototype.reverse = function () {
    return this.split('').reverse().join('');
};
const str = "JavaScript";
console.log(str.reverse());