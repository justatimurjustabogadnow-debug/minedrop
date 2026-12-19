
"use strict";

const $ = id => document.getElementById(id);

// =============================================
// PART 1/4 — ITEMS, DATA, SAVE SYSTEM
// =============================================

const PICKAXES = {
  dirt:{id:"dirt",name:"Dirt Pickaxe",damage:.5,hp:30,maxHp:30,icon:"🟫",rarity:"Trash"},
  wooden:{id:"wooden",name:"Basic Pickaxe",damage:1,hp:50,maxHp:50,icon:"🪵",rarity:"Common"},
  copper:{id:"copper",name:"Copper Pickaxe",damage:2,hp:80,maxHp:80,icon:"🟠",rarity:"Common"},
  bone:{id:"bone",name:"Bone Pickaxe",damage:2,hp:100,maxHp:100,icon:"🦴",rarity:"Uncommon"},
  silver:{id:"silver",name:"Silver Pickaxe",damage:2.5,hp:120,maxHp:120,icon:"🥈",rarity:"Uncommon"},
  wood:{id:"wood",name:"Wooden Pickaxe",damage:1,hp:100,maxHp:100,icon:"🪓",rarity:"Common"},
  stone:{id:"stone",name:"Stone Pickaxe",damage:3,hp:150,maxHp:150,icon:"🪓",rarity:"Uncommon"},
  iron:{id:"iron",name:"Iron Pickaxe",damage:7,hp:250,maxHp:250,icon:"⛏️",rarity:"Rare"},
  diamond:{id:"diamond",name:"Diamond Pickaxe",damage:15,hp:500,maxHp:500,icon:"💎",rarity:"Epic"},
  ruby:{id:"ruby",name:"Ruby Pickaxe",damage:25,hp:800,maxHp:800,icon:"🔱",rarity:"Legendary"},
  mythic:{id:"mythic",name:"Mythic Pickaxe",damage:50,hp:1500,maxHp:1500,icon:"🌟",rarity:"Mythic"},
  obsidian:{id:"obsidian",name:"Obsidian Pickaxe",damage:80,hp:2500,maxHp:2500,icon:"🌋",rarity:"Legendary"},
  emerald:{id:"emerald",name:"Emerald Pickaxe",damage:120,hp:4000,maxHp:4000,icon:"🟢",rarity:"Mythic"},
  god:{id:"god",name:"God Pickaxe",damage:250,hp:10000,maxHp:10000,icon:"⚡",rarity:"Divine"},
  infernal:{id:"infernal",name:"Infernal Pickaxe",damage:400,hp:15000,maxHp:15000,icon:"🔥",rarity:"Infernal"},
  heavenly:{id:"heavenly",name:"Heavenly Pickaxe",damage:650,hp:25000,maxHp:25000,icon:"😇",rarity:"Heavenly"},
  infinity:{id:"infinity",name:"Infinity Pickaxe",damage:1000,hp:50000,maxHp:50000,icon:"♾️",rarity:"Infinity"},
  riskyPickaxe:{id:"riskyPickaxe",name:"Risky Pickaxe",damage:10000,hp:100000,maxHp:100000,icon:"☠️",rarity:"RISKY"}
};

const SWORDS = {
  woodenSword:{id:"woodenSword",name:"Wooden Sword",damage:5,icon:"🗡️",rarity:"Common",price:300},
  ironSword:{id:"ironSword",name:"Iron Sword",damage:15,icon:"⚔️",rarity:"Uncommon",price:750},
  diamondSword:{id:"diamondSword",name:"Diamond Sword",damage:35,icon:"💎",rarity:"Rare",price:2000},
  rubySword:{id:"rubySword",name:"Ruby Sword",damage:70,icon:"🔱",rarity:"Epic",price:5000},
  obsidianSword:{id:"obsidianSword",name:"Obsidian Sword",damage:120,icon:"🌋",rarity:"Legendary",price:10000},
  infiniteSword:{id:"infiniteSword",name:"Infinity Sword",damage:200,icon:"♾️",rarity:"Infinity",price:100000},
  infernalSword:{id:"infernalSword",name:"Infernal Sword",damage:350,icon:"🔥",rarity:"Infernal",price:50000},
  heavenlySword:{id:"heavenlySword",name:"Heavenly Sword",damage:600,icon:"😇",rarity:"Heavenly",price:100000},
  riskySword:{id:"riskySword",name:"Risky Sword",damage:10000,icon:"☠️",rarity:"RISKY",price:0}
};

