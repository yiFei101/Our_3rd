/* ============================================================
   CONFIG  —  EDIT EVERYTHING IN HERE  💌
   ============================================================ */
const CONFIG = {
  yourName:    "You",
  partnerName: "Me",
  petName:     "my love",

  // The day you became "us"
  startDate: { year: 2023, month: 6, day: 7 },

  // Countdown target: your next anniversary, a trip, anything.
  // type "anniversary" auto-counts to the next yearly anniversary.
  // type "date" counts to the exact date below.
  nextCountdown: {
    type: "anniversary",                 // "anniversary" or "date"
    label: "Until our next anniversary",
    date: { year: 2026, month: 8, day: 1 } // used only when type:"date"
  },

  // Relationship timeline — each milestone shows a photo from the photos/ folder.
  // Click any photo on the page to view it full-size. Edit dates/titles/text freely.
  timeline: [
    { date: "2022",  title: "The day we met",     text: "Akalain mo ung nasa likod lang pala kita. kung saan saan pa ako nakatingin.", photo: "photos/then.jpg" },
    { date: "2023",  title: "Our first date",     text: "Nahihiya pako dito pero akalain mo un, nakayakap na ako sayo",                photo: "photos/first.jpg" },
    { date: "2023",  title: "Our first trip",     text: "Unang Staycation na nagkakatakutan pa kasi may multo.",                              photo: "photos/first-trip.jpg" },
    { date: "2025",  title: "We made it",         text: "Imagine this, makakagraduate pala tayo tapos tayo padin hanggang ngayon",                                 photo: "photos/grad.jpg" },
    { date: "Today", title: "Still choosing you", text: "And I'd choose you again in every lifetime.",                                   photo: "photos/choose.jpg" },
  ],

  // Then vs Now comparison slider — two photos in the photos/ folder (lowercase!)
  thenNow: { then: "photos/then.jpg", now: "photos/rn.jpg", thenLabel: "Then", nowLabel: "Now" },

  // Reasons I love you (revealed one at a time)
  reasons: [
    "The way you laugh sa mga joke ko at sa mga sinasabi ko na uy kamuka ni ano to",
    "Mahal kita dahil naaalala mo kahit ang pinakamaliit na detalye tungkol sa akin.",
    "Mahal kita dahil nagiging masaya at espesyal ang kahit simpleng araw kapag kasama kita.",
    "Mahal kita dahil palagi kang naniniwala sa akin kahit sa mga panahong nahihirapan akong maniwala sa sarili ko.",
    "Mahal kita dahil ikaw ang unang taong gusto kong kausapin kapag may masaya o malungkot na nangyayari sa buhay ko.",
    "Mahal kita dahil tinanggap mo ako kasama ang mga kahinaan, pagkakamali, at lahat ng hindi perpekto sa akin.",
    "Mahal kita dahil sa simpleng presensya mo, gumagaan ang mga problemang pasan ko",
    "Mahal kita dahil natututo akong maging mas mabuting tao dahil sa'yo.",
    "Mahal kita dahil ikaw ang nagbibigay kulay sa mga araw na parang ordinaryo lang",
    "Mahal kita dahil kahit ilang beses tayong mag-away, pinipili pa rin nating ayusin at ipaglaban ang isa't isa.",
    "Mahal kita dahil ikaw ang naging tahanan ko sa mundong minsan ay napakagulo.",
    "Mahal kita dahil lagi mong pinaparamdam na mahalaga ako at may halaga ako.",
    "Mahal kita dahil sa bawat pangarap ko, ikaw ang gusto kong makasama sa pagtupad nito.",
    "Mahal kita dahil sa likod ng matitigas nating salita minsan, alam kong mahal pa rin natin ang isa't isa.",
    "Mahal kita dahil mas masaya, mas makulay, at mas maganda ang buhay ko simula nang dumating ka.",
    "Mahal kita dahil ikaw ang pahinga ko pagkatapos ng mahaba at nakakapagod na araw",
    "Mahal kita dahil kahit hindi tayo perpekto, perpekto ka para sa puso ko.",
    "At higit sa lahat, mahal kita dahil ikaw ay ikaw—at walang araw na pagsisisihan kong minahal kita.",
  ],

  // Scratch-card hidden message / inside joke
  scratchMessage: "Sayo lang Titigas to!!",

  // Quiz — set the index (0-based) of the correct answer
  quiz: [
    { q: "Saan tayo unang nagkita?", options: ["Sa Quantum","Sa Rooms","Sa google meet"], answer: 2 },
    { q: "Saan una mokong hinug?", options: ["Sa Room","Sa Divisoria","Sa Quantum"], answer: 2 },
    { q: "Ano ung binigay ko sayo nung birthday mo nung walang wala ako?", options: ["BBQ","Lumpiang Toge","Hamburher"], answer: 1 },
  ],

  // Spin-the-wheel options (date ideas / little promises)
  wheelOptions: [
  "Samgyup date, libre ko",
  "Milktea tayo, treat ko",
  "Street food date sa gabi",
  "Sunset tambay sa park",
  "Movie marathon sa bahay",
  "Late-night call hanggang makatulog",
  "Coffee date, ikaw bahala sa kwento",
  "Jollibee date natin",
  "Arcade date at mag-ipon ng tickets",
  "Food trip sa favorite nating lugar",
  "Maglakad-lakad habang nagkukwentuhan",
  "Picture tayo ng maraming couple photos",
  "Ice cream date",
  "Random gift from me",
  "Breakfast date sa umaga",
  "Beach date soon",
  "Karaoke night kasama ako",
  ],

  // Map of where you met / your special place
  map: {
    lat: 14.5919, lng: 120.9815,   // Universidad de Manila, Ermita
    label: "Universidad de Manila — where our story started.",
    zoom: 16
  },

  // Love letter (typewriter). Paragraphs separated by blank lines.
  letterTo: "Hi Love,",
  letterParagraphs: [
    "Alam mo, love, ang dami na nating pinagdaanan. Pero as you can see, we are still here. Kahit na ilang beses mo na akong inayawan at ilang beses na tayong nag-away, look at us—we are still strong after everything na nangyari.",
    "Gusto ko magpasalamat, love, kasi kahit ilang beses pa tayong nag-aaway, nandiyan ka pa rin. Kahit sa chat sobrang harsh mo at sobrang sakit mong magsalita, still, I always love you. Tandaan mo 'yan.",
    "Marami man tayong hindi pagkakaintindihan minsan, hindi pa rin nagbabago ang nararamdaman ko para sa'yo. Sa bawat problema at pagsubok na dumaan sa atin, mas lalo kong nare-realize kung gaano ka kahalaga sa buhay ko.",
    "Salamat sa lahat ng effort mo, sa pag-intindi sa akin kapag mahirap akong intindihin, at sa pananatili kahit hindi laging madali ang sitwasyon natin. Hindi man tayo perpekto, naniniwala ako na kaya nating ayusin ang lahat basta magkasama tayo.",
    "Alam kong hindi ako palaging naging pinakamahusay na boyfriend para sa'yo. May mga pagkakataon na nagkamali ako, may mga pagkakataon na nasaktan kita, at may mga panahong naging dahilan ako ng pagod at lungkot mo. Pero gusto kong malaman mo na nagsisisi ako sa mga pagkukulang ko at araw-araw kong sinusubukan maging mas mabuting tao para sa'yo at para sa relasyon natin.",
    "Hindi ko man palaging nasasabi, pero sobrang naa-appreciate ko lahat ng maliliit na bagay na ginagawa mo para sa akin. Yung simpleng pag-aalala mo, yung mga messages mo, yung mga pagkakataong pinapatawa mo ako kapag malungkot ako—lahat ng iyon mahalaga sa akin at hindi ko kailanman binabalewala.",
    "Kapag naiisip ko ang future ko, isa ka sa mga unang taong pumapasok sa isip ko. Ikaw yung taong gusto kong makasama sa mga tagumpay ko, sa mga pagkatalo ko, at sa lahat ng bagay na darating pa sa buhay. Gusto kong sabay nating abutin ang mga pangarap natin at gumawa ng mas marami pang masasayang alaala.",
    "Salamat dahil hindi mo ako sinusukuan kahit minsan mahirap akong mahalin. Salamat dahil pinaparamdam mo sa akin na may taong naniniwala sa akin kahit na minsan ako mismo ay nagdududa sa sarili ko. Hindi mo alam kung gaano kalaking bagay iyon para sa akin.",
    "Mahal na mahal kita, love. At kahit anong mangyari, pipiliin pa rin kitang mahalin araw-araw. Sana tandaan mo na ikaw ang isa sa pinakamagandang bagay na nangyari sa buhay ko. Hindi man tayo perpekto at hindi man laging masaya ang lahat, mas pipiliin ko pa rin na harapin ang lahat ng problema kasama ka kaysa mabuhay nang wala ka.",
    "I love you so much, love. Thank you for staying, thank you for loving me, and thank you for being part of my life. Sana marami pa tayong pagsubok na malagpasan, maraming pangarap na maabot, at maraming taon na pagsasamahan. Ikaw pa rin ang pahinga ko, ang tahanan ko, at ang taong gusto kong mahalin habang buhay.",
  ],
  letterSign: "Always yours,",
  signName:   "Me",

  // Final question / reveal at the end
  finalQuestion: "Will you keep being my forever?",
  finalReveal:   "Because I'm planning on loving you for the rest of mine. 💍",

  // Confetti finale — the word spelled out in confetti at the very end (a name or year)
  finaleText: "FOREVER",

  // Certificate of love (downloadable keepsake). Names + date pull from above.
  certificate: { title: "Certificate of Love", line: "officially, hopelessly, forever in love" },

  // Printable QR card — the link this app will live at once you host it online
  qr: { url: "https://example.com/our-anniversary", message: "Scan to relive our story 💌" },

  closingLine: "Here's to us — yesterday, today, and every tomorrow.",

  // Hidden heart easter egg (appears top-left). photo optional.
  secret: { title: "You found it!", text: "I hid a little heart here, just so you'd know I'm always thinking of you.", photo: "photos/secret.jpg" },

  // Optional background music: paste a direct .mp3 link
  musicUrl: "",
};

