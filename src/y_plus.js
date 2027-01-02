/* ===== ユメモン版だけの、おたのしみ =====
   ゆめいろ（色ちがい）S.own[id].sh=1、.so=1で元の色にもどして見せる／なでる .pd=なでた日／連れ歩き／町のごほうび S.yr[地域]=もらった段階／モコロのおくりもの S.yd=日・S.yn=回数 */
const yDay=()=>{const d=new Date();return d.getFullYear()*1e4+(d.getMonth()+1)*100+d.getDate()};
/* ゆめいろ：絵はそのまま、画面で色を変える。YHU は、きれいに見える色を選んだもの（ない番号は、番号から決める） */
const YHU={30:290,57:140,58:180,55:290,61:180,64:215,27:250,63:140,65:180,56:290,3:290,44:250,33:215,21:290,45:325,34:180,62:240,54:290,50:290,43:290,10:290,14:290,18:60,25:290,29:165,32:200,41:200,2:200,6:120,22:120,23:200,26:240,40:200,47:60,1:200,5:165,9:240,13:240,17:290,20:200,0:165,4:120,7:290,51:325,52:200,8:300,11:190,12:120,16:75,24:290,28:290,31:290,35:165,39:290,42:215,46:90},yHue=id=>YHU[id]||[165,75,215,120,290][id%5],YFX={59:'brightness(1.4) hue-rotate(65deg) saturate(1.7)',15:'sepia(.4) hue-rotate(295deg) saturate(2.1)',37:'sepia(.4) hue-rotate(225deg) saturate(1.9)',60:'brightness(1.45) hue-rotate(130deg) saturate(1.5)',49:'brightness(1.75) hue-rotate(50deg) saturate(1.9)',38:'hue-rotate(115deg) saturate(2.8)',48:'sepia(.8) hue-rotate(-6deg) saturate(2.6)',53:'sepia(.6) hue-rotate(80deg) saturate(2)',36:'sepia(.55) hue-rotate(290deg) saturate(1.9)'},yFil=id=>YFX[id]||`sepia(.2) hue-rotate(${yHue(id)}deg) saturate(1.45)`;
let SHW=-1; // いま会っている、ゆめいろの子
const yOn=id=>SHW===id||!!(S.own[id]&&S.own[id].sh&&!S.own[id].so),yStar=`<g fill="#fff6b8" stroke="#e8a93a" stroke-width="10" paint-order="stroke" stroke-linejoin="round">${[[130,170,1],[860,120,.7],[900,560,.9]].map(([x,y,s])=>`<path class="ysp" transform="translate(${x} ${y}) scale(${s})" d="M0-70Q8-8 70 0 8 8 0 70-8 8-70 0-8-8 0-70z"/>`).join('')}</g>`;
const yPic=(id,h)=>h.replace('<image ',`<image style="filter:${yFil(id)}" `).replace('</svg>',yStar+'</svg>');
art=(f=>(id,...a)=>yOn(id)?yPic(id,f(id,...a)):f(id,...a))(art);
const ySh=()=>rnd(Object.values(S.yr||{}).some(v=>v>1)?12:24)?{}:{sh:1}; // 出る割合：1/24、どこかの町をぜんぶ集めると 1/12
const yGot=(w,t)=>{if(!w.sh)return t;const o=S.own[w.id],n=!o.sh;o.sh=1;return t+(n?'<br><b style="color:#d9577a">ゆめいろの子</b>だ！ きらきらの、とくべつな色だよ。':'')};
meet=(f=>async w=>{if(w.sh){SHW=w.id;if(!S.tut.ysh){S.tut.ysh=1;save();await say(-1,['わあ、見て見て！ あの子、いつもと色がちがうよ〜！','<b>ゆめいろ</b>の子だ。めったに会えない、きらきらの子なんだよ。なかよくなれると、いいね〜。'])}}try{return await f(w)}finally{SHW=-1}})(meet);
ACT.yso=v=>{const o=S.own[v];if(!o||!o.sh)return;o.so=o.so?0:1;save();sfx('get');ACT.noct(v)};
/* 札の属性：ふちの色と、右上のしるし。弱点を突ける札は光る（ねらっている相手なら強く「弱点」、ほかの相手だけならうすく） */
cardH=(f=>(k,...a)=>{const e=EL[SK[k.s].e];return f(k,...a)+`<span class="ye" style="--e:${e.c}"><b>${e.n}</b></span>`})(cardH);
const yHit=(k,e)=>e.hp>0&&weakOf(e.el)===SK[k.s].e,yWk=k=>{const s=SK[k.s];if(!B||!(s.p||s.dp)||k.sl||cost(k)>B.en)return'';const t=B.es[B.tg],any=B.es.some(e=>yHit(k,e));return(s.t==='one'?t&&yHit(k,t):any)?' ywk':any?' ywo':''};
upd=(f=>(...a)=>{const r=f(...a);if(B&&$('.ens')){const k=B.h[B.sel],w=k&&/yw/.test(yWk(k));$$('.en').forEach((n,i)=>n.classList.toggle('ywe',!!w&&!!B.es[i]&&yHit(k,B.es[i])))}return r})(upd);
/* 図鑑の番号：登場する順。町ごとに、歩いている子 → 番外編の主 → 町の主。まれな旅人は、会えるようになる3つ目の町のあと
   番号は見せるためだけのもの。保存や絵の名まえに使うのは、もとの番号（SP の id）のまま */
