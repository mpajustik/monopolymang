// ==========================
// KINNISVARARALLI
// Lihtne eestikeelne 2D lauamäng
// ==========================

const START_MONEY = 1500;
const START_BONUS = 200;

let board = [];
let chanceCards = [];
let players = [];
let activePlayerIndex = 0;
let hasRolledThisTurn = false;
let gameOver = false;
let currentBuyableTileId = null;

// HTML elemendid
const boardEl = document.getElementById("board");
const playersInfoEl = document.getElementById("playersInfo");
const activePlayerBoxEl = document.getElementById("activePlayerBox");
const diceResultEl = document.getElementById("diceResult");
const messageBoxEl = document.getElementById("messageBox");
const gameLogEl = document.getElementById("gameLog");

const rollBtn = document.getElementById("rollBtn");
const buyBtn = document.getElementById("buyBtn");
const endTurnBtn = document.getElementById("endTurnBtn");
const resetBtn = document.getElementById("resetBtn");

// Mängulaua ruutude asukohad 6x6 ruudustiku servadel.
// Kokku 20 välja.
const boardPositions = [
  { row: 6, col: 6 },
  { row: 6, col: 5 },
  { row: 6, col: 4 },
  { row: 6, col: 3 },
  { row: 6, col: 2 },
  { row: 6, col: 1 },

  { row: 5, col: 1 },
  { row: 4, col: 1 },
  { row: 3, col: 1 },
  { row: 2, col: 1 },

  { row: 1, col: 1 },
  { row: 1, col: 2 },
  { row: 1, col: 3 },
  { row: 1, col: 4 },
  { row: 1, col: 5 },
  { row: 1, col: 6 },

  { row: 2, col: 6 },
  { row: 3, col: 6 },
  { row: 4, col: 6 },
  { row: 5, col: 6 }
];

// Algse mängulaua loomine
function createInitialBoard() {
  return [
    {
      id: 0,
      name: "START",
      type: "start",
      description: `Möödumisel saad ${START_BONUS} €`
    },
    {
      id: 1,
      name: "Võru tänav",
      type: "property",
      price: 60,
      rent: 10,
      owner: null
    },
    {
      id: 2,
      name: "Juhus",
      type: "chance"
    },
    {
      id: 3,
      name: "Põlva tee",
      type: "property",
      price: 70,
      rent: 12,
      owner: null
    },
    {
      id: 4,
      name: "Tulumaks",
      type: "tax",
      amount: 100
    },
    {
      id: 5,
      name: "Bussijaam",
      type: "station",
      price: 200,
      rent: 25,
      owner: null
    },
    {
      id: 6,
      name: "Tartu tänav",
      type: "property",
      price: 100,
      rent: 18,
      owner: null
    },
    {
      id: 7,
      name: "Juhus",
      type: "chance"
    },
    {
      id: 8,
      name: "Viljandi tee",
      type: "property",
      price: 120,
      rent: 20,
      owner: null
    },
    {
      id: 9,
      name: "Puhkus",
      type: "rest",
      description: "Võta hetk puhkamiseks"
    },
    {
      id: 10,
      name: "Elektrijaam",
      type: "property",
      price: 150,
      rent: 25,
      owner: null
    },
    {
      id: 11,
      name: "Otepää tee",
      type: "property",
      price: 140,
      rent: 22,
      owner: null
    },
    {
      id: 12,
      name: "Juhus",
      type: "chance"
    },
    {
      id: 13,
      name: "Pärnu rand",
      type: "property",
      price: 180,
      rent: 30,
      owner: null
    },
    {
      id: 14,
      name: "Maamaks",
      type: "tax",
      amount: 120
    },
    {
      id: 15,
      name: "Raudteejaam",
      type: "station",
      price: 200,
      rent: 25,
      owner: null
    },
    {
      id: 16,
      name: "Tallinna tee",
      type: "property",
      price: 220,
      rent: 35,
      owner: null
    },
    {
      id: 17,
      name: "Juhus",
      type: "chance"
    },
    {
      id: 18,
      name: "Vanalinn",
      type: "property",
      price: 260,
      rent: 45,
      owner: null
    },
    {
      id: 19,
      name: "Tasuta parkimine",
      type: "parking",
      description: "Midagi ei juhtu"
    }
  ];
}