/* ============================================================
   App logic — no need to edit below.
   ============================================================ */
const $ = id => document.getElementById(id);

// header text
$('introName').textContent = CONFIG.petName;
$('heroNames').innerHTML = CONFIG.yourName + ' <span class="amp">&amp;</span> ' + CONFIG.partnerName;
const startD = new Date(CONFIG.startDate.year, CONFIG.startDate.month-1, CONFIG.startDate.day);
$('heroSince').textContent = 'Since ' + startD.toLocaleDateString(undefined,{month:'long',day:'numeric',year:'numeric'}) + ', and counting…';
$('closingLine').textContent = CONFIG.closingLine;
$('finalQ').textContent = CONFIG.finalQuestion;
$('letterTo').textContent = CONFIG.letterTo;
$('letterSign').innerHTML = CONFIG.letterSign + '<br>' + CONFIG.signName;

// ---- counters ----
function nextTarget(){
  if(CONFIG.nextCountdown.type==='date'){
    const d=CONFIG.nextCountdown.date; return new Date(d.year,d.month-1,d.day);
  }
  const now=new Date();
  const today=new Date(now.getFullYear(), now.getMonth(), now.getDate());
  let t=new Date(now.getFullYear(), CONFIG.startDate.month-1, CONFIG.startDate.day);
  if(t < today) t.setFullYear(now.getFullYear()+1); // only roll forward once the day has fully passed
  return t;
}
const target = nextTarget();
$('nextLabel').textContent = CONFIG.nextCountdown.label;
function tick(){
  const now=new Date();
  let diff=Math.max(0,now-startD);
  const dd=Math.floor(diff/864e5); diff-=dd*864e5;
  const hh=Math.floor(diff/36e5); diff-=hh*36e5;
  const mm=Math.floor(diff/6e4); diff-=mm*6e4;
  const ss=Math.floor(diff/1e3);
  $('d').textContent=dd.toLocaleString(); $('h').textContent=hh; $('m').textContent=mm; $('s').textContent=ss;
  const left=Math.max(0,target-now); const days=Math.ceil(left/864e5);
  $('nextValue').textContent = days<=0 ? "It's today! 🥂" : days + (days===1?' day':' days');
}
setInterval(tick,1000); tick();

