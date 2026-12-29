"""Build the six-grade edition. All images and the existing manipulatives are local."""
from pathlib import Path
import base64, sys, json, re, subprocess
root=Path(__file__).resolve().parent
src=root/'school'
read=lambda name:(src/name).read_text(encoding='utf-8')
old=(root/'release'/'鸡兔同笼·会动的算式.html').read_text(encoding='utf-8')
wheels=(root/'lesson'/'wheels.js').read_text(encoding='utf-8')
assert wheels in old, 'Build the single-lesson edition first'
# Share the calculator and selection logic with the original exercise.
def take(s,a,b):
    i=s.index(a)
    return s[i:s.index(b,i)].rstrip()
arithmetic=take(wheels,'function calc(','// A pair of illustrations')
# In the school edition "/" writes the fraction bar, and "÷" divides two terms.
marker='.replace(/÷/g,'
assert arithmetic.count(marker)==1
arithmetic=arithmetic.replace(marker,r""".replace(/(^|[=+(*)÷−-])(\d+\/\d+)(?=$|[=+(*)÷−-])/g, '$1($2)')
        .replace(/(\d+(?:\.\d+)?)%/g, '($1/100)').replace(/÷/g,""")
keys=take(wheels,'function formulaPad()', 'function input(')
keys=keys.replace("'（','）','退格','0','换行','＝'", "'（','）','0','.', '/', '退格','换行','%','＝'")
keyevent=take(wheels,'function pressKey(', "root.addEventListener('mousedown'")
assert old.count('worksheet:true,onBack:')==1
embed=old.replace('worksheet:true,onBack:',"worksheet:true,parking:/*YARD_PARKING*/null,onAttempt:data=>parent.postMessage(data,'*'),onFinish:()=>parent.postMessage('yard:chicken:done','*'),onBack:")
# Only retheme the embedded application, leaving the standalone release intact.
embed=embed.replace('</style>',read('embedded-age.css')+'</style>',1)
# A child can take the exact animals from the front page into the original lesson.
farm_init='const farm={ids:[],snap:[],last:-1};'
assert embed.count(farm_init)==1
embed=embed.replace(farm_init,farm_init+'/*YARD_FARM*/')
assert embed.count("if(location.hash==='#pairs')enterHand();")==1
embed=embed.replace("if(location.hash==='#pairs')enterHand();","/*YARD_SOLVED*//*YARD_PARKING_START*/if(location.hash==='#pairs')enterHand();")
# srcdoc inherits the parent's base URL; keep SVG fragment references inside it.
stickers=take(old,'<defs>','</defs>')+'</defs>'
styles='\n'.join(read(n+'.css') for n in ('style','body-rulers','read-together','paper','yard','retry','train','age','records'))
# Bundle the supplied HiLoki profile image without a request to the personal site.
avatar='loki-ip-live.jpg'
assert styles.count(avatar)==1
styles=styles.replace(avatar,'data:image/jpeg;base64,'+base64.b64encode((src/avatar).read_bytes()).decode('ascii'))
html=read('shell.html').replace('/*STICKERS*/',stickers)
names=['numbers','geometry','relations','clock','daily','life','extra','workshop','pep12','pep34','pep56','more','more12','more34','more56','revised']
names += [n for n in ('revised12','revised34','revised56') if (src/(n+'.js')).is_file()]+['reader','book-games','five-board','read-together','body-rulers']
names+=['coach'+b for b in ('12','34','56') if (src/('coach'+b+'.js')).is_file()]
moves={r['id']:{k:r['trace'][0][k] for k in ('key','drag','tap') if k in r['trace'][0]} for r in json.loads((root/'checks/paths.json').read_text(encoding='utf-8'))['results'] if not r['n']}
assert len(moves)==464
catalog=read('try-again.js')+'\n'+read('solve.js')+'\n'+read('first.js').replace('/*FIRST_STEPS*/{}',json.dumps(moves,separators=(',',':')))+'\n'+'\n'.join(read(name+'.js') for name in names)
bookfile=src/'pages.json'
if bookfile.exists():
    rows=json.loads(bookfile.read_text(encoding='utf-8'))
    # Stable links are tied to the audited source line, not the order of the index.
    pagekeys={}
    for band in ('12','34','56'):
        for i,line in enumerate((root/'checks'/'pep'/(band+'.tsv')).read_text(encoding='utf-8').splitlines(),1):
            fields=line.split('\t')
            if len(fields)==7 and fields[5]=='部分':
                pagekeys[(fields[0],fields[3].strip())]=f'{band}-{i}'
    practical=json.loads((root/'checks/pep/editions/practical.json').read_text(encoding='utf-8'))
    for row in rows:
        if row[6]=='线下':
            related,tools=practical.pop(row[0]+'-'+str(row[1]))
            row[5]=list(dict.fromkeys(row[5]+related))
            row.append(tools)
        if row[6]=='部分':
            row.append(pagekeys[(row[0],row[4])])
    assert not practical
    assert len(pagekeys)==len(set(row[8] for row in rows if row[6]=='部分'))==407
    fresh=src/'revised.json'
    assert fresh.is_file(), 'Missing school/revised.json'
    rows=json.loads(fresh.read_text(encoding='utf-8'))+rows
    catalog=catalog.replace('/*PAGES*/[]',json.dumps(rows,ensure_ascii=False,separators=(',',':')))
