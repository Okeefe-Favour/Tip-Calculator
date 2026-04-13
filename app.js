"use strict";
const billInput = document.getElementById("billInput");
console.log(billInput);
const botBtn1 = document.getElementById("bot1");
console.log(botBtn1);
const botBtn2 = document.getElementById("bot2");
console.log(botBtn2);
const botBtn3 = document.getElementById("bot3");
console.log(botBtn3);
const botBtn4 = document.getElementById("bot4");
console.log(botBtn4);
const botBtn5 = document.getElementById("bot5");
console.log(botBtn5);
const repoInput = document.getElementById("repo");
const nuI = document.getElementById("nuIput");
console.log(nuI);
const hp = document.getElementById("hp");
console.log(hp);
const ip = document.getElementById("ip");
console.log(ip);
const result = document.getElementById("result");
console.log(result);
const sent = document.getElementById("sent");
console.log(sent);
const send = document.getElementById("send");
console.log(send);

function Select(percent) {
  const bill = parseFloat(billInput.value);
  console.log(bill);

  const peopleTip = parseInt(nuI.value);
  console.log(peopleTip);

  if (!bill || !peopleTip || peopleTip === 0) return;
  const totalTip = (bill * percent) / 100;
  const personPerTip = totalTip / peopleTip;
  const totalPeople = (bill + totalTip) / peopleTip;
  hp.textContent = "$" + personPerTip.toFixed(2);
  ip.textContent = totalPeople.toFixed(2);
}
botBtn1.addEventListener("click", function () {
  Select(5);
});
botBtn2.addEventListener("click", function () {
  Select(10);
});

botBtn3.addEventListener("click", function () {
  Select(15);
});
botBtn4.addEventListener("click", function () {
  Select(25);
});
botBtn5.addEventListener("click", function () {
  Select(50);
});

repoInput.addEventListener("click", function () {
  Select();
});

function reset() {
  billInput.value = "";
  nuI.value = "";
  hp.textContent = "$ 0.00";
  ip.textContent = "$ 0.00";
}
result.addEventListener("click", reset);
