// Shared helpers for the light videos. Every frame is a pure function of t, loop 15 s.
const x=c.getContext('2d'),D=15,TAU=Math.PI*2,SANS='system-ui,-apple-system,sans-serif',MONO='Menlo,monospace';
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ez=v=>1-(1-cl(v))**3,io=v=>{v=cl(v);return v*v*(3-2*v)},mix=(a,b,p)=>a+(b-a)*p,h=n=>{const s=Math.sin(n*127.1)*43758.5453;return s-Math.floor(s)};
const INK='#111827',MU='#5b6475',LN='#dbe1ec',BL='#1f5bff',GR='#0b8a5a',VI='#6a35e0',OR='#d9540b',RE='#e02447';
function T(s,X,Y,sz,col=INK,w=500,f=SANS,al='left'){x.font=`${w} ${sz}px ${f}`;x.fillStyle=col;x.textAlign=al;x.fillText(s,X,Y)}
function R(X,Y,W,H,r,fill,st,lw=2){x.beginPath();x.roundRect(X,Y,W,H,r);if(fill){x.fillStyle=fill;x.fill()}if(st){x.strokeStyle=st;x.lineWidth=lw;x.stroke()}}
function O(X,Y,r,fill,st,lw=3){x.beginPath();x.arc(X,Y,r,0,TAU);if(fill){x.fillStyle=fill;x.fill()}if(st){x.strokeStyle=st;x.lineWidth=lw;x.stroke()}}
function Ln(p,col,w=2){x.beginPath();p.forEach((a,i)=>i?x.lineTo(...a):x.moveTo(...a));x.strokeStyle=col;x.lineWidth=w;x.lineJoin='round';x.stroke()}
function check(X,Y,s,col='#fff'){Ln([[X-s,Y],[X-s*.25,Y+s*.7],[X+s,Y-s*.7]],col,s*.45)}
const type=(s,p)=>s.slice(0,Math.round(s.length*cl(p)));
function cta(t){R(28,1250,440,70,35,BL);x.globalAlpha=.12+.12*Math.sin(t*TAU/2.5);R(28,1250,440,70,35,'#fff');x.globalAlpha=1;T('Получить план агента',248,1295,31,'#fff',720,SANS,'center');T('librocom.com',1050,1282,30,INK,680,SANS,'right');T('Симуляция. Токены оплачиваются отдельно',1050,1314,20,MU,500,SANS,'right')}
let s0;function go(){if(!location.hash)(function f(a){s0??=a;render((a-s0)/1000);requestAnimationFrame(f)})(performance.now())}
