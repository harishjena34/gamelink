/* ================= EDIT THESE ================= */
// 1) Your WhatsApp number with country code, digits only (no + or spaces)
const WHATSAPP = "918093173601";

// 2) Two Google Sheet "Publish to web" CSV links (Format: CSV). Leave empty to use the built-in sample players.
const SHEET_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vSA16mbFUq7zaqyrU87qn6_q5F7XY0ktiIQK-X3Isk9hFE1EY1L6hw0-afFxvwJ60EAqIZwst1ZOQ6y/pub?gid=0&single=true&output=csv";   // Sheet 1: all normal players (Browse page)
const GIRLS_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vSA16mbFUq7zaqyrU87qn6_q5F7XY0ktiIQK-X3Isk9hFE1EY1L6hw0-afFxvwJ60EAqIZwst1ZOQ6y/pub?gid=100556502&single=true&output=csv";   // Sheet 2: Casual Girl Gamer players

// 3) Voice clips go in the "voices" folder; put the file name in the sheet "voice" column (e.g. ff-harsh07.mp3).
//    Built-in player list (used when SHEET_CSV_URL is empty or cannot be loaded).
//    status: "Online", "Offline" or "Busy"
const FALLBACK_PLAYERS = [
  {id:"GL1001",name:"FF_Harsh07",role:"Zone Pusher",rank:"Grandmaster",tier:"Elite",duo:299,squad:499,rating:4.9,reviews:"1.2k",matches:"3.5k+",win:"78%",years:3,status:"Online",verified:true,from:"Odisha",server:"India",gender:"Male",modes:"BR / CS",langs:"Hindi, English",skills:"Zone Push, Strategy, Team Play",tags:"BR Expert|Zone Push|Team Player",quote:"Play • Push • Win",bio:"Hey! I'm FF_Harsh07, a passionate Free Fire player. I love pushing zones and winning with a great team. Let's play together!"},
  {id:"GL1002",name:"AG_Devil",role:"Zone Pusher",rank:"Heroic",tier:"Pro",duo:249,squad:429,rating:4.8,reviews:"892",matches:"2.1k+",win:"74%",years:2,status:"Busy",verified:true,gender:"Male",modes:"BR",langs:"Hindi, English",skills:"Zone Push, Strategy",tags:"Zone Push|Strategy|Fast Reflex",quote:"Zone mine, Booyah yours",bio:"Fast reflexes and calm calls. I secure the final zone for you."},
  {id:"GL1003",name:"RDX_Gamer",role:"Zone Pusher",rank:"Heroic",tier:"Pro",duo:199,squad:349,rating:4.7,reviews:"756",matches:"1.8k+",win:"71%",years:2,status:"Online",gender:"Male",modes:"BR / CS",langs:"Hindi",skills:"Zone Push, Team Support",tags:"BR Expert|Zone Push|Team Support",quote:"Team first",bio:"Team player who loves BR matches."},
  {id:"GL1004",name:"Queen_FF",role:"Support",rank:"Diamond",tier:"Expert",duo:179,squad:299,rating:4.7,reviews:"410",matches:"1.1k+",win:"69%",years:2,status:"Online",gender:"Female",server:"Nepal",modes:"BR / CS",langs:"Hindi, English",skills:"Support, Team Play",tags:"Support|Team Play|Calm",quote:"Always got your back",bio:"Reliable support player. Clear comms and a calm mindset."},
  {id:"GL1005",name:"TG_MAXX",role:"Zone Pusher",rank:"Diamond",tier:"Expert",duo:149,squad:249,rating:4.7,reviews:"620",matches:"1.5k+",win:"69%",years:2,status:"Offline",gender:"Male",modes:"BR",langs:"Hindi, English",skills:"Aggressive Play",tags:"Zone Push|Aggressive Play|BR Expert",quote:"Aggressive always",bio:"Aggressive zone pushes and quick rotations."},
  {id:"GL1006",name:"FF_King",role:"IGL",rank:"Heroic",tier:"Expert",duo:149,squad:249,rating:4.6,reviews:"498",matches:"1.3k+",win:"68%",years:2,status:"Online",gender:"Male",modes:"CS",langs:"Hindi",skills:"Leading, Calls",tags:"Team Play|Fast|IGL",quote:"Lead. Win. Repeat.",bio:"In-game leader for your squad."},
  {id:"GL1007",name:"PsychoFF",role:"Rusher",rank:"Diamond",tier:"Rising",duo:99,squad:179,rating:4.5,reviews:"321",matches:"980+",win:"64%",years:1,status:"Offline",gender:"Male",server:"Bangladesh",modes:"BR / CS",langs:"Hindi",skills:"Rush, Solo & Squad",tags:"Rusher|Solo & Squad|Flexible",quote:"Rush hour",bio:"Fast rusher, flexible with any squad."},
  /* Casual Girl Gamer section: section:"girls", prices per match and per hour, no rank or role */
  {id:"CG1001",name:"Misty_FF",section:"girls",gender:"Female",server:"India",langs:"Hindi, English",status:"Online",match:149,hour:299,reviews:"0",matches:"0",tags:"Friendly|Talkative",bio:"I love fun matches and good chats. Let's have a great game together!"},
  {id:"CG1002",name:"Luna_Gamer",section:"girls",gender:"Female",server:"Nepal",langs:"Nepali, Hindi",status:"Busy",match:129,hour:249,rating:4.8,reviews:"24",matches:"60+",tags:"Calm|Team Player",bio:"Calm and friendly. I enjoy squad games and good teamwork."},
  {id:"CG1003",name:"Aara_FF",section:"girls",gender:"Female",server:"India",langs:"Hindi, English, Odia",status:"Offline",match:99,hour:199,reviews:"0",matches:"0",tags:"Funny|Chill",bio:"New here and excited to play. Say hi and let's squad up!"}
];
/* ============================================== */