// ---- timeline ---- (each milestone has a photo slot; click a photo to view it full-size)
$('timeline').innerHTML = CONFIG.timeline.map((t,i)=>`
  <div class="tl-item">
    <div class="tl-photo-wrap${t.photo?' has-photo':''}">
      <div class="tl-ph"><span>♥</span><small>${t.photo||('photos/timeline'+(i+1)+'.jpg')}</small></div>
      ${t.photo?`<img src="${t.photo}" alt="${t.title}" loading="lazy">`:''}
    </div>
    <div class="tl-content">
      <div class="tl-date">${t.date}</div>
      <div class="tl-title">${t.title}</div>
      <div class="tl-text">${t.text}</div>
    </div>
  </div>`).join('');
// if a photo isn't in the folder yet, drop to the placeholder (no broken image, no zoom)
document.querySelectorAll('.tl-photo-wrap img').forEach(img=>img.addEventListener('error',()=>{
  img.closest('.tl-photo-wrap')?.classList.remove('has-photo'); img.remove();
}));

// click a timeline photo to open it full-size
(function(){
  const lb=document.createElement('div'); lb.id='tlLightbox';
  lb.innerHTML='<button class="lb-close" aria-label="Close">✕</button><img alt="">';
  document.body.appendChild(lb);
  const lbImg=lb.querySelector('img');
  const open=src=>{ lbImg.src=src; lb.classList.add('show'); };
  const close=()=>{ lb.classList.remove('show'); lbImg.src=''; };
  $('timeline').addEventListener('click', e=>{
    const img = e.target.tagName==='IMG' ? e.target : null;
    if(img && img.closest('.tl-photo-wrap.has-photo')) open(img.src);
  });
  lb.addEventListener('click', close);
  addEventListener('keydown', e=>{ if(e.key==='Escape') close(); });
})();