// Juhusekaartide loomine
function createChanceCards() {
  return [
    {
      text: "Said palgapreemia. Võta 100 €.",
      type: "money",
      amount: 100
    },
    {
      text: "Auto remont. Maksa 80 €.",
      type: "money",
      amount: -80
    },
    {
      text: "Leidsid vana hoiupõrsa. Võta 50 €.",
      type: "money",
      amount: 50
    },
    {
      text: "Maksa koolituse eest 60 €.",
      type: "money",
      amount: -60
    },
    {
      text: "Liigu START-väljale.",
      type: "moveTo",
      position: 0,
      bonus: 200
    },
    {
      text: "Said väikese investeeringutulu. Võta 120 €.",
      type: "money",
      amount: 120
    },
    {
      text: "Kaotasid rahakoti. Maksa 70 €.",
      type: "money",
      amount: -70
    },
    {
      text: "Sõber maksis vana võla tagasi. Võta 90 €.",
      type: "money",
      amount: 90
    }
  ];
}

// Mängijate algseisu loomine
function createInitialPlayers() {
  return [
    {
      id: 1,
      name: "Mängija 1",
      color: "red",
      money: START_MONEY,
      position: 0,
      properties: [],
      bankrupt: false
    },
    {
      id: 2,
      name: "Mängija 2",
      color: "blue",
      money: START_MONEY,
      position: 0,
      properties: [],
      bankrupt: false
    }
  ];
}

// Mängu algseadistamine
function initGame() {
  board = createInitialBoard();
  chanceCards = createChanceCards();
  players = createInitialPlayers();

  activePlayerIndex = 0;
  hasRolledThisTurn = false;
  gameOver = false;
  currentBuyableTileId = null;

  diceResultEl.textContent = "-";
  messageBoxEl.textContent = "Mäng algab. Esimesena käib Mängija 1.";
  gameLogEl.innerHTML = "";

  addLog("Mäng algas. Mõlemal mängijal on 1500 €.");
  updateButtons();
  renderAll();
}

// Kogu vaate uuendamine
function renderAll() {
  renderBoard();
  renderPlayers();
  renderActivePlayer();
}

