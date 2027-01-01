/* ===== HPは1体ずつ・控えの3体 =====
   S.bn=[控えの番号]（3体まで。S.party と重ならない）
   S.run.hs={番号:いまのHP}（ないものは満タン）  S.mp.hr={番号:地図でのHPの割合}（ないものは満タン）
   S.run.hp と S.mp.hf は、上の値から計算する見せかけの値。書きこむと、みんなに割りふる（わなの傷や、やすらぎのマスなど、もとの仕組みをそのまま使うため）
   戦いの間：B.tm=前の3つの場所にいる番号 B.bc=まだ出ていない控え B.ent=途中で出た者 B.ded=たおれたままの者。PT() は、前にいて元気な者だけになる */
const BNX=3,BN=()=>(S.bn||[]).filter((i,q,a)=>S.own[i]&&!S.party.includes(i)&&a.indexOf(i)===q).slice(0,BNX),TM6=()=>[...S.party,...BN()];
// 1体の最大HP（3体の合計は、もとの最大HPと同じ）
const hpM=id=>{const o=OW(id)||N(1);return Math.round((46/3+7+o.lv*3+(SP[id].r+(o.up||0))*2+(LINK(S.party)[2]===1?5:0)+4*S.party.filter(i=>TK(i)&&SP[i].tr==='hp').length)*kz(id)[0]/100*(1+rx('mh')))};
const hsG=(id,r=S.run)=>{const m=hpM(id),v=r&&r.hs?r.hs[id]:null;return v==null?m:Math.max(0,Math.min(m,v))};
const mpG=id=>{const q=S.mp.hr[id],m=hpM(id);return q==null?m:Math.max(1,Math.round(m*q))},hpNow=id=>S.run?hsG(id):mpG(id);
const tmA=()=>B.tm.filter(i=>hsG(i)>0),tmL=()=>{const L=tmA();return L.length?L:B.tm},bnL=()=>B.bc.filter(i=>hsG(i)>0);
const HS=()=>B&&B.tm?tmL():TM6();
maxHP=()=>HS().reduce((a,i)=>a+hpM(i),0);
// 合計を v にする。増えるぶんは減っている者ほど多く、減るぶんは残りに合わせて割りふる（0にするとき以外は、だれも0にしない）
const hpSet=(r,v)=>{const L=HS(),M=L.map(hpM),c=L.map(i=>hsG(i,r)),t=c.reduce((a,b)=>a+b,0),mx=M.reduce((a,b)=>a+b,0);if(v===t)return;r.hs=r.hs||{};if(!(v>0))return L.forEach(i=>r.hs[i]=0);if(v>=mx)return L.forEach((i,q)=>r.hs[i]=M[q]);v=Math.round(v);
 const n=c.map((x,q)=>v>t?Math.floor(x+(M[q]-x)*(v-t)/(mx-t)):Math.max(x>0?1:0,Math.floor(x*v/t)));let d=v-n.reduce((a,b)=>a+b,0);
 for(let g=0;d&&g<400;g++){const q=g%L.length;if(d>0&&n[q]<M[q]){n[q]++;d--}else if(d<0&&n[q]>1){n[q]--;d++}}L.forEach((i,q)=>r.hs[i]=n[q])};