// ---- then vs now ---- (uses photos if present, otherwise pretty placeholders)
(function(){
  const c=$('compare'); const tn=CONFIG.thenNow;
  function initSlider(){
    const handle=c.querySelector('.cmp-handle'); const top=$('cmpTop');
    let drag=false;
    function setPct(x){
      const r=c.getBoundingClientRect();
      let pct=Math.min(100,Math.max(0,(x-r.left)/r.width*100));
      handle.style.left=pct+'%'; top.style.clipPath=`inset(0 ${100-pct}% 0 0)`;
    }
    const down=e=>{drag=true; setPct((e.touches?e.touches[0].clientX:e.clientX));};
    const move=e=>{if(drag) setPct((e.touches?e.touches[0].clientX:e.clientX));};
    const up=()=>drag=false;
    c.addEventListener('mousedown',down); addEventListener('mousemove',move); addEventListener('mouseup',up);
    c.addEventListener('touchstart',down,{passive:true}); addEventListener('touchmove',move,{passive:true}); addEventListener('touchend',up);
  }
  function buildImages(){
    c.insertAdjacentHTML('afterbegin',
      `<img class="bottom" src="${tn.now}" alt=""><img class="top" id="cmpTop" src="${tn.then}" alt="">`);
    initSlider();
  }
  function buildPlaceholders(){
    c.insertAdjacentHTML('afterbegin',
      `<div class="cmp-ph" style="background:linear-gradient(150deg,#34101f,#5a2236)">Now ♥</div>
       <div class="cmp-ph top" id="cmpTop" style="clip-path:inset(0 50% 0 0);background:linear-gradient(150deg,#5a2236,#34101f)">Then ♥</div>`);
    initSlider();
  }
  const test=(url)=>new Promise(res=>{ if(!url) return res(false); const im=new Image(); im.onload=()=>res(true); im.onerror=()=>res(false); im.src=url; });
  Promise.all([test(tn.then), test(tn.now)]).then(([a,b])=> (a&&b)?buildImages():buildPlaceholders());
})();

// ---- reasons ----
(function(){
  let i=0; const card=$('reasonCard'); const meta=$('reasonMeta'); const btn=$('reasonBtn');
  function show(){
    card.classList.add('flip');
    setTimeout(()=>{
      card.textContent='“'+CONFIG.reasons[i]+'”';
      meta.textContent=`Reason ${i+1} of ${CONFIG.reasons.length}`;
      card.classList.remove('flip');
      i++;
      if(i>=CONFIG.reasons.length){ btn.textContent='Start again ↺'; i=0; }
      else btn.textContent='Reveal the next one ♥';
    },380);
  }
  btn.addEventListener('click',()=>{ show(); miniHearts(btn); });
  card.textContent='Tap the button to start ♥'; meta.textContent='';
})();

