// 土台（地図を歩く仕組み）を作る：src/build.js から呼ばれ、src/base/out.html に書く（git には入れない）
// もとは「真夜中ダイス」とその地図版のソースの写し。base/game は直さず、決めた所を差し替え、地図の部分（m_*.js）を足す。
// 差し替える元の文が見つからないときは止まる（元のゲームが変わった合図。P の表を直す）
const fs=require('fs'),path=require('path'),crypto=require('crypto'),vm=require('vm');
const G=path.join(__dirname,'../game/'),rd=f=>fs.readFileSync(G+f,'utf8'),my=f=>fs.readFileSync(path.join(__dirname,f),'utf8');
const die=t=>{console.error('作れません：'+t);process.exit(1)};
// [ファイル, 元の文, 新しい文]。元の文は、そのファイルにちょうど1回だけ出ること
const P=[
['c_data.js',"const KEY='midnight-dice-v1'","const KEY='midnight-dice-map-v1'"],   // セーブは必ず別にする
['f_battle.js',"const mkE=(id,lv,k)=>{","const YXP=r=>r.mp===1?1.5:1.25;let MPW=[[2.2,1.5],[1.5,1.2],[1.5,1.2],[1.5,1.2],[1.5,1.2],[1.5,1.2]];const mkE=(id,lv,k)=>{const mw=(S.run.mp===1&&k<2?MPW[S.run.st]||[1,1]:[1,1]).map((v,q)=>v*tyM(q?TYA:TYH,id,k));"],['f_battle.js',"*EH[k]*bm[0]*dp","*EH[k]*bm[0]*dp*mw[0]"],['f_battle.js',"*EA[k]*bm[1]*dp","*EA[k]*bm[1]*dp*mw[1]"],   // 地図のたたかい：一戦だけなので、少ししぶとく
['e_board.js',"s:STAGES[r.st].n}]);if(v===1&&ab)","s:STAGES[r.st].n},bs&&!ab&&!sd&&yBs?{t:'主のところから、もう一度',s:`お宝はそのまま。HPは満タン${r.cap&&r.cap<CAP?`・Lvの上限が${r.cap+1}に`:''}`,c:'k'}:null]);if(v===2){S.run=hpOn(JSON.parse(yBs));S.run.hs={};S.run.pend=1;if(S.run.cap){S.run.cap++;S.run.dn={};S.run.ef=0}yRe=1;save();await ACT.resume();return false}if(v===1&&ab)"],   // 町の主はつよいので、負けても盤からやり直さなくてよい
['f_battle.js',"dp=k===2?1+(ACT2[S.run.st]?.04:.06)*(S.run.rank||0):1","dp=k===2?RKM[S.run.rank||0]:1"],   // クリア後の「夢の深さ」の主の強さ（ふつう・深さ1・2・3）。RK=1 sim.js night で測る
 ['e_board.js',"const newRun=","const ydL=st=>Math.min(11,Math.floor((CAP-STAGES[st].lv)/3));const newRun="],['e_board.js',"rank*(ACT2[st]?5:11)","rank*ydL(st)"],
['d_hub.js',"STAGES[v].lv+i*11","STAGES[v].lv+i*ydL(v)"],
 ['e_board.js',"const cp=!rank&&isNew(st)?STAGES[st].lv:0","const cp=!rank&&isNew(st)?nCap(st):0"],   // 主に負けるたび、そろえるLvの上限が1つ上がる（育てたぶんが効く）
['e_board.js',"const bs=r.ns[r.pos].t==='boss',low","const bs=r.ns[r.pos].t==='boss';if(bs&&!ab&&!sd&&r.cap)S.bl={...S.bl,[r.st]:((S.bl||{})[r.st]||0)+1},save();const low"],
['f_battle.js',"async function fight(k,qs,wf){const r=S.run,","let yBs=null,yRe=0;const nCap=st=>Math.min(CAP,STAGES[st].lv+((S.bl||{})[st]||0));async function fight(k,qs,wf){if(k===2)yBs=S.run.mp?null:JSON.stringify(S.run);const r=S.run,"],
['f_battle.js',"if(k===2){await scene(preB(r)","if(k===2){if(yRe)yRe=0;else await scene(preB(r)"],
['f_battle.js',"pick(P.filter(i=>SP[i].r>1))]","tyPk(P,1,1)[0]]"],['f_battle.js',"ids=shuf([...new Set(P)]).slice(0,n)}","ids=shuf(tyPk(P,n))}"],   // 出てくる子の強さのばらつき（m_trait.js の TYS）
['f_battle.js',"const x=Math.round((k===2?46","const tx=k<2?B.es.reduce((a,e)=>a+TYX[Math.max(0,ty(e.id))],0)/n:1,x=Math.round(tx*(k===2?46"],['f_battle.js',"g=Math.round((k===2?90","g=Math.round(tx*(k===2?90"],['f_battle.js',"*(1+lv*.24)*","*(1+lv*.24)*YXP(r)*"],
['c_data.js',"const fresh=","let fresh="],['c_data.js',"const norm=","let norm="],
['c_data.js',"'MD1.'+btoa","'MDM1.'+btoa"],['c_data.js',"/^MD1\\./","/^MDM1\\./"],
['c_data.js',"return o&&r&&r.cap?","return o&&r&&r.fix?{...o,lv:r.fix}:o&&r&&r.cap?"],   // 外伝：Lvを固定
['c_data.js',"const skills=","let skills="],['c_data.js',"const addXP=","let addXP="],
['c_data.js',"a.push({k:id+':'+i,o:id","a.push({k:id+':'+(s[2]??i),o:id"],
['e_board.js',"mode='board';capOut();","mode='board';capOut();fixRun();"],
['d_hub.js',"<div class=\"sec\">カード</div><div class=\"cards\">${skills(id).map((k,i)=>`<button class=\"gc\" data-a=\"cinfo\" data-v=\"${id}:${i}\">${cardH({s:k[0],pip:k[1],o:id,m:pow(id)})}</button>`).join('')}${o.lv<15?`<div class=\"gc off\" style=\"display:grid;place-items:center;text-align:center;font-size:13px\">Lv${o.lv<4?4:o.lv<8?8:15}で<br>新カード</div>`:''}</div>","${skSec(id)}"],
['d_hub.js',"`Lv${o.lv}！ 新カード「${u.nw}」`","`Lv${o.lv}！ 新しい技「${u.nw}」を覚えた`"],
['c_data.js',"新カード「${u.nw}」","新しい技「${u.nw}」"],
['c_data.js',"(1+.08*(SP[id].r-1))*(o.lv>=8","(1+.08*(SP[id].r+(o.up||0)-1))*(o.lv>=8"],          // 昇格の★を、威力とHPに入れる
['c_data.js',"OW(i).lv*3+SP[i].r*2,0)","OW(i).lv*3+(SP[i].r+(OW(i).up||0))*2,0)"],
['d_hub.js',"<br>${stars(SP[id].r)}${o&&o.plus","<br>${x.includes('q')?'':kzL(id)}${o&&o.plus"],
['d_hub.js',"S.so===1?SP[b].r-SP[a].r:","S.so===1?rkO(b)-rkO(a):"],
['d_hub.js',"${elB(s.e)}${stars(s.r)}<span class=\"n\"","${elB(s.e)}${kzB(id)}<span class=\"n\""],
['d_hub.js',"<div class=\"sec\">夜話 ","${proSec(id)}<div class=\"sec\">夜話 "],
['d_hub.js',"const fuseRes=","let fuseRes="],['d_hub.js',"const recipes=","let recipes="],['d_hub.js',"const drawFuse=","let drawFuse="],
['d_hub.js',"深い夜の強敵にまれに混じる","まれに、旅人として地図を歩いている"],
['f_battle.js',"async function clear(){if(S.run.pt)","async function clear(){if(S.run.mp===2)return sdClear();if(S.run.pt)"],
['c2_story.js',",'盤の底に眠る<b>終わらない夜</b>への道も開いた。腕を磨くなら、そちらもどうぞ。'",""],   // 終わらない夜は、あとで入れる
['d_hub.js',"const tip=","let tip="],['d_hub.js',"const help=","let help="],
['d_hub.js',"まだいません。盤で勧誘するか、召喚しよう。","まだいません。地図を歩くノクトに、声をかけてみよう。"],
['d_hub.js',"if(q)a.push(`合体：<b>${disp(q.a)}＋${disp(q.b)}</b>で作れる`);if(SP[id].r<5&&nbOK(id))a.push(`召喚：★${SP[id].r}から出る`);","const wk=S.mp.w.find(w=>w.id===id);if(q)a.push(`合体：<b>${disp(q.a)}＋${disp(q.b)}</b>で呼べる`);if(wk)a.unshift(`<b>いま、「${MR[ND[wk.at].r].n}」を歩いている</b>`);"],
['d_hub.js',"{t:EN?'\\u65e5\\u672c\\u8a9e':'English',s:'言語を切り替える',c:'k wd'},",""],
['d_hub.js',"if(i===8+ins+pc)return ACT.lang();if(S.a2>11&&i===9+ins+pc)","if(S.a2>11&&i===8+ins+pc)"],
['e_board.js',"const rele=","let rele="],
['e_board.js','data-a="leave">アジト</button>','data-a="leave">地図</button>'],
['e_board.js',"${rs('アジト')}</div><div class=\"pane\">いまの盤はそのまま残ります。仲間の入れ替えや特訓をして、続きから戻れます。","${rs('地図')}</div><div class=\"pane\">いまの盤はそのまま残ります。仲間の入れ替えや特訓をして、続きから戻れます。地図で賽を振ると、この盤は消えます。"],
['e_board.js',"アジトに戻る","地図に戻る"],
['e_board.js',"async function lose(){","async function lose(){if(S.run.mp)return mLose();"],
['e_board.js',"特訓か合体で力をつけたまえ","特訓か、地図での戦いで力をつけたまえ"],
['e_board.js',"{t:'アジトで立て直す',c:'r'}","{t:'宿へ戻る',s:'地図で立て直す',c:'r'}"],
['e_board.js',"else await wipe(hub);return false}\nconst ns_l","else{toInn();await wipe(hub)}return false}\nconst ns_l"],
['f_battle.js',"await wipe(board);busy=true;f(true);return true}","await wipe(r.mp?mBack:board);busy=true;f(true);return true}"],
['f_battle.js',"S.run=null;mode='hub';save();if(sd){","S.run=null;mode='hub';S.mp.hf=1;save();if(sd){"],
['f_battle.js',"アジトに戻りました。記録は残っています。盤の途中なら「出撃」から続けられます。","地図に戻りました。記録は残っています。盤の途中なら、地図から続けられます。"],
// HPは1体ずつ・控え3体（m_hp.js）
["c_data.js","PT=()=>(sideS()","PT=()=>B&&B.tm?tmL():(sideS()"],
["c_data.js","const xpP=()=>S.run&&S.run.pt||S.party;","const xpP=()=>S.run&&S.run.pt||(B&&B.tm?[...new Set([...S.party,...B.ent])]:S.party);"],
["c_data.js","const maxHP=","let maxHP="],
["c_data.js","const gain=","let gain="],
["e_board.js","const heal=","let heal="],
["e_board.js","const newRun=","let newRun="],
["e_board.js","const r=S.run,m=maxHP(),u=relUp(i);","hsFix();const r=S.run,m=maxHP(),u=relUp(i);"],
["d_hub.js",":'編成に入れる'}<small>${inP?'奥義を使う役':'誰かと交代'}</small>",":BN().includes(id)?'場所をかえる':'編成に入れる'}<small>${inP?'奥義を使う役':BN().includes(id)?'いまは控え':'前か、控えに'}</small>"],
["d_hub.js","性格 ${PERS[s.per]}<br>共鳴 +${o.plus}/5","性格 ${PERS[s.per]}<br>HP <b>${hpNow(id)}/${hpM(id)}</b>　共鳴 +${o.plus}/5"],
["f_battle.js"," B={k,lv,es:"," B={tm:[...PT()],bc:BN(),ent:[],ded:[],enT:{},rg:{},fa:0,nb:ksN(PT()),k,lv,es:"],
["f_battle.js","else e.it=habit(e.el)};","else e.it=habit(e.el);aim_(e)};"],
["f_battle.js","<div class=\"bh\"><div class=\"l\"><span>HP</span><span class=\"n\"></span></div><div class=\"bar\"><i class=\"g\"></i></div><div class=\"bf\"></div></div>","<div class=\"bh\"><div class=\"yms\"></div><div class=\"bf\"></div></div>"],
["f_battle.js","$('.bh .n').textContent=`${Math.max(0,r.hp)}/${m}`;$('.bh .bar i').style.width=Math.max(0,r.hp/m*100)+'%';","tmU();"],
["f_battle.js","inc-B.bl>=r.hp?'dead':''","$('.ym.ko')?'dead':''"],
["f_battle.js","if(t&&t.x&&t.k==='at'&&!e.dn)I.innerHTML+=`<b class=\"rd\">${RD[t.x]}</b>`;","if(t&&t.x&&t.k==='at'&&!e.dn)I.innerHTML+=`<b class=\"rd\">${RD[t.x]}</b>`;I.innerHTML+=tgF(e,t);"],
["f_battle.js","<span>山札 ${B.dr.length}</span>${tri_()","<span>山札 ${B.dr.length}</span>${bnH()}${tri_()"],
["f_battle.js","let gt=0;const G4=gB(124)===e;for(let q=0;q<t.h;q++){","let gt=0;const G4=gB(124)===e,Q_=tgL(e,t);for(let q=0;q<t.h&&Q_.some(i=>hsG(i)>0);q++){"],
["f_battle.js","if(d){gt=1;r.hp-=d;gG(4);B.hurt=1;num(-1,'-'+d);sfx('hurt');shake()}","if(d){gt=1;hitM(Q_,d,e,t.k==='big');gG(4);B.hurt=1;sfx('hurt');shake()}"],
["f_battle.js","  if(r.hp<=0&&await phx())upd();\n  if(r.hp<=0){upd();await sleep(500);B=null;const f=btEnd;btEnd=null;await lose();f(false);return}\n",""],
["f_battle.js"," gone_();if(B.mi)B.mi--;"," if(alive().length&&await fall_()){upd();await sleep(500);B=null;const f=btEnd;btEnd=null;await lose();f(false);return}\n gone_();if(B.mi)B.mi--;"],
["f_battle.js","'控えにも経験値の半分が入る'}</span>","'おるすばんの子にも、経験値の半分が入る'}</span>${wakeT()}"],
["f_battle.js"," B=null;const f=btEnd;btEnd=null;if(k===2){await clear()"," wake_h();B=null;const f=btEnd;btEnd=null;if(k===2){await clear()"],
["f_battle.js"," if(S.st.win>=1)await tut('tw'"," await tut('hp',['<b>HPは1体ずつ</b>だよ〜。相手のふきだしの<b>顔</b>が、ねらわれている子。左上の<b>赤い数字</b>が、受けるダメージね。','防御は、みんなを守るよ。<b>大技</b>は、みんなに分かれて当たるの。','HPがなくなった子は、ねむっちゃう。でも、<b>控えの子</b>がいれば、選んで交代できるよ。控えは「仲間」の画面で、3体まで決められるからね〜。']);if(S.st.win>=1)await tut('tw'"],
['d_hub.js','const bestP=','let bestP='],['c_data.js','const lvRow=','let lvRow='],
// 個性（m_trait.js）。★はなし
["c_data.js","s:s[0],pip:s[1],m:pow(id)})));const r=S.run","s:s[0],pip:s[1],m:pwS(id,s[0])})));const r=S.run"],
["c_data.js","const stars=r=>`<span class=\"stars\">${'★'.repeat(r)}</span>`;","const stars=()=>'';"],
["d_hub.js","SOR=['Lv順','星順','属性順']","SOR=['Lv順','図鑑順','属性順']"],
["d_hub.js","<h2>${kn?s.n:'？？？'} ${stars(s.r)}</h2>","<h2>${kn?s.n:'？？？'} ${kn?kzB(s.id):''}</h2>"],
["d_hub.js","：${S.talk[v]?TR_[s.tr][1]:'夜話を聞くとわかる'}</span>`","：${S.talk[v]?TR_[s.tr][1]:'夜話を聞くとわかる'}</span>${kzSec(s.id)}`"],
["f_battle.js","b*=(mk_(k)&&(!e||e.id===54)?.5:1)*mz(k)*","b*=ksV(k,e,fr,c,o);b*=(mk_(k)&&(!e||e.id===54)?.5:1)*mz(k)*"],
["f_battle.js","Math.round(30*pow(id)*B.lk*","Math.round(30*pwS(id,'f1')*B.lk*"],
["f_battle.js","PT().reduce((a,i)=>a+pow(i)*4,0)","PT().reduce((a,i)=>a+pwS(i,'f1')*4,0)"],
["f_battle.js","\n altC(k,aq);if(s.rr)","\n ksA(k,tot,aq,fr);altC(k,aq);if(s.rr)"],
["f_battle.js","+4*tr('bl');B.all=0;","+4*tr('bl')+(B.nb||0);B.nb=0;B.ks={};B.all=0;"],
["f_battle.js","if(t.x&&!e.dn&&!(rx('nx')","await ksT(e,i);if(t.x&&!e.dn&&!(rx('nx')"],
];
const JS='b_art.js c2_story.js c3_talk.js c4_act2.js c5_book.js c6_alt.js c7_last.js c8_act3.js c9_first.js c_data.js d_hub.js e_board.js f2_first.js f_battle.js'.split(' '),src={};
JS.forEach(f=>src[f]=rd(f));
for(const[f,a,b,opt]of P){const n=src[f].split(a).length-1;if(opt&&!n)continue;if(n!==1)die(`${f} に「${a.slice(0,50)}」が ${n} 回`);src[f]=src[f].replace(a,()=>b)}
// 地図の部分は、起動のすぐ前に入れる
const BOOT='/* ===== 起動 ===== */';if(src['f_battle.js'].split(BOOT).length!==2)die('起動の印がない');
const map="const PWA={can:()=>false,ask(){}};\n"+my('m_hp.js')+my('m_data.js')+my('m_side.js')+my('m_skill.js')+my('m_grow.js')+my('m_trait.js')+my('m_list.js')+my('m_map.js');
src['f_battle.js']=src['f_battle.js'].replace(BOOT,()=>map+BOOT);
const body=JS.map(f=>src[f]).join('');
const bust=(rd('mkimg.py').match(/const BUST=\{.*?\};/)||die('BUST がない'))[0];
const pic=''; // 絵の一覧は、src/build.js が入れる
const head0="'use strict';\nconst PIC={"+pic+"};\n"+bust+"\n"+rd('b1_pic.js');
let h=rd('a_head.html');const rep=(a,b)=>{if(h.split(a).length!==2)die('a_head.html の '+a.slice(0,40));h=h.replace(a,()=>b)};
rep('/*SKIN*/',rd('skin.css')+my('map.css')+'</style>\n<style id=land media="not all">\n'+rd('land.css')+my('map_land.css'));
rep('<title>真夜中ダイス</title>','<title>真夜中ダイス　朝までの地図</title>\n<link rel="icon" type="image/png" href="../icons/favicon-32.png">');
h=h.replace(/<meta name="claude:search"[^>]*>\n/,'<meta name="description" content="地図を歩いて、夜の住人「ノクト」と出会い、育てるすごろくRPG。「真夜中ダイス」の別バージョン。">\n');
for(const s of[head0,body])try{new vm.Script(s)}catch(e){die('文法 '+e.stack.slice(0,600))}
if(/<\/script/i.test(body))die('</script が入っている');
fs.writeFileSync(path.join(__dirname,'../out.html'),h+head0+'</script>\n<script>\n'+body+'</script></body></html>\n');
console.log('土台',Math.round((h.length+head0.length+body.length)/1024)+'K文字');
