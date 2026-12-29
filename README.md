# 会动的算式

[国内站](https://hiloki.cn/math/) · [国际站](https://hiloki.ai/math/) · [下载离线版](https://github.com/loki2046-mao/panda-math-yard/releases/latest/download/panda-math.html) · [465 节课的目录](考点目录.md)

鸡和兔一共有 10 只、28 条腿。先把它们全摆成鸡，然后点一只，把它换成兔子。头的数量没变，腿多了两条。还要换几只？

这个网站从一道鸡兔同笼做起，现在有一到六年级的 **465 节互动课**。可以拖、拼、拆，也可以换一道题接着练。免费，不用注册。

![一至六年级分别可以试试凑十、怪兽上车、围周长、量角、平行四边形剪拼和圆柱展开](docs/grades.png)

## 拿着课本来找

1. 在首页选年级。知道课名就搜「鸡兔同笼」「圆柱展开」或「看钟」。
2. 想跟着书学，点「按课本找」，选版本和册次。人教版可按页找，北师大版、苏教版、青岛版可按单元找。版本不同，页码可能有出入。
3. 打开一节课，先看手势提示，自己动手试。点「换题练」再来一次。答错后，回首页从「再练一次」找回原题，或换一道同类题。

| 把鸡换成兔 | 拨动时针和分针 | 展开圆柱的侧面 |
| --- | --- | --- |
| ![鸡兔同笼](docs/chicken.gif) | ![拨时钟](docs/clock.gif) | ![圆柱展开](docs/cylinder.gif) |

「动手玩」里另有 501 个书页实验和 15 个小游戏。这些活动和 465 节课分开计数。

## 留住孩子的练习记录

错题、收藏和已练对的题都能按年级找。记录存在当前浏览器里。换设备、换浏览器、切换国内站和国际站，记录不会自动跟过去。清理浏览器数据前，先在首页底部点「学习记录 → 备份与恢复 → 下载备份」，到新环境再选择备份文件合并。备份里有个人学习记录，请自己保管。

## 下载就能用

下载 [panda-math.html](https://github.com/loki2046-mao/panda-math-yard/releases/latest/download/panda-math.html)，用浏览器打开。所有课程、字体和图形都装在一个文件里。这个版本无访问统计。个别浏览器会限制本地文件保存进度，长期使用建议固定站点和浏览器、定期下载备份。

只想试鸡兔同笼，可以下载 [计数片版](release/鸡兔同笼·会动的算式.html) 或 [操场版](release/鸡兔同笼·小熊猫数学操场.html)。在 GitHub 文件页点 **Download raw file** 保存。

## 从源码构建

准备 Python 3.10 或更高版本和 Node.js 22.13 或更新的 22.x 版本。构建和基础检查只用标准库，字体子集已随项目提供。在项目根目录依次运行

```sh
python3 -B build.py
python3 -B build_tool.py
python3 -B build_school.py
npm test
```

也可以用 `npm run build` 一次生成三个页面。一至六年级合订版的入口在 [release/会动的算式·小学数学.html](release/会动的算式·小学数学.html)。不要跳过第二步，完整网站会内嵌计数片版。运行 `python3 -B web/build.py` 可另外生成静态网站，默认不计数。需要自建 UV/PV 统计时参阅 [网站版说明](web/README.md)。

要跑模拟页面交互测试，先执行 `npm ci --ignore-scripts` 安装仅供测试的 [LinkeDOM](https://github.com/WebReflection/linkedom)，再执行 `npm run test:ui`。这组检查在内存里测试分年级、旧记录迁移、备份合并、错题回练、小火车和课本导航等行为。它不能验证真实设备上的触控和排版。

| 想改什么 | 从哪里找 |
| --- | --- |
| 首页、年级、目录和小火车 | [yard.js](school/yard.js)、[age.js](school/age.js)、[train.js](school/train.js) |
| 课程、教材索引和书页实验 | [school/](school/)、[版本目录](school/books/)、[页码映射](school/revised.json)、[映射表](checks/pep/) |
| 学习记录和回练 | [progress.js](school/progress.js)、[retry.js](school/retry.js)、[records.js](school/records.js) |
| 鸡兔同笼和停车场 | [tool/](tool/)、[lesson/](lesson/) |
| 自动检查和手势数据 | [checks/](checks/)、[构建入口](build_school.py) |

## 使用许可

作者为 **赛博小熊猫Loki**。源码公开，限非商业使用。商业使用请先取得作者另行授权。

- 程序采用 [PolyForm Noncommercial 1.0.0](LICENSE)。其中对教育机构等组织的许可范围见协议原文。
- 原创课程内容、教学图形、演示动画和文档采用 [CC BY-NC 4.0](LICENSE-CONTENT)。转载请署名、附许可链接，改编时注明改动。把课程放进付费产品须另获授权。
- 分发完整作品时请同时保留两项许可和[署名及权利说明](NOTICE)。作者头像仅随项目署名使用。[得意黑字体子集](fonts/OFL-SmileySans.txt)按原字体许可分发。
