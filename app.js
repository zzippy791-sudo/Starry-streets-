const state={name:"Luna",personality:"Sweet & curious",coins:250,chars:[{name:"Luna",personality:"Sweet & curious"}],outfits:{hair:"💇🏾‍♀️",outfit:"👚",bottom:"👖",shoes:"👟"}};
const wardrobe={hair:[["💇🏾‍♀️","Curls"],["👩🏾‍🦱","Coils"],["👱🏾‍♀️","Long"],["🧕🏾","Hijab"],["🎀","Pigtails"],["🧢","Cap"]],outfit:[["👚","Pink top"],["👗","Dress"],["🧥","Jacket"],["👕","Tee"],["🩷","Cardigan"],["🥻","Traditional"]],bottom:[["👖","Jeans"],["🩳","Shorts"],["👗","Skirt"],["👖","Wide leg"],["🩰","Tutu"],["🩱","Overalls"]],shoes:[["👟","Sneakers"],["👢","Boots"],["👠","Heels"],["🥿","Flats"],["🥾","Hikers"],["🩴","Slides"]]};
const stories={school:{e:"🏫",n:"School",text:"It's Monday morning. You walk through the school gate and spot your bestie waving from across the courtyard. What do you do?",c:[["💕 Run over and say hi",5],["📚 Head to class early",10],["🎨 Visit the art room",8]]},cafe:{e:"☕",n:"Café",text:"The café is warm and cozy. Your favorite table is free, and the pastry display looks dangerously tempting. What's the plan?",c:[["🍰 Get a pastry",5],["📖 Read by the window",3],["🧋Try a new drink",7]]},mall:{e:"🛍️",n:"Mall",text:"You have some coins saved. The fashion store has a new collection and the accessories shop is sparkling under the lights.",c:[["👗 Browse outfits",4],["🎀 Buy an accessory",8],["💰 Save your coins",0]]},park:{e:"🌳",n:"Park",text:"A sunny afternoon! There's a picnic area, a little garden and a path leading toward a pond.",c:[["🧺 Have a picnic",5],["🌸 Explore the garden",6],["🦆 Walk by the pond",4]]}};
function go(id){document.querySelectorAll(".screen").forEach(x=>x.classList.remove("active"));document.getElementById(id).classList.add("active");if(stories[id])showStory(id);renderSlots();}
function showStory(id){let s=stories[id];locEmoji.textContent=s.e;locName.textContent=s.n;scene.textContent=s.text;choices.innerHTML=s.c.map(([t,v])=>`<button class="choice" onclick="choose(${v},'${t.replace(/'/g,"")}')">${t}</button>`).join("")}
function choose(v,t){state.coins+=v;coins.textContent=state.coins;scene.textContent=`✨ ${t} — that choice changed today's story! You gained ${v} star coins. What should you do next?`;choices.innerHTML=`<button class="choice" onclick="go('home')">🏠 Return home</button><button class="choice" onclick="showStory('${Object.keys(stories)[Math.floor(Math.random()*4)]}')">🔀 Continue exploring</button>`;save()}
function openCloset(){go("closet");showCategory("hair")}
function showCategory(cat){wardrobe.innerHTML=wardrobeData(cat).map((x,i)=>`<button class="item ${state.outfits[cat]===x[0]?"selected":""}" onclick="wear('${cat}',${i})">${x[0]}<span>${x[1]}</span></button>`).join("")}
function wardrobeData(cat){return wardrobe[cat]}
function wear(cat,i){state.outfits[cat]=wardrobe[cat][i][0];renderAvatar();showCategory(cat);save()}
function renderAvatar(){document.querySelector(".hair").textContent="";document.querySelector(".face").textContent="😊";document.querySelector(".outfit").textContent=state.outfits.outfit;document.querySelector(".bottom").textContent=state.outfits.bottom;document.querySelector(".shoes").textContent=state.outfits.shoes;document.querySelector(".hair").textContent=state.outfits.hair}
function renderSlots(){slots.innerHTML=state.chars.map((c,i)=>`<div class="slot"><div class="mini">${i===0?"🧚🏾‍♀️":"🧑🏾‍🎤"}</div><h3>${c.name}</h3><p class="muted">${c.personality}</p></div>`).join("")}
function newCharacter(){if(state.chars.length>=6){alert("All 6 character slots are full!");return}let name=prompt("Character name?");if(!name)return;let p=prompt("Personality?","Brave & funny")||"Brave & funny";state.chars.push({name,personality:p});save();renderSlots()}
function save(){localStorage.setItem("starryStreet",JSON.stringify(state))}
function load(){let x=localStorage.getItem("starryStreet");if(x)Object.assign(state,JSON.parse(x));welcomeName.textContent=state.name;heroName.textContent=state.name;personality.textContent=state.personality;coins.textContent=state.coins;renderAvatar();renderSlots()}