app=read('app.js').replace('/*PROGRESS*/',read('progress.js')).replace('/*AGE*/',read('age.js')).replace('/*PARKING_RETRY*/',read('parking-retry.js')).replace('/*RETRY*/',read('retry.js')).replace('/*TRAIN*/',read('train.js')).replace('/*YARD*/',read('yard.js')).replace('/*PAPER_ART*/',read('paper-art.js')).replace('/*TEACH*/',read('teach.js')).replace('/*CATALOG*/',catalog).replace('/*CALC*/',arithmetic).replace('/*PAD*/',keys+keyevent)
# Source URLs and editorial notes belong to the local audit, not to public HTML.
guides=[]
for code in ('bsd','sj','qd'):
    path=src/'books'/(code+'.json')
    if not path.is_file() and '--preview' in sys.argv:continue
    data=json.loads(path.read_text(encoding='utf-8'))
    assert data['id']==code and data['name'] and data['publisher']
    books=[];keys=set()
    for b in data['books']:
        assert b['edition']
        assert re.fullmatch('[1-6][abcd]',b['key']) and b['key'] not in keys
        keys.add(b['key']);assert b['units']
        for n,title,topics in b['units']:
            assert (n is None or type(n) is int and 0<n<1000) and title.strip() and isinstance(topics,list),(code,b['key'],title)
            assert len(topics)==len(set(topics))
        books.append({k:b[k] for k in ('key','edition','units')})
    assert books
    if '--preview' not in sys.argv:assert set(str(i)+k for i in range(1,7) for k in 'ab')<=keys,code
    guides.append(dict(id=code,name=data['name'],publisher=data['publisher'],books=sorted(books,key=lambda b:b['key'])))
guide_src=read('guides.js').replace('/*EDITIONS*/[]',json.dumps(guides,ensure_ascii=False,separators=(',',':')).replace('<',r'\u003c'))
assert app.count('/*GUIDES*/')==1
app=app.replace('/*GUIDES*/',guide_src)
# The main UI uses the system Chinese typeface. Only the embedded original
# lesson carries its own small self-contained font and licence.
app=app.replace('/*CHICKEN*/',json.dumps(embed,ensure_ascii=False).replace('<','\\u003c'))
assert '/*PROGRESS*/' not in app and 'function progressSnapshot(' in app
app+='\n'+read('records.js')
assert '</script' not in app.lower()
out=html.replace('/*CSS*/',styles).replace('/*JS*/',app)
assert not re.search(r'(?:href|src)="(?!#|data:|\+|\')',out)
subprocess.run(['node','--check'],input=app.encode(),check=True)
dest=root/'release'/'会动的算式·小学数学.html'
if '--preview' in sys.argv:
    dest=root/'.local'/'preview.html'
    dest.parent.mkdir(exist_ok=True)
if '--candidate' in sys.argv:
    dest=root/'.local/candidate.html'
dest.parent.mkdir(parents=True,exist_ok=True)
dest.write_text(out,encoding='utf-8')
print(dest, dest.stat().st_size)
