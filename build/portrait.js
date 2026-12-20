function avatar(c,a){const g=c.getContext('2d'),S=c.width/32;g.setTransform(S,0,0,S,0,0);g.clearRect(0,0,32,32);g.imageSmoothingEnabled=false;
  const px=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h)};
  const ell=(cx,cy,rx,ry,col,yMax=99,yMin=-99)=>{g.fillStyle=col;for(let y=Math.floor(cy-ry);y<=Math.ceil(cy+ry);y++){if(y>yMax||y<yMin)continue;for(let x=Math.floor(cx-rx);x<=Math.ceil(cx+rx);x++){const dx=(x+.5-cx)/rx,dy=(y+.5-cy)/ry;if(dx*dx+dy*dy<=1)g.fillRect(x,y,1,1);}}};
  const ring=(cx,cy,rx,ry,col,yMax)=>{g.fillStyle=col;for(let y=Math.floor(cy-ry-1);y<=yMax;y++)for(let x=Math.floor(cx-rx-1);x<=Math.ceil(cx+rx+1);x++){const dx=(x+.5-cx),dy=(y+.5-cy),d=dx*dx/(rx*rx)+dy*dy/(ry*ry),d2=dx*dx/((rx-1.3)**2)+dy*dy/((ry-1.3)**2);if(d<=1&&d2>1)g.fillRect(x,y,1,1);}};
  const hc=a.hair,hl=shade(hc,32),hd=shade(hc,-35),ho=shade(hc,-60),sk=a.skin,sd=shade(sk,-14),ac=a.accC||'#1d1f26',s=a.style,acc=a.acc,face=a.face||'none',sh=a.shirt;
  // cabelo de trás
  if(s==='afro'){ell(16,12,13.5,12,ho);ell(16,12,12.5,11,hc);ell(18,16,10,7,hd,99,15);ell(10,6,3.5,2.2,hl);}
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
  const cap=(yMax)=>{ell(16,10,8.2,6.2,ho,yMax);ell(16,10,7.5,5.5,hc,yMax);ell(13,7,3,1.4,hl);};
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