const houseState={rooms:{living:[],bedroom:[],kitchen:[],bathroom:[]},decor:["🪴","🖼️","🕯️"]};
const roomData={
 living:{title:"🛋️ Living Room",items:[["🛋️","Sofa"],["📺","TV"],["🪴","Plant"],["🪟","Window"],["🧸","Cushion"],["🕯️","Lamp"]]},
 bedroom:{title:"🛏️ Bedroom",items:[["🛏️","Bed"],["🪞","Mirror"],["👗","Wardrobe"],["🪑","Desk"],["📚","Books"],["🧸","Teddy"]]},
 kitchen:{title:"🍳 Kitchen",items:[["🧊","Fridge"],["🍳","Cooker"],["🫖","Kettle"],["🍽️","Table"],["🥤","Drinks"],["🍪","Snack"]]},
 bathroom:{title:"🛁 Bathroom",items:[["🛁","Bath"],["🚿","Shower"],["🪞","Mirror"],["🧴","Skincare"],["🧺","Laundry"],["🧻","Towels"]]}
};
const decorItems=["🌸","🪴","🖼️","🕯️","🎀","🌈","⭐","🧸","🪩","📚","🧺","💐"];
let currentRoom="living";

function openHouse(){go("house");showRoom("living")}
function showRoom(id){
  currentRoom=id;
  if(!document.getElementById("house").classList.contains("active")) go("house");
  let r=roomData[id]; roomTitle.textContent=r.title;
  furniture.innerHTML=r.items.map((x,i)=>`<button class="furn" draggable="true" onclick="addFurniture('${id}',${i})" ondragstart="dragNew(event,'${id}',${i})">${x[0]}<span>${x[1]}</span></button>`).join("");
  renderPlaced();
  renderDecor();
}
function addFurniture(room,id,x=120,y=95){
  const item=roomData[room].items[id];
  houseState.rooms[room].push({emoji:item[0],name:item[1],x,y,rot:0});
  saveHouse(); renderPlaced(); sceneToast(`✨ ${item[1]} added!`);
}
function dragNew(e,room,id){e.dataTransfer.setData("newFurniture",JSON.stringify({room,id}))}
function renderPlaced(){
  placedFurniture.innerHTML="";
  houseState.rooms[currentRoom].forEach((item,i)=>{
    const el=document.createElement("div");
    el.className="drag-item"; el.dataset.i=i;
    el.style.left=item.x+"px"; el.style.top=item.y+"px"; el.style.transform=`rotate(${item.rot}deg)`;
    el.innerHTML=`${item.emoji}<span>${item.name}</span>`;
    el.addEventListener("pointerdown",startDrag);
    el.addEventListener("dblclick",()=>rotateFurniture(i));
    placedFurniture.appendChild(el);
  });
}
document.addEventListener("dragover",e=>{
  if(document.getElementById("house").classList.contains("active")) e.preventDefault();
});
document.addEventListener("drop",e=>{
  const roomEl=document.getElementById("room");
  if(!roomEl.contains(e.target)) return;
  e.preventDefault();
  const raw=e.dataTransfer.getData("newFurniture");
  if(!raw)return;
  const d=JSON.parse(raw), r=roomEl.getBoundingClientRect();
  addFurniture(d.room,d.id,Math.max(5,e.clientX-r.left-45),Math.max(55,e.clientY-r.top-38));
});
let dragInfo=null;
function startDrag(e){
  e.preventDefault();
  const el=e.currentTarget,i=+el.dataset.i, r=document.getElementById("room").getBoundingClientRect();
  const item=houseState.rooms[currentRoom][i];
  dragInfo={el,i,ox:e.clientX-r.left-item.x,oy:e.clientY-r.top-item.y,r};
  el.setPointerCapture(e.pointerId);
  el.onpointermove=moveDrag; el.onpointerup=endDrag; el.onpointercancel=endDrag;
}
function moveDrag(e){
  if(!dragInfo)return;
  const {el,i,r,ox,oy}=dragInfo;
  let x=Math.max(4,Math.min(r.width-100,e.clientX-r.left-ox));
  let y=Math.max(55,Math.min(r.height-92,e.clientY-r.top-oy));
  houseState.rooms[currentRoom][i].x=x; houseState.rooms[currentRoom][i].y=y;
  el.style.left=x+"px"; el.style.top=y+"px";
}
function endDrag(){saveHouse();dragInfo=null}
function rotateFurniture(i){
  let item=houseState.rooms[currentRoom][i]; item.rot=(item.rot+15)%360; saveHouse(); renderPlaced();
}
function resetRoom(){
  if(confirm("Reset this room and remove its furniture?")){
    houseState.rooms[currentRoom]=[]; saveHouse(); renderPlaced();
  }
}
function interact(item){sceneToast(`✨ You used the ${item}!`)}
function sceneToast(msg){let old=document.querySelector(".toast");if(old)old.remove();let t=document.createElement("div");t.className="toast";t.textContent=msg;document.body.appendChild(t);setTimeout(()=>t.remove(),1800)}
function renderDecor(){decor.innerHTML=decorItems.map((x,i)=>`<button class="deco ${houseState.decor.includes(x)?"selected":""}" onclick="toggleDecor('${x}')">${x}</button>`).join("")}
function toggleDecor(x){let i=houseState.decor.indexOf(x);if(i>=0)houseState.decor.splice(i,1);else houseState.decor.push(x);renderDecor();saveHouse()}
function buyDecor(){if(state.coins<25){sceneToast("🪙 You need more coins!");return}state.coins-=25;coins.textContent=state.coins;let x=decorItems[Math.floor(Math.random()*decorItems.length)];if(!houseState.decor.includes(x))houseState.decor.push(x);renderDecor();saveHouse();save();sceneToast(`🎁 You bought ${x}!`)}
function saveHouse(){localStorage.setItem("starryHouse",JSON.stringify(houseState))}
function loadHouse(){let x=localStorage.getItem("starryHouse");if(x)Object.assign(houseState,JSON.parse(x))}
loadHouse();

load();