/* ------------------------
   عناصر DOM الأساسية
   ------------------------ */
const btnInstagram = document.getElementById('btnInstagram');
const btnPlay = document.getElementById('btnPlay');
const intro = document.getElementById('intro');
const enterSite = document.getElementById('enterSite');
const app = document.getElementById('app');

const videoModal = document.getElementById('videoModal');
const closeVideo = document.getElementById('closeVideo');
const yt = document.getElementById('yt');

const editorModal = document.getElementById('editorModal');
const editBtn = document.getElementById('editMsg');
const closeEditor = document.getElementById('closeEditor');
const saveMsg = document.getElementById('saveMsg');
const cancelMsg = document.getElementById('cancelMsg');
const msgInput = document.getElementById('msgInput');
const userMsg = document.getElementById('userMsg');

const startReveal = document.getElementById('startReveal');

/* --------- إعداد YT ID و إنستا --------- */
const YT_ID = 'kPa7bsKwL-c'; // معرف فيديو Die With A Smile
const INSTA_USERNAME = 'l2bs__'; // استبدل هذا باسم حساب يويو

/* ------------------------
   وظيفة الأزرار في ال Intro
   ------------------------ */
// زر فتح الإنستغرام: يفتح في تاب جديد
btnInstagram.addEventListener('click', () => {
  // افتح حساب الإنستا في نافذة جديدة
  window.open(`https://instagram.com/${INSTA_USERNAME}`, '_blank', 'noopener');
  showEnterLink(); // إظهار رابط الدخول بعد التفاعل
});

// زر تشغيل الأغنية: يفتح مودال اليوتيوب داخل الموقع
btnPlay.addEventListener('click', () => {
  yt.src = `https://www.youtube.com/embed/${YT_ID}?autoplay=1&rel=0`;
  videoModal.style.display = 'flex';
  videoModal.setAttribute('aria-hidden','false');
  showEnterLink(); // إظهار رابط الدخول بعد التفاعل
});

// إغلاق مودال الفيديو
closeVideo.addEventListener('click', closeVideoFn);
function closeVideoFn(){
  yt.src = '';
  videoModal.style.display = 'none';
  videoModal.setAttribute('aria-hidden','true');
}
videoModal.addEventListener('click', (e) => { if(e.target === videoModal) closeVideoFn(); });

/* ------------------------
   إظهار رابط الدخول بعد أول تفاعل
   ------------------------ */
function showEnterLink(){
  enterSite.style.display = 'inline-block';
  enterSite.setAttribute('aria-hidden','false');
  // نصح صغير يظهر لساس
  const hint = document.querySelector('.enter-hint');
  if(hint) hint.style.opacity = '0.6';
}

/* عند الضغط على ادخل الموقع: اخفاء الانتروا واظهار المحتوى */
enterSite.addEventListener('click', () => {
  intro.style.display = 'none';
  app.classList.add('visible');
  app.setAttribute('aria-hidden','false');
});

/* ------------------------
   محرر الرسالة
   ------------------------ */
editBtn.addEventListener('click', () => {
  editorModal.style.display = 'flex';
  editorModal.setAttribute('aria-hidden','false');
  msgInput.value = userMsg.textContent.trim();
});
closeEditor.addEventListener('click', closeEditorFn);
cancelMsg.addEventListener('click', closeEditorFn);
function closeEditorFn(){ editorModal.style.display = 'none'; editorModal.setAttribute('aria-hidden','true'); }

saveMsg.addEventListener('click', () => {
  const v = msgInput.value.trim();
  if(!v){ alert('اكتب رسالة صغيرة حتى أحفظها'); return; }
  userMsg.textContent = v;
  // حفظ محلي
  localStorage.setItem('yuyu_msg', v);
  closeEditorFn();

  // animate reveal when saved (soft)
  userMsg.style.opacity = '0';
  userMsg.style.transform = 'translateY(10px)';
  setTimeout(()=> {
    userMsg.style.transition = 'transform .9s cubic-bezier(.2,.85,.2,1), opacity .9s';
    userMsg.style.opacity = '1';
    userMsg.style.transform = 'translateY(0)';
  }, 120);
});

/* تحميل رسالة محفوظة (إن وُجدت) */
const saved = localStorage.getItem('yuyu_msg');
if(saved) userMsg.textContent = saved;

