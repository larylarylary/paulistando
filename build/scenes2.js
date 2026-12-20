/* ---------- trechos: Paulista, Galerias, Centro ---------- */
const PSEG=['pciclista','pims','pconj','paulista','ptrianon','pmatarazzo','pfiesp','pitau','pjapan'];
const SEGS={paulista:PSEG,republica:['republica','rgal'],se:['smart','secat','sescdp'],luz:['luz','lpina'],anhanga:['anhteatro','anhcha','anhvale','anhsta','anhsky'],pinheiros:['pinheiros','pordosol'],jaragua:['jtrilha','jpico']};
const SEGDEF={paulista:3,republica:0,se:1,luz:0,anhanga:2,pinheiros:0,jaragua:0};
const SEGN={anhteatro:'Theatro Municipal',anhcha:'Viaduto do Chá e Shopping Light',anhsta:'Viaduto Santa Ifigênia',pinheiros:'Becos de Pinheiros',pmatarazzo:'Cidade Matarazzo',sescdp:'Sesc Parque Dom Pedro II',anhvale:'Vale do Anhangabaú',anhsky:'Mirante do Vale e Sampa Sky',pordosol:'Praça do Pôr do Sol',jtrilha:'Trilha do Jaraguá',jpico:'Pico do Jaraguá',luz:'Estação da Luz',lpina:'Pinacoteca e Jardim da Luz',pciclista:'Praça do Ciclista',pims:'IMS Paulista',pconj:'Conjunto Nacional',paulista:'MASP',ptrianon:'Parque Trianon',pfiesp:'FIESP',pitau:'I Cultural e Sesc',pjapan:'Japan House e Casa das Rosas',republica:'Praça da República',rgal:'Galeria do Rock e 7 de Abril',secat:'Catedral da Sé',smart:'Martinelli e Farol Santander'};
const SETUPAS={anhteatro:'walk',anhcha:'walk',anhsta:'walk',pmatarazzo:'paulista',sescdp:'walk',anhvale:'walk',anhsky:'walk',pordosol:'walk',jtrilha:'walk',jpico:'walk',luz:'walk',lpina:'walk',pciclista:'paulista',pims:'paulista',pitau:'paulista',pjapan:'paulista',pconj:'paulista',ptrianon:'paulista',pfiesp:'paulista',rgal:'walk',secat:'walk',smart:'walk'};
function paving(c1='#9b9790',c2='#8c8881'){R(0,GY,W,H-GY,c1);for(let i=0;i<44;i++)R((i*26)%W+((i/12|0)%2)*13,GY+5+(i/12|0)*8,20,5,c2);}
LM.pconj=function(t){mids(MID.std);R(14,64,292,86,'#d8d2c4');R(14,64,292,2,'#efe9dc');for(let y=70;y<136;y+=7){R(18,y,284,4,'#3c4656');for(let x=18;x<302;x+=9)R(x,y,1,4,'#9aa3ad');}
  R(14,136,292,14,'#b9b2a3');for(let x=24;x<300;x+=34){R(x,139,24,11,'#2a2f38');R(x+2,141,20,4,P.win);}R(120,52,80,12,'#c42f2f');txt('CONJUNTO NACIONAL',123,55,'#fff');
  R(150,128,40,8,'#1b1e24');txt('LIVRARIA',154,130,'#f6c84c');tree(8,'#2f7a40');tree(312,'#2f7a40');lamp(100);lamp(230);};
LM.ptrianon=function(t){R(0,70,W,80,'#2f6b3a');for(let i=0;i<18;i++){const x=i*19-6,h=40+((i*37)%30);R(x+7,GY-h+20,3,h-20,'#4a3324');R(x,GY-h,18,24,['#2f7a40','#3a8a4a','#276b36'][i%3]);R(x+3,GY-h-4,12,6,['#3a8a4a','#2f7a40'][i%2]);R(x+2,GY-h+2,5,3,'#ffffff18');}
  for(let x=0;x<W;x+=6)R(x,132,1,18,'#2b2f36');R(0,132,W,1,'#2b2f36');R(0,141,W,1,'#2b2f36');R(140,120,40,30,'#3b3f48');R(144,124,32,26,'#1b2b20');R(142,112,36,9,'#2e7d32');R(142,112,36,1,'#5cb85c');txt('TRIANON',146,114,'#fff');lamp(60);lamp(260);};
LM.pfiesp=function(t){mids(MID.std);
  for(let y=0;y<112;y++){const w=Math.round(58+y*.5),x=200-w/2|0;R(x,38+y,w,1,'#1d2129');}
  for(let y=42;y<148;y+=5){const w=Math.round(58+(y-38)*.5),x0=200-w/2|0;for(let x=x0+2;x<x0+w-2;x+=4){const on=Math.sin(t*2+x*.09+y*.13)>.2;R(x,y,2,2,on?['#ff5d6c','#f6c84c','#5ee0b0','#6aa8ff'][((x+y)>>3)%4]:'#2c323d');}}
  tree(40,'#2f7a40');tree(70,'#3a8a4a');sign(4,96,'AV PAULISTA');lamp(130);lamp(290);};
LM.rgal=function(t){R(0,20,W,130,P.mid);
  // Galeria do Rock (Grandes Galerias, 1963): fachada ondulada, faixas horizontais claras e fitas de janela, ~7 andares
  const X0=168,X1=312,top=GY-108;
  for(let x=X0;x<X1;x++){const u=(x-X0)/(X1-X0),wv=Math.sin(u*Math.PI*2.2),lit=Math.round(wv*18),bulge=Math.round(wv*3);
    const y0=top-bulge;R(x,y0,1,GY-26-y0,shade('#d9d6cc',lit));
    for(let f=0;f<7;f++){const fy=y0+6+f*11+Math.round(bulge*f/7);R(x,fy,1,6,shade('#2c3846',lit>>1));if((x+f*3)%9===0)R(x,fy,1,6,shade('#22303d',lit>>1));R(x,fy+6,1,1,shade('#f2efe6',lit));}}
  R(X0,top-4,X1-X0,3,'#bdb9ad');
  // térreo: entrada aberta, lojas e cartazes
  R(X0,GY-26,X1-X0,26,'#3a3a40');R(X0+44,GY-22,56,22,'#141418');for(let i=0;i<4;i++)R(X0+48+i*13,GY-18,9,2,'#e8762c80');
  const posters=['#ff4d6d','#f6c84c','#4fc3f7','#b388ff','#fff','#7ed957'];for(let i=0;i<14;i++){const px=X0+4+i*(i<6?6:9)+(i<6?0:52);if(px>X1-8)break;R(px,GY-22+(i%3)*4,5,6,posters[i%6]);}
  R(X0+30,GY-36,84,9,'#141418');txt('GALERIA DO ROCK',X0+33,GY-34,'#f2efe6');
  // Galeria 7 de Abril (vizinha, mais baixa)
  R(18,48,130,102,'#c9bda5');R(18,48,130,3,'#ddd2bb');for(let y=56;y<114;y+=11){R(22,y,122,6,'#3a4352');for(let x=22;x<144;x+=10)R(x,y,1,6,'#c9bda5');}
  R(48,120,70,30,'#2a2f38');R(52,124,62,26,'#14161b');R(30,108,106,9,'#1b1e24');txt('GALERIA 7 DE ABRIL',33,110,'#f6c84c');paving();lamp(158);};