const hpOn=r=>{if(!r)return r;if(!r.hs||typeof r.hs!=='object')r.hs={};for(const i in r.hs)if(!Number.isFinite(r.hs[i]))delete r.hs[i];delete r.hp;Object.defineProperty(r,'hp',{enumerable:true,configurable:true,get:()=>HS().reduce((a,i)=>a+hsG(i,r),0),set:v=>hpSet(r,v)});return r};
const hsFix=()=>TM6().forEach(i=>S.run.hs[i]=hsG(i)); // 最大HPが増える前に、いまの値を書きとめる
newRun=(f=>(...a)=>{f(...a);S.run.hs={};hpOn(S.run);save()})(newRun);
// 地図でのHP
const hfOn=m=>{if(!m.hr||typeof m.hr!=='object')m.hr={};for(const i in m.hr)if(!(m.hr[i]>0&&m.hr[i]<1))delete m.hr[i];delete m.hf;Object.defineProperty(m,'hf',{enumerable:true,configurable:true,get:()=>{if(!S||!S.mp||!S.mp.hr)return 1;const L=TM6();return L.reduce((a,i)=>a+mpG(i),0)/L.reduce((a,i)=>a+hpM(i),0)},set:v=>{if(v>=1)m.hr={};else{const d=v-m.hf;for(const i of TM6())mpAdd(i,d,m)}}});return m};
const mpAdd=(i,d,m=S.mp)=>{const q=Math.max(.01,(m.hr[i]??1)+d);if(q>=.999)delete m.hr[i];else m.hr[i]=q};
const hsIn=()=>Object.fromEntries(TM6().filter(i=>S.mp.hr[i]!=null).map(i=>[i,mpG(i)])),hsOut=()=>{for(const i of TM6()){const q=hsG(i)/hpM(i);if(q>=.999)delete S.mp.hr[i];else S.mp.hr[i]=Math.max(.01,q)}};
// 回復：戦いの間は、前にいる者のうち、いちばん弱っている者から
heal=(f=>n=>{if(!(B&&B.tm))return f(n);const r=S.run;let q=Math.round(n),s=0;while(q>0){const L=tmA().filter(i=>hsG(i)<hpM(i)).sort((a,b)=>hsG(a)/hpM(a)-hsG(b)/hpM(b));if(!L.length)break;const i=L[0],d=Math.min(q,hpM(i)-hsG(i));r.hs[i]=hsG(i)+d;q-=d;s+=d}if(s)sfx('heal');return s})(heal);
/* 敵のねらい：ふつうの攻撃は、前の1体。大技は、前の全員に分かれて当たる */
const aim_=e=>{if(!B||!B.tm)return;const L=tmA();e.at_=L.length?B.tm.indexOf(pickW(L)):0},tgL=(e,t=e.it)=>{const L=tmA();if(!L.length||t.k==='big')return L;const i=B.tm[e.at_||0];return[L.includes(i)?i:L[(e.at_||0)%L.length]]};
const share=(n,d)=>Math.max(1,Math.round(d/n));
const hitM=(Q,d,e,big)=>{const L=Q.filter(i=>hsG(i)>0),n0=share(L.length,d);for(const i of L){const n=dmM(i,n0,big);let v=Math.max(0,hsG(i)-n);B.rg[i]=(B.rg[i]||0)+1;if(!v&&ks(i,'guts')&&!(B.gt||{})[i]){(B.gt=B.gt||{})[i]=1;v=1;tmN(i,'ふんばった！','tx',26)}if(ks(i,'thorn')&&e)e.th_=(e.th_||0)+Math.round(ks(i,'thorn')*pwS(i,'f1'));S.run.hs[i]=v;const t=$(`.ym[data-i="${i}"]`);if(t){t.classList.remove('ht');void t.offsetWidth;t.classList.add('ht');const a=t.getBoundingClientRect(),b=app.getBoundingClientRect(),q=el(`<div class="num ymn" style="left:${(a.left-b.left+a.width/2)/Z}px;top:${(a.top-b.top)/Z}px">-${n}</div>`,fx,860);if(!v)el(`<div class="num tx ymn" style="left:${(a.left-b.left+a.width/2)/Z}px;top:${(a.top-b.top)/Z-26}px;font-size:19px">ねむった…</div>`,fx,1100)}if(!v)buzz(40)}};
// このターンに、だれがいくつ受けるか（防御は、先に当たる攻撃から使う）
const incM=()=>{let bl=B.bl;const o={};for(const e of B.es){const t=e.hp>0&&e.it&&!dkn(e)&&shI(e);if(!t||t.k!=='at'&&t.k!=='big')continue;const Q=tgL(e,t);for(let h=0;h<t.h;h++){let d=idmg(e,t);const b=Math.min(bl,d);bl-=b;d-=b;if(d&&Q.length)Q.forEach(i=>o[i]=(o[i]||0)+dmM(i,share(Q.length,d),t.k==='big'))}}return o};
const tgF=(e,t)=>{if(!B.tm||!t||t.k!=='at'&&t.k!=='big'||dkn(e))return'';if(t.k==='big')return'<b class="rd tga">全体</b>';const i=tgL(e,t)[0];return i==null||B.tm.length<2?'':`<i class="tgf" title="${SP[i].n}">${art(i,'',1)}</i>`};
// 前の3体の顔とHP
const tmU=()=>{const q=$('.yms');if(!q)return;const k=B.tm.map(i=>i+(B.ded.includes(i)?'x':'')).join();if(q._k!==k){q._k=k;q.innerHTML=B.tm.map((id,n)=>`<button class="ym" data-a="ymi" data-v="${id}" data-i="${id}" style="--e:${EL[SP[id].e].c}"><span class="a">${art(id,'',1)}</span><em></em><b class="n"></b><span class="bar"><i class="g"></i></span></button>`).join('')}
 const I=incM();B.tm.forEach((id,n)=>{const c=q.children[n];if(!c)return;const v=hsG(id),m=hpM(id),d=v?I[id]||0:0;c.classList.toggle('zz',!v);c.classList.toggle('lw',v>0&&v<=m*.3);c.classList.toggle('ko',d>0&&d>=v);$('.n',c).textContent=v||'zzz';$('.g',c).style.width=v/m*100+'%';const e=$('em',c);e.textContent=d?'-'+d:'';e.hidden=!d})},
 bnH=()=>B.bc.length?`<span class="ybn">控え${B.bc.map(i=>`<i class="${hsG(i)?'':'zz'}">${art(i,'',1)}</i>`).join('')}</span>`:'';
