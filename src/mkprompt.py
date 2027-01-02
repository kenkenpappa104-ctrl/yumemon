# いま足りない絵の指示文を、そのままコピーできる形にまとめる：python3 src/mkprompt.py
# docs/ の「絵の指示文」1・3・4・5・6・7 と art/ を見て、まだない絵だけを docs/いま必要な絵.txt と docs/prompts.html に書く。絵を足したら流しなおす
import html, json, os, re
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
D = os.path.join(R, 'docs')
HAVE = {f[:-5] for f in os.listdir(os.path.join(R, 'art')) if f.endswith('.webp')}
COVER = os.path.join(R, 'art', '.cover')  # 本物の表紙を入れたら、この空のファイルを置く


def items(f):
    """■ の見出しごとに [見出し, 本文]"""
    s = re.sub(r'^━+\n', '', open(os.path.join(D, f)).read(), flags=re.M)
    return [[(x.split('\n', 1) + [''])[0].strip(), (x.split('\n', 1) + [''])[1].strip()] for x in re.split(r'^■ ', s, flags=re.M)[1:]]


def pick(t, k):
    return next(b for h, b in t if h.startswith(k))


OUT = []  # [組, 題, 向き, 参考画像, 本文]


def monsters(t, g, ref):
    c = pick(t, '共通（モンスター・3段階）')
    for h, b in t:
        m = re.match(r'(?:主　)?(\S+?)（(\d+)）→ (\S+) → (\S+)(?:　(.*))?$', re.sub(r'　※.*', '', h))
        if m and not all(('navi' if m[2] == '30' else 'n' + m[2]) + s in HAVE for s in ('', 'b', 'c')):  # モコロだけは navi・navib・navic
            OUT.append([g(m), f'{m[1]} → {m[3]} → {m[4]}', '横長 16:9', ref(m), c + '\n\n' + b])


one = items('絵の指示文1（おもちゃばこの町）.txt')
if not os.path.exists(COVER):
    b = pick(one, '表紙').split('\n（')[0]
    OUT.append(['表紙', '表紙', '正方形', '主人公・ポカニャ・シズピョン・モコロの絵', b])
t3 = items('絵の指示文3（ながれ星の丘）.txt')
cb = pick(t3, '共通（背景）').split('\n（')[0]


def bgs(only):
    for h, b in t3:
        m = re.match(r'(\S+)（(bg_\w+)）$', h)
        if m and m[2] not in HAVE and (m[2] == 'bg_2') == only:
            OUT.append(['3つ目の町「ながれ星の丘」：先にほしい2枚' if only else '3つ目の町：番外編の背景', f'背景　{m[1]}', '縦長 9:16', 'おもちゃばこの町か、あわあわ海岸の背景', cb + '\n\n' + b])


SD = {50, 53, 54, 62}
bgs(True)
n0 = len(OUT)
monsters(t3, lambda m: '3つ目の町「ながれ星の丘」：先にほしい2枚' if m[2] == '19' else '3つ目の町：番外編の主' if int(m[2]) in SD else '3つ目の町：道中の子', lambda m: 'ポカニャなど、3段階を並べた1枚')
OUT[n0:] = sorted(OUT[n0:], key=lambda o: ['先に', '道中', '番外編'].index(next(k for k in ['先に', '道中', '番外編'] if k in o[0])))
bgs(False)
SEA = {1, 5, 9, 13, 17, 20}
monsters(items('絵の指示文4（進化した姿）.txt'), lambda m: '進化した姿：' + ('あわあわ海岸の子' if int(m[2]) in SEA else 'おもちゃばこの町の子'), lambda m: f'{m[1]}の、いまの絵')

# 4つ目の町：おかし火山と、まれな旅人。共通の文は、3回目のものを使う
t5 = items('絵の指示文5（おかし火山）.txt')
G5 = ['4つ目の町「おかし火山」：先にほしい2枚', 'まれな旅人（いまの3つ目の町から、もう出会える子）', '4つ目の町：道中の子', '4つ目の町：番外編の主', '4つ目の町：番外編の背景']
n0 = len(OUT)
for h, b in t5:
    m = re.match(r'(\S+)（(bg_\w+)）$', h)
    if m and m[2] not in HAVE:
        OUT.append([G5[0 if m[2] == 'bg_3' else 4], f'背景　{m[1]}', '縦長 9:16', 'ながれ星の丘など、できている町の背景' if m[2] == 'bg_3' else 'まけない道場など、できている番外編の背景', cb + '\n\n' + b])
