const card = document.getElementById("card");
const bgImage = document.getElementById("cardBg");
const sideBar = document.getElementById("sideBar");
const infoCircle = document.getElementById("infoCircle");
const leagueBadge = document.getElementById("leagueBadge");
const leagueInput = document.getElementById("leagueInput");
const teamNameInput = document.getElementById("teamName");
const teamMottoInput = document.getElementById("teamMotto");
const previewTeam = document.getElementById("previewTeam");
const previewMotto = document.getElementById("previewMotto");
const captain1Input = document.getElementById("captain1");
const captain2Input = document.getElementById("captain2");
const previewCaptains = document.getElementById("previewCaptains");
const playerInputs = document.querySelectorAll(".player");
const subInputs = document.querySelectorAll(".sub");
const previewPlayers = document.getElementById("previewPlayers");
const previewSubs = document.getElementById("previewSubs");
const colorInput = document.getElementById("teamColor");
const bgUpload = document.getElementById("bgUpload");
const updateBtn = document.getElementById("updateCard");
const downloadBtn = document.getElementById("downloadCard");

// Bild Upload
bgUpload.onchange = e => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => bgImage.src = reader.result;
  reader.readAsDataURL(file);
};

// Teamname dynamisch an die neuen Größen anpassen
// Teamname dynamisch anpassen und Padding umschalten
// Teamname dynamisch anpassen (Padding wieder normalisiert)
function fitTeamName() {
  previewTeam.style.fontSize = "64px"; 
  
  // Wieder zurück auf 10px rechts
  infoCircle.style.padding = "50px 10px 10px 10px"; 
  
  setTimeout(() => {
    if (previewTeam.offsetHeight > 80) {
      previewTeam.style.fontSize = "52px"; 
      
      setTimeout(() => {
        if (previewTeam.offsetHeight > 115) {
          previewTeam.style.fontSize = "42px";
          infoCircle.style.padding = "100px 10px 10px 10px";
          
        } else if (previewTeam.offsetHeight > 65) {
          infoCircle.style.padding = "80px 10px 10px 10px"; 
          
        } else {
          infoCircle.style.padding = "50px 10px 10px 10px"; 
        }
      }, 0);
    }
  }, 0);
}

// Motto Zeilenumbruch & max-width
function fitMotto() {
  previewMotto.style.whiteSpace = "normal";
  previewMotto.style.maxWidth = "80%";
}

// Text Update
function updateText(input, target, fallback) {
  target.textContent = input.value || fallback;
}
function updateCaptains() {
  const c1 = captain1Input.value || "—";
  const c2 = captain2Input.value || "—";
  previewCaptains.textContent = `Captains: ${c1}, ${c2}`;
}
function updateList(inputs, target) {
  target.innerHTML = "";
  inputs.forEach(i => {
    if (i.value) {
      const li = document.createElement("li");
      li.textContent = i.value;
      target.appendChild(li);
    }
  });
}

// Teamfarbe anwenden
function applyTeamColor() {
  const color = colorInput.value;
  sideBar.style.background = color + "aa";
  infoCircle.style.background = color;
  // Teamname
  previewTeam.style.webkitTextStroke = "2px " + color;
  previewTeam.style.textShadow = `
    2px 2px 0 ${color},
    -2px -2px 0 ${color},
    2px -2px 0 ${color},
    -2px 2px 0 ${color}
  `;
  // Motto & Liga
  previewMotto.style.color = color;
  leagueBadge.style.color = color;
}

// Live Updates
teamNameInput.oninput = () => { updateText(teamNameInput, previewTeam, "Teamname"); fitTeamName(); };
teamMottoInput.oninput = () => { updateText(teamMottoInput, previewMotto, "Team Slogan"); fitMotto(); };
captain1Input.oninput = updateCaptains;
captain2Input.oninput = updateCaptains;
leagueInput.onchange = () => leagueBadge.textContent = leagueInput.value;
playerInputs.forEach(i => i.oninput = () => updateList(playerInputs, previewPlayers));
subInputs.forEach(i => i.oninput = () => updateList(subInputs, previewSubs));
colorInput.oninput = applyTeamColor;

// Update Button
updateBtn.onclick = () => {
  updateText(teamNameInput, previewTeam, "Teamname"); fitTeamName();
  updateText(teamMottoInput, previewMotto, "Team Slogan"); fitMotto();
  updateCaptains();
  updateList(playerInputs, previewPlayers);
  updateList(subInputs, previewSubs);
  leagueBadge.textContent = leagueInput.value;
  applyTeamColor();
};

// Download
downloadBtn.onclick = () => {
  html2canvas(card, { scale: 2 }).then(canvas => {
    const a = document.createElement("a");
    a.download = "teamkarte.png";
    a.href = canvas.toDataURL();
    a.click();
  });
};

// Initial
fitTeamName();
fitMotto();
applyTeamColor();