const NORMAL_BLOCKS = [
  {icon:"🪨",name:"Stone",hp:3,reward:8},
  {icon:"⚫",name:"Coal",hp:5,reward:15},
  {icon:"🟤",name:"Copper",hp:10,reward:30},
  {icon:"🪙",name:"Gold",hp:18,reward:60},
  {icon:"💎",name:"Diamond",hp:30,reward:120},
  {icon:"🔮",name:"Crystal",hp:45,reward:200},
  {icon:"🟢",name:"Emerald Ore",hp:60,reward:300},
  {icon:"❤️",name:"Ruby Ore",hp:85,reward:450}
];

const OBSIDIAN_BLOCKS = [
  {icon:"⬛",name:"Obsidian",hp:100,reward:500},
  {icon:"🔥",name:"Magma Ore",hp:150,reward:800},
  {icon:"💜",name:"Amethyst",hp:220,reward:1200},
  {icon:"🌌",name:"Void Crystal",hp:350,reward:2000},
  {icon:"☢️",name:"Uranium Ore",hp:500,reward:3500},
  {icon:"⚡",name:"Divine Crystal",hp:800,reward:6000},
  {icon:"🌟",name:"God Ore",hp:1200,reward:10000}
];

const SPACE_BLOCKS = [
  {icon:"🌑",name:"Moon Rock",hp:1500,reward:12000},
  {icon:"☄️",name:"Meteorite",hp:2500,reward:20000},
  {icon:"🪐",name:"Planet Core",hp:4000,reward:35000},
  {icon:"🌌",name:"Galaxy Crystal",hp:6500,reward:60000},
  {icon:"✨",name:"Star Ore",hp:10000,reward:100000}
];

const DEFAULT_GAME = {
  coins:500,
  inventory:[{...PICKAXES.wood}],
  equipped:0,
  swords:[{...SWORDS.woodenSword}],
  equippedSword:0,
  ownedMines:["normal"],
  currentMine:"normal"
};

function loadGame(){
  try{
    const raw=localStorage.getItem("minedropSave");
    if(!raw) return structuredClone(DEFAULT_GAME);

    const data=JSON.parse(raw);
    data.coins=Math.max(0,Number(data.coins)||0);

    data.inventory=Array.isArray(data.inventory)
      ? data.inventory.map(item=>{
          if(!item||!PICKAXES[item.id]) return null;
          const base=PICKAXES[item.id];
          return {
            ...base,
            ...item,
            hp:Math.max(0,Math.min(Number(item.hp)||0,base.maxHp))
          };
        }).filter(Boolean)
      : [{...PICKAXES.wood}];

    data.swords=Array.isArray(data.swords)
      ? data.swords.map(item=>{
          if(!item||!SWORDS[item.id]) return null;
          return {...SWORDS[item.id],...item};
        }).filter(Boolean)
      : [{...SWORDS.woodenSword}];

    data.equipped=data.inventory.length
      ? Math.max(0,Math.min(Number(data.equipped)||0,data.inventory.length-1))
      : 0;

    data.equippedSword=data.swords.length
      ? Math.max(0,Math.min(Number(data.equippedSword)||0,data.swords.length-1))
      : 0;

    data.ownedMines=Array.isArray(data.ownedMines)
      ? data.ownedMines
      : ["normal"];

    if(!data.ownedMines.includes("normal")){
      data.ownedMines.push("normal");
    }

    if(
      !["normal","obsidian","space"].includes(data.currentMine) ||
      !data.ownedMines.includes(data.currentMine)
    ){
      data.currentMine="normal";
    }

    return data;
  }catch(error){
    console.error("Save error:",error);
    return structuredClone(DEFAULT_GAME);
  }
}

let game=loadGame();
let currentMine=game.currentMine;

function saveGame(){
  game.currentMine=currentMine;

  try{
    localStorage.setItem("minedropSave",JSON.stringify(game));
  }catch(error){
    console.error("Save error:",error);
  }
}

function getPickaxe(){
  return game.inventory[game.equipped] || {
    id:"none",
    name:"No Pickaxe",
    damage:0,
    hp:0,
    maxHp:0,
    icon:"❌",
    rarity:"None"
  };
}

function getSword(){
  return game.swords[game.equippedSword] || null;
}

function getSwordDamage(){
  return getSword()?.damage || 0;
}

function updateStats(){
  const pick=getPickaxe();

  $("coins").textContent=game.coins.toLocaleString();
  $("pickaxeName").textContent=pick.name;
  $("damage").textContent=pick.damage;
  $("pickaxeHP").textContent=`${pick.hp}/${pick.maxHp}`;
  $("repairBtn").disabled=!game.inventory.length||pick.hp>=pick.maxHp;
  $("itemCount").textContent=game.inventory.length+game.swords.length;

  $("mineName").textContent=
    currentMine==="obsidian" ? "🌋 OBSIDIAN MINE" :
    currentMine==="space" ? "🚀 SPACE MINE" :
    "⛏️ NORMAL MINE";

  saveGame();
}