// ---- scratch card ----
(function(){
  const wrap=$('scratch'); const cv=$('scratchCanvas'); const ctx=cv.getContext('2d');
  $('scratchMsg').textContent=CONFIG.scratchMessage;
  function paint(){
    const r=wrap.getBoundingClientRect(); cv.width=r.width; cv.height=r.height;
    const g=ctx.createLinearGradient(0,0,cv.width,cv.height);
    g.addColorStop(0,'#7a3047'); g.addColorStop(1,'#4a1626');
    ctx.fillStyle=g; ctx.fillRect(0,0,cv.width,cv.height);
    ctx.fillStyle='rgba(227,201,135,.85)'; ctx.font='600 22px Jost, sans-serif';
    ctx.textAlign='center'; ctx.fillText('✦ scratch me ✦', cv.width/2, cv.height/2);
  }
  let ready=false;
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&!ready){paint();ready=true;}}),{threshold:.3});
  io.observe(wrap);
  let scratching=false, cleared=false;
  function scratch(x,y){
    const r=cv.getBoundingClientRect();
    ctx.globalCompositeOperation='destination-out';
    ctx.beginPath(); ctx.arc(x-r.left,y-r.top,26,0,7); ctx.fill();
  }
  function check(){
    const d=ctx.getImageData(0,0,cv.width,cv.height).data; let clear=0;
    for(let i=3;i<d.length;i+=40) if(d[i]===0) clear++;
    if(clear/(d.length/40)>.55 && !cleared){ cleared=true; cv.style.transition='opacity .8s'; cv.style.opacity='0'; burst(); }
  }
  const dn=e=>{scratching=true; const t=e.touches?e.touches[0]:e; scratch(t.clientX,t.clientY);};
  const mv=e=>{if(!scratching)return; const t=e.touches?e.touches[0]:e; scratch(t.clientX,t.clientY);};
  const en=()=>{if(scratching){scratching=false; check();}};
  cv.addEventListener('mousedown',dn); cv.addEventListener('mousemove',mv); addEventListener('mouseup',en);
  cv.addEventListener('touchstart',dn,{passive:true}); cv.addEventListener('touchmove',mv,{passive:true}); cv.addEventListener('touchend',en);
})();

// ---- quiz ----
(function(){
  const box=$('quiz'); let qi=0, score=0;
  function render(){
    if(qi>=CONFIG.quiz.length){
      const msgs=["You really do know us. ♥","My favorite teammate.","Perfect — just like us.","You pass with all my heart."];
      box.innerHTML=`<div class="q-card"><div class="q-result">${score}/${CONFIG.quiz.length} — ${msgs[Math.min(score,msgs.length-1)]}</div>
        <div style="text-align:center;margin-top:18px"><button class="btn btn-yes" id="qAgain">Play again</button></div></div>`;
      $('qAgain').onclick=()=>{qi=0;score=0;render();}; return;
    }
    const q=CONFIG.quiz[qi];
    box.innerHTML=`<div class="q-card"><div class="q-progress">Question ${qi+1} of ${CONFIG.quiz.length}</div>
      <div class="q-text">${q.q}</div>${q.options.map((o,i)=>`<button class="q-opt" data-i="${i}">${o}</button>`).join('')}</div>`;
    box.querySelectorAll('.q-opt').forEach(b=>b.onclick=()=>{
      const i=+b.dataset.i; const opts=box.querySelectorAll('.q-opt');
      opts.forEach(o=>o.disabled=true);
      if(i===q.answer){ b.classList.add('right'); score++; }
      else { b.classList.add('wrong'); opts[q.answer].classList.add('right'); }
      setTimeout(()=>{qi++; render();},950);
    });
  }
  render();
})();

// ---- wheel ----
(function(){
  const cv=$('wheel'); const ctx=cv.getContext('2d'); const opts=CONFIG.wheelOptions;
  const N=opts.length, R=300, cx=300, cy=300;
  const cols=['#a8546a','#cda349','#7a3047','#c8788a','#5a2236','#e3c987'];
  function draw(){
    ctx.clearRect(0,0,600,600);
    for(let i=0;i<N;i++){
      const a0=i/N*2*Math.PI, a1=(i+1)/N*2*Math.PI;
      ctx.beginPath(); ctx.moveTo(cx,cy); ctx.arc(cx,cy,R,a0,a1); ctx.closePath();
      ctx.fillStyle=cols[i%cols.length]; ctx.fill();
      ctx.save(); ctx.translate(cx,cy); ctx.rotate((a0+a1)/2);
      ctx.fillStyle='#fff6e9'; ctx.font='500 19px Jost, sans-serif'; ctx.textAlign='right';
      const label=opts[i].length>22?opts[i].slice(0,21)+'…':opts[i];
      ctx.fillText(label, R-22, 6); ctx.restore();
    }
    ctx.beginPath(); ctx.arc(cx,cy,30,0,7); ctx.fillStyle='#fbf2e6'; ctx.fill();
  }
  draw();
  let spinning=false, rot=0;
  $('spinBtn').onclick=()=>{
    if(spinning) return; spinning=true; $('wheelOut').textContent='';
    const turns=5+Math.random()*3; const extra=Math.random()*2*Math.PI;
    rot += turns*2*Math.PI + extra;
    cv.style.transform=`rotate(${rot}rad)`;
    setTimeout(()=>{
      const norm=(rot)%(2*Math.PI);
      // pointer at top (−90°). Which slice sits under it:
      const pointer=(2*Math.PI - norm + (3*Math.PI/2))%(2*Math.PI);
      const idx=Math.floor(pointer/(2*Math.PI)*N)%N;
      $('wheelOut').textContent='“'+opts[idx]+'”';
      spinning=false; burst();
    },4700);
  };
})();

