(()=>{
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
const cv=document.createElement('canvas');cv.setAttribute('aria-hidden','true');
cv.style.cssText='position:fixed;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none';
document.body.prepend(cv);
const x=cv.getContext('2d'),R=new WeakMap(),SEL='.card,.tile,button,select,input,textarea',COL=['rgba(74,158,255,.4)','rgba(56,217,192,.34)'];
let W,H,D,P=[],mx=-1e4,my=-1e4,raf=0,last=0,rs;
function size(){D=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*D;cv.height=H*D;
 const n=Math.min(W<700?140:340,Math.round(W*H/4750));P=[];
 for(let i=0;i<n;i++){const hx=Math.random()*W,hy=Math.random()*H;P.push({hx,hy,x:hx,y:hy,vx:0,vy:0,r:1+Math.random()*1.5,t:Math.random()*6.3,s:.3+Math.random()*.5,c:i%2})}}
function move(e){const t=e.touches?e.touches[0]:e;if(t){mx=t.clientX;my=t.clientY}}
function leave(){mx=my=-1e4}
function frame(t){
 const dt=Math.min((t-last)/16.7||1,2.5);last=t;
 x.setTransform(D,0,0,D,0,0);x.clearRect(0,0,W,H);
 const damp=Math.pow(.88,dt);
 for(const p of P){
  const tx=p.hx+Math.cos(t/2600*p.s+p.t)*9,ty=p.hy+Math.sin(t/2200*p.s+p.t)*9,dx=p.x-mx,dy=p.y-my,d=Math.hypot(dx,dy);
  if(d<120&&d>0){const f=(120-d)/120*2.2*dt;p.vx+=dx/d*f;p.vy+=dy/d*f}
  p.vx=(p.vx+(tx-p.x)*.04*dt)*damp;p.vy=(p.vy+(ty-p.y)*.04*dt)*damp;p.x+=p.vx*dt;p.y+=p.vy*dt}
 for(let c=0;c<2;c++){x.fillStyle=COL[c];x.beginPath();for(const p of P)if(p.c===c){x.moveTo(p.x+p.r,p.y);x.arc(p.x,p.y,p.r,0,6.283)}x.fill()}
 x.globalCompositeOperation='destination-out';x.fillStyle='#000';
 for(const el of document.querySelectorAll(SEL)){const b=el.getBoundingClientRect();if(b.width<2||b.bottom<0||b.top>H)continue;
  let r=R.get(el);if(r===undefined){r=parseFloat(getComputedStyle(el).borderTopLeftRadius)||0;R.set(el,r)}
  x.beginPath();if(x.roundRect)x.roundRect(b.left-1,b.top-1,b.width+2,b.height+2,Math.min(r+1,b.height/2+1));else x.rect(b.left-1,b.top-1,b.width+2,b.height+2);x.fill()}
 x.globalCompositeOperation='source-over';
 raf=requestAnimationFrame(frame)}
function run(){if(!raf){last=performance.now();raf=requestAnimationFrame(frame)}}
function stop(){cancelAnimationFrame(raf);raf=0}
addEventListener('pointermove',move,{passive:true});addEventListener('touchmove',move,{passive:true});
addEventListener('touchend',leave);document.documentElement.addEventListener('mouseleave',leave);
addEventListener('resize',()=>{clearTimeout(rs);rs=setTimeout(size,200)});
document.addEventListener('visibilitychange',()=>document.hidden?stop():run());
size();run();
})();