// =============================================
// PART 2/4 — NAVIGATION, MINING, MINES, CASES
// =============================================
document.querySelectorAll(".nav-btn").forEach(button=>{
  button.addEventListener("click",()=>{
    document.querySelectorAll(".nav-btn").forEach(b=>b.classList.remove("active"));
    document.querySelectorAll(".page").forEach(p=>p.classList.remove("active"));

    button.classList.add("active");

    const page=$(button.dataset.page);
    if(page) page.classList.add("active");

    if(button.dataset.page==="inventory") renderInventory();
    if(button.dataset.page==="battle") drawBattle();
  });
});

let selectedLine=-1,mining=false,lines=[];

function getCurrentBlocks(){
  return currentMine==="obsidian"
    ? OBSIDIAN_BLOCKS
    : currentMine==="space"
      ? SPACE_BLOCKS
      : NORMAL_BLOCKS;
}

function randomBlock(){
  const list=getCurrentBlocks();
  const block=list[Math.floor(Math.random()*list.length)];
  return {...block,currentHp:block.hp,destroyed:false};
}

function createLines(){
  lines=Array.from({length:5},()=>Array.from({length:5},randomBlock));
  selectedLine=-1;
  renderLines();
}

function renderLines(){
  const container=$("mineLines");
  if(!container)return;

  container.innerHTML="";

  lines.forEach((line,index)=>{
    const row=document.createElement("button");
    row.type="button";
    row.className="mine-line";

    if(selectedLine===index)row.classList.add("selected");

    line.forEach(block=>{
      const cell=document.createElement("span");
      cell.className="mine-block";

      if(block.destroyed){
        cell.classList.add("destroyed");
        cell.textContent="⬛";
      }else{
        cell.textContent=block.icon;
      }

      row.appendChild(cell);
    });

    row.addEventListener("click",()=>{
      if(mining)return;

      selectedLine=index;
      renderLines();
      $("mineMessage").textContent=`Line ${index+1} selected!`;
    });

    container.appendChild(row);
  });
}

function dropPickaxe(){
  if(mining)return;

  if(selectedLine===-1){
    $("mineMessage").textContent="Choose a horizontal line!";
    return;
  }

  const pick=getPickaxe();

  if(!game.inventory.length){
    $("mineMessage").textContent="You have no pickaxe! Buy one in the shop.";
    return;
  }

  if(pick.hp<=0){
    $("mineMessage").textContent="Pickaxe broken! Repair it!";
    return;
  }

  const target=lines[selectedLine].find(b=>!b.destroyed);

  if(!target){
    lines[selectedLine]=Array.from({length:5},randomBlock);
    renderLines();
    $("mineMessage").textContent="New blocks generated!";
    return;
  }

  mining=true;

  const animation=$("pickaxeAnimation");
  animation.classList.remove("drop");
  void animation.offsetWidth;
  animation.classList.add("drop");

  target.currentHp-=pick.damage;
  pick.hp=Math.max(0,pick.hp-1);

  setTimeout(()=>{
    if(target.currentHp<=0){
      target.destroyed=true;
      game.coins+=target.reward;
      $("mineMessage").textContent=`💰 ${target.name} destroyed! +${target.reward} Coins!`;
    }else{
      $("mineMessage").textContent=`${target.name}: ${target.currentHp} HP remaining!`;
    }

    if(pick.hp<=0)$("mineMessage").textContent+=" Pickaxe broken!";

    renderLines();
    updateStats();
    mining=false;
  },650);
}

$("dropBtn").addEventListener("click",dropPickaxe);

$("refreshBlocksBtn").addEventListener("click",()=>{
  if(mining)return;

  if(game.coins<50){
    $("mineMessage").textContent="Not enough Coins!";
    return;
  }

  game.coins-=50;
  createLines();
  updateStats();
  $("mineMessage").textContent="🔄 Blocks refreshed!";
});

$("repairBtn").addEventListener("click",()=>{
  const pick=getPickaxe();

  if(!game.inventory.length||pick.hp>=pick.maxHp)return;

  if(game.coins<25){
    $("mineMessage").textContent="Not enough Coins!";
    return;
  }

  game.coins-=25;
  pick.hp=pick.maxHp;
  $("mineMessage").textContent="🔧 Pickaxe repaired!";
  updateStats();
});

