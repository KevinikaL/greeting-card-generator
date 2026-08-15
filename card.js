let makeButton = document.getElementById("make-button");

let nameInput = document.getElementById("name-input");
let adjectiveInput = document.getElementById("adjective-input");
let nounInput = document.getElementById("noun-input");
let cardText = document.getElementById("card-text");
let closingText = document.getElementById("closing-text");
let surpriseButton = document.getElementById("surprise-button");
let resetButton = document.getElementById("reset-button");
let cardSection = document.getElementById("card-section");
let bonusLine = document.getElementById("bonus-line");

let cardsMade = 0;


let closings = [
    "Brushes down, glasses up!",
    "Paint boldly and sip happily!",
    "Cheers to creativity and good company!",
    "Here's to good vibes and great art!",
    "Until the next masterpiece!",
  ];

function randomNumber(a, b) {
  return Math.floor(Math.random() * (b - a + 1)) + a;
  }

function makeCard() {
  cardSection.hidden = false;

  cardsMade = cardsMade + 1;

  if (cardsMade >= 5) {
    bonusLine.hidden = false;
  }

  let friendName = nameInput.value;
  let adjective = adjectiveInput.value;
  let noun = nounInput.value;

  cardText.textContent =
    "Cheers to you, " + friendName + "! You are as " + adjective + " as a " + noun + ".";
 
    let closing = closings[randomNumber(0, closings.length - 1)];
  closingText.textContent = closing;
}
function surpriseMe() {

    let index = randomNumber(0, closings.length - 1);
    closingText.textContent = closings[index];
  }
  function resetGenerator() {
    nameInput.value = "";
    adjectiveInput.value = "";
    nounInput.value = "";
    cardSection.hidden = true;
  }

makeButton.addEventListener("click", makeCard);
surpriseButton.addEventListener("click", surpriseMe);
resetButton.addEventListener("click", resetGenerator);