// Mängulaua kuvamine
function renderBoard() {
  boardEl.innerHTML = "";

  board.forEach((tile, index) => {
    const position = boardPositions[index];
    const tileEl = document.createElement("div");

    tileEl.className = `tile ${tile.type}`;

    const hasPlayerOnTile = players.some(player => player.position === tile.id && !player.bankrupt);
    if (hasPlayerOnTile) {
      tileEl.classList.add("active-tile");
    }

    tileEl.style.setProperty("--row", position.row);
    tileEl.style.setProperty("--col", position.col);

    const owner = getOwner(tile);

    tileEl.innerHTML = `
      <div class="tile-header"></div>
      <div class="tile-name">${tile.name}</div>
      <div class="tile-meta">${getTileMeta(tile)}</div>
      ${owner ? `<div class="owner-badge" style="background:${owner.color === "red" ? "#dc2626" : "#2563eb"}">${owner.name}</div>` : ""}
      <div class="tokens"></div>
    `;

    const tokensEl = tileEl.querySelector(".tokens");

    players
      .filter(player => player.position === tile.id && !player.bankrupt)
      .forEach(player => {
        const tokenEl = document.createElement("div");
        tokenEl.className = `token ${player.color}`;
        tokenEl.title = player.name;
        tokensEl.appendChild(tokenEl);
      });

    boardEl.appendChild(tileEl);
  });
}

// Välja lisainfo kuvamine
function getTileMeta(tile) {
  if (tile.type === "property") {
    return `Hind ${tile.price} €<br>Rent ${tile.rent} €`;
  }

  if (tile.type === "station") {
    return `Hind ${tile.price} €<br>Rent ${tile.rent} €`;
  }

  if (tile.type === "tax") {
    return `Maksa ${tile.amount} €`;
  }

  if (tile.type === "chance") {
    return "Võta kaart";
  }

  if (tile.description) {
    return tile.description;
  }

  return "";
}

// Mängijate info kuvamine
function renderPlayers() {
  playersInfoEl.innerHTML = "";

  players.forEach((player, index) => {
    const playerEl = document.createElement("div");
    playerEl.className = "player-card";

    if (index === activePlayerIndex && !gameOver) {
      playerEl.classList.add("current");
    }

    if (player.bankrupt) {
      playerEl.classList.add("bankrupt");
    }

    const propertyNames = player.properties
      .map(propertyId => board.find(tile => tile.id === propertyId)?.name)
      .filter(Boolean);

    playerEl.innerHTML = `
      <div class="player-top">
        <span class="player-dot ${player.color}"></span>
        <span>${player.name}</span>
      </div>
      <div class="player-detail">Raha: <strong>${player.money} €</strong></div>
      <div class="player-detail">Asukoht: <strong>${board[player.position].name}</strong></div>
      <div class="property-list">
        <strong>Kinnistud:</strong><br>
        ${propertyNames.length > 0 ? propertyNames.join(", ") : "Puuduvad"}
      </div>
      ${player.bankrupt ? `<div class="player-detail"><strong>PANKROTIS</strong></div>` : ""}
    `;

    playersInfoEl.appendChild(playerEl);
  });
}

// Aktiivse mängija info kuvamine
function renderActivePlayer() {
  const player = getActivePlayer();

  activePlayerBoxEl.innerHTML = `
    <div class="active-player-name">${player.name}</div>
    <div class="active-player-money">Raha: ${player.money} €</div>
    <div class="active-player-money">Asukoht: ${board[player.position].name}</div>
  `;
}

// Täringu veeretamine
function rollDice() {
  if (gameOver || hasRolledThisTurn) return;

  const player = getActivePlayer();
  const result = Math.floor(Math.random() * 6) + 1;

  diceResultEl.textContent = result;
  hasRolledThisTurn = true;

  addLog(`${player.name} viskas täringuga ${result}.`);

  movePlayer(result);
  handleTileAction();

  updateButtons();
  renderAll();
}

// Mängija liigutamine
function movePlayer(steps) {
  const player = getActivePlayer();
  const oldPosition = player.position;
  let newPosition = oldPosition + steps;

  if (newPosition >= board.length) {
    newPosition = newPosition % board.length;
    player.money += START_BONUS;
    addLog(`${player.name} möödus START-väljast ja sai ${START_BONUS} €.`);
  }

  player.position = newPosition;

  const tile = board[player.position];
  addLog(`${player.name} liikus väljale "${tile.name}".`);
}

// Välja tegevuse kontrollimine
function handleTileAction() {
  const player = getActivePlayer();
  const tile = board[player.position];

  currentBuyableTileId = null;

  if (tile.type === "start") {
    showMessage(`${player.name} on START-väljal.`);
  }

  else if (tile.type === "property" || tile.type === "station") {
    handlePropertyTile(player, tile);
  }

  else if (tile.type === "tax") {
    player.money -= tile.amount;
    addLog(`${player.name} maksis välja "${tile.name}" tõttu ${tile.amount} €.`);
    showMessage(`${player.name} maksis ${tile.amount} €.`);
    checkBankruptcy();
  }

  else if (tile.type === "chance") {
    drawChanceCard();
  }

  else if (tile.type === "rest") {
    addLog(`${player.name} puhkab ühe hetke.`);
    showMessage("Puhkus! Midagi halba ei juhtunud.");
  }

  else if (tile.type === "parking") {
    addLog(`${player.name} jõudis tasuta parkimisele.`);
    showMessage("Tasuta parkimine. Midagi ei juhtu.");
  }

  updateButtons();
}

// Kinnistu või jaama tegevus
function handlePropertyTile(player, tile) {
  const owner = getOwner(tile);

  if (!owner) {
    if (player.money >= tile.price) {
      currentBuyableTileId = tile.id;
      showMessage(`${tile.name} on vaba. Hind on ${tile.price} €. Soovi korral saad selle osta.`);
      addLog(`${player.name} saab osta välja "${tile.name}" hinnaga ${tile.price} €.`);
    } else {
      showMessage(`${tile.name} on vaba, aga sul ei ole piisavalt raha.`);
      addLog(`${player.name} ei saa välja "${tile.name}" osta, sest raha ei jätku.`);
    }
  }

  else if (owner.id === player.id) {
    showMessage(`${tile.name} kuulub juba sulle.`);
    addLog(`${player.name} sattus enda kinnistule "${tile.name}".`);
  }

  else {
    payRent(player, owner, tile);
  }
}

// Kinnistu ostmine
function buyProperty() {
  if (gameOver || currentBuyableTileId === null) return;

  const player = getActivePlayer();
  const tile = board.find(item => item.id === currentBuyableTileId);

  if (!tile || tile.owner !== null) {
    showMessage("Seda kinnistut ei saa enam osta.");
    return;
  }

  if (player.money < tile.price) {
    showMessage("Sul ei ole piisavalt raha.");
    return;
  }

  player.money -= tile.price;
  player.properties.push(tile.id);
  tile.owner = player.id;

  addLog(`${player.name} ostis välja "${tile.name}" hinnaga ${tile.price} €.`);
  showMessage(`${player.name} ostis välja "${tile.name}".`);

  currentBuyableTileId = null;
  checkBankruptcy();
  updateButtons();
  renderAll();
}

// Rendi maksmine
function payRent(player, owner, tile) {
  player.money -= tile.rent;
  owner.money += tile.rent;

  addLog(`${player.name} maksis mängijale ${owner.name} renti ${tile.rent} € välja "${tile.name}" eest.`);
  showMessage(`${tile.name} kuulub mängijale ${owner.name}. ${player.name} maksis renti ${tile.rent} €.`);

  checkBankruptcy();
}

// Juhusekaardi võtmine
function drawChanceCard() {
  const player = getActivePlayer();
  const randomIndex = Math.floor(Math.random() * chanceCards.length);
  const card = chanceCards[randomIndex];

  addLog(`${player.name} sai juhusekaardi: "${card.text}"`);

  if (card.type === "money") {
    player.money += card.amount;

    if (card.amount >= 0) {
      showMessage(`${card.text}`);
    } else {
      showMessage(`${card.text}`);
    }
  }

  if (card.type === "moveTo") {
    player.position = card.position;

    if (card.bonus) {
      player.money += card.bonus;
    }

    showMessage(`${card.text} Said ${card.bonus || 0} €.`);
    addLog(`${player.name} liikus START-väljale ja sai ${card.bonus || 0} €.`);
  }

  checkBankruptcy();
}

// Käigu lõpetamine
function nextTurn() {
  if (gameOver) return;

  currentBuyableTileId = null;
  hasRolledThisTurn = false;
  diceResultEl.textContent = "-";

  activePlayerIndex = getNextActivePlayerIndex();

  const player = getActivePlayer();
  addLog(`Nüüd on ${player.name} kord.`);
  showMessage(`Nüüd on ${player.name} kord. Vajuta "Viska täringut".`);

  updateButtons();
  renderAll();
}

// Leiab järgmise mängija, kes pole pankrotis
function getNextActivePlayerIndex() {
  let nextIndex = activePlayerIndex;

  for (let i = 0; i < players.length; i++) {
    nextIndex = (nextIndex + 1) % players.length;

    if (!players[nextIndex].bankrupt) {
      return nextIndex;
    }
  }

  return activePlayerIndex;
}

// Pankroti kontroll
function checkBankruptcy() {
  const player = getActivePlayer();

  if (player.money < 0) {
    player.bankrupt = true;
    addLog(`${player.name} läks pankrotti.`);
    showMessage(`${player.name} läks pankrotti. Mäng on läbi.`);
    endGame();
  }
}

// Mängu lõpetamine
function endGame() {
  gameOver = true;
  currentBuyableTileId = null;

  const winner = players.find(player => !player.bankrupt);

  if (winner) {
    addLog(`${winner.name} võitis mängu!`);
    showMessage(`${winner.name} võitis mängu!`);
  } else {
    addLog("Mäng lõppes ilma võitjata.");
    showMessage("Mäng lõppes.");
  }

  updateButtons();
  renderAll();
}

// Omaniku leidmine
function getOwner(tile) {
  if (tile.owner === null || tile.owner === undefined) {
    return null;
  }

  return players.find(player => player.id === tile.owner) || null;
}

// Aktiivse mängija leidmine
function getActivePlayer() {
  return players[activePlayerIndex];
}

// Logi lisamine
function addLog(text) {
  const logEntry = document.createElement("div");
  logEntry.className = "log-entry";
  logEntry.textContent = text;

  gameLogEl.prepend(logEntry);

  const maxLogItems = 30;
  while (gameLogEl.children.length > maxLogItems) {
    gameLogEl.removeChild(gameLogEl.lastChild);
  }
}

// Teate kuvamine
function showMessage(text) {
  messageBoxEl.textContent = text;
}

// Nuppude seisu uuendamine
function updateButtons() {
  rollBtn.disabled = gameOver || hasRolledThisTurn;
  buyBtn.classList.toggle("hidden", currentBuyableTileId === null || gameOver);
  endTurnBtn.classList.toggle("hidden", !hasRolledThisTurn || gameOver);
}

// Mängu lähtestamine
function resetGame() {
  initGame();
}

// Nuppude sündmused
rollBtn.addEventListener("click", rollDice);
buyBtn.addEventListener("click", buyProperty);
endTurnBtn.addEventListener("click", nextTurn);
resetBtn.addEventListener("click", resetGame);

// Käivitame mängu
initGame();