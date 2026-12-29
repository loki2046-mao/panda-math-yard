"""Pack the locally authored lesson into one self-contained document."""
import base64,re
from pathlib import Path
root=Path(__file__).resolve().parent
src=root/'lesson'
get=lambda f:(src/f).read_text(encoding='utf-8')
assets=root/'fonts'
styles=get('style.css')+'\n'+(get('wheels.css') if (src/'wheels.css').exists() else '')
script='\n'.join(get(n) for n in ('art.js','motion.js','wheels.js','main.js') if (src/n).is_file())
html=get('shell.html')
data=(assets/'PandaYardDisplay.woff2').read_bytes()
font='@font-face{font-family:YardTitle;src:url(data:font/woff2;base64,'+base64.b64encode(data).decode()+') format("woff2");font-display:swap;font-weight:100 950}'
lic=(assets/'OFL-SmileySans.txt').read_text(encoding='utf-8')
styles=font+'\n/* Subset of Smiley Sans, renamed PandaYardDisplay. '+lic[lic.index('Copyright (c)'):]+' */\n'+styles
out=html.replace('/*CSS*/',styles).replace('/*JS*/',script)
assert not re.search(r'(?:href|src)="(?!#|data:)',out)
file=root/'release'/'鸡兔同笼·小熊猫数学操场.html'
file.parent.mkdir(exist_ok=True)
file.write_text(out,encoding='utf-8')
print(file,file.stat().st_size)