// ---- map ----
(function(){
  const m=CONFIG.map; const d=0.004;
  const bbox=[m.lng-d, m.lat-d, m.lng+d, m.lat+d].join(',');
  const src=`https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${m.lat},${m.lng}`;
  $('mapWrap').innerHTML=`<iframe loading="lazy" src="${src}"></iframe>`;
  $('mapNote').textContent=m.label;
})();

// ---- letter typewriter (starts when scrolled into view) ----
(function(){
  const el=$('letterBody'); const sign=$('letterSign');
  const full=CONFIG.letterParagraphs.join('\n\n');
  let started=false;
  const io=new IntersectionObserver(es=>es.forEach(e=>{
    if(e.isIntersecting && !started){ started=true; type(); }
  }),{threshold:.4});
  io.observe(el);
  function type(){
    let i=0; el.innerHTML='';
    const caret=document.createElement('span'); caret.className='caret'; caret.innerHTML='&nbsp;';
    el.appendChild(caret);
    const timer=setInterval(()=>{
      i++;
      el.textContent=full.slice(0,i);
      el.appendChild(caret);
      if(i>=full.length){ clearInterval(timer); caret.remove(); sign.style.opacity='1'; }
    }, 28);
  }
})();

// ---- final reveal ----
$('finalBtn').onclick=()=>{
  const box=$('finalReveal'); box.textContent=CONFIG.finalReveal; box.classList.add('show');
  $('finalBtn').style.display='none'; burst();
  setTimeout(()=>{ parts=[]; spellFinale(CONFIG.finaleText); }, 1200);
};

// ---- secret heart easter egg ----
(function(){
  const heart=$('secretHeart'); const modal=$('secretModal');
  $('secretTitle').textContent=CONFIG.secret.title;
  $('secretText').textContent=CONFIG.secret.text;
  if(CONFIG.secret.photo){ const img=$('secretImg'); img.onerror=()=>{ img.style.display='none'; }; img.src=CONFIG.secret.photo; img.style.display='block'; }
  heart.onclick=()=>{ modal.style.display='flex'; burst(); };
  $('secretClose').onclick=()=>modal.style.display='none';
  modal.onclick=e=>{ if(e.target===modal) modal.style.display='none'; };
})();

// ---- ambient: stars + petals ----
(function(){
  const stars=$('stars');
  for(let i=0;i<70;i++){
    const s=document.createElement('div'); s.className='star';
    s.style.left=Math.random()*100+'vw'; s.style.top=Math.random()*100+'vh';
    s.style.animationDuration=(2+Math.random()*4)+'s'; s.style.animationDelay=(Math.random()*4)+'s';
    s.style.transform=`scale(${.5+Math.random()*1.6})`;
    stars.appendChild(s);
  }
})();
const petalLayer=$('petals'); const GLYPHS=['❀','❁','✿','♥','❤'];
function makePetal(){
  const el=document.createElement('div'); el.className='petal';
  el.textContent=GLYPHS[Math.floor(Math.random()*GLYPHS.length)];
  el.style.left=Math.random()*100+'vw'; el.style.fontSize=(10+Math.random()*20)+'px';
  const dur=9+Math.random()*10; el.style.animationDuration=dur+'s';
  el.style.color=Math.random()>.5?'var(--rose)':'var(--gold-soft)';
  petalLayer.appendChild(el); setTimeout(()=>el.remove(),dur*1000+500);
}
let petalTimer=null; function startPetals(){ if(!petalTimer) petalTimer=setInterval(makePetal,650); }