/* ------------------------
   زر ابدأ المفاجأة (يعمل reveal صغير)
   ------------------------ */
startReveal.addEventListener('click', () => {
  // قلوب صغيرة تتطاير من الوسط
  spawnHearts(window.innerWidth/2, window.innerHeight/2, 20);

  // لمسة إضاءة على البطاقات
  const card = document.querySelector('.card');
  if(card){
    card.animate([{boxShadow:'0 6px 20px rgba(255,110,160,0.06)'},{boxShadow:'0 28px 80px rgba(255,110,160,0.14)'}], {duration:700, easing:'ease-out'});
  }
});

/* ------------------------
   قلوب متحركة (particles) للكانفاس الخلفي
   ------------------------ */
const canvas = document.getElementById('bg');
const ctx = canvas.getContext('2d');
let W = canvas.width = innerWidth;
let H = canvas.height = innerHeight;
window.addEventListener('resize', ()=>{ W=canvas.width=innerWidth; H=canvas.height=innerHeight; initParts(); });

function rand(min,max){ return Math.random()*(max-min)+min; }

let parts = [];
function initParts(){
  parts = [];
  const count = Math.round((W*H)/90000);
  for(let i=0;i<count;i++){
    parts.push({
      x: rand(0,W),
      y: rand(0,H),
      r: rand(8,40),
      vx: rand(-0.2,0.2),
      vy: rand(-0.05,0.15),
      hue: rand(320,350),
      alpha: rand(0.06,0.18)
    });
  }
}
function drawBG(){
  // gradient background
  const g = ctx.createLinearGradient(0,0,W,H);
  g.addColorStop(0,'#fff6fb');
  g.addColorStop(1,'#fff1f6');
  ctx.fillStyle = g;
  ctx.fillRect(0,0,W,H);

  // soft shapes (particles)
  for(let p of parts){
    p.x += p.vx; p.y += p.vy;
    if(p.x < -100) p.x = W+100;
    if(p.x > W+100) p.x = -100;
    if(p.y > H+100) p.y = -100;

    const rg = ctx.createRadialGradient(p.x,p.y,p.r*0.1,p.x,p.y,p.r);
    rg.addColorStop(0, `hsla(${p.hue}, 85%, 70%, ${p.alpha})`);
    rg.addColorStop(1, `hsla(${p.hue+30}, 60%, 10%, 0)`);
    ctx.fillStyle = rg;
    ctx.beginPath();
    ctx.arc(p.x,p.y,p.r,0,Math.PI*2); ctx.fill();
  }

  requestAnimationFrame(drawBG);
}
initParts();
drawBG();

/* ------------------------
   hearts spawn (visual burst)
   ------------------------ */
function spawnHearts(x,y,count=8){
  for(let i=0;i<count;i++){
    const el = document.createElement('div');
    el.className = 'float-heart';
    el.textContent = Math.random()>0.3 ? '💖' : '💕';
    el.style.position = 'fixed';
    el.style.left = x + (Math.random()-0.5)*140 + 'px';
    el.style.top = y + (Math.random()-0.5)*60 + 'px';
    el.style.fontSize = Math.floor(rand(16,44)) + 'px';
    el.style.zIndex = 60;
    el.style.pointerEvents = 'none';
    el.style.opacity = '0.95';
    el.style.transform = 'translateY(0)';
    el.style.transition = `transform ${1.6+Math.random()*1}s cubic-bezier(.2,.85,.2,1), opacity 1.4s ease`;
    document.body.appendChild(el);

    setTimeout(()=> {
      el.style.transform = `translateY(-${120+Math.random()*160}px) translateX(${(Math.random()-0.5)*140}px) rotate(${rand(-30,30)}deg)`;
      el.style.opacity = '0';
    }, 30);

    setTimeout(()=> el.remove(), 2100);
  }
}

/* ------------------------
   اختصارات مفيدة
   ------------------------ */
document.addEventListener('keydown', (e) => {
  if(e.key === 'm') { // مفتاح m لتشغيل/ايقاف الموسيقى (toggle)
    if(yt.src) { yt.src = ''; videoModal.style.display='none'; } 
    else { yt.src = `https://www.youtube.com/embed/${YT_ID}?autoplay=1&rel=0`; videoModal.style.display='flex'; }
  }
});
