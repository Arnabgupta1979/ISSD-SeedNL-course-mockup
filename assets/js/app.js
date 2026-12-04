/* Course platform mockup. Everything runs in the browser; nothing is sent anywhere. */
"use strict";
const KEY="issd-mockup-v3";
const pid=()=>Math.random().toString(36).slice(2,9);
const P=(who,text,likes=0,replies=[])=>({id:pid(),who,text,likes,replies});
const START=()=>({user:null,read:{"0-0":1,"0-1":1,"0-2":1,"0-3":1,"1-0":1,"1-1":1},sub:{0:1},f:{decision:""},saved:{},savedRes:{},pts:60,quiz:{},dec:{},decAt:{},board:true,reviewed:0,badges:{starter:1},reminded:{},notifRead:0,
 ann:"The first live session is on Zoom. Please post your introduction before then.",
 posts:{
 m0:[P("Tesfaye Alemu","Hello from Addis Ababa. I work with a seed partnership and brought a decision on early generation seed.",3)],
 m1:[P("Amina Yusuf","In my example, the sorghum seed mostly comes from neighbours. Has anyone traced a second crop with a different route?",4,[P("Farhana Akter","Yes. For vegetables in our area most seed is bought from shops, while rice is often saved. Very different routes.",2)]),
     P("Grace Namata","I would like to compare notes in the live session on how women access seed in the two routes.",2)],
 m2:[P("Chinedu Okafor","My access problem keeps leading me back to financing. Is that common?",1)],
 cafe:[P("Joaquim Machava","Hello from Maputo. What decision did you bring to the course?",5,[P("Priya Nair","Mine is whether to invest in a district seed lab or in community seed banks.",3)]),P("Mona Hassan","Does anyone have a good example of a seed road map that changed funding decisions?",2)],
 open:[P("Course team","Use this space for questions about the platform, timing or assignments.",1)]}});

let S=START();
try{const x=JSON.parse(localStorage.getItem(KEY));if(x&&x.f&&x.read&&x.posts)S=Object.assign(START(),x)}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
let layer="all",open=null,space="cafe",ftab="people",libf={m:"all",l:"all",t:"all",q:""},replyTo=null,quizShow={},F={low:false,offline:false},wheel=2;

const $=s=>document.querySelector(s);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const val=k=>S.f[k]??"";
const ta=(k,label,ph="")=>`<label class="f">${label}<textarea data-k="${k}" placeholder="${esc(ph)}">${esc(val(k))}</textarea></label>`;
const tx=(k,aria,ph="")=>`<input type="text" data-k="${k}" aria-label="${esc(aria)}" placeholder="${esc(ph)}" value="${esc(val(k))}">`;
const sel=(k,opts,aria,ph="Choose…")=>`<select data-k="${k}" aria-label="${esc(aria)}"><option value="">${ph}</option>${opts.map(o=>`<option${val(k)===o?" selected":""}>${esc(o)}</option>`).join("")}</select>`;
const initials=n=>n.split(" ").map(w=>w[0]).slice(0,2).join("").toUpperCase();
const av=n=>`<span class="av" aria-hidden="true" style="--h:${[...n].reduce((a,c)=>a+c.charCodeAt(0),0)%5}">${esc(initials(n))}</span>`;
const fmt=(t,o)=>new Date(t).toLocaleDateString("en-GB",Object.assign({timeZone:"UTC"},o));
const iso=t=>new Date(t).toISOString().slice(0,10);
const DAY=864e5;
let tt;function toast(m,badge){const t=$("#toast");t.innerHTML=badge?`<span class="bdg">${svgRaw(ICON[badge.i])}</span><span><strong>Badge earned: ${badge.n}</strong><br>${badge.d}</span>`:esc(m);t.className="toast"+(badge?" big":"");t.hidden=false;clearTimeout(tt);tt=setTimeout(()=>t.hidden=true,badge?4200:3200)}

const svgRaw=d=>`<svg viewBox="0 0 48 48" aria-hidden="true">${d}</svg>`;
const svg=d=>`<span class="ico">${svgRaw(d)}</span>`;
const ICON=[
 '<path d="M24 41V23"/><path d="M24 27C13 28 9 20 9 14c9-1 15 4 15 13zM24 23c0-10 7-15 15-14 0 8-5 15-15 14z"/><path d="M14 41h20"/>',
 '<path d="M23 40C9 34 7 20 10 9c11 3 18 14 13 31zM25 40c14-6 16-20 13-31-11 3-18 14-13 31z"/><path d="M24 42V30"/>',
 '<circle cx="21" cy="21" r="13"/><path d="M31 31l10 10M15 27c0-8 5-12 12-12 0 8-5 12-12 12zm0 0l7-7"/>',
 '<circle cx="24" cy="24" r="8"/><path d="M24 5v6M24 37v6M5 24h6M37 24h6M11 11l4 4M33 33l4 4M37 11l-4 4M15 33l-4 4"/>',
 '<ellipse cx="18" cy="14" rx="11" ry="5"/><path d="M7 14v18c0 3 5 5 11 5s11-2 11-5V14M7 23c0 3 5 5 11 5s11-2 11-5"/><path d="M34 22c5 0 8 2 8 4s-3 4-8 4M42 26v11c0 2-3 4-9 4"/>',
 '<circle cx="24" cy="11" r="6"/><circle cx="11" cy="35" r="6"/><circle cx="37" cy="35" r="6"/><path d="M21 16l-7 14M27 16l7 14M17 35h14"/>',
 '<circle cx="22" cy="26" r="15"/><circle cx="22" cy="26" r="7"/><path d="M22 26L40 8M33 8h7v7"/>',
 '<path d="M8 10h32v22H20l-8 7v-7H8z"/><path d="M15 18h18M15 24h12"/>',
 '<path d="M14 6h20v8a10 10 0 01-20 0zM24 24v8M16 42h16M19 32h10v10H19zM14 9H7c0 6 3 9 7 9M34 9h7c0 6-3 9-7 9"/>',
 '<rect x="9" y="7" width="30" height="36" rx="3"/><path d="M16 17l4 4 8-8M16 30h16M16 36h10"/>',
 '<path d="M24 6l15 6v10c0 10-7 17-15 20C16 39 9 32 9 22V12z"/><path d="M18 24l5 5 8-9"/>'];
const TONE=["c0","c1","c2","c3","c4","c0","c1"];

/* ---------- derived ---------- */
function prog(i){const core=M[i].u.map((u,j)=>[u,j]).filter(x=>x[0][1]==="c");const r=core.filter(x=>S.read[i+"-"+x[1]]).length;return{r,n:core.length,pct:Math.round((r+(S.sub[i]?1:0))/(core.length+1)*100)}}
const total=()=>Math.round(M.reduce((a,_,i)=>a+prog(i).pct,0)/M.length);
const mine=()=>Object.values(S.posts).flat().flatMap(p=>[p,...p.replies]).filter(p=>p.who===(S.user?.name||"You")).length;
const BADGES=[["starter","Seedling","Completed the onboarding week",0,()=>prog(0).pct===100],["tracer","Seed tracer","Submitted the Module 1 seed trace",1,()=>S.sub[1]],["diag","Sector diagnostician","Submitted the Module 2 diagnosis",2,()=>S.sub[2]],["div","Diversity keeper","Compared two interventions in Module 3",3,()=>S.sub[3]],["policy","Policy navigator","Submitted the Module 4 assignment",4,()=>S.sub[4]],["neg","Negotiator","Argued from two positions in Module 5",5,()=>S.sub[5]],["plan","Programme planner","Submitted the Module 6 plan",6,()=>S.sub[6]],["sharp","Sharp eye","Scored full marks on a knowledge check",9,()=>Object.values(S.quiz).some(q=>q.full)],["peer","Critical friend","Gave a peer review",10,()=>S.reviewed],["voice","Conversation starter","Posted three comments",7,()=>mine()>=3]].map(([id,n,d,i,t])=>({id,n,d,i,t}));
function checkBadges(){for(const b of BADGES)if(!S.badges[b.id]&&b.t()){S.badges[b.id]=1;save();setTimeout(()=>toast("",b),350);break}}
const NOTES=[["Module 2 opens on Monday. Its live session is about diagnosing one access problem.","#/module/2"],["Grace Namata replied in the Module 1 discussion.","#/module/1"],["Reminder: submit the Module 1 seed trace before the live session.","#/module/1"],["New announcement from the course team.","#/home"]];
const dstat=d=>d.planner?(S.dec.day&&S.dec.time):d.multi?d.multi.some((_,k)=>S.dec["roles"+k]):S.dec[d.id];
const role=()=>S.user?.role||"participant";