const $ = (s, r=document) => r.querySelector(s);
const PALETTE = [["#0b8bd6","#0a1840"],["#c4219a","#3a0a35"],["#1f9d55","#0a2e17"],["#d9692a","#3a1a08"],["#6d3fd6","#1c0f45"],["#0e9bb5","#062a33"],["#cf3555","#3a0c18"],["#b38a12","#3a2a05"]];
const hash = s => [...s].reduce((a,c)=>a+c.charCodeAt(0),0);
const initials = n => n.replace(/[^A-Za-z0-9]/g,"").slice(0,2).toUpperCase();
const esc = s => String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const wa = text => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
const av = (p,cls="") => {const c=PALETTE[hash(p.id)%PALETTE.length];const img=p.photo?`<img src="photos/${encodeURIComponent(p.photo)}" alt="" width="96" height="96" loading="lazy" onerror="this.remove()">`:"";return `<div class="av ${cls}" style="--c1:${c[0]};--c2:${c[1]}">${esc(initials(p.name))}${img}</div>`};
const tierKey = t => ({Elite:"elite",Pro:"pro",Rising:"rising",Expert:"expert"}[t]||"expert");
const tierCls = t => "tier "+tierKey(t);
const genderIcon = g => g==="Female"?"♀":"♂";
const voiceBtn = p => p.voice?`<button type="button" class="voice" data-src="voices/${encodeURIComponent(p.voice)}" aria-label="Play voice sample of ${esc(p.name)}"><span class="pl">▶</span><span class="bars" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span><span class="vt">Hear voice</span></button>`:"";
const isNew = p => !p.reviews || p.reviews==="0";
const ratingTxt = p => isNew(p)?`<span class="new">New</span>`:`★ <b>${esc(p.rating)}</b> (${esc(p.reviews)})`;
const rnum = p => parseFloat(p.rating)||0;
const reportLink = p => wa(`Hi GameLink! I want to report a problem about ${p.name}.`);
const RULES = `<ul class="rules"><li>Everyone must be 18 or older.</li><li>Be respectful. No abuse, harassment or inappropriate requests.</li><li>Gaming only. Do not ask for personal numbers, social media, photos or meetings.</li><li>Do not record or share a player's voice without her permission.</li><li>A player can decline a booking or end a session if she feels uncomfortable.</li><li>Breaking these rules means a permanent block with no refund.</li></ul>`;
const hasBio = p => p.bio && !/ on GameLink\.$/.test(p.bio);
const pidText = p => String(p.id).replace(/^cg-/i,"").toUpperCase();
const LANGUAGES = [
 ["Hindi","Bihar, Chhattisgarh, Delhi, Haryana, Himachal Pradesh, Jharkhand, Madhya Pradesh, Rajasthan, Uttar Pradesh, Uttarakhand"],
 ["English","All states"],
 ["Odia","Odisha"],["Bengali","West Bengal, Tripura"],["Telugu","Andhra Pradesh, Telangana"],["Tamil","Tamil Nadu, Puducherry"],
 ["Kannada","Karnataka"],["Malayalam","Kerala, Lakshadweep"],["Marathi","Maharashtra"],["Gujarati","Gujarat, Dadra & Nagar Haveli and Daman & Diu"],
 ["Punjabi","Punjab, Chandigarh"],["Assamese","Assam"],["Urdu","Jammu & Kashmir, Telangana"],["Kashmiri","Jammu & Kashmir"],["Dogri","Jammu & Kashmir"],
 ["Ladakhi","Ladakh"],["Konkani","Goa"],["Manipuri","Manipur"],["Mizo","Mizoram"],["Khasi","Meghalaya"],["Garo","Meghalaya"],["Nagamese","Nagaland"],
 ["Kokborok","Tripura"],["Nepali","Sikkim"],["Santali","Jharkhand, Odisha"],["Maithili","Bihar"],["Bhojpuri","Bihar, Uttar Pradesh"],
 ["Rajasthani","Rajasthan"],["Haryanvi","Haryana"],["Garhwali","Uttarakhand"],["Kumaoni","Uttarakhand"],["Chhattisgarhi","Chhattisgarh"]
];
const fillLangSelect = id => { const el=$("#"+id); if(el) el.innerHTML='<option value="">All languages</option>'+LANGUAGES.map(([l,st])=>`<option value="${l}">${l} (${st})</option>`).join(""); };
const hasLang = (p,l) => String(p.langs||"").split(/[,/|&]+/).map(x=>x.trim().toLowerCase()).includes(l.toLowerCase());
const statusOf = p => ["Online","Busy"].includes(p.status)?p.status:"Offline";
const dot = p => {const s=statusOf(p);return `<span class="on-dot ${s.toLowerCase()}">${s}</span>`};
const tick = p => p.verified?` <span class="tick" title="Verified" aria-label="Verified">✔</span>`:"";