monsters([[h, b] for h, b in t3 if h.startswith('共通（モンスター')] + t5, lambda m: G5[0 if m[2] == '3' else 1 if m[2] in ('34', '38', '45', '49') else 3 if int(m[2]) >= 50 else 2], lambda m: 'ポカニャなど、3段階を並べた1枚')
OUT[n0:] = sorted(OUT[n0:], key=lambda o: G5.index(o[0]))

# 5つ目の町：わたぐも遊園地
t6 = items('絵の指示文6（わたぐも遊園地）.txt')
G6 = ['5つ目の町「わたぐも遊園地」：先にほしい2枚', '5つ目の町：道中の子', '5つ目の町：番外編の主', '5つ目の町：番外編の背景']
n0 = len(OUT)
for h, b in t6:
    m = re.match(r'(\S+)（(bg_\w+)）$', h)
    if m and m[2] not in HAVE:
        OUT.append([G6[0 if m[2] == 'bg_4' else 3], f'背景　{m[1]}', '縦長 9:16', 'おかし火山など、できている町の背景' if m[2] == 'bg_4' else '音のない音楽堂など、できている番外編の背景', cb + '\n\n' + b])
monsters([[h, b] for h, b in t3 if h.startswith('共通（モンスター')] + t6, lambda m: G6[0 if m[2] == '15' else 2 if int(m[2]) >= 50 else 1], lambda m: 'ポカニャなど、3段階を並べた1枚')
OUT[n0:] = sorted(OUT[n0:], key=lambda o: G6.index(o[0]))

# 6つ目の町：まくらの塔
t7 = items('絵の指示文7（まくらの塔）.txt')
G7 = ['さいごの町「まくらの塔」：先にほしい2枚', 'さいごの町：おわりの1枚絵', 'さいごの町：番外編の主', 'さいごの町：番外編の背景']
ce = cb.replace('目の高さから、まっすぐ奥を見る構図。画面の下の三分の一は、キャラクターが重なるので、ものを少なくする。人やモンスター、文字は入れない。', '文字は入れない。')
assert ce != cb  # おわりの絵だけは、人もモンスターも入れる
n0 = len(OUT)
for h, b in t7:
    m = re.match(r'(\S+)（(bg_\w+)）$', h)
    if m and m[2] not in HAVE:
        k = m[2]
        OUT.append([G7[0 if k == 'bg_5' else 1 if k == 'bg_end' else 3], f'{"1枚絵" if k == "bg_end" else "背景"}　{m[1]}', '縦長 9:16', '主人公・モコロ・ポカニャ・シズピョンの絵と、町の主の絵' if k == 'bg_end' else 'わたぐも遊園地など、できている町の背景' if k == 'bg_5' else '音のない音楽堂など、できている番外編の背景', (ce if k == 'bg_end' else cb) + '\n\n' + b])
monsters([[h, b] for h, b in t3 if h.startswith('共通（モンスター')] + t7, lambda m: G7[0 if m[2] == '30' else 2], lambda m: 'いまのモコロの絵（かならず）と、3段階を並べた1枚' if m[2] == '30' else 'ポカニャなど、3段階を並べた1枚')
OUT[n0:] = sorted(OUT[n0:], key=lambda o: G7.index(o[0]))

L = ['【ユメモン】いま必要な絵の指示文　全部で%d枚' % len(OUT), '', '「共通の文」は、もうつないであります。1枚ぶんを、そのままコピーして使えます。', '']
g = ''
for i, (a, t, w, r, b) in enumerate(OUT, 1):
    if a != g:
        g = a
        L += ['', '━' * 20, '◆ %s（%d枚）' % (a, sum(o[0] == a for o in OUT)), '━' * 20]
    L += ['', '■ %d　%s' % (i, t), '（%s・参考画像：%s）' % (w, r), '', b, '']
open(os.path.join(D, 'いま必要な絵.txt'), 'w').write('\n'.join(L) + '\n')

