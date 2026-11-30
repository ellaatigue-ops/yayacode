// Les textes affichés utilisent t('français','عربي') (voir js/i18n.js)
// ===== Changer de jeu / التبديل بين الألعاب =====
const $=id=>document.getElementById(id);
const best=(k,v)=>{const o=+localStorage.getItem(k)||0;if(v!==undefined&&v>o){localStorage.setItem(k,v);return v;}return o;};
document.querySelectorAll('#gameTabs button').forEach(b=>b.onclick=()=>{
  document.querySelectorAll('#gameTabs button').forEach(x=>x.classList.toggle('ghost',x!==b));
  document.querySelectorAll('.game').forEach(g=>g.classList.toggle('on',g.id==='g-'+b.dataset.g));
  if(b.dataset.g!=='snake') snakeStop();
});

// ===== 1) Course de calcul / سباق الحساب =====
let mTimer=null,mLeft=60,mScore=0,mAns=0;
$('mBest').textContent=best('yc-math');
function mIdle(){ if(!mTimer||mLeft<=0) $('mQ').textContent=mLeft<=0&&mTimer?t('Temps écoulé !','انتهى الوقت!'):t('Clique sur « Commencer »','اضغط «ابدأ»'); }
mIdle();
function mNext(){
  const ops=['+','-','×'];const op=ops[Math.floor(Math.random()*3)];
  let a=1+Math.floor(Math.random()*20),b=1+Math.floor(Math.random()*20);
  if(op==='×'){a=2+Math.floor(Math.random()*9);b=2+Math.floor(Math.random()*9);}
  if(op==='-'&&b>a)[a,b]=[b,a];
  mAns=op==='+'?a+b:op==='-'?a-b:a*b;
  $('mQ').textContent=`${a} ${op} ${b} = ?`;$('mA').value='';$('mA').focus();
}
$('mStart').onclick=()=>{
  clearInterval(mTimer);mLeft=60;mScore=0;$('mScore').textContent=0;$('mTime').textContent=60;$('mMsg').textContent='';
  $('mA').disabled=false;mNext();
  mTimer=setInterval(()=>{mLeft--;$('mTime').textContent=mLeft;if(mLeft<=0){clearInterval(mTimer);$('mA').disabled=true;
    $('mQ').textContent=t('Temps écoulé !','انتهى الوقت!');$('mBest').textContent=best('yc-math',mScore);$('mMsg').textContent=t(`Ton score : ${mScore} points 🎉`,`نتيجتك: ${mScore} نقطة 🎉`);}},1000);
};
$('mA').addEventListener('input',()=>{ if(+$('mA').value===mAns&&$('mA').value.trim()!==''){mScore++;$('mScore').textContent=mScore;mNext();} });

// ===== 2) Cartes mémoire / بطاقات الذاكرة =====
const EMO=['🚀','🐍','🎮','💻','🌍','⭐','🤖','🍉'];
let memOpen=[],memMoves=0,memPairs=0,memLock=false;
function memNew(){
  const deck=[...EMO,...EMO].sort(()=>Math.random()-.5);
  memOpen=[];memMoves=0;memPairs=0;memLock=false;$('memMoves').textContent=0;$('memPairs').textContent=0;$('memMsg').textContent='';
  $('memBoard').innerHTML='';
  deck.forEach(e=>{const b=document.createElement('button');b.textContent=e;b.dataset.e=e;b.setAttribute('aria-label',t('Carte cachée','بطاقة مقلوبة'));b.onclick=()=>memFlip(b);$('memBoard').appendChild(b);});
}
function memFlip(b){
  if(memLock||b.classList.contains('open')||b.classList.contains('done'))return;
  b.classList.add('open');b.setAttribute('aria-label',b.dataset.e);memOpen.push(b);
  if(memOpen.length<2)return;
  memMoves++;$('memMoves').textContent=memMoves;
  const [x,y]=memOpen;
  if(x.dataset.e===y.dataset.e){x.classList.replace('open','done');y.classList.replace('open','done');memOpen=[];memPairs++;$('memPairs').textContent=memPairs;
    if(memPairs===EMO.length)$('memMsg').textContent=t(`Bravo ! Partie terminée en ${memMoves} essais 🏆`,`رائع! أنهيت اللعبة! عدد المحاولات: ${memMoves} 🏆`);}
  else{memLock=true;setTimeout(()=>{x.classList.remove('open');y.classList.remove('open');x.setAttribute('aria-label',t('Carte cachée','بطاقة مقلوبة'));y.setAttribute('aria-label',t('Carte cachée','بطاقة مقلوبة'));memOpen=[];memLock=false;},800);}
}
$('memNew').onclick=memNew;memNew();