const DXO=(()=>{const L=[],add=i=>{if(i<YN&&!L.includes(i))L.push(i)};for(let r=0;r<6;r++){[...new Set(STAGES[r].pool)].filter(i=>!BSS.has(i)&&!RARE.includes(i)).sort((a,b)=>a-b).forEach(add);Object.keys(SDL).filter(k=>ND['o'+k].r===r).sort((a,b)=>SDL[a]-SDL[b]).forEach(k=>add(SIDE[k].boss));add(STAGES[r].boss);if(r===2)RARE.forEach(add)}for(let i=0;i<YN;i++)add(i);return L})();
// お話（YSD）がまだない番外編は、とびらを隠す（図鑑の番号を決めたあとに、地域を9にするだけ）。お話を足せば、ひらく
const sdYet=k=>!YSD[k];for(const k in SDL)if(sdYet(k))ND['o'+k].r=9;
const dxN=id=>{const n=DXO.indexOf(+id);return n<0?1e3+ +id:n+1},dxS=id=>'No.'+String(dxN(id)).padStart(3,'0'),dxL=()=>DXO.map(i=>SP[i]),dxC=(id,...a)=>nc(id,...a).replace(/<\/button>$/,`<span class="dno">${dxS(id)}</span></button>`);
/* なでる：よろこんで、ひとこと。その日のはじめは、経験値も少し */
const YPT=[['えへへ、くすぐったーい！','もっともっと！','キミの手、あったかいね！','ぼうけん、いつ行く？ いま？'],['えへ……。もうちょっとだけ……','な、なでてくれるの……？ うれしい……','ぽかぽかする……。ねむくなっちゃう……','……ずっと、こうしてたいな'],['ふふん、いい手つきね。','とくべつに、なでさせてあげる。','……もうおわり？ べつに、いいけど。','毛なみのみだれは、ゆるさないわよ。……でも、いまはいいわ。']];
const yHeart=(b,n=7)=>{const r=b.getBoundingClientRect(),q=app.getBoundingClientRect();for(let i=0;i<n;i++)el(`<i class="yht" style="left:${(r.left-q.left)/Z+r.width/Z*(.2+Math.random()*.6)}px;top:${(r.top-q.top)/Z+r.height/Z*(.25+Math.random()*.4)}px;animation-delay:${i*.07}s;--dx:${rnd(60)-30}px">${i%3?'♥':'★'}</i>`,fx,1700)};
ACT.pet=async(v,b)=>{const id=+v,o=S.own[id];if(!o||evB)return;sfx('pet');buzz(15);yHeart(b);b.classList.remove('ypk');void b.offsetWidth;b.classList.add('ypk');const s=$('.ysay');if(s)s.textContent='「'+pick(YPT[SP[id].per])+'」';
 if(o.pd!==yDay()){o.pd=yDay();const x=Math.max(6,Math.round(need(o.lv)*.15)),u=addXP(id,x);inc('pet');save();if(u.b>u.a)await sleep(700);if($('.ypet')===b||!b.isConnected){const t=s&&s.textContent;if($('.ypet')){ACT.noct(id);const q=$('.ysay');if(q&&t)q.textContent=t;yHeart($('.ypet'),3)}}toast(u.b>u.a?`よろこんで、Lv${u.b}になった！`:`よろこんでいる！ 経験値 +${x}`);if(u.b>u.a){sfx('win');if(await evoFlush())ACT.noct(id)}}};
