const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const card = document.querySelector(".card");
const img = document.querySelector(".begging-pussy");

const gifs = [
  "https://media1.tenor.com/m/6Noh04TN-gIAAAAC/prempdr-fc-mobile.gif",
  "https://media1.tenor.com/m/meANmw3hopUAAAAd/long-tears.gif",
  "https://media.tenor.com/OroVCOXbuUUAAAAM/sadhamstergirl.gif",
  "https://media1.tenor.com/m/C37QWJtskFIAAAAd/sticker-yung-joc-crying.gif",
  "https://media1.tenor.com/m/p3DHkpzTmfAAAAAC/crying-crying-boy.gif"
];

const noTexts = [
  "No 😅",
  "Sure ka na ba 🥺🥺🥺",
  "Sure?? Sure??😢",
  "Eherm, yes na lang.. 😭",
  "Ayaw?? 🥺🥺💔",
  " HAHAHAH ..."
];

let clickCount = 0;

noBtn.addEventListener("click", () => {
  if (clickCount < gifs.length) {
    img.src = gifs[clickCount];
    noBtn.textContent = noTexts[clickCount];
  }

  clickCount++;

  card.style.transition = "all 0.8s ease";
  yesBtn.style.transition = "all 0.8s ease";
  noBtn.style.transition = "all 0.8s ease";

  if (clickCount === 3) {
    card.style.transform = "scale(1.2)";
    yesBtn.style.transform = "scale(1.4)";
    noBtn.style.transform = "scale(0.7) translateX(220px)";
  }

  else if (clickCount === 4) {
    card.style.transform = "scale(1.5)";
    yesBtn.style.transform = "scale(4.5)";
    yesBtn.style.display = "inline-block";
    yesBtn.style.zIndex = "10";

    noBtn.style.transform = "scale(0.4) translateX(600px)";
    noBtn.style.opacity = "0.8";
  }
  else if (clickCount === 5) {
    card.style.transform = "scale(1.8)";
    yesBtn.style.transform = "scale(4.5)";
    yesBtn.style.display = "inline-block";
    yesBtn.style.zIndex = "10";

    noBtn.style.transform = "scale(0.4) translateX(600px)";
    noBtn.style.opacity = "0.8";
  }

  else if (clickCount === 6) {
    card.style.background = "transparent";
    img.style.display = "none";
    noBtn.style.display = "none";

    yesBtn.style.position = "fixed";
    yesBtn.style.top = "50%";
    yesBtn.style.left = "50%";
    yesBtn.style.transform = "translate(-50%, -50%) scale(10)";
    yesBtn.style.zIndex = "9999";
    yesBtn.textContent = "YES";
  }
});

yesBtn.addEventListener("click", () => {
  window.location.href = "yess.html";
  const audio = new Audio("song.mp3");
  audio.play();
  setTimeout(() => {
    window.location.href = "yess.html";
  }, 2000);
});