// ===== 3) Serpent / الثعبان =====
const cv=$('snake'),cx=cv.getContext('2d'),N=20,S=cv.width/N;
let snake,dir,nextDir,apple,sScore,sLoop=null,snakeCanRestart=false;
$('sBest').textContent=best('yc-snake');
const DIRS={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]};
function placeApple(){do{apple=[Math.floor(Math.random()*N),Math.floor(Math.random()*N)];}while(snake.some(p=>p[0]===apple[0]&&p[1]===apple[1]));}
function drawApple(){
  const x=apple[0]*S+S/2,y=apple[1]*S+S/2,r=S*.34;
  cx.save();cx.shadowColor='rgba(255,87,104,.8)';cx.shadowBlur=S*.6;
  const g=cx.createRadialGradient(x-r*.35,y-r*.45,r*.08,x,y,r);
  g.addColorStop(0,'#ffb0a7');g.addColorStop(.42,'#ff5268');g.addColorStop(1,'#cf1746');
  cx.fillStyle=g;cx.beginPath();cx.arc(x,y+r*.08,r,0,Math.PI*2);cx.fill();cx.shadowBlur=0;
  cx.fillStyle='#8b5636';cx.lineWidth=Math.max(1,S*.07);cx.lineCap='round';cx.beginPath();cx.moveTo(x,y-r*.78);cx.quadraticCurveTo(x+S*.04,y-r*1.1,x+S*.12,y-r*1.12);cx.stroke();
  cx.fillStyle='#7bea8e';cx.beginPath();cx.ellipse(x+S*.18,y-r*.78,S*.14,S*.075,-.45,0,Math.PI*2);cx.fill();cx.restore();
}
function drawSnake(){
  const w=cv.width,h=cv.height;
  const bg=cx.createLinearGradient(0,0,w,h);bg.addColorStop(0,'#11152f');bg.addColorStop(1,'#191b3b');
  cx.fillStyle=bg;cx.fillRect(0,0,w,h);
  // Subtle grid makes the play area easier to read without distracting from the snake.
  cx.save();cx.strokeStyle='rgba(161,174,255,.055)';cx.lineWidth=1;
  for(let i=1;i<N;i++){const p=i*S+.5;cx.beginPath();cx.moveTo(p,0);cx.lineTo(p,h);cx.moveTo(0,p);cx.lineTo(w,p);cx.stroke();}cx.restore();
  if(apple)drawApple();
  if(!snake||!snake.length)return;

  // A continuous, rounded body makes the snake look like one creature, not separate blocks.
  const center=p=>[p[0]*S+S/2,p[1]*S+S/2];
  const body=cx.createLinearGradient(0,0,w,h);
  body.addColorStop(0,'#a8f07a');body.addColorStop(.45,'#39d6a0');body.addColorStop(1,'#138b86');
  cx.save();cx.lineCap='round';cx.lineJoin='round';cx.lineWidth=S*.72;
  cx.shadowColor='rgba(44,231,173,.34)';cx.shadowBlur=S*.42;cx.strokeStyle=body;cx.beginPath();
  const tail=center(snake[snake.length-1]);cx.moveTo(tail[0],tail[1]);
  for(let i=snake.length-2;i>=0;i--){const p=center(snake[i]);cx.lineTo(p[0],p[1]);}
  cx.stroke();cx.shadowBlur=0;
  // A fine highlight along the tube adds a rounded, glossy scale-like finish.
  cx.strokeStyle='rgba(220,255,190,.34)';cx.lineWidth=S*.12;cx.beginPath();cx.moveTo(tail[0],tail[1]);
  for(let i=snake.length-2;i>=0;i--){const p=center(snake[i]);cx.lineTo(p[0],p[1]);}cx.stroke();cx.restore();

  // Subtle scale marks on each body segment.
  for(let i=1;i<snake.length;i++){
    const [x,y]=center(snake[i]);
    cx.save();cx.translate(x,y);
    const before=snake[i-1],after=snake[Math.min(i+1,snake.length-1)];
    const angle=Math.atan2(after[1]-before[1],after[0]-before[0]);cx.rotate(angle);
    cx.strokeStyle='rgba(9,91,83,.34)';cx.lineWidth=Math.max(1,S*.045);cx.beginPath();
    cx.arc(0,0,S*.18,-Math.PI*.72,Math.PI*.72);cx.stroke();cx.restore();
  }

  // Draw a shaped head facing the current direction, with bright eyes and a forked tongue.
  const [hx,hy]=center(snake[0]),[dx,dy]=DIRS[dir]||[1,0],angle=Math.atan2(dy,dx);
  cx.save();cx.translate(hx,hy);cx.rotate(angle);
  cx.shadowColor='rgba(173,245,105,.55)';cx.shadowBlur=S*.42;
  const headGrad=cx.createLinearGradient(-S*.3,-S*.3,S*.38,S*.3);
  headGrad.addColorStop(0,'#d7ff8d');headGrad.addColorStop(.55,'#8de45e');headGrad.addColorStop(1,'#42b979');
  cx.fillStyle=headGrad;cx.beginPath();cx.ellipse(S*.04,0,S*.43,S*.34,0,0,Math.PI*2);cx.fill();cx.shadowBlur=0;
  // Two eyes sit on top/side of the head and look forward.
  for(const side of [-1,1]){
    const ex=S*.17,ey=side*S*.2;
    cx.fillStyle='#fffbea';cx.beginPath();cx.ellipse(ex,ey,S*.105,S*.13,0,0,Math.PI*2);cx.fill();
    cx.fillStyle='#173d38';cx.beginPath();cx.arc(ex+S*.035,ey,S*.055,0,Math.PI*2);cx.fill();
    cx.fillStyle='#fff';cx.beginPath();cx.arc(ex+S*.05,ey-S*.025,S*.019,0,Math.PI*2);cx.fill();
  }
  // Tiny forked tongue flicks out from the snout.
  cx.strokeStyle='#ff6681';cx.lineWidth=Math.max(1,S*.055);cx.lineCap='round';cx.beginPath();
  cx.moveTo(S*.43,0);cx.lineTo(S*.59,0);cx.moveTo(S*.59,0);cx.lineTo(S*.69,-S*.09);cx.moveTo(S*.59,0);cx.lineTo(S*.69,S*.09);cx.stroke();
  cx.restore();
}
function snakeStart(){
  snake=[[10,10],[9,10],[8,10]];dir=nextDir='right';sScore=0;$('sScore').textContent=0;$('sMsg').textContent='';placeApple();
  snakeCanRestart=false;clearInterval(sLoop);sLoop=setInterval(step,130);drawSnake();
}
function snakeStop(){clearInterval(sLoop);sLoop=null;}
function setDir(d){const o={up:'down',down:'up',left:'right',right:'left'};if(d&&o[d]!==dir)nextDir=d;}
function step(){
  dir=nextDir;const h=[snake[0][0]+DIRS[dir][0],snake[0][1]+DIRS[dir][1]];
  if(h[0]<0||h[1]<0||h[0]>=N||h[1]>=N||snake.some(p=>p[0]===h[0]&&p[1]===h[1])){
    snakeStop();snakeCanRestart=true;$('sBest').textContent=best('yc-snake',sScore);$('sMsg').textContent=t(`Perdu ! Tes points : ${sScore}. Clique sur « Commencer » pour rejouer.`,`انتهت اللعبة! نقاطك: ${sScore}. اضغط «ابدأ» للمحاولة مجددًا.`);return;}
  snake.unshift(h);
  if(h[0]===apple[0]&&h[1]===apple[1]){sScore++;$('sScore').textContent=sScore;placeApple();}else snake.pop();
  drawSnake();
}
$('sStart').onclick=snakeStart;
document.querySelectorAll('.pad button').forEach(b=>b.onclick=()=>setDir(b.dataset.d));
document.addEventListener('keydown',e=>{
  // Only allow any-key restart after a game has started and ended in a loss.
  if(!$('g-snake').classList.contains('on'))return;
  if(sLoop){
    const m={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right'}[e.key];
    if(m){e.preventDefault();setDir(m);}
  }else if(snakeCanRestart){snakeStart();}
});
let tStart=null;
cv.addEventListener('touchstart',e=>{tStart=[e.touches[0].clientX,e.touches[0].clientY];},{passive:true});
cv.addEventListener('touchend',e=>{if(!tStart)return;const dx=e.changedTouches[0].clientX-tStart[0],dy=e.changedTouches[0].clientY-tStart[1];
  if(Math.max(Math.abs(dx),Math.abs(dy))>20)setDir(Math.abs(dx)>Math.abs(dy)?(dx>0?'right':'left'):(dy>0?'down':'up'));tStart=null;});
drawSnake();

// ===== 4) Devine le nombre / خمّن الرقم =====
let secret,gCount;
function gNew(){secret=1+Math.floor(Math.random()*100);gCount=0;$('gCount').textContent=0;$('gMsg').textContent=t('À toi de deviner !','ابدأ بالتخمين!');$('gA').value='';}
function gTry(){
  const v=parseInt($('gA').value,10);if(isNaN(v)||v<1||v>100){$('gMsg').textContent=t('Écris un nombre entre 1 et 100','اكتب رقمًا بين 1 و100');return;}
  gCount++;$('gCount').textContent=gCount;
  $('gMsg').textContent=v<secret?t(`${v} ? C’est plus grand ⬆`,`${v}؟ الرقم السري أكبر ⬆`):v>secret?t(`${v} ? C’est plus petit ⬇`,`${v}؟ الرقم السري أصغر ⬇`):t(`🎉 Bravo ! Le nombre était ${secret}, trouvé en ${gCount} essais !`,`🎉 صحيح! الرقم هو ${secret}، وجدته في ${gCount} محاولة!`);
  $('gA').value='';$('gA').focus();
}
$('gTry').onclick=gTry;$('gNew').onclick=gNew;$('gA').addEventListener('keydown',e=>{if(e.key==='Enter')gTry();});gNew();

// Quand on change de langue : mettre à jour les messages / عند تغيير اللغة
document.addEventListener('langchange',()=>{
  mIdle();
  if(!$('gCount').textContent||gCount===0) $('gMsg').textContent=t('À toi de deviner !','ابدأ بالتخمين!');
  ['mMsg','memMsg','sMsg'].forEach(id=>$(id).textContent='');
  document.querySelectorAll('#memBoard button:not(.open):not(.done)').forEach(b=>b.setAttribute('aria-label',t('Carte cachée','بطاقة مقلوبة')));
});