/* Minimal CSV parser (handles quotes) */
function parseCSV(text){
  const rows=[];let row=[],cur="",q=false;
  for(let i=0;i<text.length;i++){
    const c=text[i];
    if(q){ if(c==='"'){ if(text[i+1]==='"'){cur+='"';i++} else q=false } else cur+=c }
    else if(c==='"') q=true;
    else if(c===","){row.push(cur);cur=""}
    else if(c==="\n"||c==="\r"){ if(c==="\r"&&text[i+1]==="\n")i++; row.push(cur);cur="";if(row.some(x=>x.trim()))rows.push(row);row=[] }
    else cur+=c;
  }
  if(cur||row.length){row.push(cur);rows.push(row)}
  return rows;
}
function fromSheet(csv,girlsSheet){
  const rows=parseCSV(csv); if(rows.length<2) return [];
  const head=rows[0].map(h=>h.trim().toLowerCase());
  const list=rows.slice(1).map(r=>{
    const o={}; head.forEach((h,i)=>o[h]=(r[i]||"").trim());
    if(!o.name) return null;
    o.id=o.id||o.name.toLowerCase().replace(/[^a-z0-9]+/g,"-");
    o.duo=+o.price_duo||+o.price||0; o.squad=+o.price_squad||o.duo; o.rating=o.rating||""; o.reviews=o.reviews||"0"; o.matches=o.matches||"0";
    o.win=o.win||"-"; o.years=o.years||"1"; o.tier=o.tier||"Rising"; o.gender=o.gender||"Male";
    o.verified=/^(true|yes|y|1)$/i.test(o.verified||"");
    o.modes=o.modes||"BR / CS"; o.langs=o.langs||"Hindi, English"; o.skills=o.skills||o.role;
    o.quote=o.quote||"Ready to play"; o.bio=o.bio||`${o.name} is a ${o.role} on GameLink.`;
    o.server=o.server||"India"; o.voice=o.voice||""; o.photo=o.photo||""; o.from=o.from||"India";
    o.section=girlsSheet?"girls":"competitive";
    if(girlsSheet&&!o.id.startsWith("cg-")) o.id="cg-"+o.id;
    o.match=+o.price_match||0; o.hour=+o.price_hour||0;
    if(o.section==="girls"){o.gender="Female";o.bio=(o.bio&&!o.bio.endsWith("on GameLink."))?o.bio:`${o.name} plays on GameLink.`;o.tags=o.tags||""}else{o.tags=o.tags||o.role}
    return o;
  }).filter(Boolean);
  return list;
}
const withLow=l=>l.map(p=>{const g=p.section==="girls";return {...p,section:g?"girls":"competitive",low:g?p.match:Math.min(p.duo,p.squad)}});
let loadFailed=false;
async function fetchSheet(url,girls,fallback){
  if(!url) return fallback;                       /* no link set: use sample players */
  try{
    const res=await fetch(url,{cache:"no-store"});
    if(!res.ok) throw new Error(res.status);
    return fromSheet(await res.text(),girls);
  }catch(e){ console.warn("Could not load sheet",url,e); loadFailed=true; return []; }
}
async function loadPlayers(){
  const comp=await fetchSheet(SHEET_CSV_URL,false,FALLBACK_PLAYERS.filter(p=>p.section!=="girls"));
  const girls=await fetchSheet(GIRLS_CSV_URL,true,FALLBACK_PLAYERS.filter(p=>p.section==="girls"));
  const all=[...comp,...girls], seen=new Set();
  all.forEach(p=>{ if(seen.has(p.id)) console.warn("Duplicate player id in sheet:",p.id); seen.add(p.id); });
  return withLow(all);
}
const emptyMsg=()=>loadFailed?"Could not load players right now. Please refresh the page in a minute.":"No players match these filters. Try resetting them.";

/* Generic WhatsApp links: <a data-wa="message"> */
document.querySelectorAll("[data-wa]").forEach(a=>{a.href=wa(a.dataset.wa);a.target="_blank";a.rel="noopener"});

function girlProfile(p,s){
  return `<div class="wrap">
   <div class="p-head">${av(p)}<div>
     <h1>${esc(p.name)}${tick(p)} ${dot(p)}</h1>
     <div class="row"><span class="pidchip">ID: ${pidText(p)}</span><span>${esc(p.server)} server</span><span>${esc(p.langs)}</span>${isNew(p)?'<span class="new">New</span>':""}</div></div></div>
   <div class="stats">
     <div class="stat"><b>${isNew(p)?"New":"★ "+esc(p.rating)}</b><span>${isNew(p)?"No reviews yet":esc(p.reviews)+" reviews"}</span></div>
     <div class="stat"><b>${esc(p.matches)}</b><span>Matches played</span></div>
     <div class="stat"><b>₹${p.match}</b><span>Per match</span></div>
     <div class="stat"><b>₹${p.hour}</b><span>Per hour</span></div></div>
   <div class="p-grid"><div>
     <div class="box"><h3>Voice sample</h3>${p.voice?`<p style="color:var(--muted);margin-bottom:12px">Hear how ${esc(p.name)} sounds before you book.</p>${voiceBtn(p)}`:`<p style="color:var(--muted)">This player has not added a voice sample yet.</p>`}</div>
     ${(hasBio(p)||p.tags)?`<div class="box"><h3>About me</h3>${hasBio(p)?`<p style="color:var(--muted)">${esc(p.bio)}</p>`:""}
       ${p.tags?`<div class="tags" style="margin-top:${hasBio(p)?14:0}px">${p.tags.split("|").map(t=>`<span class="tag">${esc(t)}</span>`).join("")}</div>`:""}</div>`:""}
     <div class="box"><h3>Play safe</h3><p style="color:var(--muted);margin-bottom:10px">Every booking follows our Code of Conduct.</p>${RULES}</div>
   </div>
   <aside><div class="box book-box"><div style="display:flex;justify-content:space-between;align-items:center"><h3 style="margin:0">Booking price</h3>${dot(p)}</div>
     <div class="pr-lines"><div><span>Per match</span><b>₹${p.match}</b></div><div><span>Per hour</span><b>₹${p.hour}</b></div></div>
     <a class="btn btn-y btn-block" style="margin-top:14px" href="booking.html?p=${encodeURIComponent(p.id)}">${s==="Online"?"Book now":"Book for later"}</a>
     <p style="font-size:13px;color:var(--muted);margin-top:10px;text-align:center">${s==="Online"?"Available right now.":s==="Busy"?"Currently in a match. You can book a later time.":"Offline right now. You can book a later time."} The player may decline a booking, and you are not charged if she does.</p></div>
   </aside></div></div>`;
}