ACT.noct=(f=>v=>{f(v);const id=+v,o=S.own[id],a=$('.body svg');if(!a||!o)return;const p=a.parentElement,b=document.createElement('button');b.className='ypet';b.dataset.a='pet';b.dataset.v=id;b.setAttribute('aria-label',SP[id].n+'をなでる');p.append(b);b.append(a);b.insertAdjacentHTML('beforeend',`<small>${o.pd===yDay()?'なでなで':'なでてみて♥'}</small>`);
 const d=$('.body>p');if(d)d.insertAdjacentHTML('beforeend','<span class="ysay"></span>');if(o.sh)(d||p).insertAdjacentHTML('afterend',`<button class="yclr" data-a="yso" data-v="${id}">★ ゆめいろの子　<u>${o.so?'ゆめいろで見る':'もとの色で見る'}</u></button>`)})(ACT.noct);
/* 連れ歩き：リーダーが、うしろをついてくる */
let yFs=-1;
const yFol=(n,now)=>{const g=$('#yfl');if(!g)return;const q=g._n;if(q&&q.x!==n.x)yFs=n.x>q.x?-1:1;g._n=n;g.setAttribute('style',`transform:translate(${n.x+yFs*37}px,${n.y+3}px)${now?';transition:none':''}`);const i=g.querySelector('.yf1');if(i)i.setAttribute('transform',`scale(${yFs},1)`)};
const yFolH=()=>{const id=S.party[0];return `<g id="yfl"><ellipse cy="1" rx="16" ry="5" fill="#0006"/><g class="yf1"><g class="yf2"><image href="${PIC[pk(id)]}" x="-29" y="-54" width="58" height="58" ${yOn(id)?`style="filter:${yFil(id)}"`:''}/></g></g></g>`};
/* 町のごほうび：その町の仲間を、半分・ぜんぶ集めたとき */
const YRW=[[.5,r=>200+200*r],[1,r=>800+400*r]];
const yRew=async()=>{S.yr=S.yr||{};for(let r=0;r<=CL();r++){const c=rgC(rgL(r));for(let k=S.yr[r]||0;k<2;k++){if(c.n<c.a*YRW[k][0])break;S.yr[r]=k+1;const x=YRW[k][1](r);S.coin+=x;const f=k&&Object.values(S.yr).filter(v=>v>1).length===1;save();flash();sfx('win');mDock();
 await ask(`<div class="mt">${rs(k?'ぜんぶ集めた！':'半分集めた！')}</div><div class="mart">${NAVI}</div><div class="pane"><b>${MR[r].n}</b>のユメモン、${k?`<b>${c.a}体みんな</b>とおともだちになったよ！ すごいすごい〜！`:`<b>${c.n}体</b>とおともだちになったね。その調子〜！`}<br>コイン<b>${x}枚</b>をもらった。${f?'<br><b style="color:#d9577a">これからは、ゆめいろの子に、会いやすくなるよ！</b>':''}</div>`,[{t:'やったー！',c:'r'}])}}};
ACT.rgl=(f=>v=>{f(v);$$('.rgb').forEach((b,r)=>{if(r>CL())return;const g=(S.yr||{})[r]||0;b.insertAdjacentHTML('afterend',`<div class="yrw">${YRW.map(([p,x],k)=>`<span class="${g>k?'ok':''}">${k?'ぜんぶ':'半分'}で コイン${x(r)}枚${k?'・ゆめいろUP':''}${g>k?'　済':''}</span>`).join('')}</div>`)})})(ACT.rgl);
/* モコロのおくりもの：1日に1回。休んでも、回数はへらない */
const yGift=async()=>{const t=yDay();if(S.yd===t)return;if(!S.yd&&!S.st.win&&!S.clear){S.yd=t;save();return}S.yd=t;S.yn=(S.yn||0)+1;const b=S.yn%7===0,c=b?400:80+20*(S.yn%7);S.coin+=c;const m=mItem();save();
 await ask(`<div class="mt">${rs('おかえり')}</div><div class="mart">${NAVI}</div><div class="pane">「${pick(['おかえり〜。きょうも、いい夢を見ようね。','まってたよ〜。……ふわぁ。はい、これ、おくりもの。','きょうは、どこへ行く？ ボクは、ここでおひるね〜。'])}」<br>コイン<b>${c}枚</b>と、${m}<br><span style="font-size:13px">${b?'7回めの、とくべつなおくりものだよ！':`あと${7-S.yn%7}回で、とくべつなおくりもの`}</span></div>`,[{t:'ありがとう！',c:'r'}]);mDock()};
