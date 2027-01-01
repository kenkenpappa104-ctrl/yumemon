/* ===== 個性：HP・こうげき・まもりの配分と、戦いで効く特徴 =====
   ★はなし。土台の強さ SP[id].r は、ふつう2・まれな旅人3・ボス（町の主と番外編の主）5 にそろえる（画面には出さない）
   KZ[id]=[HP%, こうげき%, まもり%, 特徴, 強さ, 名まえ（ボスなど、特別なときだけ）]。こうげき＝攻撃の札と必殺技、まもり＝防御・回復の札 */
const KS={
// 自分の札の威力
hi:['まんたんげんき',p=>`自分のHPが80%以上なら、攻撃+${p}%`],low:['ピンチにつよい',p=>`自分のHPが半分以下なら、攻撃+${p}%`],
first:['はじめの一歩',p=>`ターンのさいしょに使う札なら、攻撃+${p}%`],combo:['のってきた',p=>`ターンの3枚目からは、攻撃+${p}%`],
light:['こつこつ',p=>`コスト1までの札の攻撃+${p}%`],odd:['きすう好き',p=>`数字が1・3・5の札の攻撃+${p}%`],even:['ぐうすう好き',p=>`数字が2・4・6の札の攻撃+${p}%`],high:['大きい数字好き',p=>`数字が5・6の札の攻撃+${p}%`],
chain:['かけあがり',p=>`階段がつながった札の攻撃+${p}%`],res:['ひびきあい',p=>`共鳴した札の攻撃+${p}%`],weak:['弱点名人',p=>`弱点を突く攻撃+${p}%`],
many:['にぎやか好き',p=>`相手が2体以上なら、攻撃+${p}%`],ace:['いっきうち',p=>`相手が1体だけなら、攻撃+${p}%`],
early:['スタートダッシュ',p=>`はじめの2ターン、攻撃+${p}%`],rise:['あとからほんき',p=>`1ターンごとに、攻撃+${p}%（6回まで）`],pop:['びっくり登場',p=>`前に出てから2ターン、攻撃+${p}%`],
fallen:['みんなのぶんも',p=>`仲間が1体ねむるたび、攻撃+${p}%（3体まで）`],same:['なかよし兄弟',p=>`前に同じ属性の仲間が1体いるごとに、攻撃+${p}%`],rage:['ぷんぷん',p=>`攻撃を受けるたび、攻撃+${p}%（5回まで）`],
// 自分の札を使ったとき
drain:['もぐもぐ',p=>`与えたダメージの${p}%、自分のHPを回復`],eat:['ごちそうさま',p=>`弱点を突くと、自分のHPを${p}%回復（1ターンに1回）`],
calm:['なだめ上手',p=>p>1?'ターンのさいしょの攻撃で、相手みんなの攻撃を弱める':'ターンのさいしょの攻撃で、当てた相手の攻撃を弱める'],idea:['ひらめき',p=>`共鳴した札を使うと、${p}枚引く（1ターンに1回）`],ug:['わくわく',p=>`自分の札を使うたび、必殺技+${p}%`],supp:['おせわ上手',p=>`防御と回復の札の効き目+${p}%`],
// 攻撃を受けるとき
hide:['かくれんぼ',p=>`相手に、${p<40?'とても':''}ねらわれにくい`],cover:['みんなのたて',p=>`ねらわれやすいかわりに、受けるダメージ-${p}%`],hard:['かたいからだ',p=>`受けるダメージ-${p}%`],big:['どっしり',p=>`大技で受けるダメージ-${p}%`],
guts:['ふんばり',()=>'1回のたたかいに1度、HP1でふんばる'],thorn:['ちくちく',p=>`攻撃を受けると、相手に${p}のダメージ（力でふえる）`],
// ターンの終わり・交代
nap:['おひるね',p=>`ターンの終わりに、自分のHPを${p}%回復`],aid:['やさしいしずく',p=>`ターンの終わりに、いちばん弱っている前の仲間のHPを${p}%回復`],
entry:['どっこい登場',p=>`前に出たターン、みんなに自分のHPの${p}%の防御`],gift:['おすそわけ',p=>`自分がねむると、前の仲間のHPを${p}%回復`]};
const KZ={
// 1つ目の町
0:[96,108,96,'hi',20],4:[104,90,120,'aid',6],8:[96,106,102,'res',35],12:[84,100,116,'hide',45],16:[106,92,108,'nap',5],24:[98,104,96,'thorn',5],28:[122,86,104,'cover',15],31:[92,112,92,'low',40],35:[112,92,112,'big',45],39:[88,106,104,'idea',1],42:[98,98,104,'guts',1],46:[94,104,102,'chain',18],
// 2つ目の町
1:[94,108,98,'many',22],5:[130,80,118,'hard',14],9:[88,114,94,'even',22],13:[94,106,100,'rise',5],17:[102,104,100,'first',50],20:[102,94,110,'ug',5],22:[100,110,92,'ace',22],23:[96,88,122,'supp',20],26:[82,114,98,'light',18],36:[126,92,100,'nap',4],40:[114,100,98,'thorn',6],47:[96,106,98,'odd',22],
// 3つ目の町
2:[104,108,92,'fallen',22],6:[134,88,104,'gift',25],10:[108,110,88,'combo',30],14:[96,112,98,'high',30],18:[96,100,120,'calm',1],25:[88,110,102,'weak',22],29:[122,94,104,'entry',35],32:[122,92,104,'eat',7],41:[94,112,96,'early',35],43:[84,110,100,'same',16],48:[118,98,102,'hard',12],
// 4〜5つ目の町（準備中）
21:[90,102,110,'hide',45],33:[92,110,100,'guts',1],44:[90,94,120,'supp',18],27:[112,92,106,'entry',30],37:[88,106,108,'calm',1],
// まれな旅人
34:[100,118,104,'many',32],38:[104,118,102,'ace',30],45:[96,104,126,'aid',7],49:[96,116,112,'chain',26],
// 町の主
11:[112,122,104,'pop',55,'びっくりばこ'],7:[114,104,128,'aid',9,'くらげのしずく'],19:[112,122,106,'drain',14,'月をだっこ'],3:[128,122,100,'rage',14,'あつあつカラメル'],15:[104,118,120,'hide',30,'わたげのつばさ'],30:[122,116,124,'idea',2,'まくらのひみつ'],
// 番外編の主
50:[106,114,120,'calm',2,'あやとりの糸'],51:[106,126,104,'many',42,'花火の花びら'],52:[110,118,110,'rise',10,'くるくる木馬'],53:[138,108,104,'eat',14,'おかわり！'],54:[108,130,100,'ace',40,'しんけん勝負'],55:[110,118,114,'even',36,'まじめなてんびん'],56:[112,110,122,'first',60,'しーっ'],57:[104,114,122,'idea',2,'おとどけもの'],58:[108,124,108,'high',38,'夜ふかし読書'],59:[106,120,114,'odd',36,'みちかけ'],60:[98,122,118,'hide',30,'お面のかくれんぼ'],61:[126,118,102,'rise',10,'しゅっぱつしんこう'],62:[122,102,124,'aid',10,'夢まくら'],63:[112,108,126,'early',60,'とまった時間'],64:[108,126,104,'weak',38,'灯台のあかり'],65:[120,118,108,'low',70,'きえないたき火']};
const isB=id=>BSS.has(+id),kz=id=>KZ[id]||[100,100,100,null,0],kzN=id=>{const z=kz(id);return z[5]||(z[3]?KS[z[3]][0]:'')},kzD=id=>{const z=kz(id);return z[3]?KS[z[3]][1](z[4]):''},ks=(id,c)=>{const z=KZ[id];return z&&z[3]===c?z[4]:0};
for(const s of SP)if(KZ[s.id])s.r=RARE.includes(s.id)?3:BSS.has(s.id)?5:2;
// 札の強さ：攻撃の札は「こうげき」、防御と回復の札は「まもり」が効く
const atkS=s=>{const q=SK[s];return!!(q&&(q.p||q.dp||q.bd))},pwS=(id,s)=>{const z=kz(id);return pow(id)*(atkS(s)?z[1]:z[2]*(1+ks(id,'supp')/100))/100};
// 編成のおすすめに使う強さ：Lv・共鳴などの威力に、3つの配分も入れる
const pwT=id=>{const z=kz(id);return pow(id)*(z[0]+z[1]+z[2])/300};
bestP=()=>{const o=owned().sort((a,b)=>pwT(b)-pwT(a)).slice(0,12);let m=0,r=S.party;for(let a=0;a<o.length;a++)for(let b=a+1;b<o.length;b++)for(let c=b+1;c<o.length;c++){const p=[o[a],o[b],o[c]],L=LINK(p)[2],v=p.reduce((s,i)=>s+pwT(i)+(S.talk[i]?.12:0),0)*(L===1?1.1:L);if(v>m){m=v;r=p}}return r};
/* 戦いの中 */
const ksOn=k=>B&&B.tm&&k&&k.o>=0&&KZ[k.o]&&B.tm.includes(k.o);
const ksV=(k,e,fr,c,o)=>{if(!ksOn(k))return 1;const[, , ,t,p]=KZ[k.o],q=1+p/100,n=B.uc-(o?1:0),r=hsG(k.o)/hpM(k.o),L=B.es.filter(x=>x.hp>0).length;switch(t){
case'hi':return r>=.8?q:1;case'low':return r<=.5?q:1;case'first':return n<1?q:1;case'combo':return n>1?q:1;case'light':return SK[k.s].c<2?q:1;case'odd':return k.pip%2?q:1;case'even':return k.pip%2?1:q;case'high':return k.pip>4?q:1;
case'chain':return c>1?q:1;case'res':return fr?q:1;case'weak':return e&&SK[k.s].e===weakOf(e.el)?q:1;case'many':return L>1?q:1;case'ace':return L===1?q:1;case'early':return B.turn<3?q:1;case'rise':return 1+Math.min(6,B.turn-1)*p/100;
case'pop':return B.turn-((B.enT||{})[k.o]||1)<2?q:1;case'fallen':return 1+Math.min(3,B.fa||0)*p/100;case'same':return 1+tmA().filter(i=>i!==k.o&&SP[i].e===SP[k.o].e).length*p/100;case'rage':return 1+Math.min(5,(B.rg||{})[k.o]||0)*p/100}return 1};
const hlM=(i,n)=>{const h=Math.min(hpM(i)-hsG(i),Math.max(1,Math.round(n)));if(hsG(i)<=0||h<=0)return 0;S.run.hs[i]=hsG(i)+h;tmN(i,'+'+h,'hl');return h};
// 前の仲間の顔の上に、数字や文字を出す
const tmN=(i,t,c='',dy=0)=>{const n=$(`.ym[data-i="${i}"]`);if(!n)return;const a=n.getBoundingClientRect(),b=app.getBoundingClientRect();el(`<div class="num ymn ${c}" style="left:${(a.left-b.left+a.width/2)/Z}px;top:${(a.top-b.top)/Z-dy}px">${t}</div>`,fx,c==='tx'?1100:860)};
// 自分の札を使ったあと
const ksA=(k,tot,q,fr)=>{if(!ksOn(k)||hsG(k.o)<=0)return;const i=k.o,p=KZ[i][4],u=B.ks=B.ks||{};switch(KZ[i][3]){
case'drain':if(tot&&hlM(i,tot*p/100))sfx('heal');break;case'eat':if(q.w&&!u[i]){u[i]=1;if(hlM(i,hpM(i)*p/100))sfx('heal')}break;case'ug':gG(p);break;
case'calm':if(tot&&!u[i]){u[i]=1;const L=p>1?B.es:[B.es[B.tg]];L.forEach(e=>{if(e&&e.hp>0&&!e.wk){e.wk=1;num(ix(e),'なだめた','tx')}})}break;case'idea':if(fr&&!u[i]){u[i]=1;drawC(p);tmN(i,'ひらめいた！','tx')}break}};
// ねらわれやすさ
const kzW=i=>ks(i,'hide')?ks(i,'hide')/100:ks(i,'cover')?2.6:1,pickW=L=>{let x=Math.random()*L.reduce((a,i)=>a+kzW(i),0);for(const i of L)if((x-=kzW(i))<0)return i;return L[L.length-1]};
// 受けるダメージ
const dmM=(i,n,big)=>Math.max(1,Math.round(n*(1-(ks(i,'hard')+ks(i,'cover')+(big?ks(i,'big'):0))/100)));
// 前に出たときの防御。戦いのはじめと、交代のとき
const ksN=L=>L.reduce((a,i)=>a+Math.round(hpM(i)*ks(i,'entry')/100),0);
// 攻撃を受けたお返し
const ksT=async(e,i)=>{const n=e.th_;e.th_=0;if(n&&e.hp>0){await dmg(i,n,{raw:1,q:1});upd();await sleep(180)}};
// ターンの終わり
const ksE=()=>{let h=0;for(const i of tmA()){const a=ks(i,'nap'),b=ks(i,'aid');if(a)h+=hlM(i,hpM(i)*a/100);if(b){const w=tmA().filter(j=>hsG(j)<hpM(j)).sort((x,y)=>hsG(x)/hpM(x)-hsG(y)/hpM(y))[0];if(w!=null)h+=hlM(w,hpM(w)*b/100)}}if(h){sfx('heal');upd()}};
/* 画面 */
const kzB=id=>isB(id)?'<span class="kzb">ボス</span>':'',kzL=id=>`${kzB(id)}<span class="kzn">${kzN(id)}</span>`;
const kzT=id=>{const[h,a,d]=kz(id),m=(h+a+d)/3,L=[[h-m,'たいりょく型'],[a-m,'こうげき型'],[d-m,'まもり型']].sort((x,y)=>y[0]-x[0]);return L[0][0]<5?'バランス型':L[0][1]};
const kzSec=(id,own=1)=>{const z=kz(id);return `<div class="sec">個性</div><div class="kzp"><p>${kzB(id)}${tyB(id)}<b>${kzN(id)}</b>　${kzT(id)}<br>${kzD(id)}</p>${['HP','こうげき','まもり'].map((t,q)=>`<div><small>${t}</small><span class="bar"><i class="k${q}" style="width:${Math.max(6,Math.min(100,(z[q]-68)/72*100))}%"></i></span></div>`).join('')}</div>`};
ACT.ymi=v=>{if(!B)return;toast(`<b>${disp(+v)}</b>　${kzN(v)}<br><span style="font-size:13px">${kzD(v)}</span>`)};
/* 子ごとの強さ（遊ぶ人の依頼：町に出てくる子の強さに、ばらつきを）。0よわい 1ふつう 2つよい 3とてもつよい。ボスは別（-1）。
   どの町にも4段がそろうように割りふる。効く所：
   - 敵として出たときのHP・こうげき（TYH・TYA。つよい子のマスでは、その平方根だけ） - 経験値とコイン（TYX） - 出やすさ（TYW）
   - さそうときの「この子の強さ」（TYP） - 仲間になるときのLv（TYL） - 仲間にしたあとの HP・こうげき・まもり（TYK、KZ に足す）。よわい子は経験値が1.3倍で、育てやすい */
