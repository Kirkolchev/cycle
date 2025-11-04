// 1
let age = prompt("Скільки тобі років?");

age = Number(age);

let result = isNaN(age) || age < 0
    ? "Ей, введи нормальний вік "
    : age <= 11
        ? "Ти дитина "
        : age <= 17
            ? "Ти підліток "
            : age <= 59
                ? "Ти дорослий "
                : age <= 99
                    ? "Ти пенсіонер "
                    : age > 100
                        ? "Вау! Ти довгожитель! "
                        : "Щось пішло не так ";
alert(result);

// 2


let num = prompt("Введіть число від 0 до 9:");

let symbols = {
    1: "!",
    2: "@",
    3: "#",
    4: "$",
    5: "%",
    6: "^",
    7: "&",
    8: "*",
    9: "(",
    0: ")"
};

if (symbols[num] !== undefined) {
    alert(`Символ на клавіші ${num} — це "${symbols[num]}"`);
} else {
    alert("Будь ласка, введіть число від 0 до 9!");
}




//  3
let start = parseInt(prompt("Введіть початок діапазону:"));
let end = parseInt(prompt("Введіть кінець діапазону:"));


if (isNaN(start) || isNaN(end)) {
    alert("Будь ласка, введіть коректні числа!");
} else {

    if (start > end) {
        [start, end] = [end, start];
    }


    let sum = 0;
    for (let i = start; i <= end; i++) {
        sum += i;
    }


    alert(`Сума чисел від ${start} до ${end} дорівнює ${sum}`);
}


// 4    
function gcd(a, b) {
    while (b !== 0) {
        let temp = b;
        b = a % b;
        a = temp;
    }
    return a;
}


let num1 = parseInt(prompt("Введіть перше число:"));
let num2 = parseInt(prompt("Введіть друге число:"));


if (isNaN(num1) || isNaN(num2)) {
    alert("Будь ласка, введіть коректні числа!");
} else {
    let result = gcd(num1, num2);
    alert(`Найбільший спільний дільник чисел ${num1} і ${num2} — ${result}`);
}


// 5    

const number = parseInt(prompt("Введіть число:"));

if (isNaN(number)) {
    alert("Будь ласка, введіть коректне число!");
} else {
    let divisors = [];

    for (let i = 1; i <= number; i++) {
        if (number % i === 0) {
            divisors.push(i);
        }
    }

    alert(`Дільники числа ${number}: ${divisors.join(", ")}`);
}