/* 地図にもどって、手があいたとき */
let yB=0;const yIdle=()=>setTimeout(async()=>{if(yB||evB||locked||busy||S.run||B||!S.intro||!$('.mview')||modal.classList.contains('on')||$('#wipe').style.pointerEvents==='auto')return;yB=1;busy=true;try{await yGift();await yRew()}finally{yB=0;busy=false}},650);
hub=(f=>()=>{f();yIdle()})(hub);mLand=(f=>async(...a)=>{const r=await f(...a);yIdle();return r})(mLand);
/* おんがく：オルゴールのような音。1マス=8分音符、4小節でひとまわり。数字はドからの半音 */
const Yn=t=>t.split(' ').map(x=>x==='.'?null:+x),YM={
 0:{b:104,c:[[0,4,7],[7,11,14],[9,12,16],[5,9,12]],m:Yn('16 . 19 16 . 12 14 . 14 . 19 . 23 . 19 . 16 . 21 16 . 12 14 . 17 16 14 . 12 . . .')},
 1:{b:88,c:[[0,4,7],[5,9,12],[9,12,16],[7,11,14]],m:Yn('19 . . 16 . . 12 . 17 . . 21 . . . . 16 . . 24 . . 21 . 19 . 17 16 14 . . .')},
 board:{b:116,c:[[0,4,7],[9,12,16],[5,9,12],[7,11,14]],m:Yn('12 . 16 19 . 16 19 . 21 . 19 16 . 12 16 . 17 . 21 24 . 21 17 . 19 . 23 . 26 . 23 .')},
 battle:{b:138,c:[[9,12,16],[5,9,12],[0,4,7],[7,11,14]],m:Yn('21 . 21 24 . 21 24 . 21 . 21 24 . 21 17 . 19 . 19 24 . 19 16 . 19 . 23 . 26 . 23 .')},
 boss:{b:152,c:[[9,12,16],[5,9,12],[2,5,9],[4,8,11]],m:Yn('21 . 24 . 28 . 24 21 20 . 21 . 24 . 21 . 21 . 26 . 29 . 26 . 28 26 24 23 20 . 23 .')}};
seq=()=>{if(!AC||AC.state!=='running'||document.hidden){if(AC)nt=AC.currentTime+.1;return}bus=mu;const st=S.run&&mode!=='hub'?S.run.st:ND[S.mp.pos].r,rg=typeof st==='number'?st:1,T=mode==='hub'?YM[rg%2]:YM[mode]||YM.board,ky=3+(mode==='hub'?0:[0,2,-3,4,-1,1][rg%6]),h=n=>55*2**((n+ky)/12),d=60/T.b/2,F=mode==='battle'||mode==='boss';if(nt<AC.currentTime-.3)nt=AC.currentTime+.05;
 while(nt<AC.currentTime+.18){const i=step%32,q=i%8,c=T.c[i>>3],v2=step%64>31;if(q===0||q===4||F&&q%2===0)osc(h(c[q===4?2:0]+12),nt,d*1.8,'triangle',.2);
  const m=T.m[i];if(m!=null){osc(h(m+24),nt,d*2.6,'triangle',.13);osc(h(m+36),nt,d*1.3,'sine',.05)}
  if(v2||F)osc(h(c[[0,1,2,1,0,1,2,1][q]]+36),nt+(F?0:d*.5),d*1.1,'sine',.045);else if(q===2||q===6)c.forEach(n=>osc(h(n+24),nt,d*1.2,'sine',.04));
  if(F){if(q%4===0)osc(130,nt,.1,'sine',.3,50);if(q%4===2)noise(nt,.07,.07,3500)}else if(mode==='board'&&q%2)noise(nt,.03,.03,7000);nt+=d;step++}bus=mg};
sfx=(f=>k=>{if(!AC||!S.snd)return;const t=AC.currentTime,z=n=>55*2**(n/12);if(k==='win')return[0,4,7,12,16,19].forEach((n,i)=>osc(z(39+n),t+i*.08,.4,'triangle',.2));if(k==='lose')return[12,9,5,4].forEach((n,i)=>osc(z(27+n),t+i*.2,.45,'triangle',.2));if(k==='pet')return[0,5,9].forEach((n,i)=>osc(z(51+n),t+i*.06,.16,'sine',.16));return f(k)})(sfx);
/* 電波がなくても遊べるように */
if('serviceWorker'in navigator&&/^https?:$/.test(location.protocol))addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));