E = html.escape
H, g = [], ''
for i, (a, t, w, r, b) in enumerate(OUT, 1):
    if a != g:
        g = a
        H.append('<h2>%s<small>%d枚</small></h2>' % (E(a), sum(o[0] == a for o in OUT)))
    H.append('<article data-k="%s"><h3><i>%d</i>%s</h3><p class="m"><b>%s</b>参考画像：%s</p><div class="b"><button class="c">コピー</button><label><input type="checkbox">作った</label></div><details><summary>文を見る</summary><pre>%s</pre></details></article>' % (E(t), i, E(t), E(w), E(r), E(b)))
P = '''<!DOCTYPE html>
<html lang="ja"><head><meta charset="utf-8"><title>ユメモン　いま必要な絵の指示文</title><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<style>
*{box-sizing:border-box}body{margin:0;background:#3b4486;color:#5a3d3a;font:700 15px/1.6 "Hiragino Maru Gothic ProN","Zen Maru Gothic","Hiragino Sans",sans-serif}
main{max-width:640px;margin:auto;padding:20px 14px 60px}h1{color:#fff;font-size:22px;line-height:1.35;margin:0 0 6px}.l{color:#dfe3ff;margin:0 0 8px;font-size:14px}
h2{color:#ffe08a;font-size:17px;line-height:1.4;margin:28px 0 10px}h2 small{color:#fff;font-size:13px;margin-left:8px}
article{background:#fff8ea;border-radius:18px;padding:12px 14px;margin:0 0 10px;box-shadow:0 0 0 3px #7a5a58}article.ok{opacity:.55}
h3{margin:0;font-size:16px;line-height:1.4}h3 i{font-style:normal;display:inline-block;min-width:26px;margin-right:7px;padding:0 6px;text-align:center;border-radius:99px;background:#6672c9;color:#fff;font-size:13px}
.m{margin:5px 0 9px;font-size:13px}.m b{background:#ffe3a6;border-radius:99px;padding:2px 9px;margin-right:7px}
.b{display:flex;align-items:center;gap:14px}button{font:inherit;font-size:16px;color:#fff;background:#e8607f;border:0;border-radius:99px;padding:10px 30px;min-height:46px;cursor:pointer}button.d{background:#3f9a5c}
label{display:flex;align-items:center;gap:7px;min-height:44px}input{width:22px;height:22px}details{margin-top:8px}summary{min-height:32px;cursor:pointer;color:#5b55a8;font-size:14px}pre{white-space:pre-wrap;font:inherit;font-weight:400;font-size:14px;margin:4px 0 0;user-select:text;-webkit-user-select:text}
</style></head><body><main><h1>いま必要な絵の指示文</h1><p class="l">のこり<b id="n"></b>枚。「コピー」を押すと、共通の文もふくめて1枚ぶんが入ります。画像生成に貼りつけて、書いてある参考画像をいっしょに渡してください。</p>
%s
</main><script>
const K='yumemon-prompts',G=()=>{try{return JSON.parse(localStorage.getItem(K))||{}}catch(e){return{}}},A=[...document.querySelectorAll('article[data-k]')];
const dr=()=>{const s=G();let n=0;A.forEach(a=>{const o=!!s[a.dataset.k];a.classList.toggle('ok',o);a.querySelector('input').checked=o;n+=!o});document.getElementById('n').textContent=n};
A.forEach(a=>{const b=a.querySelector('button'),t=a.querySelector('pre');b.onclick=async()=>{let ok=1;try{await navigator.clipboard.writeText(t.textContent)}catch(e){a.querySelector('details').open=true;const r=document.createRange();r.selectNodeContents(t);const s=getSelection();s.removeAllRanges();s.addRange(r);try{ok=document.execCommand('copy')}catch(e){ok=0}}b.textContent=ok?'コピーした！':'文を長押しでコピー';b.classList.add('d');setTimeout(()=>{b.textContent='コピー';b.classList.remove('d')},1800)};
a.querySelector('input').onchange=e=>{const s=G();if(e.target.checked)s[a.dataset.k]=1;else delete s[a.dataset.k];try{localStorage.setItem(K,JSON.stringify(s))}catch(e){}dr()}});dr();
</script></body></html>
'''
open(os.path.join(D, 'prompts.html'), 'w').write(P.replace('%s', '\n'.join(H) or '<article><h3>ぜんぶ、そろいました！</h3><p class="m">いま必要な絵は、ありません。つぎの町の指示文ができたら、ここにならびます。</p></article>'))
c = {}
for o in OUT: c[o[0]] = c.get(o[0], 0) + 1
print(len(OUT), '枚', json.dumps(c, ensure_ascii=False))
