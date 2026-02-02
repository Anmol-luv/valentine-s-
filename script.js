function checkPassword() {
  const pass = document.getElementById("password").value;
  const error = document.getElementById("error");

  if (pass === "143") {
    document.getElementById("passwordPage").style.display = "none";
    document.getElementById("mainContent").style.display = "block";
    typeFlirtyText();
  } else {
    error.innerText = "Wrong password 😅 Try again!";
  }
}

const flirtyLines = [
  "Ohh 😏 you got the password right… interesting!",
  "Only someone special could enter here 💖",
  "Careful… I might fall for you again 🫣",
  "Relax 😌 this whole website is just for YOU 💕"
];

let line = 0;
let char = 0;

function typeFlirtyText() {
  if (line < flirtyLines.length) {
    if (char < flirtyLines[line].length) {
      document.getElementById("loveText").innerHTML +=
        flirtyLines[line].charAt(char);
      char++;
      setTimeout(typeFlirtyText, 60);
    } else {
      document.getElementById("loveText").innerHTML += "<br><br>";
      line++;
      char = 0;
      setTimeout(typeFlirtyText, 500);
    }
  }
}

function sayYes() {
  document.getElementById("mainContent").style.display = "none";
  document.getElementById("celebration").style.display = "block";
}

function moveNo(btn) {
  btn.style.position = "absolute";
  btn.style.left = Math.random() * 60 + "vw";
  btn.style.top = Math.random() * 60 + "vh";
}