/* つぎの目的：地図の下に、いまの目あてと、そこまでの道。押すと、その場所を見せる */
const yGoal=()=>{const c=S.clear,lv=Math.round(avgLv()),sp=k=>Object.keys(ND).find(q=>ND[q].t===(k[0]==='s'?'side':'night')&&(ND[q].sd===k||ND[q].nt===+k));if(S.run)return 0;
 if(c<=YMAX){const s=STAGES[c];return{k:sp(''+c),t:`<b>${s.n}</b>の主を起こす`,s:`おすすめLv${s.lv}${lv<s.lv?`・いま${lv}`:''}`}}
 const d=Object.keys(SDL).filter(k=>ND['o'+k].r<=CL()&&!S.sd[k]),r=d.filter(sdRdy)[0]||d[0];if(r)return{k:sp(r),t:`番外編「<b>${SIDE[r].n}</b>」`,s:sdRdy(r)?'いま、いどめる！':`お話の三びき ${3-sdMis(r).length}/3`};
 const dp=m=>{for(let q=0;q<=YMAX;q++){const k=S.rk[q]||0;if(k<m)return{k:sp(''+q),t:`<b>${STAGES[q].n}</b>の、深い夢`,s:`${RKN[k+1]}・おすすめLv${STAGES[q].lv+(k+1)*ydL(q)}`}}},d1=dp(1);if(d1)return d1;
 for(let q=0;q<=CL();q++){const n=rgC(rgL(q));if(n.z)return{t:`<b>${MR[q].n}</b>の仲間をあつめる`,s:`あと${n.z}体`}}const d3=dp(3);if(d3)return d3;return{t:'まどろみ島の、いちばんのなかよし',s:'また、夜に会おうね'}};