// ---- confetti ----
const canvas=$('confetti'); const ctx=canvas.getContext('2d');
function sizeCanvas(){ canvas.width=innerWidth; canvas.height=innerHeight; }
sizeCanvas(); addEventListener('resize',sizeCanvas);
let parts=[]; let rafOn=false;
const COLORS=['#cda349','#e3c987','#c8788a','#a8546a','#f4d7d1','#ffffff'];
function heart(x,y,s){ctx.beginPath();ctx.moveTo(x,y+s*.3);ctx.bezierCurveTo(x,y,x-s,y,x-s,y+s*.3);ctx.bezierCurveTo(x-s,y+s*.6,x,y+s*.9,x,y+s*1.1);ctx.bezierCurveTo(x,y+s*.9,x+s,y+s*.6,x+s,y+s*.3);ctx.bezierCurveTo(x+s,y,x,y,x,y+s*.3);ctx.fill();}
function burst(){
  for(let i=0;i<150;i++) parts.push({x:innerWidth/2,y:innerHeight*.4,vx:(Math.random()-.5)*14,vy:(Math.random()-.9)*16,g:.32+Math.random()*.2,size:5+Math.random()*7,rot:Math.random()*6.28,vr:(Math.random()-.5)*.3,color:COLORS[Math.floor(Math.random()*COLORS.length)],life:1,shape:Math.random()>.5?'rect':'heart'});
  if(!rafOn){rafOn=true;requestAnimationFrame(draw);}
}
let finaleActive=false;
function draw(){
  if(finaleActive){ rafOn=false; return; }
  ctx.clearRect(0,0,canvas.width,canvas.height);
  parts.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=p.g;p.vx*=.99;p.rot+=p.vr;p.life-=.006;
    ctx.save();ctx.globalAlpha=Math.max(0,p.life);ctx.translate(p.x,p.y);ctx.rotate(p.rot);ctx.fillStyle=p.color;
    if(p.shape==='rect')ctx.fillRect(-p.size/2,-p.size/2,p.size,p.size*.6);else heart(0,-p.size/2,p.size/2);ctx.restore();});
  parts=parts.filter(p=>p.life>0&&p.y<canvas.height+40);
  if(parts.length)requestAnimationFrame(draw);else rafOn=false;
}
function miniHearts(){ for(let i=0;i<20;i++) parts.push({x:innerWidth/2,y:innerHeight*.5,vx:(Math.random()-.5)*8,vy:(Math.random()-1)*8,g:.25,size:4+Math.random()*5,rot:0,vr:(Math.random()-.5)*.3,color:'#c8788a',life:1,shape:'heart'}); if(!rafOn){rafOn=true;requestAnimationFrame(draw);} }

// confetti that flies in to spell a word (name or year)
function spellFinale(text){
  const off=document.createElement('canvas'); const octx=off.getContext('2d');
  const fs=Math.min(200, Math.max(70, innerWidth*0.16));
  octx.font='700 '+fs+'px "Cormorant Garamond", serif';
  const w=Math.max(10,Math.ceil(octx.measureText(text).width)); const h=Math.ceil(fs*1.3);
  off.width=w; off.height=h;
  octx.font='700 '+fs+'px "Cormorant Garamond", serif'; octx.fillStyle='#fff';
  octx.textBaseline='middle'; octx.textAlign='left'; octx.fillText(text,0,h/2);
  const d=octx.getImageData(0,0,w,h).data; const step=Math.max(4,Math.round(fs/24));
  const ox=(innerWidth-w)/2, oy=innerHeight*0.42-h/2; const targets=[];
  for(let y=0;y<h;y+=step) for(let x=0;x<w;x+=step){ if(d[(y*w+x)*4+3]>128) targets.push({x:ox+x,y:oy+y}); }
  if(!targets.length) return;
  const fp=targets.map(t=>({tx:t.x,ty:t.y,x:Math.random()*innerWidth,y:Math.random()*innerHeight,color:COLORS[Math.floor(Math.random()*COLORS.length)],size:2.5+Math.random()*2}));
  finaleActive=true; parts=[]; let frames=0;
  (function run(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    fp.forEach(p=>{p.x+=(p.tx-p.x)*0.08;p.y+=(p.ty-p.y)*0.08;ctx.fillStyle=p.color;ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,7);ctx.fill();});
    frames++;
    if(frames<280){ requestAnimationFrame(run); }
    else { let a=1; (function fade(){ ctx.clearRect(0,0,canvas.width,canvas.height); ctx.globalAlpha=Math.max(0,a);
      fp.forEach(p=>{ctx.fillStyle=p.color;ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,7);ctx.fill();}); ctx.globalAlpha=1; a-=0.035;
      if(a>0) requestAnimationFrame(fade); else { finaleActive=false; ctx.clearRect(0,0,canvas.width,canvas.height); } })(); }
  })();
}