/* たおれた者の札をぬき、控えから選んだ者と入れかわる。前にも控えにも、だれもいなくなったら 1 を返す */
const dropK=id=>{for(const k of['h','dr','di','bn'])B[k]=B[k].filter(c=>c.o!==id);B.zz=B.zz.filter(i=>i!==id)},
 addK=id=>{const K=shuf(deck().filter(k=>k.o===id));B.dr=shuf(B.dr.concat(K.slice(1))).concat(K.slice(0,1))}, // 1枚は、すぐ手札に来る
 relk=()=>{B.lk=tmA().length>2?LINK(tmA())[2]:1};
const swpS=i=>{const w=B.es.some(e=>e.hp>0&&weakOf(e.el)===SP[i].e);return{w,v:(w?1:0)+hsG(i)/hpM(i)}};
const fall_=async()=>{const r=S.run;if(r.hp<=0&&!bnL().length){if(!await phx())return 1;for(const i of B.ded)addK(i);B.ded=[];relk();upd();return 0}
 let ch=0;for(let q=0;q<B.tm.length;q++){const id=B.tm[q];if(hsG(id)>0||B.ded.includes(id))continue;ch=1;dropK(id);B.fa++;if(ks(id,'gift'))for(const i of tmA())hlM(i,hpM(i)*ks(id,'gift')/100);const L=bnL().sort((a,b)=>swpS(b).v-swpS(a).v);
  if(!L.length){B.ded.push(id);toast(`<b>${disp(id)}</b>は、ねむってしまった<br><span style="font-size:13px">もう控えがいない。のこった子で、がんばろう</span>`);await sleep(500);continue}
  const v=await ask(`<div class="mt">${rs('だれが出る？')}</div><div class="pane swh">${art(id,'',1)}<p><b>${disp(id)}</b>は、ねむってしまった。<br><span style="font-size:13px">かわりに出る子を、控えから選ぼう。出た子の札が、山札に入る。</span></p></div>`,L.map(i=>{const s=swpS(i);return{t:`<span class="swa">${art(i,'',1)}</span><span class="swt">${elB(SP[i].e)}${disp(i)} Lv${OW(i).lv}</span>`,s:`HP ${hsG(i)}/${hpM(i)}　${kzN(i)}${s.w?'　<em>弱点を突ける！</em>':''}`,c:s.w?'r':''}}),'swp'),n=L[v]??L[0];
  B.tm[q]=n;B.bc=B.bc.filter(i=>i!==n);B.ent.push(n);B.enT[n]=B.turn+1;B.nb+=ksN([n]);addK(n);upd();await cutin(n,'まかせて！')}
 if(ch){relk();upd()}ksE();return 0};
