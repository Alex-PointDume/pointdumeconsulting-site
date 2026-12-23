(()=>{
const SUB=["..........XXX.........", "..........X...........", "..........X...........", "........XXXXXX........", "........XWWXXX........", "....XXXXXXXXXXXXX.....", "..XXXXXXXXXXXXXXXXX.R.", ".XXOOXXXOOXXXOOXXXXXRR", "XXXOOXXXOOXXXOOXXXXXR.", ".XXXXXXXXXXXXXXXXXXX..", "..DDDDDDDDDDDDDDDDD.R.", "....DDDDDDDDDDDDD....."],PAL={"W": "#16263F", "P": "#9fe3ff", "O": "#9fe3ff", "D": "#b88a1c", "R": "#f0c23a"},cv=document.getElementById('dv'),g=cv.getContext('2d'),S=4,still=matchMedia('(prefers-reduced-motion: reduce)').matches;let W,H,t=0,kelp,bub;
function rs(){W=Math.ceil(innerWidth/S);H=Math.ceil(innerHeight/S);cv.width=W;cv.height=H;kelp=Array.from({length:Math.ceil(W/22)},(_,i)=>({x:6+i*22+(i*37)%11,h:16+(i*53)%28}));bub=Array.from({length:Math.round(W/9)},()=>({x:Math.random()*W,y:Math.random()*H,v:.08+Math.random()*.2}))}
addEventListener('resize',rs);rs();
const C=[[14,74,108],[8,42,74],[5,24,48],[3,12,27],[2,8,18]];
function col(f){const p=Math.min(.999,Math.max(0,f))*(C.length-1),i=p|0,k=p-i;return'rgb('+C[i].map((v,j)=>Math.round(v+(C[i+1][j]-v)*k))+')'}
function draw(){if(document.documentElement.classList.contains('game')){requestAnimationFrame(draw);return}t++;const m=document.documentElement.scrollHeight-innerHeight,f=m>0?Math.min(1,scrollY/m):0;
document.getElementById('dvdep').textContent=Math.round(f*400)+' FT';
for(let y=0;y<H;y+=8){g.fillStyle=col(f*.75+y/H*.25);g.fillRect(0,y,W,8)}
bub.forEach(b=>{b.y-=b.v;if(b.y<0)b.y=H;g.fillStyle='rgba(159,227,255,.45)';g.fillRect(b.x|0,b.y|0,1,1)});
const fl=Math.max(0,(f-.8)/.2);if(fl){const y0=H-Math.round(fl*12);g.fillStyle='#3a3424';g.fillRect(0,y0,W,H);kelp.forEach(k=>{for(let y=0;y<k.h;y+=2){g.fillStyle=y%4?'#1f6b45':'#2a8a58';g.fillRect(k.x+Math.sin(t*.02+y*.15+k.x)*y*.07|0,y0-y,2,2)}})}
const x=Math.round(W*.86-11),nar=innerWidth<1100,y=Math.round((nar?14+Math.max(0,(f-.88)/.12)*(H-44):H*.2+f*(H*.8-34))+Math.sin(t*.03)*2);
SUB.forEach((r,j)=>[...r].forEach((c,i)=>{if(c!='.'){g.fillStyle=c=='X'?'#f0c23a':PAL[c];g.fillRect(x+21-i,y+j,1,1)}}));
if(!still)requestAnimationFrame(draw)}
draw();if(still)addEventListener('scroll',draw);
})();