/* Voice sample playback: one clip at a time */
let curAudio=null, curBtn=null;
function stopVoice(){ if(curAudio){curAudio.pause();curAudio=null} if(curBtn){curBtn.classList.remove("playing");curBtn.querySelector(".pl").textContent="▶";curBtn.querySelector(".vt").textContent="Hear voice";curBtn=null} }
document.addEventListener("click",e=>{
  const b=e.target.closest(".voice"); if(!b) return;
  if(curBtn===b){stopVoice();return}
  stopVoice();
  const a=new Audio(b.dataset.src); curAudio=a; curBtn=b;
  b.classList.add("playing"); b.querySelector(".pl").textContent="❚❚"; b.querySelector(".vt").textContent="Playing…";
  a.addEventListener("ended",stopVoice);
  a.addEventListener("error",()=>{stopVoice();b.querySelector(".vt").textContent="Clip unavailable"});
  a.play().catch(()=>{stopVoice();b.querySelector(".vt").textContent="Clip unavailable"});
});

(async function init(){
  if(!($("#grid")||$("#ggrid")||$("#profile")||$("#booking")||$("#svcs"))) return;
  const PLAYERS=await loadPlayers();
  const getP=id=>PLAYERS.find(p=>p.id===id);
  const param=k=>new URLSearchParams(location.search).get(k);

  function chipsFor(hostId,groups,render){
    const host=$("#"+hostId); if(!host) return {paint(){}};
    host.innerHTML=groups.map(([label,name,vals])=>`<div class="crow"><span class="clabel">// ${label}</span><button type="button" class="chipbtn" data-g="${name}" data-v="">All</button>${vals.map(v=>`<button type="button" class="chipbtn" data-g="${name}" data-v="${v}">${v}</button>`).join("")}</div>`).join("");
    host.addEventListener("click",e=>{
      const b=e.target.closest("button[data-g]"); if(!b) return;
      const boxes=[...document.querySelectorAll(`.filter input[name=${b.dataset.g}]`)];
      if(b.dataset.v==="") boxes.forEach(x=>x.checked=false); else { const bx=boxes.find(x=>x.value===b.dataset.v); if(bx) bx.checked=!bx.checked; }
      render(); const f=document.querySelector(".filter"); if(f) f.dispatchEvent(new Event("input"));
    });
    return {paint(){ host.querySelectorAll("button[data-g]").forEach(b=>{
      const boxes=[...document.querySelectorAll(`.filter input[name=${b.dataset.g}]`)];
      const on=b.dataset.v===""?!boxes.some(x=>x.checked):boxes.some(x=>x.value===b.dataset.v&&x.checked);
      b.setAttribute("aria-pressed",on);
    })}};
  }

  /* HOME: real player counts per role */
  if($("#svcs")){
    document.querySelectorAll("[data-count]").forEach(el=>{
      if(loadFailed){ el.textContent=""; return; }
      const n=PLAYERS.filter(p=>p.section!=="girls"&&p.role===el.dataset.count).length;
      el.textContent=`${n} ${n===1?"player":"players"}`;
    });
  }

  /* BROWSE */
  if($("#grid")){
    const box=$("#grid");
    let chips={paint(){}};
    const checked=n=>[...document.querySelectorAll(`input[name=${n}]:checked`)].map(i=>i.value);
    const render=()=>{
      const lang=$("#flang").value, roles=checked("role"), genders=checked("gender"), servers=checked("server"), max=+$("#maxp").value, onlineOnly=$("#onl").checked, sort=$("#sort").value;
      $("#maxv").textContent="₹"+max;
      let list=PLAYERS.filter(p=>p.section!=="girls"&&(!roles.length||roles.includes(p.role))&&(!genders.length||genders.includes(p.gender))&&(!servers.length||servers.includes(p.server))&&(!lang||hasLang(p,lang))&&p.low<=max&&(!onlineOnly||statusOf(p)==="Online"));
      if(sort==="low")list.sort((a,b)=>a.low-b.low);
      if(sort==="high")list.sort((a,b)=>b.low-a.low);
      if(sort==="rating")list.sort((a,b)=>rnum(b)-rnum(a));
      if(sort==="best")list.sort((a,b)=>(statusOf(a)==="Online"?0:1)-(statusOf(b)==="Online"?0:1));
      chips.paint();
      $("#count").innerHTML=`Showing <b>${list.length}</b> ${list.length===1?"player":"players"}`;
      box.innerHTML=list.length?list.map(p=>`
       <article class="card t-${tierKey(p.tier)}">
        <div class="top">
          <a class="avw" href="profile.html?p=${encodeURIComponent(p.id)}" aria-label="View ${esc(p.name)}'s profile">${av(p)}<span class="rk">${esc(p.rank)}</span></a>
          <div class="info">
            <div class="row1">${dot(p)}<span class="${tierCls(p.tier)}">${esc(p.tier)}</span></div>
            <a class="nm" href="profile.html?p=${encodeURIComponent(p.id)}">${esc(p.name)}${tick(p)}</a>
            <div class="rl">${esc(p.role)}</div>
            <div class="pid">ID: ${pidText(p)}</div>
          </div>
        </div>
        <div class="chips"><span class="chip">${genderIcon(p.gender)} ${esc(p.gender)}</span><span class="chip">${esc(p.server)} server</span></div>
        <div class="meta"><span>${ratingTxt(p)}</span><span><b>${esc(p.matches)}</b> matches</span></div>
        <div class="tags">${p.tags.split("|").map(t=>`<span class="tag">${esc(t)}</span>`).join("")}</div>
        ${voiceBtn(p)}
        <div class="bot"><div class="price"><small>From </small>₹${p.low}<small> / match</small></div>
          <a class="btn btn-y" href="booking.html?p=${encodeURIComponent(p.id)}">Book now</a></div>
       </article>`).join(""):`<div class="empty">${emptyMsg()}</div>`;
    };
    const role=param("role"); if(role){const el=[...document.querySelectorAll("input[name=role]")].find(i=>i.value===role);if(el)el.checked=true}
    chips=chipsFor("rchips",[["Roles","role",["Zone Pusher","IGL","Rusher","Support"]],["Server","server",["India","Nepal","Bangladesh","Other"]]],render);
    fillLangSelect("flang");
    document.querySelectorAll(".filter input,.filter select,#sort").forEach(e=>e.addEventListener("input",render));
    $("#reset").addEventListener("click",()=>{document.querySelectorAll(".filter input[type=checkbox]").forEach(i=>i.checked=false);$("#flang").value="";$("#maxp").value=500;render()});
    render();
  }

  /* GIRLS PAGE */
  if($("#ggrid")){
    if($("#grules")) $("#grules").innerHTML=RULES;
    const G=PLAYERS.filter(p=>p.section==="girls");
    let gchips={paint(){}};
    const checked=n=>[...document.querySelectorAll(`input[name=${n}]:checked`)].map(i=>i.value);
    const render=()=>{
      const lang=$("#glang").value, servers=checked("server"), max=+$("#gmax").value, onlineOnly=$("#gonl").checked, sort=$("#gsort").value;
      $("#gmaxv").textContent="₹"+max;
      let list=G.filter(p=>(!servers.length||servers.includes(p.server))&&(!lang||hasLang(p,lang))&&p.hour<=max&&(!onlineOnly||statusOf(p)==="Online"));
      if(sort==="low")list.sort((a,b)=>a.hour-b.hour);
      if(sort==="high")list.sort((a,b)=>b.hour-a.hour);
      if(sort==="rating")list.sort((a,b)=>rnum(b)-rnum(a));
      if(sort==="best")list.sort((a,b)=>(statusOf(a)==="Online"?0:1)-(statusOf(b)==="Online"?0:1));
      gchips.paint();
      $("#gcount").innerHTML=`Showing <b>${list.length}</b> ${list.length===1?"player":"players"}`;
      $("#ggrid").innerHTML=list.length?list.map(p=>`
       <article class="card t-girls">
        <div class="top">
          <a class="avw" href="profile.html?p=${encodeURIComponent(p.id)}" aria-label="View ${esc(p.name)}'s profile">${av(p)}</a>
          <div class="info">
            <div class="row1">${dot(p)}${isNew(p)?'<span class="new">New</span>':`<span class="tag">★ ${esc(p.rating)} (${esc(p.reviews)})</span>`}</div>
            <a class="nm" href="profile.html?p=${encodeURIComponent(p.id)}">${esc(p.name)}${tick(p)}</a>
            <div class="rl">${esc(p.langs)}</div>
            <div class="pid">ID: ${pidText(p)}</div>
          </div>
        </div>
        <div class="chips"><span class="chip">${esc(p.server)} server</span>${p.tags?p.tags.split("|").slice(0,2).map(t=>`<span class="chip">${esc(t)}</span>`).join(""):""}</div>
        ${hasBio(p)?`<p class="bio">${esc(p.bio)}</p>`:""}
        ${voiceBtn(p)}
        <div class="bot"><div class="pp"><div class="price">₹${p.match}<small> / match</small></div><div class="price hr">₹${p.hour}<small> / hour</small></div></div>
          <a class="btn btn-y" href="booking.html?p=${encodeURIComponent(p.id)}">Book now</a></div>
       </article>`).join(""):`<div class="empty">${emptyMsg()}</div>`;
    };
    gchips=chipsFor("gchips",[["Server","server",["India","Nepal","Bangladesh","Other"]]],render);
    fillLangSelect("glang");
    document.querySelectorAll(".filter input,.filter select,#gsort").forEach(e=>e.addEventListener("input",render));
    $("#greset").addEventListener("click",()=>{document.querySelectorAll(".filter input[type=checkbox]").forEach(i=>i.checked=false);$("#glang").value="";$("#gmax").value=1000;render()});
    render();
  }

  /* PROFILE */
  if($("#profile")){
    const p=getP(param("p"))||PLAYERS[0];
    document.title=`${p.name} – GameLink`;
    const s=statusOf(p);
    if(p.section==="girls") $("#profile").innerHTML=girlProfile(p,s); else
    $("#profile").innerHTML=`
    <div class="wrap">
     <div class="p-head">${av(p)}<div>
       <h1>${esc(p.name)}${tick(p)} ${dot(p)}</h1>
       <div class="quote">${esc(p.quote)}</div>
       <div class="row"><span class="pidchip">ID: ${pidText(p)}</span><span>${genderIcon(p.gender)} ${esc(p.gender)}</span><span>${esc(p.server)} server</span><span>From: ${esc(p.from)}</span><span class="${tierCls(p.tier)}">${esc(p.tier)}</span></div></div></div>
     <div class="stats">
       <div class="stat"><b>${isNew(p)?"New":"★ "+esc(p.rating)}</b><span>${isNew(p)?"No reviews yet":esc(p.reviews)+" reviews"}</span></div>
       <div class="stat"><b>${esc(p.matches)}</b><span>Total matches</span></div>
       <div class="stat"><b>${esc(p.win)}</b><span>Win rate</span></div>
       <div class="stat"><b>${esc(p.years)} yr</b><span>Experience</span></div></div>
     <div class="p-grid"><div>
       <div class="box"><h3>Gaming details</h3><dl class="kv">
         <dt>Role</dt><dd>${esc(p.role)}</dd><dt>Server</dt><dd>${esc(p.server)}</dd><dt>Rank</dt><dd>${esc(p.rank)}</dd><dt>Preferred mode</dt><dd>${esc(p.modes)}</dd>
         <dt>Skills</dt><dd>${esc(p.skills)}</dd><dt>Languages</dt><dd>${esc(p.langs)}</dd></dl></div>
       ${p.voice?`<div class="box"><h3>Voice sample</h3><p style="color:var(--muted);margin-bottom:12px">Hear how ${esc(p.name)} sounds before you book.</p>${voiceBtn(p)}</div>`:""}
       <div class="box"><h3>About me</h3>${hasBio(p)?`<p style="color:var(--muted)">${esc(p.bio)}</p>`:`<div class="tags">${p.tags.split("|").map(t=>`<span class="tag">${esc(t)}</span>`).join("")}</div>`}
         <h3 style="margin-top:18px">Why choose me?</h3>
         <ul class="checks"><li>High win rate and experience</li><li>Team player</li><li>Strategic gameplay</li></ul></div>
       <div class="box"><h3>Customer reviews</h3><p style="color:var(--muted)">${isNew(p)?"No reviews yet. Reviews appear here after customers play with this player.":`Rated ★ ${esc(p.rating)} from ${esc(p.reviews)} reviews.`}</p></div>
     </div>
     <aside><div class="box book-box"><div style="display:flex;justify-content:space-between;align-items:center"><h3 style="margin:0">Booking price</h3>${dot(p)}</div>
       <div class="pr-lines"><div><span>Duo</span><b>₹${p.duo}</b></div><div><span>Squad</span><b>₹${p.squad}</b></div></div><small style="color:var(--muted)">Price per match</small>
       <a class="btn btn-y btn-block" style="margin-top:14px" href="booking.html?p=${encodeURIComponent(p.id)}">${s==="Online"?"Book player now":"Book for later"}</a>
       <p style="font-size:13px;color:var(--muted);margin-top:10px;text-align:center">${s==="Online"?"Available right now.":s==="Busy"?"Currently in a match. You can book a later time.":"Offline right now. You can book a later time."}</p></div>
       <div class="box"><h3>Quick info</h3><div class="qi"><span>Fast response on WhatsApp</span><span>Choose any date and time</span><span>WhatsApp support</span></div></div>
     </aside></div></div>`;
    const g=p.section==="girls";
    $("#profile").insertAdjacentHTML("beforeend",`<div class="mbar"><div><small>${g?"From":"From"}</small><b>₹${g?p.match:p.low}</b><small> / match</small></div><a class="btn btn-y" href="booking.html?p=${encodeURIComponent(p.id)}">${s==="Online"?"Book now":"Book for later"}</a></div>`);
    document.body.classList.add("has-bar");
  }

  /* BOOKING */
  if($("#booking")){
    const p=getP(param("p"))||PLAYERS[0];
    const girls=p.section==="girls";
    document.querySelectorAll("[data-for]").forEach(el=>{el.hidden=el.dataset.for!==(girls?"girls":"comp")});
    if(girls) $("#rulesbox").innerHTML=RULES;
    const zoneOnly=!girls&&p.role==="Zone Pusher";
    const online=statusOf(p)==="Online";
    const rad=n=>document.querySelector(`input[name=${n}]:checked`);
    const pad=n=>String(n).padStart(2,"0");
    const ymd=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
    const money=n=>"₹"+n.toLocaleString("en-IN");
    let count=1;
    const sub=girls?`${esc(p.server)} server • ${esc(p.langs)}`:`${esc(p.role)} • ${esc(p.rank)}`;
    const rate=isNew(p)?"New":`★ ${esc(p.rating)} (${esc(p.reviews)} reviews)`;
    $("#pl").innerHTML=`${av(p)}<div><div class="nm" style="font-size:24px;font-weight:800;font-family:'Chakra Petch'">${esc(p.name)}${tick(p)}</div>
      <div style="color:var(--muted)">${sub} • ID: ${pidText(p)}</div><div style="margin-top:6px">${dot(p)} &nbsp; ${rate}${girls?"":` &nbsp; Server: ${esc(p.server)}`}</div></div>`;
    if(girls){
      $("#pm").textContent=money(p.match); $("#ph").textContent=money(p.hour);
      $("#srl").textContent="Server"; $("#sr").textContent=p.server;
    } else {
      $("#pduo").textContent=money(p.duo); $("#psq").textContent=money(p.squad);
      $("#sr").textContent=`${p.role} • ${p.rank}`;
      if(zoneOnly){ $("#mtbox").hidden=true; }   /* Zone Pusher is BR only */
    }
    $("#sp").textContent=p.name;

    $("#date").min=ymd(new Date());
    const nowOpt=$("#t-now");
    const maxCount=()=>girls&&rad("bt").value==="hour"?6:10;
    function sync(){
      const dsel=rad("d").value, tsel=rad("t").value;
      $("#date").hidden=dsel!=="custom";
      const canNow=online&&dsel==="today";           /* "Right now" only for Online players and today */
      nowOpt.disabled=!canNow;
      if(!canNow&&tsel==="now"){ document.querySelector("input[name=t][value=custom]").checked=true; }
      $("#nowhint").textContent=!online?"Right now is only available when the player is Online.":dsel!=="today"?"Right now is only available for today.":"";
      $("#time").hidden=rad("t").value!=="custom";
      const d=dsel==="today"?ymd(new Date()):dsel==="tomorrow"?null:$("#date").value;
      $("#time").min=(d===ymd(new Date()))?`${pad(new Date().getHours())}:${pad(new Date().getMinutes())}`:"";
      if(girls){
        const hr=rad("bt").value==="hour";
        $("#cnttitle").textContent=hr?"Number of hours":"Number of matches";
        $("#cnthint").textContent=hr?"You can book 1 to 6 hours at a time.":"You can book 1 to 10 matches at a time.";
      }
      count=Math.min(count,maxCount());
      summary();
    }
    function whenText(){
      const d=rad("d").value, t=rad("t").value;
      const dt=d==="today"?"Today":d==="tomorrow"?"Tomorrow":($("#date").value?new Date($("#date").value+"T00:00").toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"}):"");
      if(t==="now") return "Today, right now";
      const tm=$("#time").value?new Date("2000-01-01T"+$("#time").value).toLocaleTimeString("en-IN",{hour:"numeric",minute:"2-digit"}):"";
      return [dt,tm].filter(Boolean).join(", ")||"Not selected yet";
    }
    const unit=()=>girls?(rad("bt").value==="hour"?p.hour:p.match):(rad("team").value==="Squad"?p.squad:p.duo);
    const durText=()=>girls&&rad("bt").value==="hour"?`${count} hour${count>1?"s":""}`:`${count} match${count>1?"es":""}`;
    function summary(){
      const u=unit();
      $("#cnt").textContent=count;
      if(girls){ $("#sbt").textContent=rad("bt").value==="hour"?"Hourly":"Per match"; $("#snl").textContent="Duration"; $("#sn").textContent=`${durText()} × ${money(u)}`; }
      else { $("#sm").textContent=rad("team").value; $("#smt").textContent=zoneOnly?"BR Match":rad("mt").value; $("#sn").textContent=`${count} × ${money(u)}`; }
      $("#sw").textContent=whenText();
      $("#st").textContent=money(u*count);
    }
    document.querySelectorAll("#booking input").forEach(e=>e.addEventListener("input",sync));
    $("#minus").addEventListener("click",()=>{count=Math.max(1,count-1);summary()});
    $("#plus").addEventListener("click",()=>{count=Math.min(maxCount(),count+1);summary()});
    sync();

    $("#go").addEventListener("click",()=>{
      const d=rad("d").value, t=rad("t").value;
      const date=$("#date").value, time=$("#time").value, note=$("#note").value.trim();
      const err=m=>{$("#err").textContent=m};
      if(d==="custom"&&!date) return err("Please choose a date.");
      if(t==="custom"&&!time) return err("Please choose a time.");
      if(t==="custom"){
        const day=d==="today"?ymd(new Date()):d==="tomorrow"?null:date;
        if(day===ymd(new Date())&&new Date(day+"T"+time)<new Date()) return err("That time has already passed. Please choose a later time.");
      }
      if(girls&&!$("#coc").checked) return err("Please read and accept the Code of Conduct.");
      err("");
      const u=unit(), total=u*count;
      let msg;
      if(girls){
        msg=`Hi GameLink! I would like to book a player from Casual Girl Gamer.\n\nPlayer: ${p.name}\nPlayer ID: ${pidText(p)}\nBooking type: ${rad("bt").value==="hour"?"Hourly":"Per match"}\nDuration: ${durText()}\nDate & time: ${whenText()}\nTotal: ${money(total)} (${durText()} × ${money(u)})${note?`\nNote: ${note}`:""}\n\nI have read and agree to the Code of Conduct.\nPlease send the payment details.`;
      } else {
        msg=`Hi GameLink! I would like to book a player.\n\nPlayer: ${p.name} (${p.role}, ${p.rank})\nPlayer ID: ${pidText(p)}\nTeam mode: ${rad("team").value}\nMatch type: ${zoneOnly?"BR Match":rad("mt").value}\nMatches: ${count}\nDate & time: ${whenText()}\nTotal: ${money(total)} (${count} × ${money(u)})${note?`\nNote: ${note}`:""}\n\nPlease send the payment details.`;
      }
      const url=wa(msg);
      window.open(url,"_blank");
      showConfirm(url,total,u);
    });
    function showConfirm(url,total,u){
      const now=rad("t").value==="now";
      const type=girls?`${rad("bt").value==="hour"?"Hourly":"Per match"} • ${durText()}`:`${rad("team").value} • ${zoneOnly?"BR Match":rad("mt").value} • ${durText()}`;
      const when=whenText();
      $("#confirm").innerHTML=`<div class="okmark" aria-hidden="true">✔</div><h2>Booking request ready</h2>
        <p class="okp">Your booking message is ready in WhatsApp. Send it there so we can share the payment details. If WhatsApp did not open, use the button below.</p>
        <div class="line"><span>Player ID</span><b>${esc(pidText(p))}</b></div>
        <div class="line"><span>Player</span><b>${esc(p.name)}</b></div>
        <div class="line"><span>Booking</span><b>${esc(type)}</b></div>
        <div class="line"><span>When</span><b>${esc(when)}</b></div>
        <div class="line"><span>Total</span><b>${money(total)}</b></div>
        <div class="note" style="margin-top:16px">${now?"Please wait up to 5 minutes. You will receive the player's team code on WhatsApp.":`Please be ready at ${esc(when)}. You will receive the player's team code on WhatsApp at that time.`} If the player doesn't arrive on time, you can wait or take a refund.</div>
        <a class="btn btn-wa btn-block" href="${url}" target="_blank" rel="noopener">Open WhatsApp again</a>
        <a class="btn btn-o btn-block" style="margin-top:10px" href="browse.html">Book another player</a>`;
      document.querySelector(".b-grid").hidden=true; $("#confirm").hidden=false;
      const sb=document.querySelectorAll(".steps-bar span"); sb[0].classList.remove("cur"); sb[4].classList.add("cur");
      window.scrollTo(0,0);
    }
  }
})();


/* JOIN AS A PLAYER (applies through WhatsApp; UID is sent only to GameLink) */
if($("#joinform")){
  const CGG="Casual Girl Gamer";
  const sync=()=>{
    const female=$("#jgender").value==="Female";
    const opt=[...$("#jrole").options].find(o=>o.value===CGG); opt.disabled=!female;
    $("#jgnote").textContent=female?"":"Casual Girl Gamer is only for female gamers.";
    if(!female&&$("#jrole").value===CGG) $("#jrole").value="Zone Pusher";
    const cg=$("#jrole").value===CGG;
    drawStyles(cg);
  };
  const STYLE_CG=["Friendly","Talkative","Calm","Funny","Team Player"], STYLE_N=["Aggressive","Strategic","Team Player","Fast Reflex","Calm"];
  let styleSet=null;
  function drawStyles(cg){
    if(styleSet===cg) return; styleSet=cg;
    $("#jstyle").innerHTML=(cg?STYLE_CG:STYLE_N).map(t=>`<label class="pill"><input type="checkbox" value="${t}"><span>${t}</span></label>`).join("");
    $("#jstyle").querySelectorAll("input").forEach(i=>i.addEventListener("input",limit)); limit();
  }
  function limit(){
    const boxes=[...document.querySelectorAll("#jstyle input")], n=boxes.filter(b=>b.checked).length;
    boxes.forEach(b=>{b.disabled=!b.checked&&n>=3});
    $("#jscount").textContent=`${n} of 3 selected`;
  }
  ["jgender","jrole"].forEach(id=>$("#"+id).addEventListener("input",sync)); sync();
  $("#juid").addEventListener("input",e=>{e.target.value=e.target.value.replace(/\D/g,"").slice(0,11)});
  $("#jgo").addEventListener("click",()=>{
    const v=id=>$("#"+id).value.trim(), err=m=>{$("#jerr").textContent=m};
    const ign=v("jign"), uid=v("juid"), gender=v("jgender"), role=v("jrole"), server=v("jserver"), langs=v("jlangs");
    const styles=[...document.querySelectorAll("#jstyle input:checked")].map(i=>i.value);
    const cg=role===CGG;
    if(!ign||!langs) return err("Please fill in your player IGN and languages.");
    if(styles.length!==3) return err("Please choose exactly 3 style options.");
    if(!/^\d{5,11}$/.test(uid)) return err("Please enter your game UID (numbers only, up to 11 digits).");
    if(!gender) return err("Please choose your gender.");
    if(cg&&gender!=="Female") return err("Casual Girl Gamer is only for female gamers.");
    if(!$("#jage").checked) return err("You must be 18 or older to join.");
    if(!$("#jrules").checked) return err("Please accept the Code of Conduct.");
    err("");
    const msg=`Hi GameLink! I would like to join as a player.\n\nApplying for: ${role}\nPlayer IGN: ${ign}\nGame UID: ${uid}\nGender: ${gender}\nServer: ${server}\nLanguages: ${langs}\nStyle: ${styles.join(", ")}\n\nI confirm I am 18 or older and I agree to the Code of Conduct.\nI will send my voice sample in this chat.`;
    window.open(wa(msg),"_blank");
  });
}


/* MOBILE FILTER SHEET */
(function(){
  const open=$("#fopen"), panel=document.querySelector(".filter"); if(!open||!panel) return;
  const back=document.createElement("div"); back.className="fback"; back.hidden=true; document.body.appendChild(back);
  const set=on=>{panel.classList.toggle("open",on); back.hidden=!on; document.body.classList.toggle("lock",on)};
  const count=()=>{
    let n=panel.querySelectorAll("input[type=checkbox]:checked").length;
    panel.querySelectorAll("select").forEach(x=>{if(x.value)n++});
    const r=panel.querySelector("input[type=range]"); if(r&&r.value!==r.max)n++;
    open.textContent=n?`Filters (${n})`:"Filters";
  };
  open.addEventListener("click",()=>set(true));
  back.addEventListener("click",()=>set(false));
  panel.querySelectorAll(".fclose").forEach(b=>b.addEventListener("click",()=>set(false)));
  panel.addEventListener("input",count); panel.addEventListener("click",e=>{if(e.target.closest(".reset"))setTimeout(count,0)});
  document.addEventListener("keydown",e=>{if(e.key==="Escape")set(false)});
  count();
})();