mDock=(f=>()=>{f();const d=$('.mdock'),h=d&&$('.mhint',d),g=h&&yGoal();if(g)h.insertAdjacentHTML('beforebegin',`<button class="ygo" data-a="ygo"><i>つぎ</i><span>${g.t}</span><small>${g.s}</small></button>`)})(mDock);
ACT.ygo=()=>{const g=yGoal(),v=$('.mview');if(!g||!g.k||!v||busy)return;const n=ND[g.k],pw=LS()?($('.mdock').offsetWidth||0):0;v.scrollTo({left:n.x*mK-(v.clientWidth-pw)/2,top:(n.y-MY0)*mK-v.clientHeight*.4,behavior:'smooth'});const m=mkOf(g.k);if(m){m.innerHTML=MARK;setTimeout(()=>{if(!mDs)m.innerHTML=''},2600)}setTimeout(()=>{if($('.mview')===v&&!busy&&!mDs)mPlace()},3200)};
/* 個性が効いている札のしるし */
const yKz=k=>B&&B.tm&&k.o>=0&&!k.sl&&!B.busy&&atkS(k.s)&&ksV(k,B.es[B.tg],free(k),cm(k))>1.001&&KZ[k.o][3]!=='light'&&KZ[k.o][3]!=='odd'&&KZ[k.o][3]!=='even'&&KZ[k.o][3]!=='high'?' ykz':'';
/* もうすぐ進化 */
lvRow=(f=>u=>{const o=S.own[u.id],n=o.lv<20?20:o.lv<40?40:0,z=n-o.lv;return u.id<YN&&n&&z<4?f(u).replace(/<\/div><\/div>$/,`<span class="yne">あと${z}レベルで進化！</span></div></div>`):f(u)})(lvRow);
/* まけたときのひとこと */
const yLt=()=>{const b=BN().length,n=Object.keys(S.own).length;if(b<3&&n>3+b)return'控えが、あいてるよ。「仲間」で3体まで決めておくと、だれかがねむっても、つづけられるよ〜。';return pick(['HPがへったまま歩くと、あぶないよ〜。こまめに宿で休もうね。','相手のふきだしの顔が、ねらわれてる子。赤い数字が大きいときは、防御の札をつかってみて〜。','弱点を突くと、相手はダウン。エナジーも札もふえるから、つづけて動けるよ〜。','つかれた子は、控えの子と入れかえて、休ませてあげようね。'])};
/* 遊び方：知りたい所だけひらく */
const YHP=[['地図を歩く',[['サイコロ','振ると、光ったマスから行き先をえらべる。何回でも振れて、来た道にももどれる。'],['つぎの目あて','ボタンの上に出るよ。押すと、その場所が見える。'],['宿','HPが全快して、たたかいのマスや宝箱が、もとにもどる。まけたときは、さいごに寄った宿へ。仲間も経験値もコインも、へらない。'],['おみせ','夢に持っていく道具が買える。「うわさ話」は、まだ仲間でない子を、近くによんでくれる。'],['ワープ','クリアした場所へは、どこからでも飛べる。'],['思い出のえほん','図鑑から読める。クリアした町と番外編のお話を、何度でも見られる。'],['夢の深さ','さいごの町のあと、クリアしたお城でえらべる。深いほど主がつよく、コインが多い。']]],
['仲間をふやす',[['仲間にさそう','パーティの強さ（Lv・共鳴・きずなパワー）が、その子より上なほど成功しやすい。おなじ強さで50%。ことわられるたびに+15%。'],['戦って誘う','つよいけれど、勝ったあとにさそうと、成功率+30%。たたかいの中で、みんなダウンさせてさそうと+15%。'],['子ごとの強さ','よわい・ふつう・つよい・とてもつよいの4つ。つよい子ほど、めったに会えず、仲間にもなりにくいけれど、HPも技もつよい。よわい子は、経験値が1.3倍で育てやすい。'],['共鳴','おなじ子にまた会うと深まって、つよくなる。'],['町の仲間','左上の町の名まえを押すと、あとだれがいるかわかる。集めると、ごほうびも。'],['ゆめいろの子','めったに会えない、色ちがいの子。']]],
['たたかい',[['出目と札','サイコロとおなじ数字の札は、共鳴してコスト0。エナジー1で、出目を1つ「ひねる」こともできる。'],['階段','前より大きい数字の札をつづけると、1段ごとに威力がふえる。'],['弱点','ふちの色と右上のしるしが、札の属性。弱点を突くとダウンして、エナジーと札がふえる。みんなダウンさせると、総攻撃かおさそい。'],['HPと控え','HPは1体ずつ。ふきだしの顔が、ねらわれている子。大技は、みんなに分かれて当たる。ねむった子は、控えの子と交代できる。'],['個性','仲間の顔を押すと、その子の個性がわかる。効いている札には「個性」のしるしが出る。']]],
['育てる',[['進化','Lv20とLv40で、姿と名まえが変わる。'],['技','4レベルごとに、1つ覚える。たたかいに持っていけるのは、1体6枚まで。「札入れ」で入れかえられる。'],['札みがき','札の数字を、コインで好きな目に変えられる。'],['きずなパワー','共鳴を深めてコインをはらうと、威力とHPがのびる。だれでも4段まで。'],['おるすばん','いっしょに行かなかった子にも、経験値の半分が入る。']]],
['お城と番外編',[['もやの門','中は、すごろくの盤と、主とのたたかい。朝までのターンに気をつけて、ゴールをめざそう。カードの数字でもすすめるけれど、使ったカードは、つぎのたたかいをお休みする。'],['主のくせ','主には、それぞれ「くせ」がある。弱点を突くと、とける。'],['番外編','道のはずれの、紫のマス。お話の三びきを仲間にすると入れる。Lvは決まった強さになって、弱点を突ける子は、控えもあわせて1体まで。勝つと、主が仲間になる。']]]];
help=()=>note('遊び方',`<div class="yhp_">${YHP.map(([t,L],i)=>`<details ${i?'':'open'}><summary>${t}</summary>${L.map(([a,b])=>`<p><b>${a}</b>${b}</p>`).join('')}</details>`).join('')}</div>`,'とじる');
/* 宿で休んだあと：仲間のひとこと（性格ごと。{b}＝いっしょに行く、ほかの子） */
const YNT=[['よくねた〜！ きょうは、どこまで行く？','{b}、ねごとで「おかわり」って言ってたよ！','ゆめの中で、いちばん星にタッチしたんだ！','おふとん、とんでった！ でも、たのしかった！','{b}のとなり、あったかかった〜。'],
['こわいゆめ、見なかった……。よかった……。','{b}が、ずっと、となりにいてくれたの……。','あの……おやすみって言えて、うれしかった……。','もうちょっとだけ……ねむっても、いい……？','{b}のいびき、ちょっと、おもしろかった……。'],
['ふふん。ねがおも、かんぺきだったでしょう？','{b}ったら、ワタシのまくらを取ったのよ。……ゆるすけれど。','これで、元気いっぱい。さあ、ついてきて。','べつに、{b}がいるから、よくねむれたわけじゃないわ。','あさごはんは、とくべつなのをおねがいね。']];
const yIc=i=>`<i style="background-image:url(${PIC[pk(i)]})${yOn(i)?';filter:'+yFil(i):''}"></i>`;
const yNight=()=>{inc('inn');const T=S.party.filter(i=>i>=0&&S.own[i]),a=pick(T),o=T.filter(i=>i!==a),L=YNT[SP[a].per]||YNT[0],t=pick(o.length?L:L.filter(x=>!x.includes('{b}'))).replace('{b}',o.length?disp(pick(o)):'');
 $$('.toast',fx).forEach(n=>n.remove());sfx('heal');el(`<div class="toast ynt">${yIc(a)}<span><small>${disp(a)}</small>「${t}」<em>HPが全快した</em></span></div>`,fx,2900)};