const TYS=[[42,35,12,46,1,13,26,14,25,27],,[16,24,31,23,47,36,2,29,48,33,37],[28,5,40,6,32,44,34,38,45,49]],TYN=['よわい','ふつう','つよい','とてもつよい'];
const TYH=[.78,1,1.22,1.5],TYA=[.85,1,1.1,1.22],TYX=[.85,1,1.25,1.6],TYW=[4,4,2,1],TYP=[-3,0,3,6],TYL=[0,0,1,2],TYK=[-4,0,4,8];
const ty=id=>isB(id)?-1:Math.max(1,TYS[3].includes(id)?3:TYS[2].includes(id)?2:TYS[0].includes(id)?0:1)*(TYS[0].includes(id)?0:1);
for(const i in KZ){const t=ty(+i);if(t>=0)for(let q=0;q<3;q++)KZ[i][q]+=TYK[t]}
const tyB=id=>{const t=ty(id);return t<0?'':`<span class="tyb t${t}">${TYN[t]}</span>`},tyM=(L,id,k)=>{const t=ty(id),m=t<0||k>1?1:L[t];return k===1?Math.sqrt(m):m};
// 出やすさの重みで n 体えらぶ。つよい子（2・3）は、1回に1体まで。st=1 なら、つよい子だけから
const tyPk=(P,n=1,st=0)=>{let A=[...new Set(P)];if(st){const q=A.filter(i=>ty(i)>1);if(q.length)A=q}const o=[];while(o.length<n&&A.length){const w=A.map(i=>TYW[Math.max(0,ty(i))]);let r=Math.random()*w.reduce((a,b)=>a+b,0),j=0;while(j<A.length-1&&(r-=w[j])>=0)j++;const id=A[j];o.push(id);A=A.filter(i=>i!==id&&!(ty(id)>1&&ty(i)>1))}return o};
addXP=(f=>(id,x)=>f(id,ty(+id)===0?Math.round(x*1.3):x))(addXP);
