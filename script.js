//Задание 1: Простое условие
/*
let summary = 21;
if (summary >=10){
   console.log("Число больше 10")
} else {
   console.log("Число меньше или равно 10")
};

//Задание 2: Подтверждение действия
/*
let decision = confirm("Вы хотите удалить файл?");
if (decision) {
   console.log("Файл удален")
} else {
   console.log("Удаление отменено")
};
*/

//Задание 3: Несколько условий с else if
/*
let age = prompt("Enter your age?")

if (age < 18) {
   console.log("Вы еще подросток")
} else if (age >= 18 &&  age <= 30) {
   console.log("Вы молодой взрослый");
} else if (age > 30) {
   console.log("Вы взрослый");
}
*/

//Задание 4: Тернарный оператор
/*
let number = prompt("Enter a number")
let result = (number % 2 ===0) ? "Четное число" : "Не четное число";
console.log(result);
*/

//Задание 5: Условное ветвление switch-case
/*
let week = prompt("What day is today ?")
let message;

switch (week) {
   case 1 :
      console.log(" Monday");
      break;
   case 2 :
      console.log("Tuesday");
      break;
   case 3 :
     console.log("Wednesday");
      break;
   case 4 :
    console.log("Thursday");
      break;
   case 5 :
     console.log( "Friday");
      break;
   case 6 :
      console.log("Satyrday")
      break;
   case 7 :
      wconsole.log("Sunday")
default:
console.log("Некорректное значение");
}
*/
//Задание 6: Комбинация if-else и тернарного оператора
  
let a = Number (prompt("Введи первое числа"));
let b = Number (prompt('Введи второе число'));

if (a === b ) {
   console.log("Число ровны");
 } else {
      let result = (a > b) ? "Первое число больше" : "Второе число больше";
    console.log(result)
   }