const MINE_PRICES={obsidian:10000,space:100000};

function updateMineButtons(){
  const ownsO=game.ownedMines.includes("obsidian");
  const ownsS=game.ownedMines.includes("space");

  $("buyObsidianMineBtn").style.display=ownsO?"none":"inline-block";
  $("normalMineBtn").style.display=currentMine==="normal"?"none":"inline-block";
  $("obsidianMineBtn").style.display=!ownsO||currentMine==="obsidian"?"none":"inline-block";
  $("buySpaceMineBtn").style.display=ownsS?"none":"inline-block";
  $("spaceMineBtn").style.display=!ownsS||currentMine==="space"?"none":"inline-block";
}

function switchMine(type){
  if(mining||!game.ownedMines.includes(type))return;

  currentMine=type;
  game.currentMine=type;

  createLines();
  updateStats();
  updateMineButtons();

  $("mineMessage").textContent=
    type==="obsidian" ? "🌋 Obsidian Mine activated!" :
    type==="space" ? "🚀 Space Mine activated!" :
    "⛏️ Normal Mine activated!";
}

function buyMine(type){
  const price=MINE_PRICES[type];

  if(!price||game.ownedMines.includes(type))return;

  if(game.coins<price){
    $("mineMessage").textContent="Not enough Coins!";
    return;
  }

  game.coins-=price;
  game.ownedMines.push(type);
  switchMine(type);
}

$("buyObsidianMineBtn").addEventListener("click",()=>buyMine("obsidian"));
$("normalMineBtn").addEventListener("click",()=>switchMine("normal"));
$("obsidianMineBtn").addEventListener("click",()=>switchMine("obsidian"));
$("buySpaceMineBtn").addEventListener("click",()=>buyMine("space"));
$("spaceMineBtn").addEventListener("click",()=>switchMine("space"));

const CASES={
  wood:{
    name:"Wooden Case",
    price:100,
    rewards:[["stone",55],["iron",30],["diamond",12],["ruby",3]]
  },
  gold:{
    name:"Gold Case",
    price:500,
    rewards:[["iron",45],["diamond",35],["ruby",17],["mythic",3]]
  },
  diamond:{
    name:"Diamond Case",
    price:1500,
    rewards:[["diamond",50],["ruby",35],["mythic",15]]
  },
  obsidianCase:{
    name:"Obsidian Case",
    price:5000,
    rewards:[["obsidian",50],["emerald",35],["god",15]]
  },
  infinityCase:{
    name:"Infinity Case",
    price:100000,
    rewards:[["god",45],["emerald",30],["infinity",5],["heavenly",20]]
  },
  infernalCase:{
    name:"Infernal Case",
    price:125000,
    rewards:[["infernal",45],["heavenly",25],["god",20],["infinity",10]]
  },
  heavenlyCase:{
    name:"Heavenly Case",
    price:175000,
    rewards:[["heavenly",50],["infinity",20],["infernal",20],["god",10]]
  }
};

const SWORD_CASES={
  woodenSwordCase:{
    name:"Sword Case",
    price:300,
    rewards:[["woodenSword",60],["ironSword",30],["diamondSword",10]]
  },
  godSwordCase:{
    name:"Legendary Sword Case",
    price:10000,
    rewards:[["diamondSword",35],["rubySword",30],["obsidianSword",25],["infiniteSword",10]]
  }
};

const DEADLY_CASE={
  name:"Deadly Case",
  price:1000000
};

let openingCase=false;

function getCaseReward(box){
  let roll=Math.random()*100;

  for(const [id,chance] of box.rewards){
    roll-=chance;
    if(roll<0)return id;
  }

  return box.rewards[box.rewards.length-1][0];
}

function getCaseItem(id,type){
  return type==="sword" ? SWORDS[id] : PICKAXES[id];
}

function loseEverything(){
  game.coins=0;
  game.inventory=[];
  game.swords=[];

  game.equipped=0;
  game.equippedSword=0;

  game.ownedMines=["normal"];
  currentMine="normal";
  game.currentMine="normal";

  createLines();
  updateMineButtons();
  renderInventory();
  updateStats();

  $("mineMessage").textContent="💀 You lost all your coins, items and unlocked mines!";
}

