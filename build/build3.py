import re
B='/Users/laryssa/agentes/paulista/'
old=open(B+'pixel2.tmpl.html').read().split('\n')
src=open(B+'paulista.html').read()
def find(p):
  return next(i for i,l in enumerate(old) if l.startswith(p))
iD=find('/*@DATA@*/');iR=find('/* ---------- rede de metrô');iP=find('/* ---------- pixel');iS=find('const SHOT=')
a2='\n'.join(old[iD+1:iR])
a2=a2.replace("const ACTS={comer:","const ACTS={trabalho:['Trabalhar','Notebook, café e boleto'],casa:['Ir pra casa','Descansar e recarregar'],comer:")
for k,acts in {'paulista':"'trabalho','comer','cultura','passeio'",'faria':"'trabalho','comer','role','passeio'",'pinheiros':"'trabalho','comer','cultura','role','passeio'",'santa':"'trabalho','comer','role','passeio'",'republica':"'trabalho','comer','cultura','role','passeio'"}.items():
  a2=re.sub(k+r":\[[^\]]*\]",k+":["+acts+"]",a2,count=1)
a2+='\n'+open('/Users/laryssa/agentes/paulista/build/work.js').read()
route='\n'.join(old[iR:iP])
draw='\n'.join(old[iP:iS])
h=open('/Users/laryssa/agentes/paulista/build/hero.js').read()
i0=draw.index('function hero(');i1=draw.index('/* ---------- cenas dos lugares')
draw=draw[:i0]+h+'\n'+draw[i1:]
draw=draw[:draw.index('const PAX=')]+"const PAX=[{skin:'#f1c9a5',hair:'#4a2a1a',style:'long',shirt:'#ff5d6c',acc:'none',body:'curvas',top:'tee',bottom:'skirt',pantsC:'#1d1f26',face:'both'},{skin:'#a8714b',hair:'#111',style:'short',shirt:'#5ee0b0',acc:'none',body:'reto',top:'tee',bottom:'pants',pantsC:'#4a6fa5',face:'beard'},{skin:'#d9a27a',hair:'#999',style:'buzz',shirt:'#6aa8ff',acc:'glasses',body:'reto',top:'tee',bottom:'pants',pantsC:'#7a5a3a',face:'stache'},{skin:'#6e4630',hair:'#111',style:'afro',shirt:'#f6c84c',acc:'phones',body:'curvas',top:'dress',bottom:'pants',pantsC:'#2b2f45',face:'lips'},{skin:'#f1c9a5',hair:'#c0392b',style:'pony',shirt:'#9b7bff',acc:'none',body:'curvas',top:'tank',bottom:'shorts',pantsC:'#4a6fa5',face:'lashes'},{skin:'#a8714b',hair:'#222',style:'short',shirt:'#ff9a4a',acc:'cap',accC:'#1d1f26',body:'reto',top:'tank',bottom:'shorts',pantsC:'#3d6b4a',face:'none'}];\nconst SHOT={platform,ride,tunnel,stairs,bus:busRide,walkOut,walkIn};"
draw=draw.replace("txt(line==='BUS'?'BUS':'METRO'","txt(line==='BUS'?'BUS':(line==='L9'||line==='L7')?'CPTM':'METRO'").replace("skyName==='rain'","raining()").replace("function drawPlace(id,t,opt){","function drawPlace(id,t,opt){if(SEGS[id])id=SEGS[id][SEGDEF[id]];").replace("const hasRoad=['paulista',","const hasRoad=['paulista','pconj','ptrianon','pfiesp','pciclista','pims','pitau','pjapan',").replace("if(id==='paulista'||id==='faria')R(0,169","if(['paulista','pconj','ptrianon','pfiesp','pciclista','pims','pitau','pjapan','faria'].includes(id))R(0,169").replace("const hx=t<1.6?40+t*20:Math.min(158,72+(t-1.6)*90);","const DX=172,hx=t<1.6?60+Math.min(1,t/1.5)*(DX-60):DX,hy=t<1.9?168:Math.max(133,168-(t-1.9)*55);").replace("  if(t<sh.d-.6)hero(hx,168,G.av,t,true);","  if(hy>134)hero(hx,hy,G.av,t,t<1.5||t>1.9,1);")+'\n'+open('/Users/laryssa/agentes/paulista/build/scenes.js').read()+'\n'+open('/Users/laryssa/agentes/paulista/build/scenes2.js').read()
data=src[src.index('const EV=['):src.index('/* ---------- desenho')]
t=open(B+'pixel3.tmpl.html').read()
out=t.replace('/*@DATA@*/',data).replace('/*@A2@*/',a2).replace('/*@ROUTE@*/',route).replace('/*@DRAW@*/',draw)
open(B+'pixel.html','w').write(out);print(len(out))