/* ---------- weeks and time zones ---------- */
function weeks(){
 const c=S.dec.combine,base=[[1],[2],[3],[4],[5],[6]];
 const map={"12":[[1,2],[3],[4],[5],[6]],"34":[[1],[2],[3,4],[5],[6]],"56":[[1],[2],[3],[4],[5,6]],"six":base}[c]||base;
 return [[0],...map].map((mods,k)=>({k,mods,start:START_DATE+k*7*DAY}));
}
const OFF={Tue:1,Wed:2,Thu:3};
function local(zone,t){return new Intl.DateTimeFormat("en-GB",{timeZone:zone,hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(t)}
function slotEval(day,time,date){
 const d=date??(START_DATE+7*DAY+OFF[day]*DAY),[h,m]=time.split(":").map(Number);
 const t=Date.UTC(new Date(d).getUTCFullYear(),new Date(d).getUTCMonth(),new Date(d).getUTCDate(),h-2,m); // Amsterdam is UTC+2 in this period
 return ZONES.map(([city,z])=>{const a=local(z,t),b=local(z,t+2*36e5),ha=+a.slice(0,2)+(+a.slice(3)/60),hb=+b.slice(0,2)+(+b.slice(3)/60);const ok=ha>=8&&(hb<=18.5&&hb>ha);return{city,a,b,ok}});
}

/* ---------- views ---------- */
function signin(){
 const R=[["participant","Participant","Follow the course, do assignments and join discussions",0],["facilitator","Facilitator","Track the cohort, send reminders and run live sessions",5],["seednl","SeedNL team","Preview the course and take the open decisions",10]];
 return `<div class="signin"><div class="art" aria-hidden="true"></div><div class="panel"><h1>Welcome to the course platform</h1><p class="muted">Demo sign-in. There is no password and nothing leaves this browser.</p>
 <label class="f">Your name${tx("signname","Your name","For example: Marijke")}</label>
 <p class="f" style="margin-top:14px">Sign in as</p><div class="roles">${R.map(r=>`<button class="role${(val("signrole")||"seednl")===r[0]?" on":""}" data-a="pickrole" data-v="${r[0]}" aria-pressed="${(val("signrole")||"seednl")===r[0]}">${svg(ICON[r[3]])}<strong>${r[1]}</strong><span>${r[2]}</span></button>`).join("")}</div>
 <button class="btn" data-a="signin" style="margin-top:18px">Sign in</button></div></div>`}

function home(){
 if(role()==="seednl")return seedHome();
 const next=M.findIndex((_,i)=>prog(i).pct<100),n=next<0?6:next;
 const unit=M[n].u.findIndex((u,j)=>u[1]==="c"&&!S.read[n+"-"+j]);
 const wk=weeks().find(w=>w.mods.includes(n))||weeks()[0];
 const band=[[ICON[6],"Bring a decision","Work on a real choice from your own programme"],[ICON[1],"Core and Dig Deep","Everyone takes the core; go further if you wish"],['<rect x="6" y="12" width="26" height="24" rx="4"/><path d="M32 21l10-6v18l-10-6"/>',"Meet live each week","One facilitated session on Zoom"],[ICON[5],"Learn with peers","Discuss, compare and review each other’s plans"]];
 return `<div class="hero"><div class="txt"><p class="hello">Welcome back, ${esc(S.user.name.split(" ")[0])}</p><h1>Guiding Seed Sector Transformation</h1>
  <p>Bring a decision from your own programme and work it through with peers, using Integrated Seed Sector Development (ISSD).</p>
  <a class="btn" href="#/module/${n}${unit>=0?"/"+unit:""}">Continue: ${unit>=0?esc(M[n].u[unit][0]):"assignment, "+(n?"Module "+n:"Onboarding")}</a></div><div class="art" aria-hidden="true"></div></div>
 <div class="week panel"><div><span class="muted">${wk.k?"Week "+wk.k:"Onboarding week"}, from ${fmt(wk.start,{day:"numeric",month:"long"})} (example dates)</span><h3>${wk.mods.map(m=>m?"Module "+m+": "+M[m].t:M[0].t).join(" and ")}</h3></div>
  <div class="mini"><span>${svgRaw('<rect x="6" y="12" width="26" height="24" rx="4"/><path d="M32 21l10-6v18l-10-6"/>')}</span><div><strong>Live session</strong><br>${S.dec.day?`${{Tue:"Tuesday",Wed:"Wednesday",Thu:"Thursday"}[S.dec.day]} ${S.dec.time} Amsterdam time`:"Day and time to be decided"}</div></div>
  <div class="mini"><span>${svgRaw(ICON[9])}</span><div><strong>Due this week</strong><br>${S.sub[n]?"Assignment submitted":"Module "+(n||"0")+" assignment"}</div></div>
  <a class="btn alt small" href="#/schedule">Full schedule</a></div>
 <div class="band">${band.map(b=>`<div>${svg(b[0])}<strong>${b[1]}</strong><span>${b[2]}</span></div>`).join("")}</div>
 <h2>Your course</h2>${tiles()}
 <div class="trio">${decision()}
 <div class="panel"><h3>Next live session</h3><p>${M[n].live}</p><p class="muted">Up to two hours on Zoom.</p>
  <div class="row"><button class="btn small" data-a="say" data-v="In the real course this opens the Zoom meeting.">Join on Zoom</button><button class="btn alt small" data-a="say" data-v="In the real course this opens the cohort WhatsApp group.">WhatsApp group</button></div></div>
 <div class="panel"><h3>Announcement</h3><p>${esc(S.ann)}</p><p class="muted">From the course team</p></div></div>`}

function tiles(){return `<div class="tiles">${M.map((m,i)=>{const p=prog(i);return `<a class="mod ${TONE[i]}" href="#/module/${i}">${svg(ICON[i])}<strong>${i?"Module "+i+": ":""}${m.t}</strong><span class="d">${m.s}</span><span class="foot"><span class="meter"><i style="width:${p.pct}%"></i></span>${p.pct}% complete${S.saved[i]?", saved offline":""}</span></a>`}).join("")}
  <a class="photo" href="#/progress"><span>See my progress, badges and certificate</span></a></div>`}

function decision(){return `<div class="panel decision"><span class="bowl" aria-hidden="true"></span><h3>My programme decision</h3><p class="muted">This stays with you through every module and becomes your action plan.</p>${ta("decision","The decision I am working on","For example: where should our programme invest next season?")}</div>`}

function seedHome(){
 const d=DECISIONS.filter(dstat).length;
 return `<div class="hero"><div class="txt"><p class="hello">Welcome, ${esc(S.user.name.split(" ")[0])}</p><h1>Guiding Seed Sector Transformation</h1>
 <p>A course for professionals who decide where seed programmes invest and how partners work together. First edition planned for late April 2027.</p>
 <div class="row"><a class="btn" href="#/decisions">Open the decision room</a><a class="btn alt" href="#/module/1">Preview a module</a></div></div><div class="art" aria-hidden="true"></div></div>
 <div class="band">${[[ICON[9],`${d} of ${DECISIONS.length}`,"decisions taken"],[ICON[3],`${weeksLeft()} weeks`,"until the assumed start on 19 April 2027"],[ICON[1],"6 modules","plus an onboarding week"],[ICON[5],"25–30","participants per edition"]].map(b=>`<div>${svg(b[0])}<strong>${b[1]}</strong><span>${b[2]}</span></div>`).join("")}</div>
 <h2>What participants will see</h2>${tiles()}`}
const weeksLeft=()=>Math.max(0,Math.ceil((START_DATE-Date.now())/(7*DAY)));

function moduleView(i,ju){
 const m=M[i],p=prog(i);
 const nav=`<div class="tabs" role="group" aria-label="Modules">${M.map((_,j)=>`<a class="tab" href="#/module/${j}" aria-current="${j===i?"page":"false"}">${j?"Module "+j:"Onboarding"}</a>`).join("")}</div>`;
 if(F.offline&&!S.saved[i])return nav+`<div class="notice"><strong>This module is not saved on this device.</strong> Switch off “Simulate offline”, open the module and choose “Save for offline”.</div>`;
 const units=m.u.map((u,j)=>[u,j]).filter(([u])=>layer==="all"||u[1]===layer);
 const pin=`<div class="post pin">${av("Course team")}<div><strong>Course team</strong> <span class="tag">Pinned</span><p>${m.task} Share one finding here before the live session.</p></div></div>`;
 return nav+`<div class="banner ${TONE[i]}"><div class="art" aria-hidden="true"></div><div>${svg(ICON[i])}</div><div class="grow"><span class="muted">${i?"Module "+i:"Before Module 1"}</span><h1>${m.t}</h1>
 <div class="meter"><i style="width:${p.pct}%"></i></div>
 <div class="row"><span>${p.pct}% complete, ${p.r} of ${p.n} core units read</span><button class="btn alt small" data-a="offline" data-v="${i}">${S.saved[i]?"Saved for offline ✓":"Save for offline"}</button></div>
 ${m.hub?`<div class="muted" style="margin-top:8px">Suggested Knowledge Hub reading: ${m.hub}</div>`:""}</div></div>
 <div class="cols"><section>
 ${i===2?`<h2>The eight sector functions</h2>${wheelView()}`:""}
 <h2>Learning units</h2>
 <div class="tabs" role="group" aria-label="Layer">${[["all","All"],["c","Core"],["d","Dig Deep"]].map(([k,l])=>`<button data-a="layer" data-v="${k}" aria-pressed="${layer===k}">${l}</button>`).join("")}</div>
 <div class="panel">${units.length?units.map(([u,j])=>unit(i,j,u)).join(""):`<p>This module has no units in this layer. Choose “All”.</p>`}</div>
 ${QUIZ[i]?`<h2>Knowledge check</h2>${quiz(i)}`:""}
 <h2>Assignment</h2>
 <div class="panel"><p>${m.task}</p>${activity(i)}
  <div class="row" style="margin-top:14px"><button class="btn" data-a="submit" data-v="${i}">${S.sub[i]?"Submit again":"Submit assignment"}</button>${S.sub[i]?`<span class="tag s">Submitted</span>`:""}<span class="muted">Draft answers are saved as you type.</span></div></div>
 <h2>Discussion</h2><div class="panel">${pin}${thread("m"+i)}</div>
 </section><aside>${decision()}
 <div class="panel"><h3>Live session focus</h3><p>${m.live}</p><a class="link" href="#/schedule">See when it takes place</a></div>
 ${i?`<div class="panel">${ta("note"+i,"What this module changes about my decision")}</div>`:""}
 </aside></div>`}

function wheelView(){
 const cx=170,cy=170,R=160,r=62,n=8,col={"Well covered":"#52734a","Partly covered":"#a8784f","Gap":"#7b2e22"};
 const pt=(a,rad)=>[cx+rad*Math.cos(a),cy+rad*Math.sin(a)];
 const seg=FUNCS.map((f,k)=>{const a0=-Math.PI/2+k*2*Math.PI/n+.012,a1=a0+2*Math.PI/n-.024,am=(a0+a1)/2;const[x0,y0]=pt(a0,R),[x1,y1]=pt(a1,R),[x2,y2]=pt(a1,r),[x3,y3]=pt(a0,r),[tx_,ty]=pt(am,(R+r)/2);
  return `<g class="seg${wheel===k?" on":""}" data-a="wheel" data-v="${k}" tabindex="0" role="button" aria-label="${f[1]}: ${f[3]}" aria-pressed="${wheel===k}"><path d="M${x0} ${y0}A${R} ${R} 0 0 1 ${x1} ${y1}L${x2} ${y2}A${r} ${r} 0 0 0 ${x3} ${y3}Z" fill="${col[f[3]]}"/><text x="${tx_}" y="${ty}">${f[0]}</text></g>`}).join("");
 const f=FUNCS[wheel];
 return `<div class="panel wheel"><svg viewBox="0 0 340 340" role="group" aria-label="Eight sector functions">${seg}<circle cx="${cx}" cy="${cy}" r="${r-6}" fill="#faf3e6"/><text class="mid" x="${cx}" y="${cy-6}">Farmers’</text><text class="mid" x="${cx}" y="${cy+12}">access to seed</text></svg>
 <div><span class="tag" style="background:${col[f[3]]};color:#fff">${f[3]}</span><h3 style="margin-top:8px">${f[1]}</h3><p>${f[2]}.</p><p><strong>Taught in:</strong> ${f[5]}<br><strong>Existing material:</strong> ${f[4]}</p>
 <p class="muted">Select a function to compare. Colours show how well existing WUR material covers each one.</p><div class="legend">${Object.entries(col).map(([k,c])=>`<span><i style="background:${c}"></i>${k}</span>`).join("")}</div></div></div>`}

function unit(i,j,u){
 const id=i+"-"+j,isOpen=open===id,video=/video|lecture|webinar|tours|visits/i.test(u[0]);
 return `<div class="unit ${S.read[id]?"read":""}" id="u${id}"><div class="head"><span class="tick" aria-hidden="true"></span>
 <button class="title" data-a="open" data-v="${id}" aria-expanded="${isOpen}">${u[0]}${S.read[id]?'<span class="muted"> (read)</span>':""}${LESSON[id]?' <span class="tag s">Draft text</span>':""}</button>
 <span class="tag ${u[1]==="c"?"core":""}">${u[1]==="c"?"Core":"Dig Deep"}</span></div>
 ${role()!=="participant"?`<div class="muted note">Design note: <span class="tag s">${u[2]}</span> ${u[3]}</div>`:""}
 ${isOpen?`<div class="body">${video?(F.low?`<p class="notice">Low bandwidth is on, so the video is hidden. Read the transcript instead.</p>`:`<div class="video"><span>▶</span>Video placeholder<small>About 8 minutes; transcript and audio-only version offered</small></div>`):""}${LESSON[id]||`<p class="muted">The course material for this unit goes here. Source: ${u[3]}.</p>`}
  <div class="row"><button class="btn small" data-a="read" data-v="${id}">${S.read[id]?"Mark as unread":"Mark as read"}</button>${S.savedRes[id]?'<span class="tag">Saved offline</span>':`<button class="btn alt small" data-a="saveres" data-v="${id}">Save for offline</button>`}</div></div>`:""}</div>`}

function quiz(i){
 const q=QUIZ[i],res=S.quiz[i],shown=quizShow[i];
 return `<div class="panel">${q.map((x,k)=>{const pick=val(`q${i}-${k}`);return `<fieldset class="q"><legend>${k+1}. ${x[0]}</legend>${x[1].map((o,n)=>{const st=shown?(n===x[2]?" ok":(String(n)===pick?" no":"")):"";return `<label class="opt${st}"><input type="radio" name="q${i}-${k}" data-k="q${i}-${k}" value="${n}"${String(n)===pick?" checked":""}> ${o}</label>`}).join("")}${shown?`<p class="explain">${String(x[2])===pick?"Correct. ":"Not quite. "}${x[3]}</p>`:""}</fieldset>`}).join("")}
 <div class="row"><button class="btn small" data-a="quiz" data-v="${i}">Check answers</button>${res?`<span class="tag s">Best score ${res.best} of ${q.length}</span>`:""}${shown?`<button class="link" data-a="retry" data-v="${i}">Try again</button>`:""}</div></div>`}

function activity(i){
 if(i===0)return ta("intro","My introduction","Your name, role, country and what you hope to learn")+`<p class="muted">Enter your programme decision in the box “My programme decision”.</p>`;
 if(i===1)return `<div class="scroll"><table><tr><th>Question</th><th>Crop 1</th><th>Crop 2</th></tr>${["Crop","Where farmers get the seed","Formal, informal or intermediary","When it is needed","Who is missing from this account"].map((q,r)=>`<tr><th>${q}</th>${[1,2].map(c=>`<td>${r===2?sel(`t${r}${c}`,["Formal","Informal","Intermediary"],q+", crop "+c):tx(`t${r}${c}`,q+", crop "+c)}</td>`).join("")}</tr>`).join("")}</table></div>`;
 if(i===2)return ta("problem","The farmer’s access problem")+`<p style="margin:12px 0 0"><strong>Which functions contribute to it?</strong></p><div class="checks two">${FUNCS.map((f,k)=>`<label><input type="checkbox" data-k="fn${k}"${val("fn"+k)?" checked":""}> ${f[1]}</label>`).join("")}</div><label class="f">Relationship my programme could influence${sel("rel1",FUNCS.map(f=>f[1]),"First function")}${sel("rel2",FUNCS.map(f=>f[1]),"Second function")}</label>`+ta("why2","How the two affect each other");
 if(i===3){const r=["Weakens","No clear change","Strengthens"];return `<div class="scroll"><table><tr><th>Effect on</th><th>Intervention A${sel("ia",OPT,"Intervention A")}</th><th>Intervention B${sel("ib",OPT,"Intervention B")}</th></tr>${["Diversity","Farmer choice","Climate resilience"].map((c,k)=>`<tr><th>${c}</th><td>${sel("a"+k,r,c+", A")}</td><td>${sel("b"+k,r,c+", B")}</td></tr>`).join("")}</table></div>`+ta("why3","The main trade-off and my evidence")}
 if(i===4)return ta("bottleneck","The regulatory bottleneck I examined")+`<div class="scroll"><table style="margin-top:12px"><tr><th>Question</th><th>Working capital for a seed producer</th><th>Shared quality-testing service</th></tr>${["Who pays","Who carries the risk","When funds are needed"].map((q,r)=>`<tr><th>${q}</th><td>${tx("fa"+r,q+", working capital")}</td><td>${tx("fb"+r,q+", testing service")}</td></tr>`).join("")}</table></div>`;
 if(i===5){const a=+(val("alloc")||50),b=+(val("alloc2")||50);return `<div class="scroll"><table><tr><th></th><th>Actor or group</th></tr>${["Who decides","Who bears the cost","Who can challenge"].map((q,r)=>`<tr><th>${q}</th><td>${tx("map"+r,q)}</td></tr>`).join("")}</table></div>
  <label class="f">My position${sel("actorA",ACT,"My position")}</label>
  <label class="f">Allocation: <output id="al">${a}% farmer-managed, ${100-a}% commercial</output><input type="range" min="0" max="100" step="5" value="${a}" data-k="alloc" data-out="al"></label>${ta("arg1","My argument")}
  <label class="f">Now argue from another position${sel("actorB",ACT.filter(x=>x!==val("actorA")),"Second position")}</label>
  <label class="f">Revised allocation: <output id="al2">${b}% farmer-managed, ${100-b}% commercial</output><input type="range" min="0" max="100" step="5" value="${b}" data-k="alloc2" data-out="al2"></label>${ta("arg2","What changed, and why")}`}
 const picks=BUD.map((b,k)=>val("b6"+k)?k:-1).filter(k=>k>=0),cost=picks.reduce((s,k)=>s+BUD[k][1],0);
 return `<p><strong>Stated budget: EUR 100,000</strong> <span class="muted">(example figures)</span></p><div class="checks">${BUD.map((b,k)=>`<label><input type="checkbox" data-k="b6${k}" data-re="1"${val("b6"+k)?" checked":""}> ${b[0]}: EUR ${b[1].toLocaleString("en-GB")}</label>`).join("")}</div>
 <div class="meter"><i style="width:${Math.min(100,cost/1000)}%;${cost>100000?"background:#a4300f":""}"></i></div>
 <p role="status">${picks.length} selected, EUR ${cost.toLocaleString("en-GB")} of 100,000. ${picks.length>2?"<strong>Select no more than two.</strong>":cost>100000?"<strong>This is over budget. Remove one.</strong>":""}</p>
 ${ta("defer","What I defer, and why")}${ta("partners","Partners")}${ta("risks","Risks")}${ta("step","First implementation step")}`}

function post(p,k,reply){const me=p.who===S.user?.name;return `<div class="post${reply?" reply":""}">${av(p.who)}<div><strong>${esc(p.who)}</strong>${me?' <span class="tag">You</span>':""}<p>${esc(p.text)}</p>
 <div class="acts"><button class="link" data-a="like" data-v="${k}|${p.id}" aria-pressed="${!!p.liked}">${p.liked?"Liked":"Like"}${p.likes?` (${p.likes})`:""}</button>${reply?"":`<button class="link" data-a="reply" data-v="${k}|${p.id}">Reply</button>`}</div>
 ${(p.replies||[]).map(r=>post(r,k,1)).join("")}${replyTo===p.id?`<div class="replybox"><textarea id="rep-${p.id}" aria-label="Your reply"></textarea><button class="btn small" data-a="sendreply" data-v="${k}|${p.id}">Post reply</button></div>`:""}</div></div>`}
function thread(k){return ((S.posts[k]||[]).map(p=>post(p,k)).join("")||`<p class="muted">No posts yet. Start the discussion.</p>`)+`<label class="f">Add a comment<textarea id="new-${k}"></textarea></label><button class="btn small" data-a="post" data-v="${k}" style="margin-top:8px">Post comment</button>`}

function community(){
 const tabs=`<div class="tabs" role="group" aria-label="Space">${[["cafe","Network Café"],["open","Open space"],["cohort","Cohort"]].map(([k,l])=>`<button data-a="space" data-v="${k}" aria-pressed="${space===k}">${l}</button>`).join("")}</div>`;
 const body=space==="cohort"?`<div class="cohort">${PEOPLE.slice(0,16).map(p=>`<div class="person">${av(p.n)}<div><strong>${p.n}</strong><span>${p.g}<br>${p.c}</span></div></div>`).join("")}</div><p class="muted">Sample of 16 of 28 participants. In the real course, participants choose what their profile shows.</p>`:`<div class="panel">${thread(space)}</div>`;
 return page("Community","Meet the cohort and talk between sessions")+tabs+body}

function page(t,sub){return `<div class="page"><h1>${t}</h1>${sub?`<p>${sub}</p>`:""}</div>`}

function review(){return page("Peer review","Review a draft plan against the four common criteria")+`
 <div class="cols"><section class="panel"><div class="row">${av("Halima Bello")}<h3 style="margin:0">Draft plan from Halima Bello</h3></div>
 <p style="margin-top:12px"><strong>Decision:</strong> how to improve access to quality legume seed in one district.</p><p><strong>Chosen intervention:</strong> support farmer groups to produce and market seed.</p><p><strong>Deferred:</strong> a district testing laboratory, because of cost.</p><p><strong>Partners:</strong> farmer organisation, extension service, seed regulator.</p><p><strong>Risk:</strong> weak demand in the first season. <strong>First step:</strong> a demand assessment.</p>
 <h3>Feedback you received</h3><div class="post">${av("Daniel Mekonnen")}<div><strong>Daniel Mekonnen</strong><p>Strong on trade-offs. Say more about how farmers will know which groups sell quality seed.</p></div></div></section>
 <aside class="panel"><h3>Your review</h3>${CRIT.map((c,k)=>`<label class="f">${c}${sel("r"+k,["1 – needs work","2 – partly there","3 – convincing","4 – strong"],c,"Rate…")}</label>`).join("")}${ta("rc","One strength and one suggestion")}
 <div class="row" style="margin-top:12px"><button class="btn" data-a="sendreview">Submit review</button>${S.reviewed?'<span class="tag s">Submitted</span>':""}</div></aside></div>`}

function progress(){
 const t=total(),me=S.user?.name||"You";
 const board=[["Amina Yusuf",145],["Tesfaye Alemu",110],[me,S.pts],["Farhana Akter",90],["Grace Namata",50],["Chinedu Okafor",35]].filter(b=>S.board||b[0]!==me).sort((a,b)=>b[1]-a[1]);
 return `<div class="noprint">${page("My progress")}<div class="panel stats"><div><b>${t}%</b>course completed</div><div><b>${S.pts}</b>points</div><div><b>${Object.keys(S.sub).length} of 7</b>assignments submitted</div><div><b>${Object.keys(S.badges).length} of ${BADGES.length}</b>badges</div></div>
 <h2>Badges</h2><div class="badges">${BADGES.map(b=>`<div class="badge${S.badges[b.id]?" got":""}">${svg(ICON[b.i])}<strong>${b.n}</strong><span>${b.d}</span></div>`).join("")}</div>
 <div class="cols" style="margin-top:22px"><section class="panel"><h3>By module</h3>${M.map((m,i)=>`<div>${i?i+". ":""}${m.t} <span class="muted">${prog(i).pct}%</span><div class="meter"><i style="width:${prog(i).pct}%"></i></div></div>`).join("")}</section>
 <aside class="panel"><h3>Leaderboard</h3><table>${board.map((b,i)=>`<tr${b[0]===me?' class="me"':""}><td>${i+1}</td><td>${esc(b[0])}</td><td>${b[1]}</td></tr>`).join("")}</table>
 <label class="checks" style="margin-top:10px"><label><input type="checkbox" data-a="board"${S.board?" checked":""}> Show me on the leaderboard</label></label>
 <p class="muted">Points: core unit 10, Dig Deep 5, correct quiz answer 5, assignment 20, review 15, comment 5.</p></aside></div>
 <h2>Course feedback</h2><div class="panel">${["Workload","Usefulness of the assignments"].map((q,k)=>`<label class="f">${q}${sel("ev"+k,k?["Not useful","Partly useful","Very useful"]:["Too light","About right","Too heavy"],q)}</label>`).join("")}${ta("ev2","Where did you need more depth?")}<button class="btn small" data-a="feedback" style="margin-top:8px">Send feedback</button></div>
 <h2>Certificate</h2><p>${t===100?"All modules are complete.":"Unlocks when every module is complete. This is a preview of the layout."}</p></div>
 <div class="cert"><img src="assets/img/seednl-logo.png" alt="SeedNL"><img src="assets/img/wur-logo.png" alt="Wageningen University &amp; Research"><h2>Certificate of participation</h2><p id="cn"><strong>${esc(S.user?.name||"Participant name")}</strong></p><p>Guiding Seed Sector Transformation</p><div class="stamp">SAMPLE – not a certificate</div></div>
 <p class="noprint" style="margin-top:12px"><button class="btn alt" data-a="print">Print preview</button></p>`}

function schedule(){
 const W=weeks(),day=S.dec.day,time=S.dec.time;
 const rows=W.map(w=>{const sd=day?w.start+OFF[day]*DAY:null,h=sd&&HOLIDAYS[iso(sd)];
  const wk=[0,1,2,3,4].map(d=>HOLIDAYS[iso(w.start+d*DAY)]).filter(Boolean);
  return `<div class="wk"><div class="when"><strong>${w.k?"Week "+w.k:"Onboarding"}</strong><span>${fmt(w.start,{day:"numeric",month:"short"})} – ${fmt(w.start+4*DAY,{day:"numeric",month:"short"})}</span></div>
  <div class="what">${w.mods.map(m=>`<a href="#/module/${m}">${m?"Module "+m+": ":""}${M[m].t}</a>`).join("")}<p class="muted">${M[w.mods[w.mods.length-1]].live}</p>${wk.length?`<p class="hol">Holidays this week: ${[...new Set(wk)].join("; ")}</p>`:""}</div>
  <div class="live">${sd?`<strong>${fmt(sd,{weekday:"short",day:"numeric",month:"short"})}</strong><span>${time} Amsterdam${h?`<br><em class="warn">Clashes with ${h}</em>`:""}</span>`:'<span class="muted">Live session time not decided</span>'}</div></div>`}).join("");
 return page("Schedule","Example dates, assuming the onboarding week starts on Monday 19 April 2027")+
 `<p class="muted">${S.dec.combine?"The weeks follow the module combination chosen in the decision room.":"Until the decision room settles which modules share a week, six weeks are shown."} ${day?"":"Live session times appear once a day and time are chosen."}</p>
 <div class="panel sched">${rows}</div>
 <p class="muted">Eid al-Adha is expected around 16 May 2027; the exact date depends on moon sighting, and several partner countries give more than one day off.</p>`}

function libItems(){return M.flatMap((m,i)=>m.u.map((u,j)=>{const t=u[2]==="Hub"?"Knowledge Hub":/video|lecture|webinar|tours|visits/i.test(u[0])?"Video":/case/i.test(u[0])?"Case":/template|criteria|guidelines|guide/i.test(u[0])?"Tool or template":"Reading";return{id:i+"-"+j,i,u,t}}))}
function library(){
 const all=libItems(),q=libf.q.toLowerCase();
 const list=all.filter(x=>(libf.m==="all"||+libf.m===x.i)&&(libf.l==="all"||x.u[1]===libf.l)&&(libf.t==="all"||x.t===libf.t)&&(!q||x.u[0].toLowerCase().includes(q))&&(!F.offline||S.savedRes[x.id]||S.saved[x.i]));
 const types=["Knowledge Hub","Reading","Video","Case","Tool or template"];
 return page("Library","All readings, videos, cases and tools in one place")+`<div class="panel filters">
 <label class="f">Search<input type="text" id="libq" value="${esc(libf.q)}" placeholder="Title contains…"></label>
 <label class="f">Module<select data-lib="m"><option value="all">All modules</option>${M.map((m,i)=>`<option value="${i}"${libf.m==String(i)?" selected":""}>${i?"Module "+i:"Onboarding"}</option>`).join("")}</select></label>
 <label class="f">Layer<select data-lib="l"><option value="all">Core and Dig Deep</option><option value="c"${libf.l==="c"?" selected":""}>Core</option><option value="d"${libf.l==="d"?" selected":""}>Dig Deep</option></select></label>
 <label class="f">Type<select data-lib="t"><option value="all">All types</option>${types.map(t=>`<option${libf.t===t?" selected":""}>${t}</option>`).join("")}</select></label></div>
 <p class="muted" role="status">${list.length} items${F.offline?" saved on this device":""}</p>
 <div class="panel lib">${list.map(x=>`<div class="item"><span class="tag ${x.t==="Knowledge Hub"?"hub":""}">${x.t}</span><a href="#/module/${x.i}/${x.id.split("-")[1]}">${x.u[0]}</a><span class="muted">${x.i?"Module "+x.i:"Onboarding"}, ${x.u[1]==="c"?"Core":"Dig Deep"}</span>${S.savedRes[x.id]?'<span class="tag">Saved</span>':`<button class="btn alt small" data-a="saveres" data-v="${x.id}">Save</button>`}</div>`).join("")||'<p>Nothing matches. Clear a filter.</p>'}</div>`}

function search(q){
 const s=q.toLowerCase(),hits=[];
 libItems().forEach(x=>{const txt=(LESSON[x.id]||"").replace(/<[^>]+>/g,"");if(x.u[0].toLowerCase().includes(s)||txt.toLowerCase().includes(s))hits.push([`#/module/${x.i}/${x.id.split("-")[1]}`,x.u[0],`${x.i?"Module "+x.i:"Onboarding"} · ${x.t}`])});
 DECISIONS.forEach(d=>{if((d.q+d.why).toLowerCase().includes(s))hits.push([`#/decisions/${d.id}`,d.q,"Decision room"])});
 FUNCS.forEach(f=>{if((f[1]+f[2]).toLowerCase().includes(s))hits.push(["#/module/2",f[1],"Sector function, Module 2"])});
 return page(`Search results for “${esc(q)}”`)+`<div class="panel lib">${hits.map(h=>`<div class="item"><a href="${h[0]}">${esc(h[1])}</a><span class="muted">${h[2]}</span></div>`).join("")||"<p>No results. Try another word, such as seed bank, finance or regulation.</p>"}</div>`}

function facilitator(){
 const behind=PEOPLE.filter(p=>p.d>=7);
 let body="";
 if(ftab==="people"||ftab==="nudge"){const list=ftab==="nudge"?behind:PEOPLE;body=`${ftab==="nudge"?`<div class="row" style="margin-bottom:10px"><button class="btn small" data-a="remindall">Send reminder to all ${behind.length}</button><span class="muted">Reminders go by email and WhatsApp in the real course.</span></div>`:""}<div class="panel scroll"><table><tr><th>Participant</th><th>Country</th><th>Group</th><th>Completed</th><th>Assignments</th><th>Last active</th>${ftab==="nudge"?"<th></th>":""}</tr>${list.map(p=>`<tr><td><span class="row" style="flex-wrap:nowrap">${av(p.n)}${p.n}</span></td><td>${p.c}</td><td>${p.g}</td><td><span class="meter sm"><i style="width:${p.p}%"></i></span>${p.p}%</td><td>${p.a} of 7</td><td>${p.d?p.d+(p.d===1?" day ago":" days ago"):"Today"}</td>${ftab==="nudge"?`<td>${S.reminded[p.n]?'<span class="tag s">Reminded</span>':`<button class="btn alt small" data-a="remind" data-v="${esc(p.n)}">Remind</button>`}</td>`:""}</tr>`).join("")}</table></div>`}
 if(ftab==="kit"){body=`<div class="panel"><p class="muted">Suggested flow for a two-hour session (draft, to be agreed with the learning designer).</p>${sel("kitm",M.slice(1).map((m,i)=>"Module "+(i+1)+": "+m.t),"Module","Choose a module")}
  <ol class="flow">${[["10 min","Check-in and recap of the week"],["25 min","Input: "+(val("kitm")?M[+val("kitm").split(":")[0].slice(7)].live:"focus question of the module")],["45 min","Breakout groups of four to five, each with one participant’s case"],["25 min","Plenary: what did the groups find?"],["15 min","Link to the assignment and each person’s programme decision"]].map(r=>`<li><strong>${r[0]}</strong> ${esc(r[1])}</li>`).join("")}</ol></div>`}
 if(ftab==="content")body=`<p class="muted">Unit list condensed from the content curation. Statuses are provisional, to be checked against the archive.</p><div class="panel scroll"><table><tr><th>Module</th><th>Unit</th><th>Layer</th><th>Status</th><th>Source</th></tr>${M.map((m,i)=>m.u.map(u=>`<tr><td>${i||"Onb."}</td><td>${u[0]}</td><td>${u[1]==="c"?"Core":"Dig Deep"}</td><td><span class="tag st-${u[2]}">${u[2]}</span></td><td>${u[3]}</td></tr>`).join("")).join("")}</table></div>`;
 if(ftab==="ann")body=`<div class="panel">${ta("anndraft","Announcement to the cohort")}<button class="btn" data-a="announce" style="margin-top:10px">Publish announcement</button><p class="muted" style="margin-top:10px">Shown now: ${esc(S.ann)}</p></div>`;
 return page("Facilitator dashboard","Follow the cohort and prepare live sessions")+`<div class="panel stats"><div><b>${PEOPLE.length}</b>participants</div><div><b>${Math.round(PEOPLE.reduce((a,p)=>a+p.p,0)/PEOPLE.length)}%</b>average completion</div><div><b>${behind.length}</b>inactive for a week or more</div><div><b>${GROUPS.map(g=>PEOPLE.filter(p=>p.g===g).length).join(" / ")}</b>by group</div></div>
 <div class="row" style="justify-content:space-between"><div class="tabs" role="group" aria-label="Dashboard">${[["people","All participants"],["nudge","Needs follow-up"],["kit","Live session kit"],["content","Content status"],["ann","Announcements"]].map(([k,l])=>`<button data-a="ftab" data-v="${k}" aria-pressed="${ftab===k}">${l}</button>`).join("")}</div><button class="btn alt small" data-a="csv">Export participant data (CSV)</button></div>${body}`}

/* ---------- decision room ---------- */
function decisions(){
 const done=DECISIONS.filter(dstat).length,pct=Math.round(done/DECISIONS.length*100),now=Date.now();
 const ms=MILESTONES.map((m,k)=>{const t=Date.parse(m[0]),nx=MILESTONES[k+1]?Date.parse(MILESTONES[k+1][0]):Infinity;return `<li class="${now>=nx?"past":now>=t?"now":""}"><strong>${m[1]}</strong><span>${m[2]}</span>${now>=t&&now<nx?'<em>We are here</em>':""}</li>`}).join("");
 return `<div class="page dr"><div><h1>Decision room</h1><p>${DECISIONS.length} choices that set up the 2027 edition. Pick an option, add a note and download the summary for the course team.</p></div>
 <div class="ring" style="--p:${pct}"><b>${done}/${DECISIONS.length}</b><span>decided</span></div></div>
 <ol class="miles">${ms}</ol>
 <div class="cols"><section>${DECISIONS.map(dcard).join("")}
 <div class="panel"><h3>New content the course still needs</h3><p class="muted">From the content curation summary. Decisions on Module 5 and onboarding affect who develops these.</p><table>${NEWDEV.map(r=>`<tr><th>${r[0]}</th><td>${r[1]}</td></tr>`).join("")}</table></div></section>
 <aside class="sticky"><div class="panel"><h3>Summary</h3><ul class="dlist">${DECISIONS.map(d=>`<li class="${dstat(d)?"ok":""}"><a href="#/decisions/${d.id}">${d.q}</a><span>${dstat(d)?esc(answer(d)):"Open, needed by "+d.by}</span></li>`).join("")}</ul>
 <label class="f">Agreed by${tx("signoff","Agreed by","Name and organisation")}</label>
 <div class="col-btns"><button class="btn" data-a="dlmd">Download summary</button><button class="btn alt small" data-a="copymd">Copy summary</button><a class="btn alt small" id="mailto" href="${mailto()}">Email summary</a></div>
 <p class="muted">Choices are kept in this browser only. Share the downloaded summary with the course team.</p></div></aside></div>`}

function answer(d){
 if(d.planner)return S.dec.day?`${{Tue:"Tuesday",Wed:"Wednesday",Thu:"Thursday"}[S.dec.day]} ${S.dec.time} Amsterdam time`:"";
 if(d.multi)return d.multi.filter((_,k)=>S.dec["roles"+k]).join("; ");
 const o=(d.opts||[]).find(o=>o[0]===S.dec[d.id]);return o?o[1]:"";}
function dcard(d){
 const st=dstat(d);let body="";
 if(d.opts)body=`<div class="opts" role="radiogroup" aria-label="${esc(d.q)}">${d.opts.map(o=>`<button class="opt-card${S.dec[d.id]===o[0]?" on":""}" role="radio" aria-checked="${S.dec[d.id]===o[0]}" data-a="decide" data-v="${d.id}|${o[0]}">${o[3]?'<span class="rec">Course team suggests</span>':""}<strong>${o[1]}</strong><span>${o[2]}</span></button>`).join("")}</div>`;
 if(d.multi)body=`<div class="checks two">${d.multi.map((m,k)=>`<label><input type="checkbox" data-a="role" data-v="${k}"${S.dec["roles"+k]?" checked":""}> ${m}</label>`).join("")}</div>`;
 if(d.planner)body=planner();
 if(d.field)body+=`<label class="f">${d.field[1]}${tx(d.field[0],d.field[1])}</label>`;
 if(d.id==="platform")body+=`<div class="scroll"><table class="cmp"><tr><th></th><th>Curatr</th><th>TalentLMS</th><th>Teachfloor</th><th>MoodleCloud</th></tr>
 ${[["Two-year cost (indicative)","Not public","€2,500–4,900","From €1,900","€300–500"],["Discussion and peer exchange","Yes","Yes","Yes","Yes"],["Peer review built in","Check","Check","Yes","With activities"],["Offline use","Check","App, compatible content","Check","Moodle app"],["Used before by WUR","NFP Food Systems e-course","2022 courses","No","No"]].map(r=>`<tr><th>${r[0]}</th>${r.slice(1).map(c=>`<td>${c}</td>`).join("")}</tr>`).join("")}</table></div><p class="muted">${d.note} “Check” means not verified yet.</p>`;
 return `<article class="panel dcard${st?" done":""}" id="d-${d.id}"><div class="dhead"><span class="chip">${st?"Decided":"Open"}</span><span class="muted">Needed by ${d.by}</span><button class="link" data-a="copylink" data-v="${d.id}">Copy link</button></div>
 <h3>${d.q}</h3><p>${d.why}</p><p class="muted"><strong>Unblocks:</strong> ${d.unblocks}</p>${body}
 ${ta("dn-"+d.id,"Note or condition (optional)")}${st&&S.decAt[d.id]?`<p class="muted">Last changed ${new Date(S.decAt[d.id]).toLocaleString("en-GB",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})}</p>`:""}</article>`}

function planner(){
 const day=val("pday")||S.dec.day||"Wed",time=val("ptime")||S.dec.time||"10:00",ev=slotEval(day,time),good=ev.filter(e=>e.ok).length;
 const times=Array.from({length:19},(_,k)=>`${String(7+Math.floor(k/2)).padStart(2,"0")}:${k%2?"30":"00"}`);
 return `<div class="planner"><div class="row"><label class="f" style="margin:0">Day<select data-dec="day">${["Tue","Wed","Thu"].map(d=>`<option value="${d}"${day===d?" selected":""}>${{Tue:"Tuesday",Wed:"Wednesday",Thu:"Thursday"}[d]}</option>`).join("")}</select></label>
 <label class="f" style="margin:0">Start, Amsterdam time<select data-dec="time">${times.map(t=>`<option${time===t?" selected":""}>${t}</option>`).join("")}</select></label>
 <button class="btn alt small" data-a="bestslot">Suggest the best time</button></div>
 <p class="fit"><strong>${good} of ${ZONES.length}</strong> locations fall within 08:00–18:30 local time for a two-hour session.</p>
 <div class="zones">${ev.map(e=>`<div class="${e.ok?"ok":"bad"}"><strong>${e.city}</strong><span>${e.a}–${e.b}</span></div>`).join("")}</div>
 <div class="row" style="margin-top:12px"><button class="btn small" data-a="setslot" data-v="${day}|${time}">${S.dec.day===day&&S.dec.time===time?"Chosen ✓":"Choose this slot"}</button><span class="muted">Example date: the first session of Week 1. Times come from your browser’s time-zone data.</span></div></div>`}

function summaryMd(){
 const L=[`# ISSD course: decisions for the 2027 edition`,``,`Prepared in the course platform mockup on ${new Date().toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"})}.`,val("signoff")?`Agreed by: ${val("signoff")}`:`Agreed by: (not filled in)`,``];
 DECISIONS.forEach(d=>{L.push(`## ${d.q}`,`- Decision: ${dstat(d)?answer(d):"Open (needed by "+d.by+")"}`);if(d.field&&val(d.field[0]))L.push(`- ${d.field[1]}: ${val(d.field[0])}`);if(val("dn-"+d.id))L.push(`- Note: ${val("dn-"+d.id)}`);L.push(``)});
 L.push(`Costs are indicative list prices excluding VAT, from WSER desk research on 3 December 2026.`);return L.join("\n")}
function mailto(){return "mailto:?subject="+encodeURIComponent("ISSD course: decisions for the 2027 edition")+"&body="+encodeURIComponent(summaryMd())}

/* ---------- shell ---------- */
function navItems(){
 const r=role(),A=[["home","Home"],["schedule","Schedule"],["library","Library"],["community","Community"]];
 if(r==="participant")return [...A,["review","Peer review"],["progress","My progress"]];
 if(r==="facilitator")return [["home","Home"],["facilitator","Facilitator"],["schedule","Schedule"],["library","Library"],["community","Community"],["review","Peer review"]];
 return [["decisions","Decision room"],["home","Course preview"],["schedule","Schedule"],["library","Library"],["community","Community"],["facilitator","Facilitator view"]];
}
function shell(view){
 const signed=!!S.user;
 document.querySelector("header").classList.toggle("bare",!signed);
 $("#nav").innerHTML=signed?navItems().map(([k,l])=>`<a href="#/${k}"${view===k||(view==="module"&&k==="home")?' aria-current="page"':""}>${l}</a>`).join(""):"";
 $("#meb").innerHTML=signed?av(S.user.name):"";$("#meb").hidden=!signed;$("#bellb").hidden=!signed;$("#search").hidden=!signed;
 $("#dot").hidden=S.notifRead>=NOTES.length;
 document.body.classList.toggle("low",F.low);
}
function render(){
 const parts=location.hash.replace(/^#\/?/,"").split("/").map(decodeURIComponent);let v=parts[0]||(S.user?(role()==="seednl"?"decisions":"home"):"signin");
 if(!S.user)v="signin";
 if(v==="signin"&&S.user)v="home";
 shell(v);
 const views={signin,home,schedule,library,community,review,progress,facilitator,decisions};
 let html;
 if(v==="module"){const i=Math.min(6,Math.max(0,+parts[1]||0));html=moduleView(i,parts[2]!=null&&parts[2]!==""?+parts[2]:null)}
 else if(v==="search")html=search(parts.slice(1).join("/"));
 else html=(views[v]||home)();
 $("#app").innerHTML=(F.offline?`<div class="notice">You are offline (simulated). Saved modules and library items stay readable; your work would sync when you reconnect.</div>`:"")+html;
 checkBadges();
}
function go(){closePops();const parts=location.hash.split("/");open=parts[1]==="module"&&parts[3]!=null&&parts[3]!==""?(+parts[2])+"-"+(+parts[3]):null;render();
 const target=parts[1]==="decisions"&&parts[2]?document.getElementById("d-"+parts[2]):parts[1]==="module"&&parts[3]?document.getElementById("u"+parts[2]+"-"+parts[3]):null;
 if(target)target.scrollIntoView({block:"start"});else window.scrollTo(0,0);
 $("#app").focus({preventScroll:true});}
window.addEventListener("hashchange",go);

function closePops(){["bell","me"].forEach(k=>{$("#"+k+"p").hidden=true;$("#"+k+"b").setAttribute("aria-expanded","false")})}
document.addEventListener("click",e=>{
 if(!e.target.closest(".pop"))closePops();
 const b=e.target.closest("[data-a]");if(!b||(b.tagName==="INPUT"))return;
 const a=b.dataset.a,v=b.dataset.v;
 const act={
 say:()=>toast(v),
 bell:()=>{const p=$("#bellp"),o=p.hidden;closePops();if(o){p.innerHTML=`<h3>Notifications</h3>${NOTES.map(n=>`<a href="${n[1]}">${n[0]}</a>`).join("")}`;p.hidden=false;b.setAttribute("aria-expanded","true");S.notifRead=NOTES.length;save();$("#dot").hidden=true}},
 me:()=>{const p=$("#mep"),o=p.hidden;closePops();if(o){p.innerHTML=`<h3>${esc(S.user.name)}</h3><p class="muted">Signed in as ${{participant:"participant",facilitator:"facilitator",seednl:"SeedNL team"}[role()]}</p>${["participant","facilitator","seednl"].filter(r=>r!==role()).map(r=>`<button class="link" data-a="switch" data-v="${r}">Switch to ${{participant:"participant",facilitator:"facilitator",seednl:"SeedNL team"}[r]} view</button>`).join("")}<button class="link" data-a="signout">Sign out</button>`;p.hidden=false;b.setAttribute("aria-expanded","true")}},
 switch:()=>{S.user.role=v;save();closePops();location.hash=v==="seednl"?"#/decisions":v==="facilitator"?"#/facilitator":"#/home"},
 signout:()=>{S.user=null;save();closePops();location.hash="#/signin";render()},
 pickrole:()=>{S.f.signrole=v;render()},
 signin:()=>{const n=val("signname").trim();if(!n)return toast("Enter your name to sign in.");const r=val("signrole")||"seednl";S.user={name:n,role:r};save();location.hash=r==="seednl"?"#/decisions":r==="facilitator"?"#/facilitator":"#/home";render()},
 layer:()=>{layer=v},
 open:()=>{open=open===v?null:v},
 space:()=>{space=v},ftab:()=>{ftab=v},
 wheel:()=>{wheel=+v},
 read:()=>{const[i,j]=v.split("-").map(Number),pts=M[i].u[j][1]==="c"?10:5;if(S.read[v]){delete S.read[v];S.pts-=pts}else{S.read[v]=1;S.pts+=pts;toast(`Marked as read. ${pts} points.`)}},
 saveres:()=>{S.savedRes[v]=1;toast("Saved on this device (simulated).")},
 offline:()=>{S.saved[v]=!S.saved[v];toast(S.saved[v]?"Module saved for offline use (simulated).":"Removed from this device (simulated).")},
 quiz:()=>{const i=+v,q=QUIZ[i];if(q.some((_,k)=>val(`q${i}-${k}`)===""))return toast("Answer every question first.");const sc=q.filter((x,k)=>val(`q${i}-${k}`)===String(x[2])).length,prev=S.quiz[i];if(!prev)S.pts+=5*sc;S.quiz[i]={best:Math.max(sc,prev?.best||0),full:(prev?.full)||sc===q.length};quizShow[i]=1;toast(`${sc} of ${q.length} correct.`)},
 retry:()=>{QUIZ[+v].forEach((_,k)=>delete S.f[`q${v}-${k}`]);quizShow[+v]=0},
 submit:()=>{const i=+v,need={0:["intro","decision"],1:["t01","t02","t11","t12"],2:["problem","rel1","rel2"],3:["ia","ib","why3"],4:["bottleneck","fa0","fb0"],5:["map0","arg1","actorB","arg2"],6:["defer","partners","risks","step"]}[i];
  if(need.some(k=>!String(val(k)).trim()))return toast("Fill in the main answers before submitting.");
  if(i===6){const p=BUD.filter((_,k)=>val("b6"+k));if(!p.length||p.length>2||p.reduce((s,x)=>s+x[1],0)>100000)return toast("Select one or two interventions within EUR 100,000.")}
  if(!S.sub[i]){S.sub[i]=1;S.pts+=20}toast("Assignment submitted.")},
 post:()=>{const t=$("#new-"+v),m=t.value.trim();if(!m)return toast("Write a comment first.");(S.posts[v]=S.posts[v]||[]).push(P(S.user.name,m));S.pts+=5;toast("Comment posted.")},
 like:()=>{const[k,id]=v.split("|"),p=Object.values(S.posts).flat().flatMap(x=>[x,...x.replies]).find(x=>x.id===id);if(p){p.liked=!p.liked;p.likes+=p.liked?1:-1}},
 reply:()=>{replyTo=replyTo===v.split("|")[1]?null:v.split("|")[1]},
 sendreply:()=>{const[k,id]=v.split("|"),t=$("#rep-"+id),m=t.value.trim();if(!m)return toast("Write a reply first.");S.posts[k].find(x=>x.id===id).replies.push(P(S.user.name,m));replyTo=null;S.pts+=5;toast("Reply posted.")},
 sendreview:()=>{if(CRIT.some((_,k)=>!val("r"+k))||!val("rc").trim())return toast("Rate all four criteria and add a comment.");if(!S.reviewed){S.reviewed=1;S.pts+=15}toast("Review submitted.")},
 feedback:()=>{if(!val("ev0")||!val("ev1"))return toast("Answer the first two questions.");toast("Feedback sent (simulated).")},
 announce:()=>{const m=val("anndraft").trim();if(!m)return toast("Write the announcement first.");S.ann=m;S.f.anndraft="";toast("Announcement published.")},
 remind:()=>{S.reminded[v]=1;toast(`Reminder sent to ${v} (simulated).`)},
 remindall:()=>{PEOPLE.filter(p=>p.d>=7).forEach(p=>S.reminded[p.n]=1);toast("Reminders sent (simulated).")},
 csv:()=>{const csv="participant,country,group,completed_percent,assignments,days_since_active\n"+PEOPLE.map(p=>[p.n,p.c,p.g,p.p,p.a,p.d].join(",")).join("\n");download("sample_participants.csv",csv,"text/csv");toast("Sample data exported.")},
 decide:()=>{const[id,o]=v.split("|");S.dec[id]=S.dec[id]===o?undefined:o;S.decAt[id]=Date.now();if(S.dec[id])toast("Choice recorded.")},
 setslot:()=>{const[d,t]=v.split("|");S.dec.day=d;S.dec.time=t;S.decAt.slot=Date.now();toast("Live session slot chosen. The schedule now shows it.")},
 bestslot:()=>{const d=val("pday")||S.dec.day||"Wed";let best=null;for(let h=7;h<=16;h++)for(const m of["00","30"]){const t=String(h).padStart(2,"0")+":"+m,g=slotEval(d,t).filter(x=>x.ok).length;if(!best||g>best[1])best=[t,g]}S.f.pday=d;S.f.ptime=best[0];toast(`Best start: ${best[0]} Amsterdam time, suitable for ${best[1]} of ${ZONES.length} locations. Choose it to confirm.`)},
 copylink:()=>{const u=location.href.split("#")[0]+"#/decisions/"+v;copy(u,"Link to this decision copied.")},
 dlmd:()=>{download("ISSD_course_decisions.md",summaryMd(),"text/markdown");toast("Summary downloaded.")},
 copymd:()=>copy(summaryMd(),"Summary copied."),
 print:()=>window.print(),
 reset:()=>{S=START();open=null;F={low:false,offline:false};document.querySelectorAll(".ribbon input").forEach(x=>x.checked=false);location.hash="#/signin";toast("Demo reset.")}};
 if(!act[a])return;
 if(b.tagName==="A"&&a)e.preventDefault();
 const r=act[a]();save();if(!["say","bell","me","copylink","copymd","dlmd","csv","print"].includes(a))render();return r;
});
function download(name,text,type){const u=URL.createObjectURL(new Blob([text],{type})),l=document.createElement("a");l.href=u;l.download=name;document.body.appendChild(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),1000)}
function copy(t,msg){(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>toast(msg),()=>{const x=document.createElement("textarea");x.value=t;document.body.appendChild(x);x.select();try{document.execCommand("copy");toast(msg)}catch(e){toast("Copy is not available in this browser.")}x.remove()})}
document.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.matches("g[data-a]")){e.preventDefault();e.target.dispatchEvent(new MouseEvent("click",{bubbles:true}))}if(e.key==="Escape")closePops()});
document.addEventListener("input",e=>{
 const t=e.target,k=t.dataset.k;
 if(t.id==="libq"){libf.q=t.value;const pos=t.selectionStart;render();const n=$("#libq");n.focus();n.setSelectionRange(pos,pos);return}
 if(!k)return;
 S.f[k]=t.type==="checkbox"?(t.checked?1:""):t.value;save();
 if(t.dataset.out)document.getElementById(t.dataset.out).textContent=`${t.value}% farmer-managed, ${100-t.value}% commercial`;
 if(k==="signoff"||k.startsWith("dn-")||k==="casename"||k==="titlename"){const m=$("#mailto");if(m)m.href=mailto()}
});
document.addEventListener("change",e=>{
 const t=e.target;
 if(t.dataset.a==="flag"){F[t.dataset.v]=t.checked;render();return}
 if(t.dataset.a==="board"){S.board=t.checked;save();render();return}
 if(t.dataset.a==="role"){S.dec["roles"+t.dataset.v]=t.checked?1:0;S.decAt.roles=Date.now();save();render();return}
 if(t.dataset.lib){libf[t.dataset.lib]=t.value;render();return}
 if(t.dataset.dec){S.f[t.dataset.dec==="day"?"pday":"ptime"]=t.value;save();render();const n=document.querySelector(`[data-dec="${t.dataset.dec}"]`);n&&n.focus({preventScroll:true});return}
 if(t.dataset.re||t.dataset.k==="actorA"||t.dataset.k==="kitm"||t.type==="radio"){const k=t.dataset.k;render();const n=document.querySelector(`[data-k="${k}"]${t.type==="radio"?":checked":""}`);n&&n.focus({preventScroll:true})}
});
$("#search").addEventListener("submit",e=>{e.preventDefault();const q=$("#q").value.trim();if(q)location.hash="#/search/"+encodeURIComponent(q)});
go();
