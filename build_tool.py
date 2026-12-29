"""Pack the locally authored lesson into one self-contained document."""
import base64,re
from pathlib import Path
root=Path(__file__).resolve().parent
src=root/'tool'
get=lambda f:((root/'lesson'/f if f in ['wheels.js','wheels.css'] else src/f)).read_text(encoding='utf-8')
assets=root/'fonts'
styles=get('style.css')+'\n'+get('wheels.css')+'\n'+get('wheeltheme.css')
script='\n'.join(get(n) for n in ('art.js','ink.js','scenes.js','wheels.js','main.js'))
html=get('shell.html')
data=(assets/'MovingNumbersDisplay.woff2').read_bytes()
font='@font-face{font-family:YardTitle;src:url(data:font/woff2;base64,'+base64.b64encode(data).decode()+') format("woff2");font-display:swap;font-weight:100 950}'
lic=(assets/'OFL-SmileySans.txt').read_text(encoding='utf-8')
styles=font+'\n/* Subset of Smiley Sans, renamed MovingNumbersDisplay. '+lic[lic.index('Copyright (c)'):]+' */\n'+styles
out=html.replace('/*CSS*/',styles).replace('/*JS*/',script)
assert not re.search(r'(?:href|src)="(?!#|data:)',out)
file=root/'release'/'鸡兔同笼·会动的算式.html'
file.parent.mkdir(exist_ok=True)
file.write_text(out,encoding='utf-8')
print(file,file.stat().st_size)