function openDeadlyCase(){
  if(openingCase)return;

  const result=$("deadlyResult");
  const button=$("deadlyOpenBtn");
  const wrapper=document.querySelector(".deadly-reel");

  if(game.coins<DEADLY_CASE.price){
    result.textContent="❌ Not enough Coins!";
    result.className="result lost";
    return;
  }

  openingCase=true;
  button.disabled=true;

  game.coins-=DEADLY_CASE.price;
  updateStats();

  result.className="result";
  result.textContent="☠️ OPENING DEADLY CASE...";

  wrapper.classList.add("spinning");

  const roll=Math.floor(Math.random()*100);

  const reward=
    roll<25 ? "sword" :
    roll<50 ? "pickaxe" :
    "loss";

  setTimeout(()=>{
    wrapper.classList.remove("spinning");

    if(reward==="sword"){
      game.swords.push({...SWORDS.riskySword});
      result.textContent="⚔️ YOU WON THE RISKY SWORD!";
      result.className="result won";
    }else if(reward==="pickaxe"){
      game.inventory.push({...PICKAXES.riskyPickaxe});
      result.textContent="⛏️ YOU WON THE RISKY PICKAXE!";
      result.className="result won";
    }else{
      loseEverything();
      result.textContent="💀 YOU LOST EVERYTHING!";
      result.className="result lost";
    }

    openingCase=false;
    button.disabled=false;

    updateStats();
    renderInventory();
  },3000);
}

$("deadlyOpenBtn").addEventListener("click",openDeadlyCase);

function rollCase(type){
  if(openingCase)return;

  const swordCase=Boolean(SWORD_CASES[type]);
  const box=swordCase ? SWORD_CASES[type] : CASES[type];

  if(!box)return;

  if(game.coins<box.price){
    $("caseResult").textContent="❌ Not enough Coins!";
    return;
  }

  openingCase=true;
  game.coins-=box.price;
  updateStats();

  document.querySelectorAll(".open-case").forEach(b=>b.disabled=true);

  const kind=swordCase ? "sword" : "pickaxe";
  const collection=swordCase ? game.swords : game.inventory;
  const result=$("caseResult");

  result.innerHTML="";

  const title=document.createElement("h2");
  title.textContent="🎁 OPENING CASE...";

  const wrapper=document.createElement("div");
  wrapper.className="case-reel-wrapper";

  const reel=document.createElement("div");
  reel.className="case-reel";

  wrapper.appendChild(reel);
  result.append(title,wrapper);

  const rewardId=getCaseReward(box);
  const winner=getCaseItem(rewardId,kind);
  const winIndex=22;

  for(let i=0;i<26;i++){
    const id=i===winIndex ? rewardId : getCaseReward(box);
    const item=getCaseItem(id,kind);

    const card=document.createElement("div");
    card.className="case-reel-item";

    const icon=document.createElement("span");
    icon.textContent=item.icon;

    const name=document.createElement("small");
    name.textContent=item.name;

    card.append(icon,name);
    reel.appendChild(card);
  }

  requestAnimationFrame(()=>requestAnimationFrame(()=>{
    const card=reel.children[winIndex];
    const center=card.offsetLeft+card.offsetWidth/2;

    reel.style.transform=`translateX(${wrapper.clientWidth/2-center}px)`;
  }));

  setTimeout(()=>{
    reel.children[winIndex].classList.add("winner");

    const winTitle=document.createElement("h2");
    winTitle.className="case-win";
    winTitle.textContent="🎉 YOU WON!";

    const winItem=document.createElement("h3");
    winItem.textContent=`${winner.icon} ${winner.name}`;

    const rarity=document.createElement("p");
    rarity.textContent=`Rarity: ${winner.rarity}`;

    result.append(winTitle,winItem,rarity);

    collection.push({...winner});

    openingCase=false;

    document.querySelectorAll(".open-case").forEach(b=>b.disabled=false);

    updateStats();
    renderInventory();
  },5200);
}

