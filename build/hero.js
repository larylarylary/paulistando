function hero(x,y,a,t,walk,dir=1,mark=1,sit=0,em=null){
  const st=walk?((t*8)|0)%2:0;x=Math.round(x);y=Math.round(y);
  const hc=a.hair,ac=a.accC||'#1d1f26',hs=a.style,acc=a.acc,sk=a.skin,sh=a.shirt,pc=a.pantsC||'#2b2f45',top=a.top||'tee',bot=top==='dress'?'dress':(a.bottom||'pants'),curvy=a.body==='curvas',face=a.face||'none',f=dir>0?1:0;
  const tb=Date.now()/1000,bt=Math.floor(tb*4),b4=bt%4,b2=bt%2;let leg='stand',armM=null,dx=0;
  let oy=sit?2:0;if(em==='dance')oy-=Math.abs(Math.sin(t*10))*2|0;
  if(!sit&&em){
    if(em==='pass'){leg=['kickL','stand','kickR','stand'][b4];armM='bounce';oy+=b2;}
    else if(em==='quad'){dx=[0,1,1,0][b4];oy+=[0,0,1,1][b4];armM='hips';}
    else if(em==='robo'){armM=b2?'roboA':'roboB';dx=0;}
    else if(em==='ombro'){armM=b2?'shL':'shR';}
    else if(em==='sarra'){leg=b2?'wide':'stand';oy+=b2?3:0;armM=b2?'out':'down';}
    else if(em==='treme'){dx=(Math.floor(tb*20)%2)?1:-1;armM='down';}
  }
  x+=dx;const Y=y+oy;
  // pernas
  const legC=k=>bot==='pants'?pc:(bot==='shorts'&&k<3)?pc:sk;
  if(sit){R(dir>0?x-2:x-5,y-8,8,3,bot==='pants'?pc:bot==='shorts'?pc:sk);R(dir>0?x+3:x-5,y-5,3,4,bot==='pants'?pc:sk);R(dir>0?x+3:x-6,y-1,4,1,'#151515');if(bot==='skirt'||bot==='dress')R(dir>0?x-3:x-4,y-9,7,3,bot==='dress'?sh:pc);}
  else if(leg==='kickL'||leg==='kickR'){const L=leg==='kickL';for(let k=0;k<7;k++){(L?R(x+1,y-8+k,2,1,legC(k)):R(x-2,y-8+k,2,1,legC(k)));}R(L?x+1:x-3,y-1,3,1,'#151515');
    const lx=L?x-2:x+1;for(let k=0;k<4;k++)R(lx,y-8+k,2,1,legC(k));R(L?x-4:x+3,y-5,3,2,legC(4));R(L?x-6:x+5,y-4,2,1,'#151515');}
  else if(leg==='wide'){for(let k=0;k<5;k++){R(x-2-(k>>1),y-5+k-3,2,1,legC(k+2));R(x+1+(k>>1),y-5+k-3,2,1,legC(k+2));}R(x-6,y-1,3,1,'#151515');R(x+4,y-1,3,1,'#151515');}
  else{const lA=st?1:0,lB=st?0:1;for(let k=0;k<7;k++){R(x-2,y-8+k+(k>5?-lA:0),2,1,legC(k));R(x+1,y-8+k+(k>5?-lB:0),2,1,legC(k));}
    R(x-3,y-1-lA,3,1,'#151515');R(x+1,y-1-lB,3,1,'#151515');
    if(bot==='skirt'){R(x-3,Y-9,7,3,pc);R(x-4,Y-7,9,2,pc);}if(bot==='dress'){R(x-3,Y-9,7,2,sh);R(x-4,Y-7,9,3,sh);R(x-4,Y-5,9,1,'#0002');}}
  // cabelo longo atrás
  if(hs==='long'||hs==='braids')R(x-4,Y-24,8,hs==='braids'?12:10,hc);
  // tronco
  if(curvy){R(x-3,Y-17,7,3,sh);R(x-2,Y-14,5,2,sh);R(x-3,Y-12,7,3,sh);R(x-2,Y-16,5,1,'#ffffff30');}
  else{R(x-4,Y-17,9,2,sh);R(x-3,Y-15,7,6,sh);R(x-3,Y-17,7,1,'#ffffff30');}
  if(bot==='pants'||bot==='shorts'||bot==='skirt')R(x-3,Y-10,7,1,'#0003');
  // braços
  const sw=top==='tank'?0:2,ax=curvy?4:5;
  const arm=(ax0,up,phase)=>{if(up){R(ax0,Y-21,1,5,sk);R(ax0,Y-17,1,sw,sh);return;}const d=walk&&!sit?(phase?1:0):0;R(ax0,Y-17,1,7-d,sk);if(sw)R(ax0,Y-17,1,sw,sh);};
  if(em==='wave'){arm(x-ax,0,0);const up=Math.sin(t*12)>0;R(x+ax-(up?0:0),Y-22+(up?0:1),1,6,sk);R(x+ax+(up?1:0),Y-23,1,1,sk);}
  else if(em==='dance'){const s=Math.sin(t*10)>0;arm(x-ax,s,0);arm(x+ax,!s,0);}
  else if(armM==='bounce'){[x-ax,x+ax].forEach((a0,i)=>{const s=a0<x?-1:1;R(a0,Y-17,1,3,sk);if(sw)R(a0,Y-17,1,sw,sh);R(a0+s,Y-14-(b2?1:0),1,2,sk);});}
  else if(armM==='hips'){[x-ax,x+ax].forEach(a0=>{const s=a0<x?-1:1;R(a0+s,Y-17,1,3,sk);if(sw)R(a0+s,Y-17,1,sw,sh);R(a0,Y-14,1,2,sk);});}
  else if(armM==='roboA'||armM==='roboB'){const A=armM==='roboA';[[x-ax,-1,A],[x+ax,1,!A]].forEach(([a0,s,up])=>{R(a0+(s<0?-2:0),Y-17,3,1,sk);if(sw)R(a0+(s<0?-1:0),Y-17,2,1,sh);if(up)R(a0+s*2,Y-21,1,4,sk);else R(a0+s*2,Y-17,1,4,sk);});}
  else if(armM==='shL'||armM==='shR'){const L=armM==='shL';arm(x-ax,0,0);arm(x+ax,0,0);R(L?x-ax:x+ax,Y-18,1,1,sh);R(L?x-ax+1:x+ax-1,Y-18,1,1,sh);}
  else if(armM==='out'){[x-ax,x+ax].forEach(a0=>{const s=a0<x?-1:1;R(a0+(s<0?-3:0),Y-16,4,1,sk);if(sw)R(a0+(s<0?-1:0),Y-16,2,1,sh);});}
  else if(armM==='down'){arm(x-ax,0,0);arm(x+ax,0,0);}
  else{arm(x-ax,0,st);arm(x+ax,0,!st);}
  // pescoço e cabeça
  R(x-1,Y-19,2,2,sk);R(x-3,Y-26,6,7,sk);R(x-3,Y-26,1,1,'#0000');
  const ex=dir>0?0:-1;R(x-2+ex+1,Y-23,1,2,'#1a1530');R(x+1+ex+1,Y-23,1,2,'#1a1530');
  if(face==='lashes'||face==='both'){R(x-3+ex+1,Y-24,1,1,'#1a1530');R(x+2+ex+1,Y-24,1,1,'#1a1530');}
  if(face==='lips'||face==='both')R(x-1+ex+1,Y-21,2,1,'#d63a5a');else R(x+ex+1-(dir>0?0:1),Y-21,1,1,shade(sk,-28));
  if(face==='stache')R(x-2+ex+1,Y-21,4,1,hc);
  if(face==='beard'){R(x-3,Y-23,1,3,hc);R(x+2,Y-23,1,3,hc);R(x-3,Y-21,6,2,hc);R(x-2,Y-20,4,1,hc);R(x+ex+1-(dir>0?0:1),Y-21,1,1,shade(sk,-28));}
  // cabelo
  const hl=shade(hc,30),hd=shade(hc,-30),row=(yy,x0,x1,c)=>R(x0,yy,x1-x0+1,1,c);
  if(hs==='short'){row(Y-28,x-2,x+1,hc);row(Y-27,x-3,x+2,hc);row(Y-26,x-3,x+2,hc);R(x-3,Y-25,1,2,hc);R(x+2,Y-25,1,1,hc);R(x-1,Y-28,2,1,hl);row(Y-26,x-2,x+1,hd);}
  if(hs==='buzz'){row(Y-27,x-2,x+1,hd);R(x-3,Y-26,1,1,hd);R(x+2,Y-26,1,1,hd);}
  if(hs==='curly'){[[x-3,Y-29],[x,Y-30],[x+2,Y-29],[x-4,Y-27],[x+3,Y-27],[x-4,Y-25],[x+3,Y-25]].forEach(([cx,cy])=>{R(cx,cy,2,2,hc);R(cx,cy,1,1,hl);});row(Y-28,x-3,x+2,hc);row(Y-27,x-3,x+2,hd);}
  if(hs==='afro'){row(Y-32,x-2,x+1,hc);row(Y-31,x-4,x+3,hc);for(let k=30;k>=27;k--)row(Y-k,x-5,x+4,hc);for(let k=26;k>=23;k--){row(Y-k,x-5,x-4,hc);row(Y-k,x+3,x+4,hc);}R(x-4,Y-22,1,1,hc);R(x+3,Y-22,1,1,hc);
    row(Y-31,x-3,x-1,hl);R(x-4,Y-30,1,2,hl);row(Y-27,x-3,x+2,hd);R(x+4,Y-26,1,4,hd);}
  if(hs==='long'){row(Y-28,x-2,x+1,hc);row(Y-27,x-3,x+2,hc);row(Y-26,x-4,x+3,hc);R(x-4,Y-25,1,8,hc);R(x+3,Y-25,1,8,hc);R(x-1,Y-28,2,1,hl);R(x,Y-27,1,2,hd);}
  if(hs==='bun'){row(Y-28,x-2,x+1,hc);row(Y-27,x-3,x+2,hc);R(x-3,Y-26,1,2,hc);R(x+2,Y-26,1,2,hc);row(Y-31,x-1,x,hc);row(Y-30,x-2,x+1,hc);row(Y-29,x-1,x,hc);R(x-1,Y-31,1,1,hl);}
  if(hs==='pony'){row(Y-28,x-2,x+1,hc);row(Y-27,x-3,x+2,hc);R(x-3,Y-26,1,2,hc);R(x+2,Y-26,1,2,hc);const px=dir>0?x-5:x+3;R(px,Y-26,2,2,hc);R(px+(dir>0?0:1),Y-24,1,5,hc);R(dir>0?x-4:x+3,Y-27,1,1,'#ff5d6c');R(x-1,Y-28,2,1,hl);}
  if(hs==='braids'){row(Y-28,x-2,x+1,hc);row(Y-27,x-3,x+2,hc);row(Y-26,x-4,x+3,hc);R(x,Y-28,1,2,hd);for(let k=0;k<12;k++){R(x-5,Y-25+k,1,1,k%2?hd:hc);R(x+4,Y-25+k,1,1,k%2?hd:hc);}}
  // acessórios
  if(acc==='cap'){R(x-4,Y-29,8,3,ac);R(dir>0?x+3:x-6,Y-27,3,1,ac);R(x-3,Y-29,6,1,'#ffffff30');}
  if(acc==='hat'){R(x-2,Y-32,5,4,ac);R(x-5,Y-28,11,1,ac);R(x-2,Y-29,5,1,'#0004');}
  if(acc==='beanie'){R(x-4,Y-30,8,4,ac);R(x-4,Y-27,8,1,'#ffffff30');R(x-1,Y-31,2,1,ac);}
  if(acc==='glasses'){R(x-3+ex+1,Y-24,3,2,'#1a1530');R(x+1+ex+1,Y-24,3,2,'#1a1530');R(x-2+ex+1,Y-23,1,1,'#7fb0ff');R(x+2+ex+1,Y-23,1,1,'#7fb0ff');}
  if(acc==='phones'){R(x-4,Y-29,8,1,'#222');R(x-4,Y-28,1,2,'#222');R(x+3,Y-28,1,2,'#222');R(x-5,Y-25,2,3,'#e33');R(x+3,Y-25,2,3,'#e33');R(dir>0?x+3:x-4,Y-22,1,2,'#222');R(dir>0?x+1:x-3,Y-21,2,1,'#222');}
  const tp=Y-33-(hs==='afro'||acc==='hat'?2:0);
  if(mark){R(x-1,tp,3,1,'#f6c84c');R(x,tp+1,1,1,'#f6c84c');}
  if(em==='laugh'&&((t*4)|0)%2)txt('HAHA',x-7,tp-7,'#fff');
  if(em==='heart'){const hy=tp-7-((t*6)%4|0);R(x-2,hy,2,1,'#ff5d8a');R(x+1,hy,2,1,'#ff5d8a');R(x-2,hy+1,5,1,'#ff5d8a');R(x-1,hy+2,3,1,'#ff5d8a');R(x,hy+3,1,1,'#ff5d8a');}
}
function shade(h,p){const n=parseInt(h.slice(1,7),16);let r=n>>16,g=n>>8&255,b=n&255;const f=v=>Math.max(0,Math.min(255,Math.round(p<0?v*(1+p/100):v+(255-v)*p/100)));return '#'+[f(r),f(g),f(b)].map(v=>v.toString(16).padStart(2,'0')).join('');}
const HEROTOP=a=>36+(a.style==='afro'||a.acc==='hat'?2:0);
function avatar(c,a){const g=c.getContext('2d'),S=c.width/32;g.setTransform(S,0,0,S,0,0);g.clearRect(0,0,32,32);g.imageSmoothingEnabled=false;
  const px=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h)};
  const ell=(cx,cy,rx,ry,col,yMax=99,yMin=-99)=>{g.fillStyle=col;for(let y=Math.floor(cy-ry);y<=Math.ceil(cy+ry);y++){if(y>yMax||y<yMin)continue;for(let x=Math.floor(cx-rx);x<=Math.ceil(cx+rx);x++){const dx=(x+.5-cx)/rx,dy=(y+.5-cy)/ry;if(dx*dx+dy*dy<=1)g.fillRect(x,y,1,1);}}};
  const ring=(cx,cy,rx,ry,col,yMax)=>{g.fillStyle=col;for(let y=Math.floor(cy-ry-1);y<=yMax;y++)for(let x=Math.floor(cx-rx-1);x<=Math.ceil(cx+rx+1);x++){const dx=(x+.5-cx),dy=(y+.5-cy),d=dx*dx/(rx*rx)+dy*dy/(ry*ry),d2=dx*dx/((rx-1.3)**2)+dy*dy/((ry-1.3)**2);if(d<=1&&d2>1)g.fillRect(x,y,1,1);}};
  const hc=a.hair,hl=shade(hc,parseInt(a.hair.slice(1,3),16)<60?14:26),hd=shade(hc,-35),ho=shade(hc,-60),sk=a.skin,sd=shade(sk,-14),ac=a.accC||'#1d1f26',s=a.style,acc=a.acc,face=a.face||'none',sh=a.shirt;
  // cabelo de trás
  if(s==='afro'){ell(16,12,13.5,12,ho);ell(16,12,12.5,11,hc);ell(18,16,10,7,hd,99,15);ell(10,6,2.6,1.4,hl);}
  if(s==='long'||s==='braids'){ell(16,12,9.5,8.5,ho);px(6,12,20,17,ho);ell(16,12,8.5,7.5,hc);px(7,12,18,16,hc);px(7,24,18,4,hd);
    if(s==='braids')for(let y=13;y<28;y+=2){px(7,y,2,1,hd);px(23,y,2,1,hd);}}
  if(s==='pony'){ell(25,16,3.3,7,ho);ell(25,16,2.5,6.2,hc);px(25,12,1,7,hd);}
  // tronco
  const curvy=a.body==='curvas';
  if(a.top==='tank'){ell(16,33,curvy?11.5:13,9,sk);px(11,25,10,7,sh);px(11,25,2,3,sh);px(19,25,2,3,sh);}
  else{ell(16,33,curvy?11.5:13,9,shade(sh,-25));ell(16,33.4,curvy?10.8:12.3,8.4,sh);px(9,25,14,1,shade(sh,18));}
  if(a.top==='dress')px(13,26,6,1,'#ffffff40');
  // pescoço, orelhas, rosto
  px(13,21,6,5,sd);ell(9.6,16,1.6,2.2,sd);ell(22.4,16,1.6,2.2,sd);
  ell(16,15,6.6,8,sk);ell(18.5,19.5,3.5,2.5,sd,22,20);
  // sobrancelhas, olhos, nariz, boca
  px(11,13,3,1,hd);px(18,13,3,1,hd);
  px(12,15,2,2,'#1a1530');px(18,15,2,2,'#1a1530');px(12,15,1,1,'#ffffffb0');px(18,15,1,1,'#ffffffb0');
  if(face==='lashes'||face==='both'){px(11,14,3,1,'#1a1530');px(18,14,3,1,'#1a1530');px(10,14,1,1,'#1a1530');px(21,14,1,1,'#1a1530');}
  px(16,17,1,2,sd);
  if(face==='lips'||face==='both'){px(14,20,4,1,'#d63a5a');px(15,21,2,1,'#b02a48');}else px(15,20,3,1,shade(sk,-35));
  if(face==='stache'){px(13,19,6,1,hd);px(14,19,4,1,hc);}
  if(face==='beard'){ell(16,18,7,6,hd,24,18);ell(16,18,6.3,5.3,hc,23,18);px(10,14,1,5,hc);px(21,14,1,5,hc);px(15,20,3,1,shade(sk,-35));}
  // cabelo da frente
  const cap=(yMax)=>{ell(16,10,8.2,6.2,ho,yMax);ell(16,10,7.5,5.5,hc,yMax);ell(13,7,2.2,1,hl);};
  if(s==='short'){cap(11);px(9,11,2,4,hc);px(21,11,2,3,hc);px(12,10,8,1,hd);}
  if(s==='buzz'){ell(16,10,7.2,5,hd,10);ell(16,10,6.4,4.3,shade(hc,8),9);}
  if(s==='curly'){[[10,11],[12,7.5],[16,6.5],[20,7.5],[22,11],[16,9],[9,14],[23,14]].forEach(([cx,cy])=>{ell(cx,cy,2.9,2.9,ho);});[[10,11],[12,7.5],[16,6.5],[20,7.5],[22,11],[16,9],[9,14],[23,14]].forEach(([cx,cy])=>{ell(cx,cy,2.3,2.3,hc);px(cx-1,cy-1,1,1,hl);});}
  if(s==='afro'){ell(16,9,7.4,3.4,hc,10);px(10,10,12,1,hd);}
  if(s==='long'||s==='braids'){cap(11);px(16,5,1,5,hd);px(8,11,2,11,hc);px(22,11,2,11,hc);px(9,12,1,9,hd);}
  if(s==='bun'){cap(11);px(9,11,1,3,hc);px(22,11,1,3,hc);ell(16,3.5,3.8,3.2,ho);ell(16,3.5,3.1,2.5,hc);px(15,2,1,1,hl);}
  if(s==='pony'){cap(11);px(9,11,1,3,hc);px(22,11,1,3,hc);px(22,9,2,2,'#ff5d6c');}
  if(s==='none')px(13,8,3,1,shade(sk,25));
  // acessórios
  if(acc==='cap'){ell(16,9.5,8.4,5.6,shade(ac,-35),10);ell(16,9.5,7.8,5,ac,10);px(17,10,11,2,shade(ac,-25));px(16,4,1,1,shade(ac,30));ell(13,7,2.5,1.2,shade(ac,25));}
  if(acc==='hat'){px(10,2,12,7,shade(ac,-30));px(11,3,10,6,ac);px(10,7,12,1,shade(ac,-45));px(4,9,24,2,shade(ac,-15));px(4,9,24,1,ac);}
  if(acc==='beanie'){ell(16,9,8.8,6.5,shade(ac,-35),11);ell(16,9,8.2,6,ac,11);px(7,9,18,3,shade(ac,18));for(let x=8;x<25;x+=2)px(x,9,1,3,shade(ac,-10));ell(16,2,2.2,2,shade(ac,25));}
  if(acc==='glasses'){const fr='#1a1530';[[10,13],[17,13]].forEach(([x,y])=>{px(x,y,5,1,fr);px(x,y+4,5,1,fr);px(x,y,1,5,fr);px(x+4,y,1,5,fr);px(x+1,y+1,1,1,'#ffffff60');});px(15,15,2,1,fr);}
  if(acc==='phones'){ring(16,11,9.6,9,'#2a2a2a',12);px(5,12,4,8,'#222');px(6,13,3,6,'#e33');px(23,12,4,8,'#222');px(23,13,3,6,'#e33');px(23,20,1,1,'#222');px(19,21,4,1,'#222');px(18,21,1,1,'#555');}
}