LM.secat=function(t){
  R(110,74,100,76,'#8d8a7c');R(110,74,100,2,'#a8a596');for(const tx of[110,186]){R(tx,40,24,110,'#857f70');for(let y=0;y<18;y++){const w=Math.max(1,24-y*1.4|0);R(tx+12-w/2,22+y,w,1,'#4f8a74');}R(tx+11,14,2,8,'#4f8a74');for(let y=56;y<140;y+=14)R(tx+9,y,6,9,'#2b2f3a');}
  for(let y=0;y<16;y++){const w=Math.round(Math.sqrt(256-y*y)*1.6);R(160-w,74-y,w*2,1,'#5e9a82');}R(158,52,4,8,'#5e9a82');
  for(let y=-7;y<=7;y++){const w=Math.round(Math.sqrt(49-y*y));R(160-w,98+y,w*2,1,'#3b4a7a');}R(159,91,2,14,'#d6b25a');R(153,97,14,2,'#d6b25a');
  R(146,118,28,32,'#3b3226');for(let y=0;y<14;y++){const w=Math.round(Math.sqrt(196-y*y));R(160-w,118-y+0,w*2,1,'#3b3226');}
  for(const px of[30,62,262,294]){R(px,104,3,46,'#7a6a4a');for(let k=0;k<5;k++){R(px-10+k*2,100-k%2*2,8,2,'#2f7a40');R(px+4-k*2,100-k%2*2,8,2,'#3a8a4a');}}
  paving('#a49f96','#958f86');sign(4,88,'PRACA DA SE','#3a3a6a');};
LM.smart=function(t){mids(MID.std);
  R(30,34,78,116,'#d9b9a4');R(30,34,78,2,'#efd2bf');for(let y=40;y<146;y+=6)for(let x=34;x<104;x+=6)R(x,y,3,4,'#5a4a42');R(44,24,50,10,'#cfae98');R(56,14,26,10,'#c4a38e');R(66,6,6,8,'#c4a38e');
  R(196,46,60,104,'#cfc6b2');R(204,30,44,16,'#c4bba6');R(212,16,28,14,'#b9b09a');R(220,6,12,10,'#b0a790');R(225,-6,2,12,'#888');if(Math.sin(t*3)>0)R(225,-7,2,2,'#ff4040');
  for(let y=50;y<146;y+=5)for(let x=200;x<252;x+=5)R(x,y,2,3,'#3d4554');for(let y=34;y<46;y+=4)for(let x=208;x<244;x+=5)R(x,y,2,2,'#3d4554');
  R(186,40,10,8,'#c42f2f');txt('SP',187,42,'#fff');paving('#a49f96','#958f86');sign(116,96,'RUA SAO BENTO','#1d4f9c');lamp(150);lamp(300);};
Object.assign(FURN,{pconj:['bench',150,'bench',198],ptrianon:['bench',150,'bench',196,'bench',240],pfiesp:['bench',126,'bench',160],rgal:['step',140,'step',176],secat:['bench',140,'bench',200],smart:['bench',140,'bench',180]});
/* ---------- abertura: horizonte de SP ---------- */
function skyline(t){const s=['#1b1f4b','#3b2b6b','#7a3b6e','#c4506a','#ef7a5a','#f7b267'];for(let i=0;i<6;i++){R(0,i*22,W,22,s[i]);if(i<5)for(let y=i*22+18;y<i*22+22;y++)for(let x=(y%2);x<W;x+=2)R(x,y,1,1,s[i+1]);}
  R(0,132,W,48,s[5]);const cx=230,cy=118;for(let y=-18;y<=0;y++){const w=Math.sqrt(324-y*y)|0;R(cx-w,cy+y,w*2,1,'#ffe08a');}
  seed=11;for(let x=-4;x<W;){const w=8+(rnd()*14|0),h=30+(rnd()*44|0);R(x,150-h,w,h+30,'#5b3d63');x+=w;}
  seed=29;for(let x=-4;x<W;){const w=10+(rnd()*16|0),h=40+(rnd()*60|0);R(x,152-h,w,h+30,'#2a2040');for(let y=152-h+4;y<150;y+=5)for(let xx=x+2;xx<x+w-2;xx+=4)if(rnd()<.35)R(xx,y,2,2,Math.sin(t+xx*y)>.9?'#fff3c0':'#ffd88a');x+=w+1;}
  R(40,40,20,112,'#1d1830');R(44,30,12,10,'#1d1830');R(49,20,2,10,'#1d1830');
  R(96,22,22,130,'#1d1830');R(100,14,14,8,'#1d1830');R(106,4,2,10,'#1d1830');if(Math.sin(t*3)>0)R(106,3,2,2,'#ff4040');
  for(let r=0;r<52;r+=2){const off=Math.round(3*Math.sin(r/52*Math.PI*2));R(150+off,100+r,60,2,r%4?'#231c38':'#2c2446');}
  R(262,60,8,92,'#1d1830');for(let i=0;i<3;i++)R(272+i*12,30+i*6,1,122-i*6,'#1d1830');R(272,30,1,1,'#ff4040');R(284,36,1,1,'#ff4040');
  R(0,152,W,28,'#141022');for(let x=((-t*30)%40+40)%40-40;x<W;x+=40){R(x,164,10,3,'#ffe6a8');R(x+20,170,8,3,'#ff5050');}
}

LM.pciclista=function(t){mids(MID.wide);R(0,118,W,32,'#6fa557');for(let i=0;i<9;i++)tree(14+i*38,['#2f7a40','#3a8a4a'][i%2],134);
  const bx=150;R(bx-16,106,32,3,'#d8d8d8');R(bx-18,92,3,30,'#c42f2f');R(bx+15,92,3,30,'#c42f2f');for(let a=0;a<12;a++){R(bx-17+Math.cos(a/12*6.28)*9,114+Math.sin(a/12*6.28)*9,2,2,'#333');R(bx+16+Math.cos(a/12*6.28)*9,114+Math.sin(a/12*6.28)*9,2,2,'#333');}
  for(let i=0;i<6;i++){const x=40+i*46;R(x,140,10,2,'#555');R(x+1,142,2,2,'#222');R(x+7,142,2,2,'#222');R(x+4,136,2,4,SH[i%8]);}
  sign(200,96,'PRACA DO CICLISTA','#2e7d32');lamp(110);lamp(290);};