document.querySelectorAll(".open-case").forEach(button=>{
  button.addEventListener("click",()=>rollCase(button.dataset.case));
});function renderInventory(){
  const container=$("inventoryItems");
  const swordContainer=$("swordInventory");

  if(!container||!swordContainer)return;

  container.innerHTML="";
  swordContainer.innerHTML="";

  game.inventory.forEach((item,index)=>{
    const card=document.createElement("div");
    card.className="inventory-item";

    if(index===game.equipped)card.classList.add("equipped");

    const icon=document.createElement("div");
    icon.className="item-icon";
    icon.textContent=item.icon;

    const name=document.createElement("h3");
    name.textContent=item.name;

    const damage=document.createElement("p");
    damage.textContent=`Damage: ${item.damage}`;

    const hp=document.createElement("p");
    hp.textContent=`HP: ${item.hp}/${item.maxHp}`;

    const rarity=document.createElement("p");
    rarity.textContent=`Rarity: ${item.rarity}`;

    const equip=document.createElement("button");
    equip.textContent=index===game.equipped?"EQUIPPED":"EQUIP";
    equip.disabled=index===game.equipped;

    equip.addEventListener("click",()=>{
      game.equipped=index;
      updateStats();
      renderInventory();
    });

    const sell=document.createElement("button");
    sell.className="sell-button";
    sell.textContent="SELL";

    sell.addEventListener("click",()=>{
      if(index===game.equipped){
        alert("You cannot sell your equipped pickaxe!");
        return;
      }

      game.coins+=Math.max(10,Math.floor(item.damage*20));
      game.inventory.splice(index,1);

      if(game.equipped>index)game.equipped--;

      updateStats();
      renderInventory();
    });

    card.append(icon,name,damage,hp,rarity,equip,sell);
    container.appendChild(card);
  });

  if(!game.inventory.length){
    container.textContent="No pickaxes! Visit the shop to buy one.";
  }

  game.swords.forEach((item,index)=>{
    const card=document.createElement("div");
    card.className="inventory-item sword-card";

    if(index===game.equippedSword)card.classList.add("equipped");

    const icon=document.createElement("div");
    icon.className="item-icon";
    icon.textContent=item.icon;

    const name=document.createElement("h3");
    name.textContent=item.name;

    const damage=document.createElement("p");
    damage.textContent=`Damage: ${item.damage}`;

    const rarity=document.createElement("p");
    rarity.textContent=`Rarity: ${item.rarity}`;

    const equip=document.createElement("button");
    equip.textContent=index===game.equippedSword?"EQUIPPED":"EQUIP";
    equip.disabled=index===game.equippedSword;

    equip.addEventListener("click",()=>{
      game.equippedSword=index;
      updateStats();
      renderInventory();
    });

    const sell=document.createElement("button");
    sell.className="sell-button";
    sell.textContent="SELL";

    sell.addEventListener("click",()=>{
      if(index===game.equippedSword){
        alert("You cannot sell your equipped sword!");
        return;
      }

      game.coins+=Math.max(10,Math.floor(item.damage*25));
      game.swords.splice(index,1);

      if(game.equippedSword>index)game.equippedSword--;

      updateStats();
      renderInventory();
    });

    card.append(icon,name,damage,rarity,equip,sell);
    swordContainer.appendChild(card);
  });

  if(!game.swords.length){
    swordContainer.textContent="No swords!";
  }

  updateStats();
}

const SHOP_PRICES={
  stone:250,
  iron:750,
  diamond:2000,
  ruby:5000,
  mythic:15000,
  obsidian:30000,
  emerald:50000,
  god:100000,
  infernal:150000,
  heavenly:250000,
  infinity:500000,
  dirt:10,
  wooden:25,
  copper:75,
  bone:75,
  silver:100
};

function buyPickaxe(id,button){
  const item=PICKAXES[id];
  const price=SHOP_PRICES[id];

  if(!item||!price)return;

  if(game.coins<price){
    alert("Not enough Coins!");
    return;
  }

  game.coins-=price;
  game.inventory.push({...item});

  updateStats();
  renderInventory();

  if(button){
    button.textContent="PURCHASED!";
    button.disabled=true;

    setTimeout(()=>{
      button.textContent="BUY";
      button.disabled=false;
    },1000);
  }
}

function renderAdvancedPickaxeShop(){
  const container=$("pickaxeShop");

  if(!container)return;

  container.innerHTML="";

  [
    "stone",
    "iron",
    "diamond",
    "ruby",
    "mythic",
    "obsidian",
    "emerald",
    "god",
    "infernal",
    "heavenly",
    "infinity",
    "dirt",
    "wooden",
    "copper",
    "bone",
    "silver"
  ].forEach(id=>{
    const item=PICKAXES[id];

    const card=document.createElement("div");
    card.className="shop-card";

    const icon=document.createElement("div");
    icon.className="shop-icon";
    icon.textContent=item.icon;

    const name=document.createElement("h3");
    name.textContent=item.name;

    const damage=document.createElement("p");
    damage.textContent=`Damage: ${item.damage}`;

    const hp=document.createElement("p");
    hp.textContent=`HP: ${item.maxHp.toLocaleString()}`;

    const rarity=document.createElement("p");
    rarity.textContent=`Rarity: ${item.rarity}`;

    const price=document.createElement("p");
    price.textContent=`${SHOP_PRICES[id].toLocaleString()} Coins`;

    const button=document.createElement("button");
    button.textContent="BUY";

    button.addEventListener("click",()=>{
      buyPickaxe(id,button);
    });

    card.append(icon,name,damage,hp,rarity,price,button);
    container.appendChild(card);
  });
}