/* 掛け声の帯：長いことばは、はみ出さない大きさに */
cutin=(f=>(id,t)=>{const p=f(id,t),b=$$('.cut b',fx).pop();if(b){const w=app.clientWidth*(id>=0?.6:.84);b.style.whiteSpace='nowrap';if(b.scrollWidth>w)b.style.fontSize=Math.max(18,Math.floor(37*w/b.scrollWidth))+'px'}return p})(cutin);
/* 表紙：いまのすすみぐあい */
title=(f=>()=>{f();if(!S.intro)return;const c=$('.scr'),g=$('.go',c);if(!g)return;const T=S.party.filter(i=>i>=0&&S.own[i]);g.textContent='つづきから';g.insertAdjacentHTML('beforebegin',`<div class="yct">${T.map(yIc).join('')}<span><b>${MR[ND[S.mp.pos].r].n}</b>Lv${Math.round(avgLv())}・仲間 ${Object.keys(S.own).filter(i=>i<YN).length}体・晴らしたもや ${Math.min(S.clear,YMAX+1)}</span></div>`)})(title);
/* お願いを3つ足す（番号は保存に使うので、うしろに足すだけ。数えるのは inc） */
const YQU=[['inn','宿でひとやすみする',2,80],['box','地図で宝箱を見つける',3,110],['evo','だれかを進化させる',1,220]];QU.push(...YQU);
/* 仲間の画面に、パーティの強さ */
ACT.team=(f=>v=>{f(v);const p=[...$$('.body .pane')].find(e=>/リーダー/.test(e.textContent));if(p)p.insertAdjacentHTML('beforeend',`<br>パーティの強さ <b>${pwP()}</b><small>（Lv・共鳴・きずなパワー。仲間にさそうときに効く）</small>`)})(ACT.team);
/* 町の主が本気になったときの、ひとこと */
const YBV={30:'「やだよ……。まだ、起きないで。あと、ちょっとだけ……ボクと、いてよ……！」',57:'「わたしません……！ だって、まだ、まってるかもしれないんです！」',58:'「めくらせません！ おしまいは、いやなのです！」',55:'「まだ、きまりません！ まだ、もうすこし、はからせてください！」',61:'「お待ちください！ まだ、あの子が、来ていないのです！」',59:'「欠けない！ ボクは、もう、ぜったいに、欠けない！」',64:'「やだ……。行かないで。あかりは、つけないの……！」',15:'「おりないで……！ おねがい、あと一周、あと一周だけ！」',56:'「しーっ！ しーっ！ ……おねがい、しずかにして！」',60:'「まだまだ、みつからないよ！ こっち、こっち！」',65:'「まだ、歌いたりない！ もっと、もっと、もえるんだ！」',63:'「おちないで……！ つぎになんて、ならないで！」',11:'「やだやだ！ まだ、あそぶんだもん！」',7:'「波を、とめておけば……だれも、帰らなくてすむのです！」',3:'「『ごちそうさま』なんて、言わせないぞ！ ぷんぷん！」',19:'「お月さまは、わたさない。ひとりの夜は、もう、いやなんだ！」'};
phase=(f=>async()=>{const e=B&&B.k===2&&B.es[0],h=e&&e.ph;await f();if(e&&!h&&e.ph&&YBV[e.id]){await sleep(900);toast(YBV[e.id]);sfx('all')}})(phase);
/* おしまい：さいごの主のあと、いちどだけ（地図のはしの「朝」で、もういちど見られる）。夜の塔 bg_5 から、朝の絵 bg_end へ移り変わる。みんなが見えるよう、文は空に出す */
/* おしまいの行進：いっしょに歩いた仲間が、いまの姿で通る */
const yPar=()=>{const I=DXO.filter(i=>S.own[i]),h=I.map((i,q)=>`<img src="${PIC[pk(i)]||''}" style="--q:${q%4};${S.own[i].sh?'filter:'+yFil(i):''}" alt="">`).join('');return`<div class="yepr" style="--n:${Math.max(14,I.length*1.5+8)}s"><div>${h}</div></div>`};
const yEnd=async()=>{const n=Object.keys(S.own).filter(i=>i<YN).length,L=['まどろみ島に、朝が来ました。','おもちゃの町に、わらい声。<br>海に、よせては、かえす波。<br>丘に、しずんでいく月。','火山には、あまいにおい。<br>遊園地には、夕方のチャイム。<br>塔の窓には、あかりが、ひとつ。','だれも、いなくなりませんでした。','目をさましたキミの、手のなかに。<br>ちいさなサイコロが、ひとつ。',`また、夜が来たら。<br>ころん、と、振ってみてください。`,`<b>ユメモン</b><small>まどろみ島のちず</small><i>おしまい</i><small>いっしょに歩いた仲間　${n}体</small>`];
 const e=el(`<div class="yed" style="background-image:url(${PIC.bg_5})"><i class="yem" style="background-image:url(${PIC.bg_end})"></i><p></p>${yPar()}<small class="yet">タップで、つづきへ</small></div>`,fx),p=$('p',e);sfx('win');await new Promise(r=>{const m=new Image();m.onload=m.onerror=r;m.src=PIC.bg_end;setTimeout(r,4000)});e.classList.add('am');for(const[i,t]of L.entries()){p.className='';void p.offsetWidth;p.innerHTML=t;p.className='on'+(i===L.length-1?' la':'');if(i===3)e.classList.add('go');await sleep(500);await new Promise(r=>e.onclick=r)}e.classList.add('by');await sleep(700);e.remove()};