LM.pims=function(t){mids(MID.std);R(70,52,180,60,'#f2f2ee');for(let y=58;y<108;y+=10){R(74,y,172,5,'#9fb4c4');R(74,y,172,1,'#ffffff80');}
  for(const x of[84,140,196,234])R(x,112,4,38,'#bdbdb6');R(70,112,180,2,'#d6d6d0');R(96,128,60,22,'#2a2f38');R(98,130,56,6,P.win);
  R(176,40,70,10,'#1b1e24');txt('IMS PAULISTA',181,43,'#fff');tree(30);tree(290,'#3a8a4a');lamp(60);lamp(270);};
LM.pitau=function(t){mids(MID.std);
  R(40,40,110,110,'#ec7000');for(let y=44;y<146;y+=6)R(40,y,110,1,'#b85500');for(let x=40;x<150;x+=11)R(x,40,1,110,'#b85500');for(let i=0;i<8;i++)R(48+i*12,46+((i*17)%60),6,10,'#ffd2a066');
  R(40,40,110,2,'#ffb366');R(60,124,70,26,'#1b1e24');R(62,126,66,8,P.win);R(70,112,50,10,'#fff');txt('I CULTURAL',75,115,'#ec7000');
  R(196,22,64,128,'#d9d4c8');for(let y=28;y<146;y+=7)for(let x=200;x<256;x+=7)R(x,y,4,4,'#3a4656');R(192,18,72,4,'#9aa3ad');for(let i=0;i<5;i++)R(198+i*13,10,2,8,'#9aa3ad');
  [204,222,240].forEach((x,i)=>{R(x,12,2,6,SH[i]);R(x,10,2,2,SKN[i]);});R(206,128,44,22,'#2a2f38');R(208,118,40,9,'#1b1e24');txt('SESC',220,120,'#f6c84c');lamp(170);lamp(300);};
LM.pjapan=function(t){mids(MID.std);
  R(170,62,136,88,'#e4d7c3');for(let y=66;y<120;y+=4)R(174,y,128,2,'#b8946a');for(let x=176;x<300;x+=10)R(x,66,1,54,'#9a7650');R(170,120,136,30,'#2a2f38');R(176,124,124,10,P.win);
  R(196,50,84,10,'#1b1e24');txt('JAPAN HOUSE',201,53,'#fff');
  R(26,108,64,42,'#efe6d6');R(22,100,72,9,'#b0423a');R(26,96,64,5,'#c45a4f');for(let x=32;x<86;x+=12){R(x,114,7,12,'#3a4a5a');R(x,130,7,14,'#3a4a5a');}R(52,132,12,18,'#6b4a30');
  for(let i=0;i<12;i++){R(14+i*7,146,5,4,'#2f7a40');R(15+i*7,145,2,2,'#e2486a');}sign(4,84,'CASA DAS ROSAS','#8a2f2a');lamp(130);lamp(150);};
Object.assign(FURN,{pciclista:['bench',60,'bench',220,'bench',260],pims:['bench',150,'bench',200],pfiesp:['bench',100,'bench',138],pitau:['bench',160,'bench',266],pjapan:['bench',110,'bench',140]});

LM.luz=function(t){R(0,20,W,130,P.mid);
  // Estação da Luz: tijolo vermelho com frisos claros, arcos e torre do relógio no centro
  const B='#a4482f',Bd='#8a3a25',C='#e6d9bb';
  R(10,78,300,72,B);R(10,78,300,3,C);R(10,104,300,2,C);R(10,126,300,2,C);
  for(let x=18;x<304;x+=14){if(Math.abs(x-157)<20)continue;R(x,86,8,14,'#2b2f3a');R(x+1,85,6,1,C);R(x,110,8,14,'#2b2f3a');R(x+1,109,6,1,C);R(x,132,8,18,'#2b2f3a');}
  for(const sx of[10,96,210,296]){R(sx,70,14,80,Bd);R(sx,70,14,2,C);R(sx+2,64,10,6,'#5d6b6a');}
  // torre do relógio
  R(146,14,24,136,B);R(146,14,24,2,C);for(let y=40;y<146;y+=24)R(146,y,24,2,C);R(150,116,16,34,'#2b2f3a');
  for(let y=0;y<14;y++){const w=Math.max(2,28-y*2);R(158-w/2,y,w,1,'#5d6b6a');}R(157,-4,2,6,'#5d6b6a');
  R(151,22,14,14,C);R(152,23,12,12,'#f6f1e2');const a=Date.now()/1000;R(157,25,2,5,'#222');R(158,28,Math.round(Math.cos(a/30)*4)||1,1,'#222');
  R(194,140,62,9,'#1b1e24');txt('ESTACAO DA LUZ',197,142,'#fff');paving();lamp(132);lamp(186);};
LM.lpina=function(t){R(0,20,W,130,P.mid);
  // Jardim da Luz à esquerda, Pinacoteca (tijolo aparente) à direita
  for(let i=0;i<5;i++)tree(14+i*24,['#2f7a40','#3a8a4a','#2a6b39'][i%3],132);for(let x=4;x<140;x+=4)R(x,128,1,22,'#1d2a22');R(4,128,136,2,'#1d2a22');R(56,118,30,32,'#1d2a22');R(60,122,22,28,P.mid);
  const B='#b5643f',Bd='#9a5232';R(150,52,160,98,B);for(let y=56;y<150;y+=4)R(150,y,160,1,Bd);
  R(150,50,160,3,'#c97a52');R(210,40,40,110,'#bf6b44');R(206,38,48,4,'#c97a52');for(let y=0;y<8;y++)R(230-(24-y*3),30+y,(24-y*3)*2,1,'#bf6b44');
  for(const fl of[60,88,116])for(let x=158;x<306;x+=12){if(x>204&&x<254)continue;R(x,fl+4,7,14,'#2b2f3a');for(let k=0;k<3;k++)R(x+2-k+ (k?0:0),fl+3-k+1,3+k*2-2>0?3+k*2-2:1,1,'#2b2f3a');}
  for(const fl of[60,88])for(let x=216;x<248;x+=12){R(x,fl+4,7,14,'#2b2f3a');}
  R(220,118,20,32,'#2b2f3a');for(let k=0;k<5;k++)R(230-(10-k*2),113+k,(10-k*2)*2,1,'#2b2f3a');
  R(206,26,48,9,'#1b1e24');txt('PINACOTECA',210,28,'#fff');paving();lamp(146);};
Object.assign(FURN,{luz:['bench',40,'bench',250,'bench',280],lpina:['bench',90,'bench',120]});

