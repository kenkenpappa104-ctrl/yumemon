/* ===== 外伝：会話のあと、自分の編成で主と決戦する =====
   入る条件：物語の三人（SIDE[k].p3、元のゲームの「決まった三人」）を、みな仲間にしていること。出す三体は自由
   決まり：Lvは推奨Lv（lv）に固定（高くても低くても）。弱点を突ける仲間は1体まで */
// 町の推奨Lv（遊ぶ人の依頼で、さいごの町が40）。「夢の深さ」は ydL ずつ上がり、深さ3でも CAP(60) をこえない
[1,8,16,24,32,40].forEach((l,i)=>STAGES[i].lv=l);
const SDL={s1:11,s2:13,s0:19,s3:20,s4:21,s12:22,s6:27,s10:28,s15:29,s13:30,s5:35,s11:36,s9:37,s14:38,s7:42,s8:44};
for(const k in SIDE){SIDE[k].p3=SIDE[k].pt||SIDE[k].p3;delete SIDE[k].pt;if(SDL[k])SIDE[k].lv=SDL[k]}
// 主の強さ [HP, 攻撃]。sim.js で、道中の仲間3体・のとき smart 約50% に合わせる（弱点を突ける仲間は1体、Lv固定）
Object.assign(SBM,{s0:[2.06,1.96],s1:[1.69,1.57],s2:[2.8,2.45],s3:[1.52,2.05],s4:[2.84,1.89],s5:[2.52,1.59],s6:[1.94,2.12],s7:[2.07,1.97],s8:[1.58,1.79],s9:[2.37,1.79],s10:[2.48,2.18],s11:[2.33,1.88],s12:[1.59,2.32],s13:[2.26,1.84],s14:[2.05,1.92],s15:[2.31,1.92],
 0:[1.85,2.25],1:[1.77,2.27],2:[1.95,2.4],3:[1.62,2.07],4:[2.4,2.06],5:[1.65,1.78]}); // s0〜s6・s9〜s15 と 0〜4 は、HPを1体ずつ・控え3体・個性ありで測った値。ほかは、その前の値なので、開くときに測りなおす。番号は夜（0〜2 は「ボス戦は歯ごたえを」との依頼で強くした。目安は推奨Lv・上手な方針で7割、大雑把で5割前後、1つ目だけ少しやさしい）
let RKM=[1,.97,.92,.89];   // 「夢の深さ」ごとの、主のHPとこうげきの倍率（Lvが上がるぶん、そのままだと強すぎる）
const mRun=(o)=>hpOn({mp:1,cap:0,dn:{},ef:0,el:0,t0:0,law:-1,rank:0,fr:0,hot:[],pm:{},dup:[],pos:0,turn:9,tired:[],hand:[],rel:[],tw:0,sm:0,g:0,coin:0,got:0,...o});
// 弱点を突ける仲間：属性がそうか、その夜の札に弱点の属性の攻撃がある
const sdWk=(k,id)=>{const s=SIDE[k],we=weakOf(SP[s.boss].e);return SP[id].e===we||skills(id,{...S.own[id],lv:s.lv}).some(c=>{const q=SK[c[0]];return q.e===we&&(q.p||q.dp)})};
const sdMis=k=>SIDE[k].p3.filter(i=>!S.own[i]),sdRdy=k=>!sdMis(k).length;
const mDuel=async k=>{const s=SIDE[k];mode='boss';S.run=mRun({mp:2,st:k,fix:s.lv,ns:[{x:180,lv:0,t:'boss',nx:[1]},{x:180,lv:1,t:'coin',nx:[]}],boss:s.boss,lv:s.lv});S.run.hp=maxHP();theme(k);picFirst(['bg_'+k,pk(s.boss)]);return await fight(2)};
async function side_(k){const s=SIDE[k],b=s.boss,n=S.sd[k]||0,we=weakOf(SP[b].e),W=TM6().filter(i=>sdWk(k,i)),mis=sdMis(k),ok=!mis.length&&W.length<2;
 const v=await ask(`<div class="mart ntm">${n?art(b):`<div style="filter:brightness(0) drop-shadow(0 0 7px #9a6ad8)">${art(b)}</div>`}</div><div class="pane"><h2>外伝　${s.n}</h2>${s.d}<div class="ptl">${s.p3.map(i=>`<div class="${S.own[i]?'':'no'}">${art(i,'',1)}<b>${S.dex[i]||S.own[i]?SP[i].n:'？？？'}</b>${S.own[i]?'仲間':'まだ'}</div>`).join('')}</div>${mis.length?`<b>この三人を、みな仲間にすると入れる（${3-mis.length}/3）</b>`:`<b>Lv${s.lv}に固定</b>・主 ${elB(SP[b].e)}　弱点 ${elB(we)}<br>弱点を突ける仲間は、控えもあわせて<b>1体まで</b>（いま${W.length}体${W.length?`：${W.map(i=>SP[i].n).join('、')}`:''}）${W.length>1?'<br><b style="color:#a3202f">編成か、札入れを変えよう。</b>':''}<br><span style="font-size:13px">出す三体は自由。HPは満タンで始まる。${n?'倒すと、共鳴が上がる。':'倒すと、主が仲間になる。'}</span>`}</div>`,[mis.length?{t:'三人の探しかた',c:'r'}:{t:'決戦にいどむ',c:'r',off:!ok},{t:'編成を変える'},n?{t:'会話を読み返す',c:'k'}:null,{t:'立ち去る',c:'k'}],'sdo');
 if(v===1){ACT.team();return true}
 if(v===2){await scene(s.on,['はじまり',s.n]);await scene(s.bo,['決戦',s.n]);await scene(s.end,['おわり',s.n]);return false}if(v)return false;
 if(mis.length){await note('探しかた',mis.map(i=>`<b>${S.dex[i]?SP[i].n:'？？？'}</b> ${elB(SP[i].e)}${stars(SP[i].r)}<ul class="whr">${where(i)}</ul>`).join('')+'<span style="font-size:13px">闇市の<b>うわさ話</b>は、外伝の三人を先に呼んでくれる。</span>','わかった');return false}
 if(!S.tut['q'+k]){S.tut['q'+k]=1;save();await scene(s.on,['外伝',s.n])}await mDuel(k);return true}
// いま行ける外伝で、まだ仲間でない「三人」。出会いとうわさ話は、この者たちを先に選ぶ
const sdWant=()=>new Set(Object.keys(SDL).filter(k=>!S.sd[k]&&ND['o'+k].r<=S.clear).flatMap(sdMis));
async function sdClear(){const r=S.run,k=r.st,s=SIDE[k],b=s.boss,f=!S.sd[k],c=(f?300:80)+r.lv*10;S.sd[k]=(S.sd[k]||0)+1;S.coin+=c;const own=!!S.own[b],m=gain(b,r.lv+1);S.run=null;S.mp.hf=1;S.mp.pend=0;mode='hub';save();
 if(f)await scene(s.end,['外伝',s.n]);sfx('win');if(!own)await cutin(b,'仲間入り！');await note('外伝 踏破',`<b>${s.n}</b>を踏破した！<br>コイン<b>${c}枚</b>を手に入れた。<div style="width:46%;margin:6px auto">${art(b)}</div>${m}`);await wipe(hub)}
