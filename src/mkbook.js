// 設定資料集を作る：node src/mkbook.js（先に node src/build.js）→ book/index.html と、一覧用の小さい絵 book/t/
// 名まえ・個性・物語などは、できあがったゲーム（index.html）を開いて読みとる。見た目は src/book.html。playwright と pillow がいる
const fs=require('fs'),path=require('path'),{chromium}=require('playwright'),{execFileSync}=require('child_process'),R=path.join(__dirname,'..');
(async()=>{const b=await chromium.launch(),g=await b.newPage();await g.goto('file://'+path.join(R,'index.html'));await g.waitForTimeout(1200);
const D=await g.evaluate(()=>{const st=['','b','c'],S0=S;S=fresh();S.own={};
 // 会話の「だれか」は、ポカニャ（1人目）とシズピョン（2人目）にする
 const say_=L=>L.map(([w,t])=>w==='p'?[0,t[SP[0].per]]:w==='q'?[4,t[SP[4].per]]:[w,t]);
 const at={},open=[];for(let r=0;r<=YMAX;r++)for(const[i,k]of rgL(r))if(!(i in at)){at[i]=r;open.push(i)}
 const mon=DXO.map(i=>{const z=kz(i),t=YTALE(i),s=SP[i];return{i,no:dxN(i),n:[0,1,2].map(q=>ynm(i,q)),d:[YNM[i][1],YEV[i][3],YEV[i][4]].map(x=>x.replace(/。?$/,'。')),e:s.e,per:PERS[s.per],b:isB(i)?1:0,r:at[i]??-1,z:z.slice(0,3),k:z[3],kn:kzN(i),kd:kzD(i),kt:kzT(i),tr:TR_[s.tr],tt:YTK[i]?t.t:'',tl:YTK[i]?t.l:[],p:i===30?st.map(q=>PIC['navi'+q]):PIC['n'+i]?st.map(q=>PIC['n'+i+q]||''):null,y:yFil(i),sk:learn(i).map(k=>[SK[k[0]].n,SK[k[0]].e,k[1]])}});
 const town=r=>({n:MR[r].n,s:STAGES[r].n,d:STAGES[r].d,lv:STAGES[r].lv,bg:PIC['bg_'+r],boss:STAGES[r].boss,gm:GIM[STAGES[r].boss],ids:[...new Set(STAGES[r].pool)].filter(i=>at[i]===r&&!BSS.has(i)).sort((a,b)=>a-b),st:[['はじまり',say_(OPN[r])],['主のまえで',say_(BOSST[STAGES[r].boss])],['もやが晴れて',say_(EDN[r])],['モコロのひとこと',AFTER[r].map(t=>[30,t])]],
  sd:Object.keys(SDL).filter(k=>ND['o'+k].r===r).sort((a,b)=>SDL[a]-SDL[b]).map(k=>{const s=SIDE[k];return{n:s.n,d:s.d,lv:s.lv,bg:PIC['bg_'+k],boss:s.boss,p3:s.p3,gm:GIM[s.boss],st:[['はじまり',say_(s.on)],['主のまえで',say_(s.bo)],['おわり',say_(s.end)]]}})});
 const o={v:DXO.length,el:EL.slice(0,7),mon,town:[...Array(YMAX+1).keys()].map(town),next:[...Array(6).keys()].slice(YMAX+1).map(r=>({n:MR[r].n,s:STAGES[r].n})),ks:Object.keys(KS).map(k=>[k,KS[k][0]]),it:Object.values(ITEM).map(x=>x.slice(0,2)),pic:Object.fromEntries(['hero','navi','title'].map(k=>[k,PIC[k]]))};S=S0;return o});
await b.close();
// 絵の場所は「art/名まえ.webp?v=番号」にそろえる（ゲームが読みこむと、書きかわっていることがある）
{const V={};for(const m of fs.readFileSync(path.join(R,'index.html'),'utf8').matchAll(/"(art\/(\w+)\.webp\?v=\w+)"/g))V[m[2]]=m[1];const fx=u=>u&&V[u.match(/(\w+)\.webp/)[1]];D.mon.forEach(m=>m.p&&(m.p=m.p.map(fx)));D.town.forEach(t=>{t.bg=fx(t.bg);t.sd.forEach(q=>q.bg=fx(q.bg))});for(const k in D.pic)D.pic[k]=fx(D.pic[k])}
const bad=JSON.stringify(D).match(/undefined|NaN|怪盗|ノクト|ダイス卿|夜の主|外伝|踏破|★\d/g);if(bad)console.log('気になる言葉',[...new Set(bad)]);
fs.mkdirSync(path.join(R,'book/t'),{recursive:true});
execFileSync('python3',['-c',`
import os,sys
from multiprocessing import Pool
from PIL import Image
A,T=sys.argv[1:3]
def go(f):
    s,d=os.path.join(A,f),os.path.join(T,f)
    if os.path.exists(d) and os.path.getmtime(d)>=os.path.getmtime(s): return
    Image.open(s).resize((320,320),1).save(d+'.tmp','WEBP',quality=80,method=4);os.replace(d+'.tmp',d)
with Pool() as p: p.map(go,[f for f in sorted(os.listdir(A)) if f[0]=='n' and f[1].isdigit() or f in('hero.webp','navi.webp','navib.webp','navic.webp')])
`,path.join(R,'art'),path.join(R,'book/t')]);
const F=i=>D.mon.find(m=>m.i===i),big=u=>'../'+u,th=u=>u.replace('art/','t/'),img=(u,a,c='')=>`<img class="${c}" src="${th(u)}" alt="${a}" loading="lazy" width="320" height="320">`,E=(e,x='')=>`<i class="el" style="--e:${D.el[e].c}">${D.el[e].n}</i>${x}`;
const face=(i,s=0)=>{const m=F(i);return`<button class="fc" data-m="${i}" style="--e:${D.el[m.e].c}">${m.p?img(m.p[s],m.n[s]):''}<b>${m.n[s]}</b></button>`};
const story=(t,L)=>`<details class="stry"><summary>${t}</summary>${L.map(([w,x])=>w<0?`<p class="nar">${x}</p>`:`<p class="say">${w===30?img(D.pic.navi,'モコロ'):img(F(w).p[0],F(w).n[0])}<span><b>${w===30?'モコロ':F(w).n[0]}</b>${x.replace(/^「|」$/g,'')}</span></p>`).join('')}</details>`;
const evo=i=>{const m=F(i);return`<button class="evo" data-m="${i}">${m.p.map((u,s)=>`<span><img src="${s===1?big(u):th(u)}" alt="${m.n[s]}" loading="lazy" width="320" height="320"><b>${m.n[s]}</b></span>`).join('')}</button>`};
const gim=g=>`<p class="gim"><b>くせ「${g[0]}」</b>${g[1]}。<br><small>HPが半分をきると：${g[2]}</small></p>`;
const towns=D.town.map((t,r)=>`<section class="town" id="t${r}"><div class="tbg" style="background-image:url('${big(t.bg)}')"><div class="tt"><h2>${t.n}</h2><p>${t.d}</p></div></div>
<div class="in"><h3>町の主</h3><div class="boss">${evo(t.boss)}<div><p>${F(t.boss).d[0]}</p>${gim(t.gm)}<p class="ks"><b>個性「${F(t.boss).kn}」</b>${F(t.boss).kd}</p></div></div>
<h3>町に住んでいる子</h3>${t.ids.length?`<div class="fcs">${t.ids.map(i=>face(i)).join('')}</div>`:'<p>ここで生まれた子は、モコロだけ。いままでの町の子たちが、遊びに来ている。</p>'}
<h3>${t.s}の物語</h3>${t.st.map(([a,L])=>story(a,L)).join('')}
${t.sd.length?`<h3>番外編</h3><div class="sds">${t.sd.map(s=>`<article><div class="sbg" style="background-image:url('${big(s.bg)}')"><img src="${big(F(s.boss).p[0])}" alt="${F(s.boss).n[0]}" loading="lazy" width="900" height="900"></div><div class="sb"><h4>${s.n}</h4><p>${s.d}</p>${evo(s.boss)}${gim(s.gm)}<p class="p3">お話の三びき</p><div class="fcs s">${s.p3.map(i=>face(i)).join('')}</div>${s.st.map(([a,L])=>story(a,L)).join('')}</div></article>`).join('')}</div>`:''}</div></section>`).join('\n');
const ready=D.mon.filter(m=>m.p),dex=ready.map(m=>`<button class="mc" data-m="${m.i}" data-e="${m.e}" data-r="${m.b?'b':m.r}" style="--e:${D.el[m.e].c}"><small>No.${String(m.no).padStart(3,'0')}</small>${img(m.p[0],m.n[0])}<b>${m.n[0]}</b>${E(m.e)}${m.b?'<em>ボス</em>':''}</button>`).join('');
const traits=D.ks.map(([k,n])=>{const L=ready.filter(m=>m.k===k);if(!L.length)return'';const o=L.find(m=>!m.b)||L[0];return`<li><h4>${n}</h4><p>${o.kd}</p><div class="fcs s">${L.map(m=>face(m.i)).join('')}</div></li>`}).join('');
const ring=(()=>{const c=[150,150],r=104,P=[0,1,2,3,4].map(i=>{const a=(-90+i*72)*Math.PI/180;return[c[0]+r*Math.cos(a),c[1]+r*Math.sin(a)]});return`<svg class="ring" viewBox="0 0 300 300" role="img" aria-label="属性の強さの輪"><defs><marker id="ah" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0l10 5-10 5z" fill="#ffd46b"/></marker></defs>${P.map((p,i)=>{const q=P[(i+1)%5],dx=p[0]-q[0],dy=p[1]-q[1],l=Math.hypot(dx,dy),k=38/l;return`<line x1="${q[0]+dx*k}" y1="${q[1]+dy*k}" x2="${p[0]-dx*k}" y2="${p[1]-dy*k}" stroke="#ffd46b" stroke-width="6" stroke-linecap="round" marker-end="url(#ah)"/>`}).join('')}${P.map((p,i)=>`<circle cx="${p[0]}" cy="${p[1]}" r="31" fill="${D.el[i].c}" stroke="#fff8ea" stroke-width="5"/><text x="${p[0]}" y="${p[1]+9}" text-anchor="middle">${D.el[i].n}</text>`).join('')}</svg>`})();
const later=D.mon.filter(m=>!m.p&&m.i!==30).map(m=>`<li style="--e:${D.el[m.e].c}">${E(m.e)}<b>${m.n[0]}</b><small>→ ${m.n[1]} → ${m.n[2]}</small><p>${m.d[0]}</p></li>`).join('');
const T={VER:ready.length,NP:ready.length*3,TOWNN:D.town.length,SDN:D.town.reduce((a,t)=>a+t.sd.length,0),TITLE:big(D.pic.title),HERO:big(D.pic.hero),NAVI:big(D.pic.navi),NAVI_T:th(D.pic.navi),BG0:big(D.town[0].bg),TOWNS:towns,TNAV:D.town.map((t,r)=>`<a href="#t${r}">${t.n}</a>`).join(''),PATH:[...D.town.map((t,r)=>`<li><a href="#t${r}"><img src="${big(t.bg)}" alt="" loading="lazy"><b>${t.n}</b><small>主：${F(t.boss).n[0]}</small></a></li>`),...D.next.map(t=>`<li class="no"><span></span><b>${t.n}</b><small>まだ、もやの中</small></li>`)].join(''),DEX:dex,EFIL:D.el.slice(0,5).map((e,i)=>`<button data-fe="${i}" style="--e:${e.c}">${e.n}</button>`).join(''),RFIL:D.town.map((t,r)=>`<button data-fr="${r}">${t.n}</button>`).join('')+'<button data-fr="b">ボス</button>',TRAITS:traits,RING:ring,YUME:[0,28,43,48,51,9].map(i=>{const m=F(i);return`<button class="yi" data-m="${i}" data-y="1"><img src="${th(m.p[0])}" alt="${m.n[0]}" loading="lazy" width="320" height="320"><img src="${th(m.p[0])}" alt="ゆめいろの${m.n[0]}" style="filter:${m.y}" loading="lazy" width="320" height="320"><b>${m.n[0]}</b></button>`}).join(''),LATER:later,ITEMS:D.it.map(([n,d])=>`<li><b>${n}</b>${d}</li>`).join(''),
 DATA:JSON.stringify({el:D.el.map(e=>[e.n,e.c]),t:D.town.map(t=>t.n),m:Object.fromEntries(ready.map(m=>[m.i,{...m,p:m.p.map(big)}]))}).replace(/</g,'\\u003c')};
let h=fs.readFileSync(path.join(__dirname,'book.html'),'utf8');if(!later)h=h.replace(/<section class="night" id="next">[\s\S]*?<\/section>/,'').replace(/<a href="#next">[^<]*<\/a>/g,'');for(const k in T)h=h.split(`{{${k}}}`).join(T[k]);const left=h.match(/\{\{\w+\}\}/g);if(left)throw Error('うめていない所 '+left);
fs.writeFileSync(path.join(R,'book/index.html'),h);console.log('book/index.html',Math.round(h.length/1024)+'K文字・',ready.length+'体・小さい絵',fs.readdirSync(path.join(R,'book/t')).length)})().catch(e=>{console.error('作れません：'+e.stack);process.exit(1)});