// ---- certificate of love (canvas + download) ----
(function(){
  const cv=$('certCanvas'), ctx2=cv.getContext('2d'); const W=1200,H=850; cv.width=W; cv.height=H;
  function heartAt(x,y,s){ ctx2.beginPath(); ctx2.moveTo(x,y+s*.3); ctx2.bezierCurveTo(x,y,x-s,y,x-s,y+s*.3); ctx2.bezierCurveTo(x-s,y+s*.6,x,y+s*.9,x,y+s*1.1); ctx2.bezierCurveTo(x,y+s*.9,x+s,y+s*.6,x+s,y+s*.3); ctx2.bezierCurveTo(x+s,y,x,y,x,y+s*.3); ctx2.fill(); }
  function draw(){
    const g=ctx2.createLinearGradient(0,0,W,H); g.addColorStop(0,'#fbf2e6'); g.addColorStop(1,'#f0dcc4');
    ctx2.fillStyle=g; ctx2.fillRect(0,0,W,H);
    ctx2.strokeStyle='#cda349'; ctx2.lineWidth=6; ctx2.strokeRect(40,40,W-80,H-80);
    ctx2.lineWidth=2; ctx2.strokeRect(62,62,W-124,H-124);
    ctx2.textAlign='center';
    ctx2.fillStyle='#a8546a'; ctx2.font='64px "Pinyon Script", cursive'; ctx2.fillText(CONFIG.certificate.title, W/2, 195);
    ctx2.fillStyle='#3a1622'; ctx2.font='italic 34px "Cormorant Garamond", serif'; ctx2.fillText('This certifies that', W/2, 295);
    ctx2.fillStyle='#a8546a'; ctx2.font='600 70px "Cormorant Garamond", serif'; ctx2.fillText(CONFIG.yourName+'  &  '+CONFIG.partnerName, W/2, 395);
    ctx2.fillStyle='#3a1622'; ctx2.font='italic 34px "Cormorant Garamond", serif'; ctx2.fillText('are '+CONFIG.certificate.line, W/2, 465);
    ctx2.fillText('Together since '+startD.toLocaleDateString(undefined,{month:'long',day:'numeric',year:'numeric'}), W/2, 535);
    ctx2.fillStyle='#c8788a'; heartAt(W/2,615,28);
    ctx2.fillStyle='#a8546a'; ctx2.font='46px "Pinyon Script", cursive'; ctx2.fillText('Forever & always', W/2, 735);
  }
  draw(); if(document.fonts&&document.fonts.ready) document.fonts.ready.then(draw);
  $('certDownload').onclick=()=>{ const a=document.createElement('a'); a.download='certificate-of-love.png'; a.href=cv.toDataURL('image/png'); a.click(); };
})();

// ---- printable QR card ----
(function(){
  const q=CONFIG.qr;
  $('qrImg').src='https://api.qrserver.com/v1/create-qr-code/?size=240x240&margin=0&data='+encodeURIComponent(q.url);
  $('pcMsg').textContent=q.message;
  $('printBtn').onclick=()=>window.print();
})();

// ---- scroll reveal ----
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in');}),{threshold:.15});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

// ---- intro ----
const intro=$('intro'), main=$('main'), noBtn=$('noBtn'), yesBtn=$('yesBtn'), musicBtn=$('music');
let audio=null;
function dodge(){
  const dx=(Math.random()-.5)*200, dy=(Math.random()-.5)*90;
  noBtn.style.position='relative'; noBtn.style.transform=`translate(${dx}px,${dy}px)`;
  const lines=['Not yet','Sure?','Try again 😉','Catch me!','Nope 💨','Hee hee'];
  noBtn.textContent=lines[Math.floor(Math.random()*lines.length)];
}
noBtn.addEventListener('mouseenter',dodge); noBtn.addEventListener('click',dodge);
yesBtn.addEventListener('click',()=>{
  intro.classList.add('gone'); main.classList.add('show');
  startPetals(); burst(); setTimeout(burst,400);
  $('secretHeart').style.display='block';
  document.querySelector('.hero')?.classList.add('in');
  if(CONFIG.musicUrl){
    audio=new Audio(CONFIG.musicUrl); audio.loop=true; audio.volume=.6;
    audio.play().then(()=>{musicBtn.style.display='block';musicBtn.textContent='❚❚';}).catch(()=>{musicBtn.style.display='block';});
  }
});
musicBtn.addEventListener('click',()=>{ if(!audio)return; if(audio.paused){audio.play();musicBtn.textContent='❚❚';}else{audio.pause();musicBtn.textContent='♪';} });
