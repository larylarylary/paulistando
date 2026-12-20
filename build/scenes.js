/* ---------- marginais e trânsito ---------- */
function traffic(id){const {h,m,wd}=spNow(),x=h+m/60,g=(c,w)=>Math.exp(-((x-c)**2)/(2*w*w)),wk=wd>=1&&wd<=5;
  let l=wk?.12+.72*g(8.2,1.2)+.82*g(18.4,1.5)+.3*g(13,2.5):.15+.3*g(16,3);if(wk&&wd===5)l+=.12*g(19,2);
  if(raining())l+=.18;if(id==='tiete')l+=.06;l+=.05*Math.sin(Date.now()/9e5+(id==='tiete'?2:0));l=Math.max(.05,Math.min(.97,l));
  const kmh=Math.round(Math.max(5,88-l*86)),lab=l<.3?'livre':l<.55?'moderado':l<.75?'lento':'parado',c=l<.3?'#2fbf71':l<.55?'#f6c84c':l<.75?'#ff9a4a':'#ff5d6c';return{l,kmh,lab,c};}
function setupHighway(id){const T=traffic(id),lanes=[161,166,171,177,182];cars=[];seed=id.length*13;
  lanes.forEach((y,li)=>{const dir=li<3?-1:1,n=Math.round(3+T.l*9),v=dir*(6+(1-T.l)*72)*(1-li%3*.08);for(let i=0;i<n;i++){const k=rnd()<.18?'bus':rnd()<.12?'moto':rnd()<.1?'truck':'car';cars.push({k:k==='truck'?'bus':k,x:i*(W+80)/n+rnd()*8-40,y,v,c:k==='bus'?['#2e9e4f','#2f6fd8','#d9443a'][i%3]:k==='truck'?'#d8d2c4':['#e9e9e9','#1d1f26','#c0392b','#2f6fd8','#9aa3ad','#f6c84c','#6b6f78'][(i+li)%7]});}});
  peds=[];for(let i=0;i<6;i++)peds.push({x:rnd()*W,y:152,v:(rnd()<.5?-1:1)*(6+rnd()*14),c:SH[i%8],sk:SKN[i%4],f:rnd()*10});}
function highway(){R(0,GY,W,5,'#8a8494');R(0,GY+1,W,2,'#b5473a');R(0,GY+5,W,H-GY-5,'#2a2c33');for(let x=0;x<W;x+=14){R(x,163,7,1,'#cfcfcf');R(x,168,7,1,'#cfcfcf');R(x,179,7,1,'#cfcfcf');}R(0,173,W,1,'#f6c84c');R(0,175,W,1,'#f6c84c');}
function river(y,h,c){R(0,y,W,h,c);for(let i=0;i<14;i++){const x=(i*47+((Date.now()/80)|0))%W;R(x,y+2+(i%3)*Math.max(1,(h-4)/3|0),6,1,'#ffffff22');}}
LM.marginal=function(t){mids(MID.wide);
  const bx=246;const ln=(x0,y0,x1,y1,c)=>{const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0))|0;for(let i=0;i<=n;i++)R(x0+(x1-x0)*i/n,y0+(y1-y0)*i/n,1,1,c);};
  X.globalAlpha=.75;for(let k=0;k<6;k++){const ty=44+k*6;ln(bx-6,ty,bx-30-k*16,110,'#e6e6e6');ln(bx+6,ty,bx+30+k*16,110,'#e6e6e6');}X.globalAlpha=1;
  for(let i=0;i<72;i++){R(bx-14+i*.38,38+i,3,1,'#f0f0f0');R(bx+14-i*.38,38+i,3,1,'#dcdcdc');}R(130,110,190,3,'#cfcac2');R(130,113,190,1,'#77746e');
  river(124,16,'#56664a');R(0,140,W,2,'#5b5f66');R(0,143,W,1,'#5b5f66');const tx=((t*70)%700)-360;for(let c=0;c<4;c++){R(tx+c*30,128+12,28,0,'#000');R(tx+c*30,131,28,9,'#cfd6dc');R(tx+c*30,131,28,2,'#01A9A7');for(let w=0;w<4;w++)R(tx+c*30+3+w*6,134,4,3,'#1d2a33');}
  highway();sign(4,100,'MARGINAL PINHEIROS','#1f6f3f');lamp(120);lamp(300);};
LM.tiete=function(t){mids(MID.std);
  river(118,22,'#6b6a4a');R(150,96,170,4,'#bfb8a8');for(let a=0;a<3;a++){const cx=180+a*50;for(let i=-20;i<=20;i++){const yy=100+Math.round(18*(1-(i/20)**2));R(cx+i,yy,1,2,'#a9a293');}R(cx-22,100,3,40,'#a9a293');}R(150,95,170,1,'#ddd6c6');
  R(0,140,W,10,'#6f8f4f');[20,60,300].forEach(x=>tree(x,'#3c7f46',150));highway();sign(4,100,'MARGINAL TIETE','#1f6f3f');lamp(130);lamp(260);};
/* ---------- convivência ---------- */
const FURN={paulista:['bench',152,'bench',200],augusta:['table',150,'table',196],republica:['bench',140,'bench',176,'bench',212],liberdade:['bench',150,'bench',198],santa:['beach',150,'beach',176,'beach',202],faria:['bench',150,'bench',200],pinheiros:['step',140,'step',190],ibira:['canga',146,'canga',190],marginal:['bench',150,'bench',196],tiete:['bench',150,'bench',196]};
function seatsOf(pl){const f=FURN[pl]||[],out=[];for(let i=0;i<f.length;i+=2){const k=f[i],x=f[i+1];const n=k==='step'?3:2;for(let j=0;j<n;j++)out.push({x:x+4+j*(k==='step'?9:11),k,dir:k==='table'?(j?-1:1):1});}return out;}
function drawFurn(pl){const f=FURN[pl]||[];for(let i=0;i<f.length;i+=2){const k=f[i],x=f[i+1],y=GY+3;
  if(k==='bench'){R(x,y-14,20,2,'#7a5434');R(x,y-11,20,1,'#7a5434');R(x,y-7,20,2,'#9a6a40');R(x+1,y-5,1,5,'#3b3f48');R(x+18,y-5,1,5,'#3b3f48');R(x+1,y-14,1,7,'#3b3f48');R(x+18,y-14,1,7,'#3b3f48');}
  if(k==='table'){R(x+1,y-4,3,1,'#e53935');R(x+2,y-3,1,3,'#e53935');R(x+11,y-4,3,1,'#e53935');R(x+12,y-3,1,3,'#e53935');R(x+5,y-8,6,1,'#e53935');R(x+7,y-7,2,7,'#e53935');R(x+6,y-10,1,2,'#ffd23f');R(x+9,y-10,1,2,'#8a5a2b');}
  if(k==='beach'){R(x,y-4,8,1,'#2f6fd8');R(x,y-8,1,4,'#2f6fd8');R(x+1,y-3,1,3,'#aaa');R(x+7,y-3,1,3,'#aaa');R(x+10,y-4,8,1,'#ff9a4a');R(x+10,y-8,1,4,'#ff9a4a');R(x+11,y-3,1,3,'#aaa');R(x+17,y-3,1,3,'#aaa');}
  if(k==='canga'){R(x-1,y-1,22,3,'#ff6b8a');R(x+3,y-1,2,3,'#f6c84c');R(x+11,y-1,2,3,'#f6c84c');R(x+17,y-3,3,2,'#c9a26a');}
  if(k==='step'){R(x-2,y-4,28,4,'#9b9790');R(x-2,y-4,28,1,'#c5c1b9');}}}