function renderSwordShop(){
  const container=$("swordShop");

  if(!container)return;

  container.innerHTML="";

  Object.values(SWORDS).forEach(sword=>{
    if(sword.id==="riskySword")return;

    const card=document.createElement("div");
    card.className="shop-card";

    const icon=document.createElement("div");
    icon.className="shop-icon";
    icon.textContent=sword.icon;

    const name=document.createElement("h3");
    name.textContent=sword.name;

    const damage=document.createElement("p");
    damage.textContent=`Damage: ${sword.damage}`;

    const rarity=document.createElement("p");
    rarity.textContent=`Rarity: ${sword.rarity}`;

    const price=document.createElement("p");
    price.textContent=`${sword.price.toLocaleString()} Coins`;

    const button=document.createElement("button");
    button.textContent="BUY SWORD";

    button.addEventListener("click",()=>{
      if(game.coins<sword.price){
        alert("Not enough Coins!");
        return;
      }

      game.coins-=sword.price;
      game.swords.push({...sword});

      updateStats();
      renderInventory();

      button.textContent="PURCHASED!";
      button.disabled=true;

      setTimeout(()=>{
        button.textContent="BUY SWORD";
        button.disabled=false;
      },1000);
    });

    card.append(icon,name,damage,rarity,price,button);
    container.appendChild(card);
  });
}

// =============================================
// PART 4/4 — BATTLES, CHEATS, STARTUP
// =============================================

const MONSTERS=[
  {name:"Slime",icon:"🟢",hp:50,damage:5,reward:50,speed:12},
  {name:"Goblin",icon:"👺",hp:100,damage:10,reward:150,speed:17},
  {name:"Skeleton",icon:"💀",hp:160,damage:15,reward:300,speed:14},
  {name:"Chief",icon:"👨🏻‍💼",hp:230,damage:20,reward:350,speed:16},
  {name:"Demon",icon:"👹",hp:700,damage:25,reward:550,speed:11},
  {name:"Ninja",icon:"🥷🏻",hp:150,damage:40,reward:800,speed:35},
  {name:"Dragon",icon:"🐉",hp:600,damage:40,reward:1300,speed:21},
  {name:"Leader",icon:"⚜️",hp:1500,damage:75,reward:3000,speed:25},
  {name:"Space Guardian",icon:"👽",hp:5000,damage:150,reward:15000,speed:18},
  {name:"Void Lord",icon:"🌌",hp:15000,damage:300,reward:50000,speed:22}
];

let player={
  x:20,
  y:50,
  hp:100,
  maxHp:100
};

let monster=null;
let battleOver=false;
let keys={};

let lastMonsterAttack=0;
let lastAttack=0;
let lastFrame=0;

function spawnMonster(){
  const type=MONSTERS[Math.floor(Math.random()*MONSTERS.length)];

  monster={
    ...type,
    maxHp:type.hp,
    x:75,
    y:50
  };

  player.hp=player.maxHp;
  player.x=20;
  player.y=50;

  battleOver=false;
  lastMonsterAttack=0;
  lastAttack=0;

  $("monsterName").textContent=monster.name;
  $("gameMonster").textContent=monster.icon;

  $("battleMessage").textContent=
    `${monster.name} appeared! Reward: ${monster.reward.toLocaleString()} Coins!`;

  $("attackBtn").disabled=false;

  updateBattle();
  drawBattle();
}

function drawBattle(){
  $("gamePlayer").style.left=player.x+"%";
  $("gamePlayer").style.top=player.y+"%";

  if(monster){
    $("gameMonster").style.left=monster.x+"%";
    $("gameMonster").style.top=monster.y+"%";
  }
}

function updateBattle(){
  if(!monster)return;

  $("playerHP").textContent=`${player.hp}/${player.maxHp}`;
  $("monsterHP").textContent=`${monster.hp}/${monster.maxHp}`;

  $("monsterHealth").style.width=
    `${Math.max(0,monster.hp/monster.maxHp*100)}%`;
}

function movePlayer(dx,dy,delta){
  if(battleOver)return;

  const speed=.05*delta;

  player.x=Math.max(5,Math.min(95,player.x+dx*speed));
  player.y=Math.max(8,Math.min(92,player.y+dy*speed));
}

