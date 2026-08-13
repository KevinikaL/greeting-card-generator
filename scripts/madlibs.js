let personName = prompt("A name:");
let drink = prompt("A favorite drink:");
let color = prompt("A favorite color:");

let closings = [
  "Cheers to creativity and good company!",
  "May your glass stay full and your canvas colorful!",
  "Paint boldly and sip happily!",
  "Here's to good vibes and great art!",
  "Until the next masterpiece!",
];

function randomNumber(a, b) {
  return Math.floor(Math.random() * (b - a + 1)) + a;
}

function makeCard() {
  console.log("Cheers to you, " + personName + "!");
  console.log("May your glass stay full of " + drink + ",");
  console.log("and your canvas be filled with " + color + ".");
  let index = randomNumber(0, closings.length - 1);
  console.log(closings[index]);
}

makeCard();