// 勝ったあと、ねむっていた者は、少しだけHPがもどって目をさます
const wakeT=()=>{const L=TM6().filter(i=>hsG(i)<=0);return L.length?`<br><span style="font-size:13px">${L.map(i=>disp(i)).join('・')}は、目をさました（HPは少しだけ）</span>`:''},wake_h=()=>TM6().forEach(i=>{if(hsG(i)<=0)S.run.hs[i]=Math.max(1,Math.round(hpM(i)*.15))});
/* 編成：前の3体と、控えの3体 */
gain=(f=>(id,lv)=>{const n=!S.own[id],b=BN(),t=f(id,lv);if(!n||S.party.includes(id)||b.length>=BNX)return t;S.bn=[...b,id];return t+'<br><span style="font-size:13px">控えに入った</span>'})(gain);
const hpB=id=>`<span class="yhp"><i class="${hpNow(id)<=hpM(id)*.3?'lw':''}" style="width:${hpNow(id)/hpM(id)*100}%"></i></span>`,ncH=id=>nc(id).replace(/<\/button>$/,hpB(id)+'</button>');
ACT.team=()=>{const L=LINK(S.party),b=BN(),T=TM6();draw(`${bg('dim')}${top_()}<div class="head">${rs('仲間')}</div><div class="body"><div class="tmw"><div><div class="sec">今夜の編成</div><div class="grid">${S.party.map(ncH).join('')}</div></div><div><div class="sec">控え ${b.length}/${BNX}<small class="scs">だれかがねむったら、かわりに出る</small></div><div class="grid">${b.map(ncH).join('')}${Array.from({length:BNX-b.length},()=>'<div class="nc ybx">あき</div>').join('')}</div></div></div><div class="pane" style="margin-top:10px;padding:12px 18px;font-size:14px">左端がリーダー。奥義を放つ。<br>リンク<b>「${L[0]}」</b>：${L[1]}<br>みんなのHP <b>${T.reduce((a,i)=>a+hpNow(i),0)}/${T.reduce((a,i)=>a+hpM(i),0)}</b>・デッキ <b>${deck().length}枚</b></div><div class="two"><button class="btn r" data-a="best">おすすめ編成</button><button class="btn k" data-a="sort">${SOR[S.so]}</button></div><div class="sec">おるすばん</div><div class="grid">${owned().filter(i=>!T.includes(i)).map(i=>nc(i)).join('')||'<p style="grid-column:1/-1">いまは、だれもいません。</p>'}</div></div>`)};
ACT.best=()=>{const p=bestP(),b=owned().filter(i=>!p.includes(i)).sort((x,y)=>pwT(y)-pwT(x)).slice(0,BNX);if(p.every(i=>S.party.includes(i))&&b.every(i=>BN().includes(i))){toast('いまの編成がおすすめだ');return}S.party=p;S.bn=b;fixRun();ACT.team();sfx('get');toast(`リンク「${LINK(p)[0]}」の編成にした`)};
ACT.join=async v=>{const id=+v,b=BN(),at=b.indexOf(id),P=S.party,o=(i,t)=>({t:`${disp(i)} Lv${S.own[i].lv}`,s:`${t}・${EL[SP[i].e].n}属性・HP${hpNow(i)}/${hpM(i)}`}),O=[];
 P.forEach((i,q)=>O.push([o(i,q?'前':'リーダー'),()=>{P[q]=id;if(at>=0)b[at]=i;else if(b.length<BNX)b.push(i)}]));
 if(at<0){if(b.length<BNX)O.push([{t:'控えに入れる',s:`あと${BNX-b.length}体`,c:'r'},()=>b.push(id)]);else b.forEach((i,q)=>O.push([o(i,'控え'),()=>b[q]=id]))}else O.push([{t:'控えからはずす'},()=>b.splice(at,1)]);
 const i=await ask(`<div class="mt">${rs('誰と交代？')}</div>`,[...O.map(q=>q[0]),{t:'やめる',c:'k'}]);if(!O[i])return;O[i][1]();S.bn=b;fixRun();ACT.team();sfx('get')};