// República refeita: Copan (lâmina em S, brises horizontais contínuos) e Edifício Itália (torre mais alta, cor caramelo)
LM.republica=function(t){mids(MID.std);
  // Copan (referência: foto aérea): brises bege com frestas azuladas, linhas seguindo a curva em S,
  // duas faixas de andar técnico, divisões verticais finas, casas de máquinas e heliponto no teto
  const X0=4,X1=172,TOP=34,BOT=GY-14,H0=BOT-TOP;
  const off=u=>9/(1+Math.exp(-(u-.4)*13));
  // teto: casas de máquinas e heliponto, acompanhando a curva
  for(let x=X0+6;x<X1-6;x++){const u=(x-X0)/(X1-X0),yo=Math.round(off(u));R(x,TOP+yo-3,1,3,'#7d8187');}
  [[14,30,8],[46,22,6],[78,18,5],[100,26,7]].forEach(([bx,bw,bh])=>{const yo=Math.round(off((bx-X0)/(X1-X0)));R(bx,TOP+yo-3-bh,bw,bh,'#9a9ea4');R(bx,TOP+yo-3-bh,bw,1,'#b9bdc2');R(bx+2,TOP+yo-bh,bw-4,2,'#5d6168');});
  {const hx=128,hy=TOP+Math.round(off(.75))-12;R(hx,hy,34,9,'#9a9ea4');R(hx+2,hy-3,30,4,'#4f8fc4');R(hx+2,hy-3,30,1,'#e6c34a');R(hx+15,hy-3,1,3,'#e6c34a');R(hx+18,hy-3,1,3,'#e6c34a');R(hx+15,hy-2,4,1,'#e6c34a');}
  for(let x=X0;x<X1;x++){const u=(x-X0)/(X1-X0),yo=off(u),lit=u<.28?-6:u<.5?-22+Math.round((u-.28)*40):8+Math.round((u-.5)*14);
    const yt=TOP+Math.round(yo),vert=(x-X0)%7===0,cr=shade(vert?'#b8ad92':'#d8cdb0',lit),dk=shade('#1f2c38',lit>>1);
    R(x,yt,1,BOT-yt,shade('#3e5466',lit>>1));
    const fr=yo-Math.floor(yo),base=TOP+Math.floor(yo);
    const K1=Math.round(H0*.37/3),K2=Math.round(H0*.71/3);
    for(let k=0;;k++){const y=base+k*3;if(y>=BOT-1)break;
      if(k===K1||k===K2){const c=(x-X0)%6<2?shade('#bfb497',lit):dk;X.globalAlpha=1-fr;R(x,y,1,3,c);X.globalAlpha=fr;R(x,y+1,1,3,c);X.globalAlpha=1;continue;}
      X.globalAlpha=1-fr;R(x,y,1,1,cr);X.globalAlpha=fr;R(x,y+1,1,1,cr);X.globalAlpha=1;}
    R(x,yt,1,1,shade('#efe6cc',lit));}
  R(X0,BOT,X1-X0,14,'#5a5a5e');for(let x=X0+6;x<X1-6;x+=14){R(x,BOT+2,8,12,'#1e2026');R(x+1,BOT+3,6,3,P.win+'90');}
  // Edifício Itália: torre caramelo, mais alta que o Copan, com o Terraço no topo
  R(198,10,40,140,'#a8825a');R(198,10,3,140,'#c09a70');R(234,10,4,140,'#8a6a48');for(let y=16;y<GY-6;y+=5)for(let x=202;x<234;x+=4)R(x,y,2,3,'#3a2e22');
  R(196,6,44,4,'#7a5c3e');R(202,2,32,4,'#7a5c3e');
  [176,250,272,296].forEach((x,i)=>tree(x,['#2f7a40','#3a8a4a','#2a6a38'][i%3]));
  R(40,8,40,9,'#1b1e24');txt('COPAN',50,10,'#f1eee6');R(186,-1,0,0,'#000');sign(244,96,'PRACA DA REPUBLICA');lamp(186);lamp(262);};

// ---- novos pontos (pesquisa TikTok) ----
LM.pmatarazzo=function(t){mids(MID.std);
  // antiga maternidade (neoclássica) e capela à esquerda; torre Rosewood coberta de árvores à direita
  R(14,80,120,70,'#e8dcc4');R(14,78,120,3,'#f4ead6');R(14,104,120,2,'#d2c4a8');for(let x=22;x<130;x+=12){R(x,86,6,14,'#4a5560');R(x,112,6,16,'#4a5560');}
  for(let x=56;x<92;x+=8)R(x,108,3,42,'#f4ead6');R(52,104,44,4,'#f4ead6');for(let y=0;y<8;y++)R(74-(22-y*3),96+y,(22-y*3)*2,1,'#f4ead6');
  R(140,92,22,58,'#efe4cc');R(146,74,10,18,'#efe4cc');R(150,66,2,8,'#c9b48a');R(149,68,4,1,'#c9b48a');R(146,112,10,20,'#6b4a30');
  R(196,14,72,136,'#e9e9e4');for(let y=18;y<146;y+=10){R(196,y+6,72,2,'#bdbdb6');for(let x=198;x<266;x+=7){const c=['#2f7a40','#3a8a4a','#2a6b39','#4c9a55'][(x+y)%4];R(x,y+1+((x*7+y)%3),6,5,c);}}
  R(196,14,72,2,'#fff');tree(178,'#2a6b39');tree(290,'#2f7a40');tree(306,'#3a8a4a');sign(8,62,'CIDADE MATARAZZO','#6b4a30');lamp(170);};
LM.sescdp=function(t){R(0,20,W,130,P.mid);
  // Mercadão à esquerda (ocre, vitrais em arco, torres); Sesc à direita: lajes abertas com jardins, piscina e pista
  R(8,84,110,66,'#c9a06a');for(const tx of[8,104])R(tx,70,14,80,'#b88d58');for(let x=26;x<100;x+=14){R(x,96,10,24,'#3a4a5a');for(let k=0;k<5;k++)R(x+5-(5-k),91+k,(5-k)*2,1,'#3a4a5a');R(x+1,98,8,3,'#e8762c');R(x+1,104,8,3,'#4fc3f7');R(x+1,110,8,3,'#7ed957');}
  R(8,82,110,3,'#dcb985');R(40,130,46,20,'#3a2e22');R(30,72,66,9,'#1b1e24');txt('MERCADAO',44,74,'#f6c84c');
  const X0=140,X1=314;for(let f=0;f<5;f++){const y=54+f*19;R(X0,y,X1-X0,4,'#cfcac0');R(X0,y+4,X1-X0,15,'#2c333c');for(let x=X0+4;x<X1-4;x+=9)R(x,y+6,5,9,'#3d4d5c');for(let x=X0;x<X1;x+=6)R(x,y-2,4,2,['#3a8a4a','#2f7a40','#4c9a55'][(x+f)%3]);}
  R(X0+10,50,60,4,'#4fc3f7');R(X0+80,50,80,3,'#c0503a');R(X0,149-14,X1-X0,14,'#cfcac0');for(let x=X0+8;x<X1;x+=22)R(x,149-14,3,14,'#9e998f');
  R(176,38,100,9,'#1b1e24');txt('SESC PARQUE DOM PEDRO II',179,40,'#fff');paving();lamp(128);};
