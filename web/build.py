"""Build the optional web edition. Local only. The default has no analytics."""
from pathlib import Path
import argparse

HERE = Path(__file__).resolve().parent
SOURCE = HERE.parent / 'release' / '会动的算式·小学数学.html'
PUBLIC = HERE / 'site' / 'math'
TITLE = '会动的算式 · 小学数学'
META = ' <script defer data-count="enabled" src="/math/visit.js"></script>\n'
CSS = """ <style>
body:has(.original,.focusBoard,.wideLab) .math-legal{display:none}
.math-traffic{display:flex;justify-self:center;align-items:center;gap:0;margin:0;font-variant-numeric:tabular-nums}
.math-traffic>div{display:flex;align-items:center;gap:20px;padding:0 clamp(18px,3vw,34px)}
.math-traffic>div+div{border-left:1px solid #dcd6ca}
.math-traffic dt{color:#474d69;font-weight:550;font-size:14px;white-space:nowrap}
.math-traffic dd{margin:0;display:grid;grid-template-columns:repeat(2,minmax(55px,1fr));gap:14px;text-align:center}
.math-traffic dd span{display:flex;align-items:center;flex-direction:column-reverse;gap:3px;font-size:12px;white-space:nowrap;line-height:1.45;color:#60647c}
.math-traffic b{font-family:var(--display);font-size:23px;font-weight:600;line-height:1.15;letter-spacing:-.02em;color:#282f62}
.visitState{justify-self:center}
.visitInfo{display:contents}
.visitInfo::details-content{display:contents}
.visitInfo summary{display:flex;align-items:center;justify-self:end;gap:6px;color:#575e7a;font-size:13px;white-space:nowrap;border-radius:10px}
.visitInfo summary svg{height:16px;width:16px}
.visitInfo[open] summary{color:var(--pine)}
.visitInfo:not([open]) .visitPrivacy{display:none}
.visitPrivacy{grid-column:1/-1;font-size:13px;line-height:1.8;padding:15px 0 0;text-wrap:pretty;border-top:1px dashed var(--line);margin-top:16px}
.math-legal .cn-filing{border-top:1px solid var(--line);background:transparent!important}
.math-legal .public-security-filing{max-width:100%;white-space:normal!important;overflow-wrap:anywhere}
.math-legal .public-security-filing img{flex:none}
#paper:not(.yard):not(.retryPage)~.math-legal .recordBase{grid-template-columns:1fr auto}
@media(max-width:980px){
 .math-traffic>div{padding:0 18px;gap:14px}
 .recordBase{column-gap:12px}
}
@media(max-width:820px){
 .math-traffic,.visitState{grid-column:1/-1;grid-row:1;width:100%;padding:12px 0 22px;border-bottom:1px solid var(--line);margin:0 0 10px;text-align:center}
 .math-traffic>div{display:grid;justify-items:center;flex:1;gap:10px;padding:0 6px}
 .math-traffic dd{width:100%;max-width:180px;grid-template-columns:repeat(2,1fr);gap:4px}
 .math-traffic dt{font-size:13px}
 .math-traffic b{font-size:22px}
 .visitPrivacy{padding-top:10px;margin-top:6px}
 .recordBase{column-gap:6px}
 .visitInfo summary{grid-column:2}
}
@media(max-width:359px){.math-traffic dd{gap:0}.math-traffic>div{padding:0}.visitInfo summary{font-size:12px;gap:4px}}
 </style>
"""
FOOT = """<dl class="math-traffic" id="mathTraffic" aria-label="本站访问统计，北京时间" hidden>
  <div><dt>今日</dt><dd><span>访客 UV <b id="todayUV"></b></span><span>浏览 PV <b id="todayPV"></b></span></dd></div>
  <div><dt>累计</dt><dd><span>访客 UV <b id="totalUV"></b></span><span>浏览 PV <b id="totalPV"></b></span></dd></div>
 </dl>
 <p id="visitState" class="visitState" role="status">正在读取本站访问统计…</p>
 <details class="visitInfo">
  <summary><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="10" cy="10" r="8.2"/><path d="M10 9v5" stroke-width="2" stroke-linecap="round"/><circle cx="10" cy="5.9" r="1.1" fill="currentColor" stroke="none"/></svg>统计说明</summary>
  <p class="visitPrivacy">按北京时间统计本站访问。访客（UV）按浏览器标识去重，打开或刷新页面计一次浏览（PV）。只向本站发送随机生成的浏览器标识和本次访问标识，不上传答题内容或学习进度。</p>
 </details>"""


def require(ok, message):
    if not ok:
        raise RuntimeError(message)


def render(offline, stats):
    if not stats:
        return offline
    for marker in ('<!--PANDA_MATH_FILING-->', '/math/visit.js', 'rel="canonical"', 'property="og:'):
        require(marker not in offline, '请提供原始离线页面，发现 ' + marker)
    for marker in (f'<title>{TITLE}</title>', '</head>', '</body>', '<main id="paper"></main>', '<!--RECORD_ONLINE-->', '<!--RECORD_FILING-->', 'class="recordFoot"'):
        require(offline.count(marker) == 1, '离线页面结构变化，需核对 ' + marker)
    return (offline.replace('</head>', META + CSS + '</head>')
        .replace('class="recordFoot"', 'class="recordFoot math-legal"')
        .replace('<!--RECORD_ONLINE-->', FOOT)
        .replace('<!--RECORD_FILING-->', '<!--PANDA_MATH_FILING-->'))


def build():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--stats', action='store_true', help='Include the same-origin visit counter')
    opt = parser.parse_args()
    page = render(SOURCE.read_text(encoding='utf-8'), opt.stats)
    PUBLIC.mkdir(parents=True, exist_ok=True)
    (PUBLIC / 'index.html').write_text(page, encoding='utf-8')
    # A subsequent plain build must also deactivate any previously enabled asset.
    client = (HERE / 'visit.js').read_bytes() if opt.stats else b'// Analytics are disabled.\n'
    (PUBLIC / 'visit.js').write_bytes(client)
    print('Counters:', 'enabled' if opt.stats else 'disabled', PUBLIC / 'index.html')


if __name__ == '__main__':
    build()
