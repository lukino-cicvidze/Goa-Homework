// 1) getElementById-ით ელემენტის შიგთავსის შეცვლა
let div1 = document.getElementById("div1");
div1.innerHTML = "Hello, World!"; // ჩასვათ ტექსტი HTML-ის მეშვეობით

// 2) querySelector-ით <div> შიგნით <h2> სათაურის ჩასმა
let div2 = document.querySelector("#div2");
div2.innerHTML = "<h2>This is a heading inside div</h2>";

// 3) getElementsByClassName-ით პირველი ელემენტის შიგთავსში <p> ელემენტის ჩასმა
let classDivs = document.getElementsByClassName("classDiv");
classDivs[0].innerHTML = "<p>This is a paragraph</p>";

// 4) querySelector-ით სექციის შიგთავსის შეცვლა ახალი HTML სტრუქტურით
let section = document.querySelector("#section1");
section.innerHTML = "<ul><li>Apple</li><li>Banana</li></ul>";

// 5) getElementById-ით ცარიელი div-ში სურათის ჩასმა
let emptyDiv = document.getElementById("emptyDiv");
emptyDiv.innerHTML = '<img src="https://via.placeholder.com/150" alt="Placeholder Image">';

// 6) querySelector-ით ელემენტის შიგთავსის გაფართოება (ძველის + ახალი)
let div3 = document.querySelector("#div3");
div3.innerHTML += " + Added text with += operator"; // ძველი ტექსტის გაერთიანება ახალთან

// 7) getElementById-ით ელემენტის შიგთავსის შეცვლა მთლიანად
let div3_alt = document.getElementById("div3");
div3_alt.innerHTML = "New content updated!";

// 8) querySelector-ით main ელემენტში HTML ბლოკების ჩასმა
let mainTag = document.querySelector("main");
mainTag.innerHTML = `
    <div style="background-color: lightblue; padding: 10px;">Block 1</div>
    <p>This is a paragraph inside main</p>
    <div style="background-color: lightgreen; padding: 10px;">Block 2</div>
`;