LM.anhvale=function(t){R(0,20,W,130,P.mid);
  // o Vale aberto: piso contínuo claro e os 850 jatos que molham só o chão; viadutos ao fundo nas duas pontas
  mids(MID.wide);
  R(0,96,70,5,'#9fa4ab');R(0,94,70,2,'#c5c9ce');for(let x=8;x<70;x+=20)R(x,101,4,36,'#8a8f96');
  R(250,92,70,4,'#c9a46a');for(let k=0;k<2;k++){const cx=268+k*36;for(let a=0;a<18;a++){const u=a/17*Math.PI;R(cx+Math.round(-Math.cos(u)*16),96+Math.round(Math.sin(u)*-0)+Math.round((1-Math.sin(u))*30),2,2,'#a8844f');}}
  R(0,128,W,22,'#d6d0c2');for(let x=0;x<W;x+=16)R(x,128,1,22,'#c4bdae');R(0,128,W,1,'#e6e0d2');
  for(let i=0;i<20;i++){const x=6+i*16,ph=Math.sin(t*2.6+i*.9),h=Math.max(0,Math.round(ph*12));if(h>0){X.globalAlpha=.7;R(x,140-h,2,h,'#bfe6ff');R(x-1,140-h,4,1,'#eaf7ff');X.globalAlpha=1;}X.globalAlpha=.35;R(x-3,141,8,2,'#7fb6d8');X.globalAlpha=1;R(x,141,2,1,'#5d8aa8');}
  sign(120,100,'VALE DO ANHANGABAU');lamp(100);lamp(220);};
LM.anhteatro=function(t){R(0,20,W,130,P.mid);mids(MID.std);
  // Theatro Municipal (1911): pedra clara, colunas, arco central, cúpulas verdes; Praça Ramos com escadaria
  const S='#cfc6b0',Sd='#b5ab92',G1='#4f8a74';
  R(70,62,180,88,S);R(70,60,180,3,'#e2d9c3');R(70,98,180,2,Sd);
  for(const tx of[70,222]){R(tx,44,28,106,S);R(tx,42,28,3,'#e2d9c3');for(let y=0;y<12;y++){const w=Math.round(Math.sqrt(144-y*y)*1.1);R(tx+14-w,32+y,w*2,1,G1);}R(tx+13,24,2,8,'#c9a86a');for(let y=54;y<140;y+=16)R(tx+10,y,8,10,'#3a4250');}
  for(let y=0;y<18;y++){const w=Math.round(Math.sqrt(324-y*y)*1.3);R(160-w,26+y,w*2,1,G1);}R(158,14,4,12,'#c9a86a');R(150,44,20,4,'#3f7564');
  for(let x=106;x<216;x+=11)R(x,70,4,58,'#e6dec9');R(102,66,118,4,'#e2d9c3');for(let y=0;y<14;y++){const w=Math.round(Math.sqrt(196-y*y));R(160-w,74+y,w*2,1,'#3a4250');}R(146,88,28,40,'#3a4250');R(148,90,24,6,P.win+'90');
  for(let k=0;k<5;k++)R(60+k*4,128+k*4,200-k*8,4,k%2?'#c4bba5':'#d6cdb7');
  R(108,52,104,9,'#1b1e24');txt('THEATRO MUNICIPAL',111,54,'#e6d3a0');
  R(276,110,30,30,'#9aa3ad');R(282,104,18,6,'#7f8a95');for(let i=0;i<4;i++)if(Math.sin(t*3+i)>0)R(284+i*4,100,1,4,'#bfe6ff');paving();lamp(40);lamp(300);};
LM.anhcha=function(t){R(0,20,W,130,P.mid);
  // Shopping Light (1929, eclético, janelas de moldura vermelha) à esquerda; Ed. Matarazzo/Prefeitura à direita; Viaduto do Chá cruzando
  R(0,24,110,126,'#d8c8a6');R(0,22,110,3,'#eadcbc');for(let y=30;y<140;y+=11)for(let x=6;x<104;x+=12){R(x,y,7,8,'#3a3f48');R(x,y,7,1,'#a8352c');R(x,y,1,8,'#a8352c');R(x+6,y,1,8,'#a8352c');}
  R(0,58,110,2,'#c4b48f');R(0,100,110,2,'#c4b48f');R(18,12,74,9,'#1b1e24');txt('SHOPPING LIGHT',22,14,'#fff');
  R(214,30,106,120,'#efece4');R(214,28,106,3,'#fff');for(let y=36;y<146;y+=9)for(let x=220;x<316;x+=8)R(x,y,4,5,'#5b6774');for(let x=216;x<318;x+=6)R(x,24,4,4,['#3a8a4a','#2f7a40','#4c9a55'][x%3]);
  R(236,18,64,9,'#1b1e24');txt('PREFEITURA',244,20,'#fff');
  R(0,86,W,8,'#9fa4ab');R(0,84,W,2,'#c5c9ce');for(let x=0;x<W;x+=3)R(x,80,1,4,'#6b717b');R(0,80,W,1,'#6b717b');
  for(const x of[120,170])R(x,94,10,56,'#8a8f96');R(116,94,18,3,'#9fa4ab');R(166,94,18,3,'#9fa4ab');
  for(let i=0;i<9;i++){const x=((i*37+t*14*(i%2?1:-1))%W+W)%W;R(x,76,2,4,SH[i%8]);R(x,74,2,2,SKN[i%5]);}
  sign(136,104,'VIADUTO DO CHA');paving();};
LM.anhsta=function(t){R(0,20,W,130,P.mid);mids(MID.std);
  // Viaduto Santa Ifigênia (1913, ferro art nouveau vindo da Bélgica): três arcos metálicos, pilares bege
  R(0,26,56,124,'#e4dccb');for(const tx of[4,40]){R(tx,8,12,40,'#e4dccb');for(let y=0;y<8;y++)R(tx+6-(6-y*.7|0),y,(6-(y*.7|0))*2,1,'#b9a98a');}R(18,60,20,30,'#6b4a30');for(let y=0;y<6;y++)R(28-(6-y),55+y,(6-y)*2,1,'#6b4a30');
  R(254,40,66,110,'#ddd2bc');R(278,18,18,22,'#ddd2bc');R(282,22,10,10,'#f4efe2');R(286,24,1,4,'#333');R(286,27,3,1,'#333');for(let y=50;y<140;y+=14)for(let x=260;x<316;x+=12)R(x,y,6,9,'#4a4f5a');
  R(0,56,W,6,'#c9a46a');R(0,54,W,2,'#e0c08a');for(let x=0;x<W;x+=4)R(x,50,1,4,'#7a5a32');R(0,50,W,1,'#7a5a32');
  for(let k=0;k<3;k++){const cx=58+k*100;for(let a=0;a<=40;a++){const u=a/40*Math.PI,x=cx+Math.round(-Math.cos(u)*48),y=62+Math.round((1-Math.sin(u))*60);R(x,y,2,2,'#a8844f');if(a%4===0)R(x,62,1,y-62,'#b8955e');}R(cx-50,62,3,88,'#d8ccb0');}
  R(306,62,3,88,'#d8ccb0');
  R(0,140,W,10,'#d6d0c2');sign(140,104,'VIADUTO STA IFIGENIA','#7a5a32');};
