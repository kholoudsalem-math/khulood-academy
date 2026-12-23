{
const $=i=>document.getElementById(i),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const P='M50 6c2.500 0 4.500 1.500 5.600 3.800l10.600 21.600 23.700 3.500c5.200.8 7.200 7 3.500 10.700L76.200 62.300l4 23.600c.9 5.100-4.500 9-9.100 6.600L50 81.400 28.900 92.500c-4.600 2.400-10-1.500-9.100-6.600l4-23.600L6.600 45.600C2.900 41.900 4.900 35.700 10.100 34.900l23.700-3.500L44.400 9.800C45.500 7.500 47.500 6 50 6z';
const I=[P,'M10 32l20 16L50 14l20 34 20-16-9 48H19z','M50 6a28 28 0 0 1 17 50l9 36-26-12-26 12 9-36A28 28 0 0 1 50 6z','M24 16h52l18 24-44 48L6 40z','M50 4l10 14 16-6 2 17 17 2-6 16 11 9-13 11 4 17-17 2-6 16-18-8-18 8-6-16-17-2 4-17L0 56l11-9-6-16 17-2 2-17 16 6z'];
/* أقسام اختيارية: SEC=[[العنوان،الوصف،التذييل]] والعنصر الثالث في S رقم القسم */
const G=typeof SEC==='undefined'?null:SEC;
$('cards').innerHTML=S.map(([n,m,q],i)=>`${G&&(!i||S[i-1][2]!==q)?`<li class="sec"><h2>${G[q][0]}</h2><p>${G[q][1]}</p></li>`:''}<li${G&&!q?' class="peak"':''} style="--d:${-(i*7%18)/4}s"><button class="in" aria-label="${n}، اعرضي رسالة الشكر"><span class="f"><span class="ic"><svg viewBox="0 0 100 100"><path d="${I[G&&!q?1:i%5]}"/></svg></span><span class="star"><svg viewBox="0 0 100 98"><defs><linearGradient id="g${i}" x2="0" y2="1"><stop stop-color="#fff3a3"/><stop offset=".45" stop-color="#fbbf24"/><stop offset="1" stop-color="#d97706"/></linearGradient></defs><path d="${P}" fill="url(#g${i})"/></svg><s></s><s></s><s></s></span><strong>${n}</strong><em>${TAG}</em><span class="more">رسالة الشكر</span></span><span class="f bk"><small>بطاقة تقدير</small><strong>${n}</strong><span>${m}</span><i>${G?G[q][2]:FOOT}</i></span></button></li>`).join('');
const L=[...document.querySelectorAll('#cards li:not(.sec)')];

/* sound */
let snd=false,ac=null;
const icon=()=>{$('snd').innerHTML=`<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l6 5V4L7 9z"/>${snd?'<path d="M16 8a5.500 5.500 0 0 1 0 8M18.500 5a9.500 9.500 0 0 1 0 14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>':'<path d="M16.500 9.500l5 5m0-5l-5 5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'}</svg>`;$('snd').setAttribute('aria-pressed',snd)};
const setSnd=v=>{snd=v;icon();if(v){try{ac=ac||new(window.AudioContext||webkitAudioContext)();ac.resume()}catch(e){snd=false;icon()}}};
const chime=()=>{if(!snd||!ac)return;[659,784,988,1319].forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*.11;o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.13,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+.9);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+1)})};
$('snd').onclick=()=>{setSnd(!snd);chime()};icon();

/* sky + confetti */
const sky=$('sky'),cf=$('conf'),x=sky.getContext('2d'),c=cf.getContext('2d'),R=(a,b)=>a+Math.random()*(b-a);
let W,H,st=[],sh=[],pa=[],next=600;
const size=()=>{const d=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;for(const k of[sky,cf]){k.width=W*d;k.height=H*d;k.getContext('2d').setTransform(d,0,0,d,0,0)}
  st=Array.from({length:Math.min(190,W*H/5200|0)},()=>({x:R(0,W),y:R(0,H),r:R(.5,2.1),p:R(0,6.3),v:R(.8,3),g:Math.random()<.42,big:Math.random()<.1,dx:R(-5,5),dy:R(-3,3)}))};
