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
let snake,dir,nextDir,apple,sScore,sLoop=null;
$('sBest').textContent=best('yc-snake');
const DIRS={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]};
function placeApple(){do{apple=[Math.floor(Math.random()*N),Math.floor(Math.random()*N)];}while(snake.some(p=>p[0]===apple[0]&&p[1]===apple[1]));}
function drawSnake(){
  cx.fillStyle='#12102b';cx.fillRect(0,0,cv.width,cv.height);
  cx.font=`${S*.9}px serif`;cx.textAlign='center';cx.textBaseline='middle';
  if(apple)cx.fillText('🍎',apple[0]*S+S/2,apple[1]*S+S/2+1);
  (snake||[]).forEach((p,i)=>{cx.fillStyle=i?'#11b5a4':'#ffc93c';cx.beginPath();cx.roundRect?cx.roundRect(p[0]*S+1,p[1]*S+1,S-2,S-2,5):cx.rect(p[0]*S+1,p[1]*S+1,S-2,S-2);cx.fill();});
}
function snakeStart(){
  snake=[[10,10],[9,10],[8,10]];dir=nextDir='right';sScore=0;$('sScore').textContent=0;$('sMsg').textContent='';placeApple();
  clearInterval(sLoop);sLoop=setInterval(step,130);drawSnake();
}
function snakeStop(){clearInterval(sLoop);sLoop=null;}
function setDir(d){const o={up:'down',down:'up',left:'right',right:'left'};if(d&&o[d]!==dir)nextDir=d;}
function step(){
  dir=nextDir;const h=[snake[0][0]+DIRS[dir][0],snake[0][1]+DIRS[dir][1]];
  if(h[0]<0||h[1]<0||h[0]>=N||h[1]>=N||snake.some(p=>p[0]===h[0]&&p[1]===h[1])){
    snakeStop();$('sBest').textContent=best('yc-snake',sScore);$('sMsg').textContent=t(`Perdu ! Tes points : ${sScore}. Clique sur « Commencer » pour rejouer.`,`انتهت اللعبة! نقاطك: ${sScore}. اضغط «ابدأ» للمحاولة مجددًا.`);return;}
  snake.unshift(h);
  if(h[0]===apple[0]&&h[1]===apple[1]){sScore++;$('sScore').textContent=sScore;placeApple();}else snake.pop();
  drawSnake();
}
$('sStart').onclick=snakeStart;
document.querySelectorAll('.pad button').forEach(b=>b.onclick=()=>setDir(b.dataset.d));
document.addEventListener('keydown',e=>{const m={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right'}[e.key];if(m&&sLoop){e.preventDefault();setDir(m);}});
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
  $('gMsg').textContent=v<secret?t(`${v} ? C’est plus grand ⬆`,`${v}؟ الرقم السري أكبر ⬆`):v>secret?t(`${v} ? C’est plus petit ⬇`,`${v}؟ الرقم السري أصغر ⬇`):t(`🎉 Bravo ! C’était ${secret}, trouvé en ${gCount} essais.`,`🎉 صحيح! الرقم هو ${secret}، عدد المحاولات: ${gCount}.`);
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