LM.anhsky=function(t){mids(MID.std);
  // Edifício Mirante do Vale (o Sampa Sky fica no 42º andar, com decks de vidro para fora da fachada)
  R(120,0,62,150,'#4a4e57');R(120,0,3,150,'#666b75');for(let x=126;x<180;x+=5)R(x,0,2,150,'#3a3e46');for(let y=6;y<146;y+=6)R(123,y,57,1,'#5a5f69');
  R(116,0,70,4,'#3a3e46');for(const [dx,dy] of[[182,10],[106,16]]){X.globalAlpha=.55;R(dx,dy,14,8,'#bfe6ff');X.globalAlpha=1;R(dx,dy,14,1,'#e8f6ff');R(dx,dy+8,14,1,'#8fb3c7');R(dx+4,dy+3,2,5,SH[2]);R(dx+8,dy+3,2,5,SH[5]);}
  R(186,24,64,9,'#1b1e24');txt('SAMPA SKY',190,26,'#4fc3f7');
  R(10,70,90,80,'#b9b3a6');R(10,68,90,3,'#d0cabd');for(let y=76;y<140;y+=9)for(let x=16;x<96;x+=9)R(x,y,5,5,'#4a5560');
  R(214,60,96,90,'#c4c8cc');for(let y=66;y<144;y+=7)for(let x=218;x<306;x+=6)R(x,y,3,4,'#46505c');sign(4,104,'PRACA PEDRO LESSA');paving();lamp(200);};
LM.pordosol=function(t){R(0,20,W,130,P.mid);
  const h=spNow().h,sunset=h>=16&&h<=19;if(sunset){R(0,60,W,40,'#f2a65a50');R(222,64,22,22,'#ffcf6b');R(226,60,14,30,'#ffcf6b');}
  for(let i=0;i<26;i++)R(i*13,96-((i*37)%20),11,12+((i*37)%20),'#58607055');
  R(0,104,W,46,'#6fa557');for(let k=0;k<4;k++)R(0,112+k*10,W,2,'#5d9147');for(let i=0;i<5;i++)tree(20+i*16,['#2f7a40','#3a8a4a'][i%2],114);tree(296,'#2f7a40',114);tree(276,'#3a8a4a',114);
  sign(110,82,'PRACA DO POR DO SOL','#2e7d32');};
LM.jtrilha=function(t){R(0,20,W,130,'#2a5a3a');for(let i=0;i<22;i++){const x=(i*29)%W,y=40+((i*53)%50);R(x,y,26,30,['#2f7a40','#3a8a4a','#24603a','#4c9a55'][i%4]);}
  for(let i=0;i<12;i++)R(6+i*27,60+(i%3)*10,3,90,'#4a3324');for(let i=0;i<9;i++){const x=40+i*30;R(x,140-i*2,24,3,'#7a5a3a');R(x,143-i*2,24,2,'#5d4630');}
  R(0,146,W,4,'#6b4f34');R(230,128,22,14,'#8a8a84');R(232,126,16,2,'#a2a29c');sign(10,96,'TRILHA DO PAI ZE','#2e7d32');};
LM.jpico=function(t){R(0,20,W,130,P.mid);
  // vista lá de cima: a cidade inteira no horizonte, pedra do pico e torres de transmissão
  for(let i=0;i<64;i++)R(i*5,112-((i*41)%22),4,6+((i*41)%22),'#7c8798');R(0,118,W,4,'#9aa3b0');
  R(0,122,W,28,'#6e6a5e');for(let i=0;i<30;i++)R((i*23)%W,124+(i*7)%20,6,3,'#5d594e');R(40,108,90,14,'#7d786b');R(56,100,58,8,'#8a8576');R(70,96,30,4,'#97917f');
  for(const tx of[214,262]){for(let y=0;y<90;y++){const w=Math.max(1,Math.round(12-y/9));R(tx-w/2,32+y,w,1,(Math.floor(y/9)%2)?'#e9e9e9':'#d23a2e');}R(tx-1,26,2,6,'#d23a2e');if(Math.sin(t*3+tx)>0)R(tx-1,24,2,2,'#ff5a4a');}
  sign(4,84,'PICO DO JARAGUA 1135 M','#2e7d32');};
Object.assign(FURN,{anhteatro:['bench',30,'bench',290],anhcha:['bench',140,'bench',190],anhsta:['bench',110,'bench',200],pmatarazzo:['bench',172,'bench',300],sescdp:['bench',150,'bench',200,'bench',260],anhvale:['bench',40,'bench',150,'bench',250],anhsky:['bench',60,'bench',230],pordosol:['canga',60,'canga',140,'canga',220,'canga',280],jtrilha:['step',100,'step',220],jpico:['step',60,'step',100,'step',160]});

// ---- Natal Iluminado (sazonal: 25/nov a 6/jan, pela data de SP) ----
function isXmas(){const p=new Intl.DateTimeFormat('en-US',{timeZone:'America/Sao_Paulo',month:'numeric',day:'numeric'}).formatToParts(new Date()),m=+p.find(x=>x.type==='month').value,d=+p.find(x=>x.type==='day').value;return(m===11&&d>=25)||m===12||(m===1&&d<=6);}
const XC=['#ff4d4d','#ffd23f','#4fc3f7','#7ed957','#ff8ad8','#fff'];
function garland(x0,x1,y,sag,t,k){for(let x=x0;x<=x1;x++){const u=(x-x0)/(x1-x0),yy=y+Math.round(Math.sin(u*Math.PI)*sag);R(x,yy,1,1,'#2b3a2b');if((x-x0)%5===0){const on=Math.sin(t*4+x*.7+k)>-.3;R(x,yy+1,1,2,on?XC[(x/5+k)%6|0]:'#444');}}}
function xmasTree(x,y,h,t){for(let i=0;i<h;i++){const w=Math.round(i*.55)+1;R(x-w,y+i,w*2+1,1,i%6<1?'#1f5a32':'#2a7a42');}R(x-2,y+h,5,6,'#5a3a24');R(x-2,y-4,5,4,'#ffd23f');R(x,y-6,1,2,'#ffd23f');
  for(let i=4;i<h;i+=3){const w=Math.round(i*.55);for(let j=-w;j<=w;j+=3)if(Math.sin(t*3+i+j)>-.2)R(x+j,y+i,1,1,XC[(i+j+20)%6]);}}
const XMAS={pconj:(t)=>{for(let y=40;y<120;y+=8)garland(14,306,y,2,t,y);},paulista:(t)=>{garland(0,160,40,10,t,1);garland(160,320,40,10,t,2);},ptrianon:(t)=>garland(0,320,36,12,t,3),
  pmatarazzo:(t)=>xmasTree(230,110,36,t),pfiesp:(t)=>garland(0,320,36,12,t,4),republica:(t)=>{xmasTree(230,104,40,t);garland(174,320,62,8,t,5);},rgal:(t)=>garland(0,320,30,10,t,6),
  secat:(t)=>{xmasTree(54,96,48,t);xmasTree(268,96,48,t);garland(0,320,44,10,t,7);},smart:(t)=>garland(0,320,30,10,t,8),sescdp:(t)=>garland(140,314,44,6,t,9),
  anhvale:(t)=>{xmasTree(160,58,72,t);},anhteatro:(t)=>{garland(70,250,62,6,t,13);xmasTree(36,104,36,t);},anhcha:(t)=>garland(0,320,84,4,t,14),anhsta:(t)=>garland(0,320,54,4,t,15),anhsky:(t)=>garland(0,320,36,10,t,10),luz:(t)=>{garland(10,310,76,6,t,11);xmasTree(70,112,30,t);},lpina:(t)=>garland(0,140,100,8,t,12)};