function attackMonster(){
  if(battleOver||!monster)return;

  const now=Date.now();

  if(now-lastAttack<400)return;

  lastAttack=now;

  const distance=Math.hypot(
    player.x-monster.x,
    player.y-monster.y
  );

  if(distance>18){
    $("battleMessage").textContent="Get closer to the monster!";
    return;
  }

  const damage=getSwordDamage();

  if(!damage){
    $("battleMessage").textContent=
      "You need a sword! Buy one in the shop.";
    return;
  }

  monster.hp=Math.max(0,monster.hp-damage);

  const el=$("gameMonster");

  el.classList.remove("hit");
  void el.offsetWidth;
  el.classList.add("hit");

  if(monster.hp<=0){
    battleOver=true;
    game.coins+=monster.reward;

    $("battleMessage").textContent=
      `🏆 VICTORY! +${monster.reward.toLocaleString()} Coins!`;

    $("attackBtn").disabled=true;

    updateStats();
  }else{
    $("battleMessage").textContent=
      `⚔️ You dealt ${damage.toLocaleString()} damage!`;
  }

  updateBattle();
}

function monsterAI(delta){
  if(battleOver||!monster)return;

  const dx=player.x-monster.x;
  const dy=player.y-monster.y;
  const distance=Math.hypot(dx,dy);

  if(distance>7){
    const speed=monster.speed*delta/1000;

    monster.x+=(dx/distance)*speed;
    monster.y+=(dy/distance)*speed;
  }else{
    const now=Date.now();

    if(now-lastMonsterAttack>1000){
      lastMonsterAttack=now;

      player.hp=Math.max(0,player.hp-monster.damage);

      $("battleMessage").textContent=
        `${monster.name} attacked! -${monster.damage} HP`;

      const el=$("gamePlayer");

      el.classList.remove("hit");
      void el.offsetWidth;
      el.classList.add("hit");

      if(player.hp<=0){
        battleOver=true;

        $("battleMessage").textContent=
          "💀 YOU DIED! Start a new battle!";

        $("attackBtn").disabled=true;
      }

      updateBattle();
    }
  }
}

function battleLoop(timestamp){
  const delta=lastFrame
    ? Math.min(timestamp-lastFrame,50)
    : 16;

  lastFrame=timestamp;

  if($("battle").classList.contains("active")&&!battleOver){
    let dx=0;
    let dy=0;

    if(keys.w||keys.arrowup)dy--;
    if(keys.s||keys.arrowdown)dy++;

    if(keys.a||keys.arrowleft)dx--;
    if(keys.d||keys.arrowright)dx++;

    if(dx||dy){
      const length=Math.hypot(dx,dy);
      movePlayer(dx/length,dy/length,delta);
    }

    monsterAI(delta);
    drawBattle();
  }

  requestAnimationFrame(battleLoop);
}

document.addEventListener("keydown",event=>{
  const key=event.key.toLowerCase();

  if(
    ["arrowup","arrowdown","arrowleft","arrowright"," "]
      .includes(key) &&
    $("battle").classList.contains("active")
  ){
    event.preventDefault();
  }

  keys[key]=true;

  if(
    event.code==="Space" &&
    $("battle").classList.contains("active")
  ){
    attackMonster();
  }
});

document.addEventListener("keyup",event=>{
  keys[event.key.toLowerCase()]=false;
});

window.addEventListener("blur",()=>{
  keys={};
});

$("attackBtn").addEventListener("click",attackMonster);
$("newMonsterBtn").addEventListener("click",spawnMonster);

function executeCheat(){
  const input=$("cheatInput");
  const message=$("cheatMessage");
  const command=input.value.trim().toLowerCase();

  if(!command){
    message.textContent="Enter a command!";
    return;
  }

  if(command==="give100k"){
    game.coins+=100000;
    message.textContent="💰 +100,000 Coins!";
  }else if(command==="give1m"){
    game.coins+=1000000;
    message.textContent="💰 +1,000,000 Coins!";
  }else if(command==="give10k"){
    game.coins+=10000;
    message.textContent="💰 +10,000 Coins!";
  }else if(command==="removeallmoney"){
    game.coins=0;
    message.textContent="❌ All money removed!";
  }else{
    message.textContent="❌ Unknown command!";
  }

  input.value="";
  updateStats();
}

$("cheatButton").addEventListener("click",executeCheat);

$("cheatInput").addEventListener("keydown",event=>{
  if(event.key==="Enter")executeCheat();
});

function startGame(){
  currentMine=game.currentMine;

  createLines();
  updateStats();
  updateMineButtons();

  renderInventory();
  renderSwordShop();
  renderAdvancedPickaxeShop();

  spawnMonster();

  console.log("⛏️ MINEDROP FULLY LOADED!");
}

startGame();
requestAnimationFrame(battleLoop);