let pw=0;const fit=()=>{if(innerWidth!==pw||innerHeight>H){pw=innerWidth;size();if(calm)frame(0)}};
const burst=()=>{if(calm)return;const q=['#fbbf24','#f59e0b','#3b82f6','#fff','#14b8a6','#ef4444'];for(let i=0;i<90;i++){const a=R(-2.700,-.44),v=R(5,14);pa.push({x:W/2,y:H*.6,vx:Math.cos(a)*v,vy:Math.sin(a)*v,s:R(5,10),a:R(0,6),w:R(-.2,.2),l:1,k:q[i%6],o:i%3===0})}};
let last=0;
function frame(t){
  const dt=Math.min(.05,(t-last)/1000||0);last=t;x.clearRect(0,0,W,H);
  for(const s of st){s.x=(s.x+s.dx*dt+W)%W;s.y=(s.y+s.dy*dt+H)%H;const b=calm?.8:.12+.88*Math.abs(Math.sin(s.p+t/1000*s.v*.8));x.globalAlpha=b;x.fillStyle=s.g?'#fde047':'#fff';
    if(s.g){x.globalAlpha=b*.22;x.beginPath();x.arc(s.x,s.y,s.r*3.4,0,7);x.fill();x.globalAlpha=b}
    x.beginPath();x.arc(s.x,s.y,s.r,0,7);x.fill();
    if(s.big){const l=s.r*7*b;x.strokeStyle=x.fillStyle;x.lineWidth=1;x.beginPath();x.moveTo(s.x-l,s.y);x.lineTo(s.x+l,s.y);x.moveTo(s.x,s.y-l);x.lineTo(s.x,s.y+l);x.stroke()}}
  if(!calm&&t>next){next=t+R(700,2200);sh.push({x:R(W*.25,W*1.1),y:R(-20,H*.6),l:1,v:R(420,760)})}
  sh=sh.filter(s=>(s.l-=dt*1.1)>0);
  for(const s of sh){s.x-=s.v*dt*.82;s.y+=s.v*dt*.57;const g=x.createLinearGradient(s.x,s.y,s.x+90,s.y-62);g.addColorStop(0,'#fffbe0');g.addColorStop(1,'rgba(251,191,36,0)');x.globalAlpha=Math.min(1,s.l*1.4);x.strokeStyle=g;x.lineWidth=2.2;x.beginPath();x.moveTo(s.x,s.y);x.lineTo(s.x+90,s.y-62);x.stroke()}
  if(pa.length||cf.dirty){c.clearRect(0,0,W,H);cf.dirty=pa.length>0;const k=dt*60;pa=pa.filter(p=>(p.l-=dt/2.800)>0&&p.y<H+20);
    for(const p of pa){p.vy+=.2*k;p.vx*=1-.012*k;p.vy*=1-.012*k;p.x+=p.vx*k;p.y+=p.vy*k;p.a+=p.w*k;c.save();c.globalAlpha=Math.min(1,p.l*2);c.translate(p.x,p.y);c.rotate(p.a);c.scale(1,Math.cos(p.a*2));c.fillStyle=p.k;if(p.o){c.beginPath();c.arc(0,0,p.s/2,0,7);c.fill()}else c.fillRect(-p.s/2,-p.s/3,p.s,p.s*.66);c.restore()}}
  if(!calm)requestAnimationFrame(frame);
}
addEventListener('resize',fit);fit();if(!calm)requestAnimationFrame(frame);

/* cards + auto show */
const flip=(l,on)=>{if(on){L.forEach(o=>o!==l&&o.classList.remove('on'));l.classList.add('on');burst();chime()}else l.classList.remove('on')};
let tm=0,k=0;
const stop=()=>{clearTimeout(tm);tm=0;$('play').classList.remove('on');$('pt').textContent='عرض الفيديو التلقائي'};
const step=()=>{if(k>=L.length){L.forEach(l=>l.classList.remove('on'));stop();burst();scrollTo({top:0,behavior:calm?'auto':'smooth'});return}
  const l=L[k++];l.scrollIntoView({block:'center',behavior:calm?'auto':'smooth'});flip(l,true);tm=setTimeout(step,5000)};
$('play').onclick=()=>{if(tm){stop();return}k=0;setSnd(true);$('play').classList.add('on');$('pt').textContent='إيقاف العرض';step()};
L.forEach(l=>l.firstChild.onclick=()=>{if(tm)stop();flip(l,!l.classList.contains('on'))});
setTimeout(burst,500);
}