/* 思い出のえほん：クリアした町と番外編のお話を、もういちど読む（図鑑から） */
const yAlL=()=>{const A=[];for(let r=0;r<=YMAX;r++){const s=STAGES[r],ok=S.clear>r;A.push({k:''+r,n:s.n,h:MR[r].n,bg:PIC['bg_'+r],b:s.boss,ok,c:[['はじまり',OPN[r]],['主とのたたかい',BOSST[s.boss]],['おわり',EDN[r]]]});for(const k of Object.keys(SDL).filter(k=>YSD[k]&&ND['o'+k].r===r)){const d=SIDE[k];A.push({k,n:d.n,h:'番外編',bg:PIC['bg_'+k],b:d.boss,ok:S.sd[k]>0,c:[['はじまり',d.on],['主とのたたかい',d.bo],['おわり',d.end]]})}}return A};
ACT.yal=()=>{const A=yAlL(),n=A.filter(x=>x.ok).length;draw(`${bg('dim')}${top_()}<div class="head">${rs('思い出のえほん')}</div><div class="body"><div class="pane dxg">集めたお話 <b>${n}/${A.length}</b><div class="bar xp"><i style="width:${n/A.length*100}%"></i></div></div>${A.map(x=>x.ok?`<div class="yab" style="--b:url(${x.bg})"><small>${x.h}</small><b>${x.n}</b><div>${x.c.map((c,i)=>`<button data-a="yar" data-v="${x.k}:${i}">${c[0]}</button>`).join('')}${x.k==='5'?'<button data-a="yar" data-v="end:0">朝</button>':''}</div></div>`:`<div class="yab no"><small>${x.h}</small><b>？？？</b><span>クリアすると、ここで読めるよ</span></div>`).join('')}<button class="btn k" data-a="dex">図鑑へもどる</button></div>`)};
let yaB=0;ACT.yar=async v=>{if(yaB)return;yaB=1;try{const[k,i]=v.split(':');if(k==='end')return await yEnd();const x=yAlL().find(x=>x.k===k);if(x&&x.ok)await scene(cast_(x.c[+i][1],x.b),[x.c[+i][0],x.n],x.b)}finally{yaB=0}};
/* はじめてのたたかい：弱点を突ける相手が1体だけ、HPも少なめ。説明は、ターンごとに少しずつ */
function yFst(e){if(!S.st.win&&S.run.mp===1&&e.k<2){e.max=Math.round(e.max*.55);e.hp=e.max}return e}
mFight=(f=>(k,ids)=>{if(!S.st.win&&!k&&!ids){const P=[...new Set(STAGES[ND[S.mp.pos].r].pool)].filter(i=>!isB(i)&&ty(i)<2&&S.party.some(j=>SP[j].e===weakOf(SP[i].e)));if(P.length)ids=[pick(P)]}return f(k,ids)})(mFight);
YT.hp=['<b>HPは1体ずつ</b>だよ〜。相手のふきだしの<b>顔</b>が、ねらわれている子。左上の<b>赤い数字</b>が、受けるダメージね。','防御は、みんなを守るよ。<b>大技</b>は、みんなに分かれて当たるの。'];
YT.zz=['HPがなくなった子は、ねむっちゃう。でも、<b>控えの子</b>がいれば、選んで交代できるよ。控えは「仲間」の画面で、3体まで決められるからね〜。'];
tut=(f=>async(k,l)=>k==='hp'&&B&&B.turn<2&&!S.st.win?0:f(k,l))(tut);
turn=(f=>async(...a)=>{const r=await f(...a);if(B&&B.h&&!B.busy&&alive().length){if(B.turn>1&&!S.tut.hp)await tut('hp');else if(B.turn>2&&S.tut.hp&&!S.tut.zz&&S.st.win<3)await tut('zz')}return r})(turn);
