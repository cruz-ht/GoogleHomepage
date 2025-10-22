

// Creating alert for the search 
function showSearchAlert() {
    const searchInput = document.querySelector(".searchBox input");
    alert("🔍 Searching for: " + searchInput.value);
}

// creating reactive "Hello" button
const luckyBtn = document.getElementById("luckyBtn");
// String of Hello in diffrent languages
const phrases = ["Hola", "Bonjour", "Ciao",
"Hej","Aloha","Ahoj","Olá","안녕하세요", "こんにちは"];


// Hover over function, resetting "Hello Phrase"
luckyBtn.onmouseover = function() {
    const randomNumber = Math.floor(Math.random() * phrases.length);
    luckyBtn.textContent = phrases[randomNumber];
}

luckyBtn.onmouseout = function(){
    luckyBtn.textContent = "Hello";
}