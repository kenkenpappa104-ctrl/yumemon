// 難しさを測る（先に node src/build.js）（画面なし）。元のゲームの sim.js の自動操作（greedy=大雑把 / smart=上手）を借りる
//   node src/base/map/sim.js side s0,s1 回数 smart [Lvの差]   外伝の決戦（条件どおり：Lv固定、弱点を突ける仲間1体と、突けない仲間2体を、その地域までの仲間から無作為に）
//   node src/base/map/sim.js night 3,4 回数 smart [Lvの差]    夜（盤と主。推奨Lvにそろえる。Lvの差は、主に負けて上限が上がった数）
//   node src/base/map/sim.js map 3,4 回数 smart [Lvの差]     地図の敵（一戦だけ。環境変数 EK=1 で強敵）
//   環境変数 CH=1 で、連れて行った子ごとの勝った数も出す
//   環境変数 RK=1〜3 で、クリア後の「夢の深さ」（推奨Lv+11ずつ）
//   環境変数 BN=控えの数（ふつうは3）
//   環境変数 MPW='[[2.2,1.5],[2.8,1.8]]' で、地図のたたかいの強さ（町ごとの HP・こうげき）をためす
//   環境変数 BM='{"s0":[2,1.5]}' で、主の強さをためす
const fs=require('fs'),path=require('path'),vm=require('vm'),G=path.join(__dirname,'../game/');
const [KIND,KS,NQ,POL,DL]=process.argv.slice(2),html=fs.readFileSync(path.join(__dirname,'../out.html'),'utf8'),body=html.slice(html.lastIndexOf('<script>\n')+9,html.lastIndexOf('</script>'));
let s=fs.readFileSync(G+'sim.js','utf8');const cut=(a,b,x)=>{const i=s.indexOf(a),j=s.indexOf(b,i);if(i<0||j<0)throw Error('sim.js の形が変わった：'+a);s=s.slice(0,i)+x+s.slice(j)};
cut("['c2_story.js'",".replace(/^((?:let ","BODY");
const main=`(async()=>{const NBN=${process.env.BN??3},V=${JSON.stringify({RK:+process.env.RK||0,CH:+process.env.CH||0,EK:+process.env.EK||0,KIND,KS:KS.split(','),N:+NQ||50,DL:+DL||0,BM:JSON.parse(process.env.BM||'{}')})};for(const k in V.BM)SBM[k]=V.BM[k];${process.env.RKM?`RKM=${process.env.RKM};`:''}${process.env.MPW?`MPW=${process.env.MPW};`:''}const OUT=[];
 const REG_=k=>V.KIND==='side'?ND['o'+k].r:+k;
 for(const k of V.KS){MT[0]=MT[1]=0;let w=0,tn=0,sw=0;for(let q=0;q<V.N;q++){S=fresh();S.intro=1;const r=REG_(k),lv=(V.KIND==='side'?SIDE[k].lv:STAGES[r].lv+V.RK*ydL(r))+V.DL,sd=V.KIND==='side',P=[...new Set([...STAGES.slice(0,r+1).flatMap(s=>s.pool).filter(i=>!BSS.has(i)),...(sd?[...SIDE[k].p3,...STAGES.slice(0,r).map(s=>s.boss)]:[])])];S.own={};
  // 3体の属性は別々にし、推奨画面が知らせる「弱点を突ける仲間」を1体入れる
  const bs=V.KIND==='side'?SIDE[k].boss:STAGES[r].boss,we=weakOf(SP[bs].e),T=[],pk_=f=>{const c=P.filter(i=>!T.includes(i)&&f(i));if(c.length)T.push(pick(c))};pk_(i=>SP[i].e===we);while(T.length<3+NBN)pk_(i=>!(sd&&(SP[i].e===we||(S.own[i]=N(lv),sdWk(k,i))))&&(!T.some(j=>SP[j].e===SP[i].e)||rnd(4)===0));S.own={};{const F=shuf(T.slice(0,3)),R=T.slice(3);T.length=0;T.push(...F,...R)}
  for(const i of T){S.own[i]=N(lv);S.own[i].plus=Math.min(5,r>1?1:0);if(lv>=6)S.talk[i]=1}S.party=T.slice(0,3);S.bn=T.slice(3);S.clear=r;if(V.DL>0)S.bl={[r]:V.DL};S.mp.pos=V.KIND==='side'?'o'+k:Object.keys(ND).find(q=>ND[q].r===r&&ND[q].t!=='side');if(ND[S.mp.pos].r!==r)throw Error('いる町がちがう');const b0=M.bT||0,c0=SWN;let ok;
  if(V.KIND==='side'){await mDuel(k);ok=!!S.sd[k]}
  else if(V.KIND==='map'){const t0=M.bturn;ok=await mFight(V.EK);MT[0]+=M.bturn-t0;MT[1]+=S.mp.hf}
  else if(V.RK){A.rank=V.RK;S.clear=END;S.rk={[r]:V.RK-1};await night(r);ok=S.rk[r]>=V.RK}else{const c=S.clear;await night(r);ok=S.clear>c}
  w+=!!ok;for(const i of T){const c=CW_[i]=CW_[i]||[0,0];c[0]++;c[1]+=!!ok}tn+=(M.bT||0)-b0;sw+=SWN-c0}OUT.push(k+' '+Math.round(w/V.N*100)+'%'+(V.KIND==='map'?' '+(MT[0]/V.N).toFixed(1)+'T 残HP'+Math.round(MT[1]/V.N*100)+'%':' '+(tn/V.N).toFixed(1)+'T')+' 交代'+(sw/V.N).toFixed(1))}
 console.log(V.KIND,POL,'Lv差'+V.DL,OUT.join('  '));if(V.CH)console.log('CH '+JSON.stringify(CW_))})().catch(e=>{console.log('ERR',e.stack);process.exit(1)})\``;
cut("(async()=>{if(A.EA)","`,g,{timeout",
 `mLose=async()=>{S.run=null;mode='hub';return false};mapV=()=>{};var picFirst=()=>{};var MT=[0,0],SWN=0,CW_={};addK=(f=>i=>{SWN++;return f(i)})(addK);\n`+main.slice(0,-1)+'\n');
s=s.replace("process.argv[2]||'{}'","'{}'").replace("+process.argv[3]||60","60").replace("process.argv[4]||'smart'",JSON.stringify(POL||'smart'));
new Function('require','process','BODY','__dirname',s)(require,process,body,G);
