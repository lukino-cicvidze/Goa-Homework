/* 1) რიცხვის დადებითი, უარყოფითი თუ ნულის ტოლია */
let num1 = Number(prompt("შეიყვანეთ რიცხვი:"));
if (num1 > 0) {
    console.log("დადებითი");
} else if (num1 < 0) {
    console.log("უარყოფითი");
} else {
    console.log("ნულის ტოლია");
}

/* 2) ლუწი თუ კენტი */
let num2 = Number(prompt("შეიყვანეთ რიცხვი ლუწი/კენტი გასაგებად:"));
if (num2 % 2 === 0) {
    console.log("ლუწია");
} else {
    console.log("კენტია");
}

/* 3) ასაკის მიხედვით კლასიფიკაცია */
let age = Number(prompt("შეიყვანეთ ასაკი:"));
if (age >= 0 && age <= 12) {
    console.log("ბავშვი");
} else if (age >= 13 && age <= 19) {
    console.log("მოზარდი");
} else if (age >= 20) {
    console.log("ზრდასრული");
} else {
    console.log("ასაკი არასწორია");
}

/* 4) ორი რიცხვის შედარება */
let a = Number(prompt("შეიყვანეთ პირველი რიცხვი:"));
let b = Number(prompt("შეიყვანეთ მეორე რიცხვი:"));

if (a > b) {
    console.log(a + " უფრო დიდი რიცხვია");
} else if (b > a) {
    console.log(b + " უფრო დიდი რიცხვია");
} else {
    console.log("ორივე რიცხვი ტოლია");
}

/* 5) 1-დან 10-მდე რიცხვების დათვლა while ციკლით */
let i = 1;
while (i <= 10) {
    console.log(i);
    i++;
}

/* 6) 1-დან 100-მდე რიცხვების ჯამი while-ით */
let sum = 0;
let j = 1;
while (j <= 100) {
    sum += j;
    j++;
}
console.log("1-დან 100-მდე რიცხვების ჯამი:", sum);

/* 7) რიცხვის გაზრდა 10-მდე და თითოეული ნაბიჯის ბეჭდვა */
let num3 = Number(prompt("შეიყვანეთ რიცხვი 10-მდე გაზრდისთვის:"));
while (num3 <= 10) {
    console.log(num3);
    num3++;
}

/* 8) რიცხვის კლება 0-მდე */
let num4 = Number(prompt("შეიყვანეთ რიცხვი 0-მდე კლებისთვის:"));
while (num4 >= 0) {
    console.log(num4);
    num4--;
}

/* 9) როგორ გარდაქმნა რიცხვად სტრინგი */
// სტრინგის გარდაქმნა რიცხვად შეგვიძლია 5 მეთოდით:
let str1 = "10";
let str2 = "3.14";
let str3 = "0";
let str4 = "-5";
let str5 = "123abc"; // არასწორი რიცხვი

// მეთოდები:
let numA = Number(str1);   // Number() ფუნქციით
let numB = parseInt(str2); // parseInt()
let numC = parseFloat(str2);// parseFloat()
let numD = +str4;          // + ოპერატორი
let numE = Math.floor(Number(str2)); // სხვა მეთოდი, გადაქცევა int-ს

console.log(numA, numB, numC, numD, numE);

/* 10) typeof ახსნა
   typeof გამოიყენება მონაცემის ტიპის შესამოწმებლად.
   აბრუნებს string-ს, რომელიც აღწერს ტიპს:
   "number", "string", "boolean", "object", "undefined", "function" და ა.შ.
*/

// მაგალითები:
console.log(typeof 123);          // "number"
console.log(typeof "hello");      // "string"
console.log(typeof true);         // "boolean"
console.log(typeof {});           // "object"
console.log(typeof undefined);    // "undefined"
