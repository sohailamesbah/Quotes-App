

var Quotes = [
  { text: "Do not take life too seriously. You will not get out alive.", author: "Elbert Hubbard" },
  { text: "Life is what happens when you're busy making other plans.", author: "John Lennon" },
  { text: "Be yourself; everyone else is already taken.", author: "Oscar Wilde" },
  { text: "In the end, we only regret the chances we didn't take.", author: "Lewis Carroll" },
  { text: "Success is not final, failure is not fatal: It is the courage to continue that counts.", author: "Winston Churchill" },
  { text: "The purpose of our lives is to be happy.", author: "Dalai Lama" },
  { text: "So many books, so little time." , author: " Frank Zappa" },
  { text: "Two things are infinite: the universe and human stupidity; and I'm not sure about the universe.", author: "Albert Einstein" },
  { text: "A room without books is like a body without a soul.", author: "Marcus Tullius Cicero" },
  { text: "Be who you are and say what you feel, because those who mind don't matter, and those who matter don't mind.", author: "Bernard M. Baruch" },
  { text: "You only live once, but if you do it right, once is enough.", author: "Mae West" },
  { text: "Be the change that you wish to see in the world.", author: "Mahatma Gandhi" },
  { text: "Happiness is not something ready made. It comes from your own actions.", author: "Dalai Lama" },
{ text: "What lies behind us and what lies before us are tiny matters compared to what lies within us.", author: "Ralph Waldo Emerson" },
{ text: "Everything you can imagine is real.", author: "Pablo Picasso" },
{ text: "Success usually comes to those who are too busy to be looking for it.", author: "Henry David Thoreau" },
{ text: "Don’t watch the clock; do what it does. Keep going.", author: "Sam Levenson" },
{ text: "Hardships often prepare ordinary people for an extraordinary destiny.", author: "C.S. Lewis" },
{ text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
{ text: "Dream big and dare to fail.", author: "Norman Vaughan" },
{ text: "The best way to predict the future is to invent it.", author: "Alan Kay" },
{ text: "Act as if what you do makes a difference. It does.", author: "William James" },
{ text: "Don't be pushed around by the fears in your mind. Be led by the dreams in your heart.", author: "Roy T. Bennett" },
{ text: "You miss 100% of the shots you don't take.", author: "Wayne Gretzky" }

  
];

var remainingQuotes = Quotes.slice(); 

function showRandomQuote() {
  if (remainingQuotes.length === 0) {
    alert("No More");
    return;
  }

  var randomIndex = Math.floor(Math.random() * remainingQuotes.length);
  var quote = remainingQuotes.splice(randomIndex, 1)[0];

  document.getElementById("quoteDisplay").textContent = '"' + quote.text + '"';
  document.getElementById("authorDisplay").textContent = '-- ' + quote.author;
}

document.addEventListener("DOMContentLoaded", function () {
  document.getElementById("quoteBtn").addEventListener("click", showRandomQuote);
});