for(const k in XMAS){const o=LM[k];if(o)LM[k]=function(t){o(t);if(isXmas())XMAS[k](t);};}

// ---- Vista de cima: Anhangabaú (norte para a direita; oeste em cima, leste embaixo) ----
const AER={anhteatro:[[40,40],[96,40]],anhcha:[[105,8],[105,172]],anhvale:[[120,90],[222,90]],anhsta:[[233,8],[233,172]],anhsky:[[248,46],[312,46]]};
function aerPos(sn,x){const r=AER[sn]||AER.anhvale,u=Math.max(0,Math.min(1,(x||160)/320));return[Math.round(r[0][0]+(r[1][0]-r[0][0])*u),Math.round(r[0][1]+(r[1][1]-r[0][1])*u)];}
function roof(x,y,w,h,c,sh=5){X.globalAlpha=.28;R(x+sh,y+sh,w,h,'#000');X.globalAlpha=1;R(x,y,w,h,c);R(x,y,w,1,'#ffffff30');R(x,y+h-1,w,1,'#0000002a');}
function aerialAnh(t,me,peers){
  R(0,0,W,H,'#6d6f73');for(let i=0;i<40;i++){const x=(i*53)%W,y=(i*29)%H;roof(x,y,18+(i*7)%16,14+(i*5)%12,['#8b8d91','#9a9690','#7e8288','#a39f97'][i%4],3);}
  // ruas
  R(0,60,W,4,'#55575c');R(0,116,W,4,'#55575c');R(160,0,4,60,'#55575c');R(300,120,4,60,'#55575c');
  // o Vale
  R(0,64,W,52,'#d9d3c5');for(let x=0;x<W;x+=12)R(x,64,1,52,'#cbc4b4');for(let y=64;y<116;y+=12)R(0,y,W,1,'#cbc4b4');
  for(let j=0;j<4;j++)for(let i=0;i<34;i++){const x=6+i*9,y=72+j*12;if(Math.abs(x-105)<14||Math.abs(x-233)<14)continue;const ph=Math.sin(t*2.6+i*.9+j);if(ph>0){X.globalAlpha=.25+ph*.5;R(x-1,y-1,3,3,'#9fd6f5');X.globalAlpha=1;}R(x,y,1,1,'#7aa6c4');}
  for(let x=4;x<W;x+=14){if(Math.abs(x-105)<14||Math.abs(x-233)<14)continue;for(const y of[66,110]){R(x,y,6,5,'#3a8a4a');R(x+1,y,3,2,'#4c9a55');}}
  // edifícios-referência
  roof(30,8,56,30,'#c8bfaa');for(const [cx,cy,r] of[[58,22,8],[34,12,4],[82,12,4]])for(let y=-r;y<=r;y++){const w=Math.round(Math.sqrt(r*r-y*y));R(cx-w,cy+y,w*2,1,'#4f8a74');}R(57,21,2,2,'#c9a86a');
  roof(118,10,36,44,'#d8c8a6');for(let y=16;y<50;y+=6)R(124,y,24,2,'#a9c3cf');
  roof(200,6,24,22,'#e4dccb');R(202,8,6,6,'#cfc4ab');R(216,8,6,6,'#cfc4ab');
  roof(252,6,26,30,'#45484f',10);R(256,10,18,22,'#55585f');
  roof(114,124,48,46,'#efece4');for(let i=0;i<10;i++)R(118+(i*9)%40,128+(i*13)%36,5,4,'#3a8a4a');
  roof(176,126,30,44,'#e2b9a8',7);R(182,132,18,30,'#d6a896');
  roof(246,128,46,40,'#ddd2bc');R(278,130,10,10,'#cfc3a8');R(250,170,40,8,'#cfc9bd');
  // viadutos (sombra no Vale)
  X.globalAlpha=.3;R(102,64,16,52,'#000');R(230,64,16,52,'#000');X.globalAlpha=1;
  R(98,0,14,H,'#a3a8af');R(98,0,1,H,'#c9cdd2');R(111,0,1,H,'#c9cdd2');for(let y=0;y<H;y+=10)R(99,y,1,1,'#ffe6a8');
  R(226,0,14,H,'#c9a46a');R(226,0,1,H,'#e0c08a');R(239,0,1,H,'#e0c08a');for(let y=64;y<116;y+=4)R(227,y,12,1,'#b08b52');
  // multidão
  for(let i=0;i<46;i++){const x=((i*41+t*(4+i%5)*(i%2?1:-1))%W+W)%W,y=70+(i*17)%42;if(Math.abs(x-105)<8||Math.abs(x-233)<8)continue;R(x,y,2,2,SH[i%8]);}
  // nomes
  const lab=(s,x,y)=>{const w=tw(norm(s))+4;R(x,y,w,7,'#0a0a1ecc');txt(s,x+2,y+1,'#fff');};
  lab('THEATRO',34,40);lab('SHOPPING LIGHT',116,2);lab('STA IFIGENIA',188,30);lab('MIRANTE DO VALE',244,38);lab('PREFEITURA',116,172);lab('MARTINELLI',170,118);lab('SAO BENTO',250,120);
  lab('VIADUTO DO CHA',70,50);lab('VIADUTO STA IFIGENIA',196,52);lab('VALE DO ANHANGABAU',130,98);
  // jogadores
  peers.forEach(p=>{const [x,y]=aerPos(p.sn,p.x);R(x-2,y-2,5,5,'#0a0a1e');R(x-1,y-1,3,3,p.av&&p.av.shirt||'#fff');const n=norm(p.n).slice(0,10),w=tw(n)+4;R(x-w/2,y-10,w,7,'#0a0a1ecc');txt(n,x-w/2+2,y-9,'#fff');});
  {const [x,y]=aerPos(me.sn,me.x),bl=((t*3)|0)%2;R(x-3,y-3,7,7,'#0a0a1e');R(x-2,y-2,5,5,bl?'#f6c84c':'#fff');const n='VOCE',w=tw(n)+4;R(x-w/2,y-11,w,7,'#f6c84c');txt(n,x-w/2+2,y-10,'#0a0a1e');}
  {const m='VISTA DE CIMA - V PARA VOLTAR',w=tw(m)+8;R(W-w-4,H-12,w,9,'#0a0a1ee6');txt(m,W-w,H-10,'#f6c84c');}
  {X.globalAlpha=.9;R(4,H-22,18,18,'#0a0a1e');X.globalAlpha=1;txt('N',14,H-19,'#fff');R(9,H-12,6,1,'#f6c84c');R(13,H-13,1,3,'#f6c84c');R(14,H-12,1,1,'#f6c84c');}
}

