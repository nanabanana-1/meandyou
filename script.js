// Level thresholds
const XP = [0, 100, 250, 450, 700, 1000, 1400, 1900, 2500, 3200, 4000];

let data = JSON.parse(localStorage.getItem("duoTracker")) || {
  // Keeping keys as vitoria/rob internally so it doesn't break existing saved data
  vitoria: { xp: 0, peso: "", gluteo: "" }, 
  rob: { xp: 0, peso: "" },
  casal: { xp: 0, treinos: 0 },
  streak: 0,
  ultimoTreino: "",
  diario: ""
};

// Calculate current level based on XP
function nivel(xp) {
  let n = 1;
  for (let i = 0; i < XP.length; i++) {
    if (xp >= XP[i]) n = i + 1;
  }
  return n;
}

// Calculate progress bar width relative to the current level
function calcularProgresso(xp) {
  let n = nivel(xp);
  if (n >= XP.length) return 100; // Max level reached
  
  let xpAtualNivel = XP[n - 1];
  let xpProximoNivel = XP[n];
  let progresso = ((xp - xpAtualNivel) / (xpProximoNivel - xpAtualNivel)) * 100;
  return Math.min(Math.max(progresso, 0), 100);
}

// Titles for Player 1 (Vitória)
function tituloVit(n) {
  if (n >= 10) return "★ Lower Body Queen";
  if (n >= 5) return "★ Leg Day Legend";
  return "★ Beginner";
}

// Titles for Player 2 (Rob)
function tituloRob(n) {
  if (n >= 10) return "★ Evolution Master";
  if (n >= 5) return "★ Discipline Warrior";
  return "★ Determined Beginner";
}

function salvarLocal() {
  localStorage.setItem("duoTracker", JSON.stringify(data));
}

function registrarTreino() {
  const hoje = new Date().toDateString();

  if (data.ultimoTreino !== hoje) {
    data.streak++;
    data.ultimoTreino = hoje;
  }

  data.casal.treinos++;
  data.vitoria.xp += 10;
  data.rob.xp += 10;
  data.casal.xp += 5;

  atualizar();
  alert("Training registered! Keep it up! 💪");
}

function salvarTudo() {
  data.vitoria.peso = document.getElementById("pesoV").value;
  data.vitoria.gluteo = document.getElementById("gluteoV").value;
  data.rob.peso = document.getElementById("pesoR").value;
  data.diario = document.getElementById("diario").value;

  data.vitoria.xp += 5;
  data.rob.xp += 5;

  atualizar();
  alert("💖 Data saved successfully!");
}

function conquistas() {
  let c = [];
  if (data.casal.treinos >= 1) c.push("🥉 First Workout");
  if (data.casal.treinos >= 10) c.push("💪 10 Workouts");
  if (data.casal.treinos >= 25) c.push("💕 Unstoppable Duo");
  if (nivel(data.vitoria.xp) >= 5) c.push("🍑 Leg Day Legend");
  if (nivel(data.rob.xp) >= 5) c.push("⚔️ Discipline Warrior");
  return c;
}

function atualizar() {
  document.getElementById("treinos").textContent = data.casal.treinos;
  document.getElementById("streak").textContent = data.streak;

  document.getElementById("pesoV").value = data.vitoria.peso;
  document.getElementById("gluteoV").value = data.vitoria.gluteo;
  document.getElementById("pesoR").value = data.rob.peso;

  document.getElementById("xpV").textContent = data.vitoria.xp;
  document.getElementById("xpR").textContent = data.rob.xp;

  const nv = nivel(data.vitoria.xp);
  const nr = nivel(data.rob.xp);
  const nc = nivel(data.casal.xp);

  document.getElementById("nivelV").textContent = nv;
  document.getElementById("nivelR").textContent = nr;
  document.getElementById("nivelCasal").textContent = "Couple Level: " + nc;

  document.getElementById("tituloV").textContent = tituloVit(nv);
  document.getElementById("tituloR").textContent = tituloRob(nr);

  // Updated progress bar logic
  document.getElementById("barCasal").style.width = calcularProgresso(data.casal.xp) + "%";

  document.getElementById("diario").value = data.diario;

  document.getElementById("conquistas").innerHTML = conquistas()
    .map(x => `<span class="badge">${x}</span>`).join("");

  salvarLocal();
}

const frases = [
  "💖 You two are a great team.",
  "✨ Small steps lead to big changes.",
  "💪 Consistency beats perfection.",
  "🍑 One workout at a time.",
  "🌸 Progress is happening."
];

document.getElementById("frase").textContent = frases[Math.floor(Math.random() * frases.length)];

// Initial render
atualizar();