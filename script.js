localStorage.removeItem("noCount");

const yesBtn = document.getElementById("yes");
const noBtn = document.getElementById("no");
const reactionImg = document.getElementById("reactionImg");
const line1 = document.getElementById("line1");
const line2 = document.getElementById("line2");

let noCount = 0;

const reactions = [
  {
    img: "img1.gif",
    line1: "Hey babe!",
    line2: "Will you be my Valentine? 🌹🙈"
  },
  {
    img: "img2.gif",
    line1: "Why NO!!!!!!",
    line2: "Please press YES...I’ll be very happy 🥹"
  },
  {
    img: "img3.gif",
    line1: "Are you sure?",
    line2: "Think again, That hurts 😢"
  },
  {
    img: "img4.gif",
    line1: "My heart is breaking 💔",
    line2: "Don’t do this you idiot 😭"
  },
  {
    img: "img5.gif",
    line1: "Last chance…",
    line2: "Say YES, cz you cannot escape this one😎"
  }
];

reactionImg.src = reactions[0].img;
line1.innerText = reactions[0].line1;
line2.innerText = reactions[0].line2;

noBtn.addEventListener("click", () => {
  if (noCount < reactions.length - 1) {
    noCount++;
    reactionImg.src = reactions[noCount].img;
    line1.innerText = reactions[noCount].line1;
    line2.innerText = reactions[noCount].line2;
  } else {
    // 👇 immediately escape on 6th interaction
    escapeNoButton();
  }
});

yesBtn.addEventListener("click", () => {
  window.location.href = "yes.html";
});

noBtn.addEventListener("mouseover", () => {
  if (noCount >= reactions.length - 1) {
    escapeNoButton();
  }
});

function escapeNoButton() {
  noBtn.style.position = "absolute";

  const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
  const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);

  noBtn.style.left = x + "px";
  noBtn.style.top = y + "px";
}