// ---- Vista de cima genérica (todos os lugares) ----
const AERC={paulista:['#c62828','#8a1c1c'],pconj:['#d9d4c8'],pims:['#f2f2ee'],ptrianon:['#2f7a40'],pmatarazzo:['#e8dcc4'],pfiesp:['#3a3f4a'],pitau:['#ec7000'],pjapan:['#c9a67a'],pciclista:['#6fa557'],
  republica:['#d8cdb0'],rgal:['#d9d6cc'],smart:['#e2b9a8'],secat:['#8d8a7c'],sescdp:['#cfcac0'],luz:['#a4482f'],lpina:['#b5643f'],pinheiros:['#e8762c'],pordosol:['#6fa557'],jtrilha:['#2a5a3a'],jpico:['#6e6a5e'],
  liberdade:['#c8211b'],augusta:['#b388ff'],santa:['#7a8a5a'],faria:['#7fa3c0'],ibira:['#2f7a40'],marginal:['#2d6f96'],tiete:['#2d6f96']};
const AER_PARK=new Set(['ptrianon','pciclista','pordosol','jtrilha','jpico','ibira','lpina']);
function aerialGen(t,place,me,peers){
  const L=SEGS[place]||[place],n=L.length,sw=W/n,road=['paulista','republica','faria','augusta','santa','liberdade'].includes(place),water=place==='marginal'||place==='tiete';
  R(0,0,W,H,'#6d6f73');for(let i=0;i<46;i++){const x=(i*47)%W,y=(i*31)%H;roof(x,y,16+(i*7)%14,12+(i*5)%12,['#8b8d91','#9a9690','#7e8288','#a39f97'][i%4],3);}
  // rua principal
  const Y0=road||water?78:84,Y1=road||water?110:104;
  if(water){R(0,Y0-14,W,12,'#2d6f96');for(let x=(t*20)%12;x<W;x+=12)R(x,Y0-9,5,1,'#5aa6d0');}
  R(0,Y0,W,Y1-Y0,road||water?'#3a3c42':'#d6d0c2');
  if(road||water){for(let x=0;x<W;x+=14)R(x+((t*30)%14),Math.round((Y0+Y1)/2),7,1,'#e8e2c8');for(let i=0;i<14;i++){const dir=i%2?1:-1,x=((i*61+t*(28+i*3)*dir)%W+W)%W,y=dir>0?Y0+4+(i%2)*4:Y1-10+(i%3)*2;R(x,y,8,4,['#e53935','#f6c84c','#eceff1','#1e88e5','#43a047'][i%5]);R(x+2,y+1,4,2,'#0006');}}
  else for(let x=0;x<W;x+=10)R(x,Y0,1,Y1-Y0,'#c4bdae');
  R(0,Y0-4,W,4,'#bdb8ab');R(0,Y1,W,4,'#bdb8ab');
  // trechos: prédio-referência acima da rua, árvores, nomes
  L.forEach((sg,i)=>{const x0=Math.round(i*sw),c=(AERC[sg]||['#9a9690'])[0],bw=Math.max(18,Math.round(sw*.7)),bx=x0+Math.round((sw-bw)/2);
    if(AER_PARK.has(sg)){R(x0+2,Y1+6,sw-4,56,'#3f7a45');for(let k=0;k<Math.max(3,sw/9|0);k++){const tx=x0+6+((k*13)%(sw-12|1)),ty=Y1+12+((k*17)%40);R(tx,ty,7,6,'#2f6a3a');R(tx+1,ty,4,2,'#4c9a55');}if(sg==='ibira'||sg==='ptrianon'){X.globalAlpha=.9;R(x0+sw*.3,Y1+26,sw*.4,14,'#2d6f96');X.globalAlpha=1;}}
    roof(bx,Y0-54,bw,44,c,7);if(sg==='paulista'){R(bx+2,Y0-46,bw-4,4,'#8a1c1c');R(bx+2,Y0-22,bw-4,4,'#8a1c1c');}if(sg==='republica'){for(let k=0;k<bw;k+=2)R(bx+k,Y0-54+Math.round(Math.sin(k/bw*6.3)*3)+3,2,1,'#f1eee6');}if(sg==='pfiesp'){for(let k=0;k<10;k++)R(bx+2+(k*7)%(bw-4),Y0-50+(k*5)%36,2,2,['#ff4d6d','#4fc3f7','#f6c84c'][k%3]);}
    if(!AER_PARK.has(sg)){for(let k=0;k<Math.max(2,sw/16|0);k++){const tx=x0+6+k*14;if(tx>x0+sw-8)break;R(tx,Y1+6,6,5,'#3a8a4a');}roof(x0+4,Y1+16,sw-8,30,'#9a9690',4);}
    if(i>0){R(x0,Y0-58,1,4,'#f6c84c');}
    const nm=norm((typeof POIMAP!=='undefined'&&POIMAP[sg])||SEGN[sg]||PLACES[place].n).slice(0,Math.max(4,Math.floor((sw-4)/4))),w=tw(nm)+4;R(x0+sw/2-w/2,i%2&&n>5?Y0-62:Y0-8-0,w,7,'#0a0a1ecc');txt(nm,x0+sw/2-w/2+2,(i%2&&n>5?Y0-62:Y0-8)+1,'#fff');});
  // multidão
  for(let i=0;i<30;i++){const x=((i*41+t*(4+i%5)*(i%2?1:-1))%W+W)%W,y=i%2?Y0-3:Y1+1;R(x,y,2,2,SH[i%8]);}
  const pos=(sn,x)=>{const i=Math.max(0,L.indexOf(sn));return[Math.round(i*sw+(Math.max(0,Math.min(320,x||160))/320)*sw),road||water?Y1+2:Math.round((Y0+Y1)/2)];};
  peers.forEach(p=>{const [x,y]=pos(p.sn,p.x);R(x-2,y-2,5,5,'#0a0a1e');R(x-1,y-1,3,3,p.av&&p.av.shirt||'#fff');const nm=norm(p.n).slice(0,10),w=tw(nm)+4;R(x-w/2,y+5,w,7,'#0a0a1ecc');txt(nm,x-w/2+2,y+6,'#fff');});
  {const [x,y]=pos(me.sn,me.x),bl=((t*3)|0)%2;R(x-3,y-3,7,7,'#0a0a1e');R(x-2,y-2,5,5,bl?'#f6c84c':'#fff');const w=tw('VOCE')+4;R(x-w/2,y+6,w,7,'#f6c84c');txt('VOCE',x-w/2+2,y+7,'#0a0a1e');}
  {const m=norm(PLACES[place].n)+' VISTO DE CIMA',w=tw(m)+8;R(4,4,w,9,'#0a0a1ee6');txt(m,8,6,'#fff');}
  {const m='V PARA VOLTAR',w=tw(m)+8;R(W-w-4,H-12,w,9,'#0a0a1ee6');txt(m,W-w,H-10,'#f6c84c');}
}
