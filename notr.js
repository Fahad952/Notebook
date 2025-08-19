let navbar = document.querySelector(".navbar h2");
let rule = document.querySelector(".rule");
let main = document.querySelector(".main");
let why = document.querySelector(".why");
let by = document.querySelector(".by");
let text = document.querySelector(".text");


let texrClick = document.querySelector(".main button");
let textArea = document.querySelector(".text textarea");

texrClick.addEventListener("click",()=>{
    text.classList.add("blockText");
    why.classList.add("whyNone");
    main.classList.add("mainNone");
    rule.classList.add("ruleNone");
    by.style.margin= "40px";
    navbar.textContent = "Write here Your Note!";
    focus(textArea);
});

let arrow = document.querySelector(".bottom .i");

arrow.addEventListener("click",()=>{
     text.classList.remove("blockText");
    why.classList.remove("whyNone");
    main.classList.remove("mainNone");
    rule.classList.remove("ruleNone");
    by.style.margin= "400px auto auto auto";
    document.querySelector(".footer").style.margin.top = "1000px";
});

let ok = document.querySelector(".text .ok");

ok.addEventListener('click', add);

function add() {
    let newtext = textArea.value.trim();
    if (!newtext) return; // empty note add korbe na

    let notes = JSON.parse(localStorage.getItem("notes")) || [];
    notes.push(newtext);
    localStorage.setItem("notes", JSON.stringify(notes));
    textArea.value = '';

    let ul = document.querySelector(".joma ul");
    ul.innerHTML = ""; // clear previous
    notes.forEach((x) => {
        let li = document.createElement("li");
        li.innerHTML = x;
        ul.appendChild(li);
    });
}