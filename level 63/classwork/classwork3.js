// მომხმარებელს ვთხოვთ ორი რიცხვის შეყვანას
let num1 = Number(prompt("შეიყვანეთ პირველი რიცხვი:"));
let num2 = Number(prompt("შეიყვანეთ მეორე რიცხვი:"));

// მათემატიკური ოპერაციები
let sum = num1 + num2;          // შეკრება
let difference = num1 - num2;   // გამოკლება
let product = num1 * num2;      // გამრავლება
let quotient = num1 / num2;     // გაყოფა
let remainder = num1 % num2;    // ნაშთი
let power = num1 ** num2;       // ძლევა

// შედეგების გამოჩენა კონსოლში
console.log("ჯამი: " + sum);
console.log("გაყოფა: " + difference);
console.log("გამრავლება: " + product);
console.log("გაყოფა: " + quotient);
console.log("ნაშთი: " + remainder);
console.log("ძლევა: " + power);
