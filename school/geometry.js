// Geometry manipulatives. Coordinates fit the common 600 × 260 lesson board.
;(()=>{
'use strict';
const registry=[];
const B='#343fcb',R='#e85332',G='#16866a',I='#222451',Y='#ffdd62',P='#e0e5ff',A='#bde7db',D='#bec4df',W='#fffdf6',F='#ffceb7',N='none',pi=Math.PI;
const f=x=>+x.toFixed(5),u=(x,i=0)=>Math.max(0,Math.min(1,x-i)),each=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join(''),
 g=(s,t='',a=1)=>a<=0?'':'<g transform="'+t+'" opacity="'+a+'">'+s+'</g>',
 move=(s,x,y=0)=>g(s,'translate('+x+' '+y+')'),
 show=(s,x)=>g(s,'',u(x)),
 line=(x,y,a,b,c=I,w=4,d='')=>'<line x1="'+x+'" y1="'+y+'" x2="'+a+'" y2="'+b+'" stroke="'+c+'" stroke-linecap="round" stroke-width="'+w+'" stroke-dasharray="'+(d||'none')+'"/>',
 dot=(x,y,r=6,c=R,stroke=N,w=3)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="'+stroke+'" stroke-width="'+w+'"/>',
 box=(x,y,w,h,c=P,s=B,sw=3,r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+sw+'" rx="'+r+'"/>',
 poly=(p,c=P,s=B,w=3)=>'<polygon points="'+p.join(' ')+'" fill="'+c+'" stroke="'+s+'" stroke-linejoin="round" stroke-width="'+w+'"/>',
 txt=(x,y,t,c=I,z=25)=>'<text x="'+x+'" y="'+(y+z*.335)+'" fill="'+c+'" text-anchor="middle" font-size="'+z+'" font-weight="650">'+t+'</text>',
 tag=(x,y,t,c=B)=>txt(x,y,t,c,25),
 arrow=(x,y,a,b,c=R)=>{let h=Math.atan2(b-y,a-x),dx=12*Math.cos(h),dy=12*Math.sin(h);return line(x,y,a,b,c)+poly([[a,b],[a-dx-dy/2,b-dy+dx/2],[a-dx+dy/2,b-dy-dx/2]],c,c,2)},
 grid=(x,y,w,h,r,c=D)=>each(w+1,i=>line(x+i*r,y,x+i*r,y+h*r,c,1.7))+each(h+1,i=>line(x,y+i*r,x+w*r,y+i*r,c,1.7)),
 arc=(x,y,r,a,b,c=R,w=4,fill=N)=>'<path d="'+(fill===N?'M':'M'+x+' '+y+' L')+(x+r*Math.cos(a))+' '+(y+r*Math.sin(a))+' A'+r+' '+r+' 0 '+(Math.abs(b-a)>pi?1:0)+' '+(b>a?1:0)+' '+(x+r*Math.cos(b))+' '+(y+r*Math.sin(b))+(fill===N?'':'Z')+'" fill="'+fill+'" stroke="'+c+'" stroke-width="'+w+'"/>',
 angle=(d,r=155,x=300,y=190,c=B)=>line(x,y,x+r*Math.cos(d*pi/180),y-r*Math.sin(d*pi/180),c,5),
 note=(x,y,t,v)=>txt(x,y-23,t,I,23)+tag(x,y+17,v),
 quiz=(q,a,unit,steps,draw,action,play,choices)=>({q,a,unit,steps,draw,action,play,choices}),
 dial=(max,target,label,unit,draw,hint,init=0)=>({max,init,target,label,unit,draw,hint:v=>v===target?'正好！':hint(v)}),
 reg=(id,grade,title,keys,values,maker)=>registry.push(()=>add('g-'+id,grade,'图形与几何',title,keys,n=>{const pars=values[n%values.length];return interactive(id,maker(...pars),pars)}));
// Familiar objects and their faces
function cub(x,y,w,h,d){
 const k=d*.62;
 return poly([[x,y],[x+d,y-k],[x+w+d,y-k],[x+w,y]],A,G)+
 poly([[x+w,y],[x+w+d,y-k],[x+w+d,y+h-k],[x+w,y+h]],'#a2aded')+box(x,y,w,h);
}
const oval=(x,y,r,h,c=N,s=B,w=3)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+r+'" ry="'+h+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+w+'"/>';
function cyl(x,y,r,h,c=P){
 return oval(x,y+h,r,r*.28,c)+box(x-r,y,2*r,h,c,N)+line(x-r,y,x-r,y+h,B,3)+line(x+r,y,x+r,y+h,B,3)+oval(x,y,r,r*.28,Y);
}
const solids=['正方体','长方体','圆柱','球'],flats=['正方形','长方形','圆','三角形'];
const solid=i=>[cub(104,80,122,122,49),cub(67,94,191,99,49),cyl(187,64,77,133),dot(187,130,86,P,B)+oval(187,130,86,24,N,B,2)+dot(152,95,17,W)][i],
 flat=(i,x=180,y=130)=>[box(x-61,y-61,122,122,Y,I),box(x-95.5,y-49.5,191,99,Y,I),dot(x,y,77,Y,I),poly([[x-90,y+61],[x+90,y+61],[x,y-75]],Y,I)][i];
reg('solids',1,'认识立体图形','正方体 长方体 圆柱 球 滚动 罐子 两个底面 曲面 沿高剪开 侧面展开 长方形',[[2],[0],[3],[1]],i=>{
 const facts=[['6 个面都一样','每个面都是正方形。'],['长、宽不同','这个盒子的正面是长方形，前后面一样。'],['上下两个圆面','侧面是弯的，可以躺着滚。'],['表面全是弯的','从不同方向看，轮廓都是圆。']][i];
 return quiz('图中物体最准确的名称是什么？',solids[i],'',[['换个角度看','找平平的面，也找弯曲的面。'],facts,[solids[i],'想一想，家里什么物品像它？']],
 x=>solid(i)+show([flat(i,165,141),flat(i,162.5,143.5),oval(187,64,77,21.56,Y,R,5),oval(187,130,85,24,N,R,5)][i],x)+
 show(tag(451,103,facts[0]),x)+show(txt(451,159,solids[i],R,33),x-1),'拖一拖，找出它的特征',null,solids);
});
reg('faces',1,'立体图形的面','印章 认识平面图形 拓印',[[0],[2],[1]],i=>{
 let name=i===2?'圆柱的底面':solids[i]+'的正面';
 return quiz('把图中'+name+'平放到纸上，沿边描一圈，得到什么图形？',flats[i],'',[['选一个平面','看清要描的是哪一个面。'],['沿边描一圈','只留下这个面的轮廓。'],[flats[i],'对照原来的面，边界的形状没变。']],
 x=>solid(i)+move(i===2?oval(187,64+u(x)*66,77,21.56+55.44*u(x),Y,R):flat(i,i?162.5:165,i?143.5:141),286*u(x))+
 show(txt(460,231,flats[i],R),x-1),'拖动，把平面拓印到右边',null,flats);
});
reg('flat',1,'平面图形辨认','三角形 圆 长方形 正方形 边 角',[[3],[2],[1],[0]],i=>{
 let sides=[4,4,0,3][i],clue=['四条边一样长','两条长边，两条短边','没有直边','三条直边'][i];
 return quiz('给这个平面图形选一个最准确的名称。',flats[i],'',[['沿着边走','从一点出发，绕图形一周。'],[clue,i===2?'弯弯的边上没有角。':'看一看边的长短和拐角。'],[flats[i],sides?'它有 '+sides+' 个角。':'圆上每一点到圆心的距离一样。']],
 x=>flat(i)+g(flat(i).replace('fill="'+Y+'"','fill="none"').replace('stroke="'+I+'"','pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="'+(1-u(x))+'" stroke="'+R+'"'))+
 show(tag(430,99,clue),x)+show(txt(430,158,flats[i],R,31),x-1),'拖一拖，沿着轮廓描一圈',null,flats);
});
reg('pieces',1,'拼出长方形','图形拼组 分割 正方形 小三角形',[[3],[4],[5],[2]],k=>{
 const d=88,h=300-d*k/2;
 const lay=v=>each(k,i=>box(h+d*i,87,d,d,N,D,2))+each(k,i=>box(h+d*i,87+(1-u(v-i))*(i%2?49:-49),d,d,i%2?A:Y,I))+show(txt(300,212,'一样大的正方形',B),v-k+1);
 return quiz('把这些小正方形排成一行，拼成长方形。小正方形的边长是 1 格，拼好的长方形长几格？',k,'格',[['一块接一块','相邻的边贴紧，不留缝。'],['排成一行','一块小正方形贡献一条上边。'],[k+' 格','沿着拼好的长边再数一次。']],
 x=>lay(k*u(x))+show(each(k,i=>line(h+d*i+3,86,h+d*(i+1)-3,86,R,8)+txt(h+d*(i+.5),55,i+1,R)),x-1),'拖一拖，把方块拼紧',dial(k,k,'已拼','块',lay,()=> '把所有方块贴进虚框。'));
});
reg('where',1,'上下左右','相对位置 方向 位置',[[0],[3],[2],[1]],i=>{
 const dirs=['右','下','左','上'],x1=[106,0,-106,0][i],y1=[0,77,0,-77][i];
 return quiz('正对这张图看，红色圆片在蓝色方块的哪一边？',dirs[i],'',[['先找蓝色方块','把蓝色方块当作起点。'],['再找红色圆片','沿箭头看过去。'],[dirs[i]+'边','换成从红色圆片看蓝色方块，方向就反过来了。']],
 x=>line(69,130,531,130,D,2,'6 7')+line(300,22,300,238,D,2,'6 7')+box(276,106,48,48,B,B,2,6)+dot(300+x1,130+y1,20,R)+
 show(arrow(300+x1*.33,130+y1*.36,300+x1*.75,130+y1*.67),x)+show(txt(475,85,dirs[i]+'边',R,32),x-1),'从蓝色方块沿箭头找一找',null,dirs);
});

// Length, route and direction
reg('ruler',2,'从非零刻度量长度','尺子 厘米 断尺 测量',[[3,8],[2,9],[4,10],[1,7]],(a,b)=>{
 const scale=v=>box(30,121,540,82,'#fff2ae',I,2,5)+each(101,i=>line(50+5*i,122,50+5*i,i%10?i%5?134:142:151,I,i%10?1.3:3))+
 each(11,i=>txt(50+50*i,175,i,I,22))+box(50+50*a,81,50*(b-a),30,A,G,3,4)+line(50+50*a,74,50+50*a,140,B,4)+
 line(50+50*v,64,50+50*v,142,R,4)+txt(50+50*v,39,v,R,30);
 return quiz('小棒从刻度 '+a+' 厘米到 '+b+' 厘米。小棒长多少厘米？',b-a,'厘米',[['左端在 '+a,'尺子的零刻度没有对齐小棒。'],['右端在 '+b,'从左端到右端，每一大格是 1 厘米。'],[b+' − '+a+' ＝ '+(b-a),'右端的刻度减去左端的刻度，得到长度。']],
 x=>scale(a+(b-a)*u(x))+show(each(b-a,i=>txt(75+50*(a+i),233,i+1,B)),x-1),'把红线移到小棒右端',
 dial(10,b,'红线刻度','厘米',scale,v=>v<b?'红线还没到小棒右端。':'红线超过了小棒右端。',a));
});
reg('length',2,'米和厘米','长度 加法 换算 身体上的尺子',[[1,30],[2,25],[3,40],[1,80]],(m,c)=>{
 const d=480/(m+1),left=300-d*(m+c/100)/2;
 return quiz('彩带长 '+m+' 米 '+c+' 厘米，一共是多少厘米？',m*100+c,'厘米',[['1 米＝100 厘米','每段蓝色彩带都长 1 米。'],[m+' 米＝'+m*100+' 厘米','先把整米的部分换成厘米。'],[m*100+' ＋ '+c+' ＝ '+(m*100+c),'再加上剩下的厘米数。']],
 x=>each(m,i=>box(left+i*d,90,d,66,P,B)+txt(left+(i+.5)*d,122,x<.5?'1 米':'100',B)+show(each(9,j=>line(left+(i+.1*(j+1))*d,142,left+(i+.1*(j+1))*d,156,B,2)),x))+
 box(left+m*d,90,d*c/100,66,Y,R)+txt(left+d*(m+c/200),64,c+' 厘米',R,22)+show(line(left,183,left+d*(m+c/100),183,I,3)+txt(300,216,(m*100+c)+' 厘米'),x-1),'拖一拖，先换单位再合并');
});
reg('millimeter',3,'毫米、厘米和分米','长度单位 换算 进率',[[3,8,'厘米','毫米'],[2,5,'分米','厘米'],[4,3,'厘米','毫米'],[1,6,'分米','厘米']],(m,b,hi,lo)=>{
 const d=490/(10*m+b),z=m*10+b;
 const ruler=v=>box(55,100,490,67,'#fff3b7',I,3,4)+each(z+1,j=>line(55+d*j,100,55+d*j,j%10?126:148,j%10?I:R,j%10?2:4))+
 each(m+1,j=>txt(55+d*j*10,72,j,R))+line(55,181,55+d*v,181,B,8)+txt(300,217,f(v)+' '+lo,B);
 return quiz('一支短棒长 '+m+' '+hi+' '+b+' '+lo+'。换成'+lo+'是多少？',z,lo,[['1 '+hi+'＝10 '+lo,'先数一大格里有几小格。'],[m+' × 10 ＝ '+m*10,'每走一大格就走了十小格。'],[m*10+' ＋ '+b+' ＝ '+z,'把最后几小格也加进去。']],
 x=>ruler(Math.round(10+(m-1)*10*u(x)+b*u(x,1))),'拖一拖，用小格量完整根短棒',dial(z,10,'小格数','格',ruler,v=>v<10?'量到第一个红色刻度 1。':'回到第一个红色刻度 1。'));
});
reg('kilometer',3,'千米和米','长度单位 里程 公里 跑道',[[3,200],[4,250],[2,600],[5,400]],(a,b)=>{
 const p=475/(a+b/1000),z=1000*a+b;
 return quiz('小路长 '+a+' 千米 '+b+' 米，合起来有多少米？',z,'米',[['1 千米＝1000 米','每一整段都长 1 千米。'],[a+' 千米＝'+a*1000+' 米','走完蓝色的整段。'],[a*1000+' ＋ '+b+' ＝ '+z,'再走完橙色的这一小段。']],
 x=>line(57,130,532,130,D,14)+line(57,130,57+p*a*u(x),130,B,14)+line(57+p*a,130,57+p*a+p*b/1000*u(x,1),130,R,14)+each(a+1,i=>dot(57+p*i,130,7,W,B)+txt(57+p*i,i%2?171:84,i+' km',B,22))+
 show(txt(300,224,z+' 米',R),x-1)+txt(482,34,b+' 米',R),'拖动，走完一段段路');
});
const dirs=['北','东北','东','东南','南','西南','西','西北'];
const compass=(x,y,count=4)=>each(count,i=>{let r=2*pi*i/count;return line(x,y,x+74*Math.sin(r),y-74*Math.cos(r),D,2)+txt(x+102*Math.sin(r),y-102*Math.cos(r),dirs[i*8/count],i?I:R,22)});
reg('direction',2,'辨认东南西北','实际方向 面向 转身 左转 右转',[[0,1],[1,1],[2,-1],[3,1]],(a,b)=>{
 const src=dirs[a*2],dest=dirs[((a+b+4)%4)*2],turn=b===1?'右':'左';
 const needle=v=>compass(300,130)+arrow(300,130,300+72*Math.sin(v*pi/2),130-72*Math.cos(v*pi/2))+dot(300,130,7,B);
 return quiz('面向'+src+'，向'+turn+'转一个直角，现在面向哪里？',dest,'',[['面向'+src,'红箭头指向起初面对的方向。'],['向'+turn+'转 90°','一个直角正好是四分之一圈。'],['面向'+dest,'从转完的箭头读方向。']],
 x=>needle(a+b*u(x))+show(tag(477,130,dest),x-1),'拖一拖，让指针转过一个直角',null,['东','南','西','北']);
});
reg('route',3,'看路线辨方向','八个方向 校园小导游 东北 西南 地图',[[1,-1],[-1,1],[1,1],[-1,-1]],(dx,dy)=>{
 let h=dx>0?'东':'西',v=dy>0?'南':'北',ans=h+v;
 const X=313-dx*73,H=130-dy*65;
 return quiz('从校门先往'+h+'走，再往'+v+'走到操场。操场在校门的什么方向？',ans,'',[['先向'+h,'图上是上北下南，左西右东。'],['再向'+v,'从拐角走到操场。'],['操场在'+ans+'方向','从校门直接看操场，两个方向合在一起。']],
 x=>compass(125,130)+line(X,H,X+dx*146,H,B,8)+line(X+dx*146,H,X+dx*146,H+dy*130*u(x),G,9)+dot(X,H,9,B)+txt(X,H-32*dy,'校门',B)+dot(X+146*dx,H+130*dy,9,R)+txt(X+146*dx,H+162*dy,'操场',R)+show(arrow(X+11*dx,H+10*dy,X+134*dx,H+120*dy),x-1),'先走折线路线，再看直线方向',null,['东北','东南','西南','西北']);
});
// Look from different sides
const faceMark=(x,y)=>poly(Array.from({length:10},(_,j)=>{
 const t=j*pi/5,r=j%2?10:23;return [x+r*Math.sin(t),y-r*Math.cos(t)];
}),W,W,2);
reg('view',2,'从不同方向观察','观察物体 正面 上面 侧面',[[0],[1],[2]],i=>{
 let names=['前面','右面','上面'],ans=['蓝色','橙色','绿色'];
 let faces=[box(92,99,148,98,B,I)+faceMark(166,148),poly([[240,99],[302,54],[302,152],[240,197]],R,I),poly([[92,99],[154,54],[302,54],[240,99]],G,I)];
 return quiz('有白星的面是前面。从'+names[i]+'正对着看，看到的面是什么颜色？',ans[i],'',[['对准'+names[i],'只看正对眼睛的那一面。'],['遮住旁边的面','换方向，看到的面就不同了。'],[ans[i],'把这个面单独拿出来核对。']],
 x=>faces.map((s,k)=>show(s,k===i?1:1-.83*u(x))).join('')+show(arrow(330,128,369,128)+box(394,128-(i===2?31:49),i===1?88:148,i===2?62:98,[B,R,G][i],I)+(i===0?faceMark(468,128):''),x-1),'拖动，找出正对你的那一面',null,ans);
});
reg('stack',5,'小正方体的三视图','组合体 正面 俯视 侧面 搭积木 数方块',[[[2,1,2],1],[[1,3,1],0],[[1,2,1],2],[[2,3,1,1],1]],(h,v)=>{
 const angles=['前面','上面','右面'],vis=[h,h.map(()=>1),[Math.max(...h)]][v],a=vis.reduce((s,b)=>s+b);
 const q='从左到右排一行积木，各摞高 '+h.join('、')+' 层，每摞都只有一块宽、一块深。从'+angles[v]+'看，能看到几个小正方形？';
 return quiz(q,a,'个',[['找准'+angles[v],'每一摞都放在同一排。'],['挡住的不重复数',['从前面能看见各摞的每一层。','从上面每摞只看见最上面一块。','从右面只能看见最高那摞的高度。'][v]],[vis.join('＋')+(vis.length>1?'＝'+a:' 层'),'在右边的平面图上数一遍。']],
 x=>each(h.length,j=>each(h[j],i=>cub(52+51*j,157-51*i,51,51,22)))+show(arrow(314,129,354,129),x)+
 each(vis.length,j=>each(vis[j],i=>show(box(463-24*vis.length+48*j,155-i*48,48,48,Y,I)+show(txt(487-24*vis.length+48*j,179-48*i,vis.slice(0,j).reduce((s,b)=>s+b,0)+i+1),x-1),x)))+
 txt(153,236,'一排积木')+txt(461,236,'从'+angles[v]+'看',B),'拖一拖，把立体图变成看到的平面图');
});

// Lines and angles
reg('angle',2,'锐角、直角和钝角','角的初步认识 边 顶点 角的大小',[[45],[125],[90],[70],[155]],d=>{
 const ans=d<90?'锐角':d===90?'直角':'钝角';
 const draw=t=>angle(0)+angle(t)+dot(300,190,6,I)+arc(300,190,61,-t*pi/180,0,R,6);
 return quiz('图中红弧标记的角是什么角？',ans,'',[['找顶点和两条边','一个角有一个顶点、两条边。'],['比一比直角','一条边重合，把另一条边和直角的边比较。'],[ans,d===90?'两条边都和直角的边重合。':d<90?'比直角张得小。':'比直角大，比平角小。']],
 x=>show(line(300,35,300,190,G,3,'6 6')+box(300,164,26,26,A,G),x)+draw(d)+show(txt(300,230,ans,R,29),x-1),
 '拖动，拿直角和它比一比',
 dial(18,9,'张开','格',v=>draw(v*10)+line(300,190,300,35,G,2,'6 6'),v=>v<9?'让蓝色斜边和绿色虚线重合。':'收小一点，让两条线重合。',4),['锐角','直角','钝角']);
});
reg('lines',3,'线段、射线和直线','端点 延伸 量长度',[[1],[2],[0]],k=>{
 const choices=['线段','射线','直线'],e=[2,1,0][k];
 return quiz('图上实心点表示端点，箭头表示能无限延伸。这是哪种线？',choices[k],'',[['看两头','找出实心点和箭头。'],['有 '+e+' 个端点',['两端都不能再延伸。','一端固定，另一端能无限延伸。','向两边都能无限延伸。'][k]],[choices[k],k?'没有确定的长度。':'这条线段有确定的长度。']],
 x=>line(165,131,435,131,B,6)+(k===2?arrow(165,131,125-88*u(x),131,B):dot(165,131,8+5*u(x)))+(k===0?dot(435,131,8+5*u(x)):arrow(435,131,475+88*u(x),131,B))+show(txt(300,76,e+' 个端点'),x)+show(txt(300,186,choices[k],B,32),x-1),'拖一拖，看两头能不能伸长',null,choices);
});
reg('protractor',4,'用量角器读数','角的度量 量角 画角 锐角 钝角',[[50],[130],[70],[110],[30],[150]],d=>{
 function instrument(t){
  return arc(300,212,189,-pi,0,B,3)+line(111,212,489,212,B,2)+each(37,j=>{
   const a=j*pi/36,c=Math.cos(a),s=Math.sin(a),r=j%2?179:170;
   return line(300+r*c,212-r*s,300+189*c,212-189*s,I,2)+(j%6===0?txt(300+146*c,j%36===0?233:212-146*s,j*5,I,22):'');
  })+angle(0,199,300,212,R)+angle(t,200,300,212,R)+dot(300,212,6,R)+arc(300,212,58,-t*pi/180,0,R,5);
 }
 return quiz('右边的红线对准 0°。每小格是 5°，两条红线夹的角是多少度？',d,'°',[['顶点对中心','让一条边对准右边的 0°。'],['每小格 5°','从右边起，数到另一条边。'],[d/5+' × 5° ＝ '+d+'°','看看读数和角的大小是否相符。']],
 x=>instrument(d)+arc(300,212,191,-d*pi/180*u(x),0,G,8)+show(txt(300,241,d+'°',R),x-1),'拖动，沿刻度从右往左数',
 dial(36,d/5,'小格数','格',v=>instrument(v*5)+angle(d,207,300,212,G),v=>v<d/5?'把红线张开到绿色刻度。':'收小一点，对齐绿线。'));
});
reg('straight',4,'平角和周角','组合角 求未知角 直角 一周',[[180,65],[360,90],[180,125],[360,135]],(total,d)=>{
 let a=total-d,turn=total===360,X=300,H=turn?130:188,z=turn?100:154;
 return quiz('把一个'+(turn?'周角':'平角')+'分成两个角，其中一个是 '+d+'°，另一个是多少度？',a,'°',[[total+'°',turn?'转一整圈得到一个周角。':'两条边指向相反方向，组成平角。'],['已知 '+d+'°','橙色是已知角，余下的涂成绿色。'],[total+'° − '+d+'° ＝ '+a+'°','两部分加起来应该等于原来的角。']],
 x=>arc(X,H,z,-(turn?359.999:180)*pi/180,0,D,3,P)+arc(X,H,z,-d*pi/180,0,R,3,Y)+arc(X,H,z,-(d+a*u(x))*pi/180,-d*pi/180,G,3,A)+angle(0,z,X,H,I)+angle(d,z,X,H,I)+dot(X,H,6,I)+txt(500,80,d+'°',R,29)+show(txt(95,84,a+'°',G,29),x-1),'拖一拖，补成完整的角');
});
reg('parallel',4,'平行与垂直','直线 相交 垂足 平行线',[[0],[1],[2]],i=>{
 const choices=['平行','互相垂直','相交但不垂直'];
 return quiz('在同一平面内，图中蓝线和红线的位置关系是什么？',choices[i],'',[['先看会不会相交','把两条线向两端延长。'],[i?'两线相交':'两线平行',i?'用直角比一比这个交角。':'两条线之间的距离始终相同。'],[choices[i],i===1?'两线相交成直角。':i?'夹角里没有直角。':'无论怎样延长，两条线都不会相交。']],
 x=>line(140-89*u(x),i?132:90,460+89*u(x),i?132:90,B,5)+
 (i?line(300-(i===2?1.5:0)*(54+44*u(x)),186+44*u(x),300+(i===2?1.5:0)*(54+44*u(x)),78-44*u(x),R,5):
 line(140-89*u(x),168,460+89*u(x),168,R,5))+
 show(i?(i===1?box(300,102,30,30,N,G,4):line(300,132,300,56,G,3,'6 4')+box(300,102,30,30,N,G,2)):each(4,j=>line(115+j*122,90,115+j*122,168,G,3,'5 4')),x-1),'拖动，把线向两端延长',null,choices);
});
reg('triangle-sum',4,'三角形内角和','三个角 拼平角 求未知角',[[50,60],[35,60],[75,40],[45,45]],(a,b)=>{
 const c=180-a-b,ra=a*pi/180,rb=b*pi/180;
 const z=Math.min(220,143*(1/Math.tan(ra)+1/Math.tan(rb))),h=z/(1/Math.tan(ra)+1/Math.tan(rb));
 const X=161-z/2,Y0=179,T=X+h/Math.tan(ra),H=Y0-h;
 const sector=(x,y,r,s,t,col)=>arc(x,y,r,s,t,N,0,col);
 return quiz('三角形中两个角是 '+a+'° 和 '+b+'°，第三个角是多少度？',c,'°',[['剪下三个角','三个不同颜色的角都有自己的顶点。'],['拼成 180°','顶点对齐，三块正好拼成平角。'],['180° − '+a+'° − '+b+'° ＝ '+c+'°','把求出的角和两个已知角加起来验算。']],
 x=>{const v=u(x),sx=p=>p+(449-p)*v,sy=p=>p+(182-p)*v,r=37+67*v;
 return poly([[X,Y0],[X+z,Y0],[T,H]],P,I)+txt(X+23,207,a+'°',R)+txt(X+z-23,207,b+'°',B)+
 sector(sx(X),sy(Y0),r,-ra,0,Y)+sector(sx(X+z),sy(Y0),r,-pi,-pi+rb,'#9da5ff')+
 sector(sx(T),sy(H),r,rb-pi*v,pi-ra-pi*v,A)+show(line(335,182,563,182,I,3)+txt(449,211,'180°'),x)+show(txt(449,42,c+'°',G,28),x-1);
 },'拖动，把三只角拼成一个平角');
});
reg('triangle-sides',4,'三边能围成三角形吗','三角形三边关系 两边之和',[[3,4,6],[2,4,6],[3,3,7],[3,5,7]],(a,b,c)=>{
 const ok=a+b>c,d=425/c,X=87,L=512,choices=['能围成','不能围成'];
 let tx=ok?(a*a+c*c-b*b)/(2*c):a,h=ok?Math.sqrt(a*a-tx*tx):0,al=Math.atan2(h,tx),be=Math.atan2(h,c-tx);
 return quiz(a+'、'+b+'、'+c+' 厘米的三根小棒能围成一个三角形吗？',choices[+!ok],'',[['最长 '+c+' 厘米','把最长的一根作底，另外两根左右各接一端。'],[a+' ＋ '+b+' ＝ '+(a+b),'把两根短棒往中间放。'],[(a+b)+(ok?' ＞ ':a+b===c?' ＝ ':' ＜ ')+c,ok?'两根短棒合起来比长棒长，可以围起来。':'短棒合起来不比长棒长，围不起来。']],
 x=>{const p=u(x),t=u(x,1),lift=ok?0:.24*Math.sin(pi*t),A=.56*(1-p)+al*t+lift,C=.56*(1-p)+be*t+lift;
 const ax=X+a*d*Math.cos(A),ay=206-a*d*Math.sin(A),bx=L-b*d*Math.cos(C),by=206-b*d*Math.sin(C);
 return line(X,206,L,206,I,7)+line(X,206,ax,ay,R,8)+line(L,206,bx,by,B,8)+show(line(bx,193,ax,193,G,5),ok&&ax>bx?u(1-(206-ay)/40):0)+txt(130,46,a+' 厘米',R)+txt(470,46,b+' 厘米',B)+txt(300,234,c+' 厘米')+dot(X,206,6,I)+dot(L,206,6,I)+dot(ax,ay,6,R)+dot(bx,by,6,B);
 },'拖动短棒，试试能否首尾相连',null,choices);
});
reg('triangles',4,'按角给三角形分类','锐角三角形 直角三角形 钝角三角形',[[70,55],[90,42],[110,38],[60,60]],(a,b)=>{
 let c=180-a-b,k=a<90?0:a===90?1:2,choices=['锐角三角形','直角三角形','钝角三角形'];
 let t=a*pi/180,h=135,d=h/Math.tan(t),len=d+h/Math.tan(b*pi/180),X=292-len/2;
 return quiz('三个内角分别为 '+a+'°、'+b+'°、'+c+'°。这个三角形按角分类属于哪一类？',choices[k],'',[['找最大角','比较三个角的度数。'],['最大角 '+a+'°','把最大的角和 90° 比。'],[choices[k],['三个角全是锐角。','有一个角是直角。','有一个角是钝角。'][k]]],
 x=>poly([[X,200],[X+len,200],[X+d,65]])+arc(X,200,44*u(x)+.1,-t,0,R,3,Y)+txt(X,229,a+'°',R)+txt(X+len,229,b+'°',B)+txt(X+d,34,c+'°',B)+show(line(X,200,X,42,R,3,'6 7'),x-1),'拖一拖，比较最大的角和直角',null,choices);
});

// Motion and coordinates
reg('move-type',2,'平移还是旋转','运动 判断 风车 电梯 移动',[[0,1],[1,1],[0,-1],[1,-1]],(spin,s)=>{
 const pred=spin?'旋转':'平移',q=(spin?(s>0?'钟表的分针绕中心转动':'风车叶片绕轴转动'):(s>0?'抽屉沿直轨向右滑动':'一扇推拉门沿直轨向左滑动'))+'，这是什么运动？';
 const clock=s>0,X=289;
 const rail=each(2,j=>line(49,53+j*154,551,53+j*154,D,6));
 const backdrop=spin?(clock?dot(X,130,115,W,I)+each(12,i=>g(line(0,-111,0,-101,B,4),'translate('+X+' 130) rotate('+30*i+')')):
  line(X,130,X,242,I,8)+line(248,242,330,242,I,6)):rail;
 const object=spin?(clock?poly([[-8,-5],[73,-5],[73,-13],[96,0],[73,13],[73,5],[-8,5]],Y,I):
  each(4,j=>g(poly([[0,0],[54,-29],[102,0],[65,23]],j?[Y,A,P][j-1]:Y,I),'rotate('+90*j+')'))):
  clock?box(-20,-68,149,136,Y,I,3,9)+box(-7,-54,117,108,'#ffe89a',I,2,4)+line(108,-67,108,67,I,4)+line(119,-20,119,20,I,7):
   box(-16,-75,149,150,A,I,3,4)+box(-4,-64,125,96,P,B,2,3)+line(111,-13,111,13,I,6);
 const at=v=>move(g(object+dot(spin?0:54,0,9,R,W,2)+(spin?dot(81,0,8,B,W,2):''),'rotate('+(spin?s*90*v:0)+')'),spin?X:236+(v-.5)*s*312,130);
 return quiz(q,pred,'',[['找一个标记','认准图上的标记点。'],[spin?'绕定点转动':'沿直线滑动',spin?'蓝点绕红点转。':'各点移动方向和距离都一样。'],[pred,'再往回拖，观察整个运动。']],
 x=>backdrop+show(at(0),.19)+at(x/2),'拖动，观察标记点的轨迹',null,['平移','旋转']);
});
reg('mirror',2,'对折找对称','轴对称 折纸 对称图形',[[0],[1],[2],[3]],i=>{
 const choices=['能重合','不能重合'];
 const l=[[300,34],[216,90],[167,193],[300,219]],r=l.map(([x,y],k)=>[600-x+(i===1&&k===1?60:0),y-(i===3&&k===2?66:0)]);
 if(i===2){l[1][0]=153;r[1][0]=447}
 return quiz('沿着图里的虚线对折，两边能完全重合吗？',choices[i%2],'',[['找折痕','竖直的虚线是折痕。'],['沿折痕翻过去','左边的每一个点都翻到右边。'],[choices[i%2],i%2?'有角伸出去了，这条线不是对称轴。':'两边正好贴合，这条线是对称轴。']],
 x=>poly(r,A,G)+show(poly(l,N,D,2),x/2)+g(poly(l,Y,R),'translate(300 0) scale('+Math.cos(pi*x/2)+' 1) translate(-300 0)',.7)+line(300,12,300,248,I,3,'7 6'),'拖动，像折纸一样对折',null,choices);
});
reg('shift',4,'在方格上平移','图形的运动 数格子 对应点',[[2,6],[1,5],[1,7],[3,4]],(a,d)=>{
 const shape=k=>poly([[66+39*k,169],[66+39*k,91],[66+(k+2)*39,91],[66+(k+1)*39,169]],Y,I)+dot(66+39*k,91,7,R);
 const frame=k=>grid(66,52,12,4,39)+show(shape(a),.32)+show(shape(a+d),.32)+shape(k);
 return quiz('图形从左向右平移，两个红点是对应的顶点。一共平移了几格？',d,'格',[['找同一个顶点','盯着两个图形左上角的红点。'],['数两点之间的格子','从原来的红点开始，不把起点算进去。'],['向右 '+d+' 格','所有顶点都移动相同的格数。']],
 x=>frame(a+d*u(x))+show(each(d,i=>txt(66+(a+i+.5)*39,30,i+1,B,22))+arrow(66+a*39,68,66+(a+d)*39,68),x-1),'拖动方块，让红点落在右边的红点上',
 dial(10,a+d,'左端列号','',frame,v=>v<a+d?'向右移动，让两个红点重合。':'往左退一点。',a));
});
reg('axes',4,'找对称轴','轴对称图形 正方形 长方形 等边三角形',[[0],[1],[2]],i=>{
 const choices=['正方形','长方形（长宽不等）','等边三角形'],nums=[4,2,3],a=nums[i];
 const pts=[[300,26],[300+52*Math.sqrt(3),182],[300-52*Math.sqrt(3),182]];
 const arms=[ [0,90,45,135],[0,90],[90,30,150] ][i];
 return quiz(choices[i]+'有几条对称轴？',a,'条',[['先找一条','想象沿着红线对折。'],['换方向再试','能够完全重合的折痕才算。'],[a+' 条','沿同一条线反向折，仍只算一条。']],
 x=>(i===2?poly(pts):box(i?163:216,i?67:46,i?274:168,i?126:168))+
 each(a,j=>show(g(line(i===1&&arms[j]===0?-155:-119,0,i===1&&arms[j]===0?155:119,0,R,3,'6 5'),'translate(300 130) rotate('+arms[j]+')'),x*a/2-j)),'拖一拖，逐条试折痕');
});
reg('rotate',5,'围绕定点旋转','顺时针 逆时针 旋转角度 方向',[[1,1],[2,1],[1,-1],[3,-1]],(steps,dir)=>{
 const ds=['上','右','下','左'],d=steps*90,z=dir>0?'顺时针':'逆时针',ans=ds[(4+steps*dir)%4];
 const spinner=v=>each(4,j=>angle(90*j,106,300,130,D))+g(poly([[288,126],[288,64],[273,64],[300,28],[327,64],[312,64],[312,126]],Y,I),'rotate('+v+' 300 130)')+dot(300,130,9,R);
 return quiz('箭头原来指向上方，绕红点'+z+'旋转 '+d+'° 后指向哪里？',ans,'',[['找旋转中心','转动时红点固定不动。'],[d+'°＝'+steps+' 个直角','沿'+z+'，每转一个直角换一次方向。'],['指向'+ans+'方','转动后箭头的长度没有变。']],
 x=>spinner(dir*d*u(x))+show(txt(498,130,ans+'方',R,29),x-1),'拖动指针，注意转动方向',dial(4,steps,'转过','个直角',v=>spinner(v*90*dir),v=>v<steps?'还要继续转。':'转多了，退回一点。'),ds);
});
reg('pair',5,'用数对确定位置','行 列 数对 坐标',[[5,3],[2,4],[4,1],[6,2]],(a,b)=>{
 const x0=165,y0=207,r=35,X=x0+r*a,Z=y0-r*b;
 return quiz('先看列，再看行。哪个数对表示红点的位置？','（'+a+'，'+b+'）','',[['先看列','从红点向下找到对应的列号。'],['第 '+a+' 列，第 '+b+' 行','再水平向左找行号。'],['（'+a+'，'+b+'）','写数对时，列数在前，行数在后。']],
 x=>grid(x0,y0-r*5,7,5,r)+each(8,j=>txt(x0+j*r,233,j,j===a&&x>=1?R:I,22))+each(5,j=>txt(136,y0-r*(j+1),j+1,j+1===b&&x>=2?R:I,22))+
 txt(459,231,'列',I,22)+txt(88,44,'行',I,22)+line(X,Z,X,Z+(y0-Z)*u(x),B,5)+line(X,Z,X-(X-x0)*u(x,1),Z,G,5)+dot(X,Z,9,R),
 '横着找列，竖着找行',null,['（'+b+'，'+a+'）','（'+a+'，'+b+'）','（'+(a+1)+'，'+b+'）','（'+a+'，'+(b+1)+'）']);
});
reg('bearing',6,'方向和距离确定位置','北偏东 南偏西 相对方向 角度 比例尺',[[1,30,600],[-1,45,300],[1,60,800],[-1,30,500]],(s,d,m)=>{
 const p=s===1?'北偏东':'北偏西',choice=['南偏西','南偏东','北偏东','北偏西'].map(t=>t+d+'°'),ans=s===1?choice[0]:choice[1];
 const X=300-s*Math.sin(d*pi/180)*81,H=130+Math.cos(d*pi/180)*81,K=600-X,L=260-H;
 return quiz('从家沿'+p+d+'°走 '+m+' 米到校。原路返回相同距离，方向应是什么？',ans,'',[['从家看学校','先画出向北的参考线和上学路线。'],['换到学校看家','站在学校，把参考线换成向南。'],[ans,'南北和东西都换向，角度、距离不变。']],
 x=>line(X,H,X,H-126,D,3,'7 6')+txt(X,H-146,'北',I,22)+arc(X,H,54,-pi/2,-pi/2+s*d*pi/180,B,5)+line(X,H,K,L,B,5)+
 show(line(K,L,K,L+126,D,3,'7 6')+txt(K,L+146,'南',I,22)+arc(K,L,54,pi/2,pi/2+s*d*pi/180,R,5),x)+
 (x>1?arrow(K,L,K+(X-K)*u(x,1),L+(H-L)*u(x,1)):arrow(X,H,K,L,B))+dot(X,H,7,G)+dot(K,L,7,R)+txt(X-44*s,H,'家',G)+txt(K+57*s,L,'学校',R),'把观察点从家移到学校',null,choice);
});

// Units, boundaries and area
reg('quads',4,'四边形的分类','平行四边形 梯形 对边 平行',[[0],[1],[2]],i=>{
 const choices=['平行四边形','梯形','两者都不是'],pts=[[[199,62],[464,62],[401,196],[136,196]],[[246,62],[390,62],[464,196],[136,196]],[[154,42],[405,91],[464,173],[136,200]]][i];
 const p=(j,k)=>[pts[j][0]+(pts[(j+1)%4][0]-pts[j][0])*k,pts[j][1]+(pts[(j+1)%4][1]-pts[j][1])*k];
 const extend=(j,v,c)=>line(...p(j,-.26*v),...p(j,1+.26*v),c,5);
 return quiz('按平行的对边有几组来判断，图中四边形属于哪一类？',choices[i],'',[['看一组对边','先看上边和下边是不是平行。'],['再看另一组','比较左边和右边的方向。'],[choices[i],['两组对边分别平行。','只有一组对边平行。','没有平行的对边。'][i]]],
 x=>poly(pts)+extend(0,u(x),B)+extend(2,u(x),B)+show(extend(1,u(x,1),R)+extend(3,u(x,1),R),x),'拖一拖，延长两组对边',null,choices);
});
function walk(pts,v){
 let ns=pts.map(([x,y],j)=>Math.hypot(x-pts[(j+1)%pts.length][0],y-pts[(j+1)%pts.length][1]));
 let rest=ns.reduce((a,b)=>a+b)*v;
 return ns.map((n,j)=>{
   let k=u(rest/n);rest-=n;
   let [x,y]=pts[j],[a,b]=pts[(j+1)%ns.length];
   return k>0?line(x,y,x+(a-x)*k,y+(b-y)*k,R,7):'';
 }).join('');
}
reg('perimeter',3,'长方形和正方形的周长','围栏 绕一圈 边长 一周',[[7,4],[5,5],[8,3],[6,4],[4,4]],(a,b)=>{
 const d=151/b,left=300-a*d/2,right=600-left,pts=[[left,53],[right,53],[right,204],[left,204]];
 const draw=v=>poly(pts)+walk(pts,v)+txt(300,24,a+' 厘米',B)+txt(left-43,130,b+' 厘米',G,22);
 const sq=a===b,p=2*(a+b);
 return quiz((sq?'正方形边长 '+a:'长方形长 '+a+' 厘米，宽 '+b)+' 厘米。周长是多少厘米？',p,'厘米',[['沿边走一圈','周长只看边线，不数里面的格子。'],[a+' ＋ '+b+' ＝ '+(a+b),'先走过相邻的两条边，刚好一半。'],[sq?a+' × 4 ＝ '+p:'（'+a+' ＋ '+b+'）× 2 ＝ '+p,sq?'四条边一样长。':'两条长、两条宽都要算上。']],
 x=>draw(x/2)+show(txt(300,130,p+' 厘米',R,29),x-1),'拖动，让红线绕图形一周',
 dial(p+3,p,'走了','厘米',v=>draw(Math.min(1,v/p))+ (v>p?line(left,53,left+d*(v-p),53,G,8):''),v=>v<p?'让红线回到起点。':'已经超过一圈。'));
});
reg('notch',3,'缺角图形的周长','剪角 平移 周长 转化 不规则',[[8,5,2],[9,6,3],[7,4,1]],(a,b,k)=>{
 let d=155/b,l=300-a*d/2,r=600-l,v=k*d,t=53;
 const pts=[[l,t],[r-v,t],[r-v,t+v],[r,t+v],[r,t+155],[l,t+155]];
 return quiz('长 '+a+' 厘米、宽 '+b+' 厘米的长方形，从右上角剪去边长 '+k+' 厘米的小正方形，剩下的图形周长是多少厘米？',2*(a+b),'厘米',[['两条边凹进去了','只剪去一个角。沿着缺口找两条新边。'],['平移补回','长度没变，和原来的两段一样长。'],['（'+a+' ＋ '+b+'）× 2 ＝ '+(2*(a+b)),'周长仍等于原来长方形的周长。']],
 x=>box(l,t,r-l,155,N,D)+poly(pts)+line(r-v+u(x)*v,t,r-v+u(x)*v,t+v,R,6)+line(r-v,t+v-u(x)*v,r,t+v-u(x)*v,R,6)+walk([[l,t],[r,t],[r,t+155],[l,t+155]],u(x,1))+txt(300,24,a+' 厘米')+txt(l-56,130,b+' 厘米'),'拖动，把凹进去的两条边向外推');
});
reg('area',3,'长方形和正方形的面积','数方格 平方厘米 一行几格 铺砖',[[6,4],[5,5],[8,3],[7,5],[4,4]],(a,b)=>{
 let d=157/b,l=300-a*d/2;
 const tiling=v=>box(l,53,a*d,157,W,N)+each(a*b,j=>show(box(l+j%a*d,53+Math.floor(j/a)*d,d,d,j<a?Y:A,N),v-j))+grid(l,53,a,b,d,B)+
 txt(300,26,a+' 厘米')+txt(l-48,130,b+' 厘米',I,23);
 const sq=a===b;
 return quiz((sq?'正方形边长 '+a:'长方形长 '+a+' 厘米，宽 '+b)+' 厘米，面积是多少平方厘米？',a*b,'平方厘米',[['1 格＝1 平方厘米','小方格每条边长 1 厘米。'],['每行 '+a+' 格','涂满一排，看一排有几格。'],[a+' × '+b+' ＝ '+(a*b),'一共 '+b+' 行，把每行的格数相加。']],
 x=>tiling(a*u(x)+(b-1)*a*u(x,1)),'拖一拖，用小正方形铺满',
 dial(a*b,a*b,'铺好','格',tiling,()=> '把方格全部铺满，不留缝。'));
});
reg('area-unit',3,'相邻面积单位换算','平方厘米 平方分米 平方米 进率',[[3,'平方分米','平方厘米'],[2,'平方米','平方分米'],[5,'平方分米','平方厘米']],(a,hi,lo)=>{
 return quiz(a+' '+hi+'等于多少'+lo+'？',a*100,lo,[['边长分成 10 份','正方形横着分十份，竖着也分十份。'],['10 × 10 ＝ 100','一个大正方形装得下 100 个小正方形。'],[a+' × 100 ＝ '+a*100,'每一大格都是 100 小格。']],
 x=>box(85,44,170,170,Y,B)+each(11,i=>line(85+17*i,44,85+17*i,214,B,2)+line(85,44+17*i,85+170*u(x),44+17*i,B,2))+
 txt(170,237,'1 '+hi,B,22)+show(txt(420,58,'100 '+lo,G,24),x)+show(each(a,i=>box(420-32*a+i*64,106,55,55,Y,B)+txt(447-32*a+i*64,134,'100',I,21))+txt(420,204,a*100+' '+lo,G,24),x-1),'拖动，看看每个大正方形能分几格');
});
reg('hectare',4,'公顷和平方千米','土地面积 进率 平方米',[[2,0],[3,1],[5,0],[4,1]],(a,k)=>{
 const hi=k?'平方千米':'公顷',lo=k?'公顷':'平方米',b=k?100:10000;
 return quiz('林地有 '+a+' '+hi+'，合多少'+lo+'？',a*b,lo,[['100 米 × 100 米','边长 100 米的正方形土地面积是 1 公顷。'],[k?'1 平方千米＝100 公顷':'1 公顷＝10000 平方米',k?'边长 1 千米，横竖各排 10 个这样的正方形。':'用米计算边长，面积的单位就是平方米。'],[a+' × '+b+' ＝ '+(a*b),'把每一份换成小单位再合起来。']],
 x=>box(71,42,176,176,A,G)+txt(159,239,k?'1000 米':'100 米',I,22)+show(txt(159,20,k?'每格 1 公顷':'每格 100 平方米',I,21),x)+show(grid(71,42,10,10,17.6,G)+box(71,42,17.6,17.6,Y,G),x)+
 txt(427,75,'1 '+hi)+show(txt(427,133,b+' '+lo,G),x)+show(txt(427,195,a*b+' '+lo,R),x-1),'拖动，拆分一块方形林地');
});
reg('parallelogram',5,'平行四边形的面积','割补法 公式 底和高 平移',[[7,4],[8,5],[6,3],[9,6]],(a,b)=>{
 const d=148/b,L=300-(a+2)*d/2,K=L+2*d,T=52,FH=200,V=K+a*d;
 // Use the same centimetre on the surrounding graph paper and the cutout.
 const paperGrid='<g class="unitSquareGrid" opacity=".43">'+grid(L-Math.floor(L/d)*d,T-Math.floor(T/d)*d,a+2+2*Math.floor(L/d),b+Math.floor(T/d)+Math.floor((260-FH)/d),d)+'</g>';
 return quiz('平行四边形的底是 '+a+' 厘米，这条底上的高是 '+b+' 厘米。面积是多少平方厘米？',a*b,'平方厘米',[['沿高剪开','从左上角向底边作垂线。'],['移到右边','小三角形平移后，正好补成长方形。'],[a+' × '+b+' ＝ '+a*b,'长方形的长是原来的底，宽是高。']],
 x=>poly([[K,T],[V,T],[L+a*d,FH],[K,FH]])+move(poly([[K,T],[K,FH],[L,FH]],Y,R),a*d*u(x))+
 line(K,T,K,FH,G,4,'6 5')+box(K,184,16,16,N,G,3)+txt(K-44,127,b+' 厘米',G,22)+txt((K+V)/2,25,a+' 厘米')+
 show(grid(K,T,a,b,d,I),x-1),'拖动左边的小三角形，补成一个长方形',
 dial(a,a,'平移','厘米',v=>paperGrid+line(V,T,V,FH,I,2,'6 6')+line(L+a*d,FH,V,FH,I,2,'6 6')+poly([[K,T],[V,T],[L+a*d,FH],[K,FH]])+move(poly([[K,T],[K,FH],[L,FH]],Y,R),v*d),()=> '把黄色部分放到右边，拼成长方形。'));
});
// Rigidly rotate a duplicate around the midpoint of the shared edge.
// Zoom the entire scene together so the shapes stay congruent through the turn.
function halfTurn(pts,edge,v,opacity){
 const [x0,y0]=pts[edge],[x1,y1]=pts[edge+1],X=(x0+x1)/2,H=(y0+y1)/2;
 const c=Math.cos(v*pi),s=Math.sin(v*pi);
 const moving=pts.map(([x,y])=>[X+(x-X)*c-(y-H)*s,H+(x-X)*s+(y-H)*c]);
 const zoom=Math.min(1,...moving.map(([x,y])=>120/Math.max(1,Math.abs(y-H))));
 const project=p=>p.map(([x,y])=>[X+(x-X)*zoom,H+(y-H)*zoom]);
 return poly(project(pts))+show(poly(project(moving),Y,R),opacity)+dot(X,H,5,I);
}
const turnText=()=> '转动黄色的图形，拼出平行四边形。';
reg('tri-area',5,'三角形的面积','拼补法 公式 为什么除以二 底 高',[[8,5],[6,4],[7,4],[9,5]],(a,b)=>{
 const d=142/b,w=d*a,l=300-w/2-24;
 const tri=[[l,202],[l+w,202],[l+48,60]];
 return quiz('三角形底 '+a+' 厘米，对应的高 '+b+' 厘米，面积是多少平方厘米？',a*b/2,'平方厘米',[['复制一个相同三角形','两块三角形的底、高和面积都相同。'],[a+' × '+b+' ＝ '+a*b,'合起来是一个平行四边形。'],[a*b+' ÷ 2 ＝ '+a*b/2,'只求其中一块，别忘了除以 2。']],
 x=>halfTurn(tri,1,u(x),u(5*x)-.77*u(x,1))+show(line(l+48,60,l+48,202,G,3,'5 5')+box(l+48,186,16,16,N,G)+txt(l+100,154,b+' 厘米',G,23)+txt(l+w/2,229,a+' 厘米'),Math.abs(u(x)-.5)*4-1)+show(txt(l+48+w/2,32,'两块拼在一起',R,22),u(x*5-4)-u(x,1)),'拖动，拼出两块一样大的三角形',
 dial(6,6,'转动','格',v=>halfTurn(tri,1,v/6,.8),turnText));
});
reg('trap-area',5,'梯形的面积','上底 下底 高 拼接 公式',[[4,8,5],[3,7,4],[5,9,6],[2,6,3]],(a,b,h)=>{
 const d=Math.min(144/h,443/(b+(a+b)/2)),H=d*h,M=300-d*(b+(a+b)/2)/2,S=M+(b-a)*d/2,T=130-H/2,J=130+H/2;
 const trap=[[M,J],[S,T],[S+a*d,T],[M+b*d,J]];
 return quiz('梯形的上底 '+a+' 厘米，下底 '+b+' 厘米，高 '+h+' 厘米，面积是多少平方厘米？',(a+b)*h/2,'平方厘米',[['上底＋下底＝'+(a+b),'把第二个相同的梯形倒过来拼。'],[(a+b)+' × '+h+' ＝ '+(a+b)*h,'拼出的平行四边形，底是两底之和，高不变。'],[(a+b)*h+' ÷ 2 ＝ '+(a+b)*h/2,'两个梯形一样大，取面积的一半。']],
 x=>halfTurn(trap,2,u(x),u(5*x)-.77*u(x,1))+
 show(line(S,T,S,J,G,3,'6 5')+txt(S+37,130,'高 '+h,G,22)+txt(S+a*d/2,T-27,a)+txt(M+b*d/2,J+27,b),Math.abs(u(x)-.5)*4-1)+show(txt(S+(a+b/2)*d,T-27,b,R)+txt(M+(b+a/2)*d,J+27,a,R),5*x-4),'拖一拖，倒拼两个梯形',
 dial(6,6,'转动','格',v=>halfTurn(trap,2,v/6,.8),turnText));
});
reg('compound',5,'组合图形的面积','不规则图形 切分法 添补法 面积差',[[9,6,4,2],[10,5,3,2],[8,5,4,3]],(a,b,c,h)=>{
 let d=165/b,X=300-a*d/2,Y0=50,L=X+(a-c)*d,r=600-X;
 return quiz('一张 '+a+' 厘米 × '+b+' 厘米的长方形纸，右上角剪掉 '+c+' 厘米 × '+h+' 厘米的小长方形。剩余多少平方厘米？',a*b-c*h,'平方厘米',[[a+' × '+b+' ＝ '+a*b,'先还原成完整的长方形。'],[c+' × '+h+' ＝ '+c*h,'找出被剪掉的那块。'],[a*b+' − '+c*h+' ＝ '+(a*b-c*h),'总面积减去缺口面积。']],
 x=>poly([[X,Y0],[L,Y0],[L,Y0+h*d],[r,Y0+h*d],[r,215],[X,215]])+
 show(box(L,Y0,c*d,h*d,Y,R),u(x)-.95*u(x,1))+txt(300,238,a)+txt(X-23,133,b)+txt((L+r)/2,25,c,R)+txt(r+24,Y0+h*d/2,h,R),'拖一拖，补回缺口再减掉');
});

// Space. Front, top and side faces share a single oblique projection.
function cubLabels(a,b,c,x,y,w,h,d){
 return cub(x,y,w,h,d)+txt(x+w/2,y+h+28,'长 '+a,B,23)+txt(x-40,y+h/2,'高 '+c,I,22)+txt(x+w+d+36,y-d*.31,'宽 '+b,G,22);
}
const dims=[[6,3,4],[7,4,3],[8,3,5],[5,4,2]];
reg('edge',5,'长方体的棱长总和','长宽高 立体图形 棱 框架 正方体',dims,(a,b,c)=>{
 const d=Math.min(219/a,118/c),w=d*a,h=d*c,k=d*b*.85,s=k*.62,X=300-(w+k)/2,H=130-(h-s)/2;
 const layers=(i,fn)=>each(2,j=>each(2,m=>fn(j,m,i)));
 return quiz('长方体框架长 '+a+' 厘米、宽 '+b+' 厘米、高 '+c+' 厘米。每条棱用一根铁丝，共需多少厘米铁丝？',4*(a+b+c),'厘米',[['每个方向有 4 条棱','蓝色是长，绿色是宽，橙色是高。'],[a+' ＋ '+b+' ＋ '+c+' ＝ '+(a+b+c),'每个方向各取一条，先把它们的长度相加。'],[(a+b+c)+' × 4 ＝ '+4*(a+b+c),'长、宽、高各有 4 条，合起来共有 12 条棱。']],
 x=>g(cubLabels(a,b,c,X,H,w,h,k),'',1-.85*u(x,1))+layers(0,(j,m)=>{
  let opacity=1-((j||m) ? .82*u(x)*(1-u(x,1)) : 0);
  return show(line(X+j*k,H+m*h-j*s,X+j*k+w,H+m*h-j*s,B,5)+line(X+j*w,H+m*h,X+j*w+k,H+m*h-s,G,5)+line(X+j*w+m*k,H-m*s,X+j*w+m*k,H-m*s+h,R,5),opacity);
 }),'分组看十二条棱');
});
reg('surface',5,'长方体的表面积','展开图 三对面 包装纸 六个面',dims,(a,b,c)=>{
 let d=Math.min(221/(a+b),185/(c+2*b)),X=300-(a+b)*d,T=130-d*c/2;
 let ab=a*b,ac=a*c,bc=b*c;
 const faces=[[a,c,P,B],[b,c,Y,R],[a,c,P,B],[b,c,Y,R]];
 return quiz('长方体长 '+a+' 厘米、宽 '+b+' 厘米、高 '+c+' 厘米。表面积是多少平方厘米？',2*(ab+ac+bc),'平方厘米',[[a+' × '+b+' ＝ '+ab,'上下两个面相同。'],[a+' × '+c+' ＝ '+ac,'前后两个面相同。'],[b+' × '+c+' ＝ '+bc,'左右两个面相同。'],['（'+ab+'＋'+ac+'＋'+bc+'）×2＝'+2*(ab+ac+bc),'三种面的面积各算两次。']],
 x=>each(4,j=>{const [n,m,col,border]=faces[j],l=X+d*((j%2)*a+Math.floor(j/2)*(a+b));
 let phase=u(x-(j%2));return box(l,T,n*d,m*d,W,border)+show(box(l,T,n*d,m*d,col,border)+txt(l+n*d/2,T+m*d/2,n*m,I,22),phase)})+
 each(2,i=>{let top=T-b*d+i*(b+c)*d;return box(X,top,a*d,b*d,A,G)+txt(X+a*d/2,top+b*d/2,a*b,I,22)})+
 txt(300,19,'上下',G,22)+txt(401,19,'前后',B,22)+txt(501,19,'左右',R,22),'拖一拖，按颜色找到三对面');
});
reg('volume',5,'长方体的体积','摆小方块 底面积乘高 一层几块',dims,(a,b,c)=>{
 const d=Math.min(292/(a+b*.62),187/(c+b*.39)),w=d*a,k=d*.62,s=.62*k,ox=300-(w+k*b)/2,oy=132+(c*d+s*b)/2-9;
 function lay(v){
  let z='';
  for(let i=0;i<c;i++)for(let j=b-1;j>=0;j--)for(let t=0;t<a;t++){
   const on=u(v-i),yy=oy-(i+1)*d-j*s;
   if(on>0)z+=show(cub(ox+j*k+t*d,yy,d,d,k),on);
  }
  return z+txt(300,238,'每层 '+a+' × '+b,I,24);
 }
 return quiz('长方体长 '+a+' 厘米、宽 '+b+' 厘米、高 '+c+' 厘米。可以装下几个棱长 1 厘米的小正方体？',a*b*c,'个',[[a+' × '+b+' ＝ '+a*b,'先铺满一层，一层里每行有 '+a+' 个。'],['共 '+c+' 层','往上叠，每一层的个数相同。'],[a*b+' × '+c+' ＝ '+a*b*c,'这些小正方体占的空间就是长方体体积。']],
 x=>lay(1+(c-1)*u(x))+show(txt(539,136,c+' 层',R),x-1),'拖动，一层一层往上摆',
 dial(c+1,c,'层数','层',v=>lay(Math.min(c,v))+txt(529,130,v>c?'多一层':v+' 层',R,23),v=>v<c?'每层高 1 厘米，继续往上加。':'超过长方体的高度了。',1));
});
reg('cube',5,'正方体的表面积和体积','棱长 平方 立方 体积单位',[[3,0],[5,1],[4,0],[6,1]],(a,type)=>{
 const answer=type?a*a*a:a*a*6,unit=type?'立方厘米':'平方厘米';
 function paint(x){
  const d=132/a;
  return cub(93,90,132,132,52)+txt(159,243,a+' 厘米',I,22)+
   show(grid(93,90,a,a,d),x)+
   (type?show(each(a-1,j=>line(93+(j+1)*d,90,145+(j+1)*d,57.76,B,2)+line(93+(j+1)*52/a,90-(j+1)*32.24/a,225+(j+1)*52/a,90-(j+1)*32.24/a,B,2)+line(225,90+(j+1)*d,277,57.76+(j+1)*d,B,2)+line(225+(j+1)*52/a,90-(j+1)*32.24/a,225+(j+1)*52/a,222-(j+1)*32.24/a,B,2)),x-1)+
   show(txt(434,110,'每层 '+a*a+' 个',B)+txt(434,165,'共 '+a+' 层',G),x-1):
   each(6,j=>show(box(341+j%3*74,52+Math.floor(j/3)*74,67,67,Y,I)+txt(374+j%3*74,85+Math.floor(j/3)*74,a*a,I,23),u(x,1)*6-j)));
 }
 return quiz('正方体棱长 '+a+' 厘米。它的'+(type?'体积':'表面积')+'是多少'+unit+'？',answer,unit,[['棱长 '+a+' 厘米','正方体的棱都一样长。'],[a+' × '+a+' ＝ '+a*a,type?'一层摆这么多个单位小正方体。':'先求一个正方形面的面积。'],[a*a+' × '+(type?a:6)+' ＝ '+answer,type?'有几层，取决于棱长。':'不管棱长是多少，正方体都有 6 个面。']],paint,'拖动，对比数面和数层');
});
reg('capacity',5,'容积与体积单位','升 毫升 立方分米 立方厘米 进率',[[3,1],[2,0],[4,1],[5,0]],(n,k)=>{
 const hi=k?'升':'立方分米',lo=k?'毫升':'立方厘米';
 return quiz('水箱里有 '+n+' '+hi+'水，相当于多少'+lo+'？',1000*n,lo,[['1 升＝1 立方分米','棱长 1 分米的正方体，内部按 1 厘米分格。'],['10 × 10 × 10 ＝ 1000','每层 100 个小正方体，高 10 层。'],[n+' × 1000 ＝ '+n*1000,'1 立方厘米也就是 1 毫升。']],
 x=>cub(67,75,145,145,55)+grid(67,75,10,10,14.5,B)+show(each(9,j=>{
 const di=5.5*(j+1),t=14.5*(j+1);
 return line(67+t,75,122+t,40.9,G,1.6)+line(67+di,75-di*.62,212+di,75-di*.62,G,1.6)+line(212,75+t,267,40.9+t,B,1.6)+line(212+di,75-di*.62,212+di,220-di*.62,B,1.6);
 }),x)+txt(441,58,'1 '+hi,B)+show(txt(441,106,'1000 '+lo,G),x)+show(note(441,202,n+' '+hi,n*1000+' '+lo),x-1),'拖一拖，把大正方体分成小块');
});
reg('tank',5,'用水位变化测体积','排水法 不规则物体 实验 容器',[[10,6,4,6],[12,8,3,5],[15,8,4,7],[10,9,2,5]],(a,b,h,k)=>{
 const height=k-h,base=a*b;
 return quiz('长方体水箱内底长 '+a+' 厘米、宽 '+b+' 厘米。石块完全浸没后，水深从 '+h+' 厘米升到 '+k+' 厘米，水没溢出。石块体积是多少立方厘米？',base*height,'立方厘米',[[k+' − '+h+' ＝ '+height,'只算水面升高的部分。'],[a+' × '+b+' ＝ '+base,'水箱从上到下的横截面一样大。'],[base+' × '+height+' ＝ '+base*height,'水面上升部分的体积等于浸没的石块体积。']],
 x=>{const v=u(x),z=215-22*h,level=z-22*height*v;
 return box(120,level,338,215-level,A,N)+show(box(120,level,338,z-level,Y,N),x-1)+
 move(poly([[217,195],[253,141],[294,134],[342,172],[326,212],[244,212]],'#9397c5',I),0,-120*(1-v))+
 line(120,35,120,215,I)+line(458,35,458,215,I)+line(120,215,458,215,I)+line(121,z,457,z,B,3,'7 6')+line(121,level,457,level,G,4)+txt(67,z,h+' cm',B,22)+show(txt(514,level,k+' cm',G,22),x)+txt(289,239,'底面 '+a+' × '+b,I,22);
 },'拖一拖，让石块沉入水中');
});

// Circles and solids of revolution. The illustrations use π for geometry;
// all answers below use the approximation stated in the question.
const pai=3.14,round=x=>+x.toFixed(6),approx='（π 取 3.14）';
reg('radius',6,'半径与直径','圆心 直径 一条线 两个半径',[[5,1],[4,0],[7,1],[6,0]],(r,k)=>{
 const d=2*r;
 return quiz('圆的'+(k?'半径是 '+r+' 厘米，直径':'直径是 '+d+' 厘米，半径')+'是多少厘米？',k?d:r,'厘米',[['找圆心','半径从圆心一直连到圆上。'],['直径＝2 × 半径','直径穿过圆心，两端都在圆上。'],[k?r+' × 2 ＝ '+d:d+' ÷ 2 ＝ '+r,k?'两个半径一样长。':'把直径从圆心处分成相等的两段。']],
 x=>dot(300,130,104,P,B)+line(300,130,404,130,R,6)+line(300,130,300-(k?u(x):1)*104,130,G,6)+dot(300,130,7,I)+txt(300,96,'圆心')+
 (k?txt(352,159,r,R):txt(300,193,d,B))+show(txt(k?248:352,159,r,k?G:R),x)+show(k?txt(300,193,d,B):txt(248,159,r,G),x-1),'拖动，从圆心量到圆上');
});
reg('circumference',6,'圆的周长','滚一圈 圆周率 直径 车轮',[[4],[6],[10],[8]],r=>{
 const d=2*r,a=round(pai*d),radius=63,L=300-pi*radius;
 const roll=t=>{let x=L+2*pi*radius*t,b=2*pi*t;
 return line(50,186,550,186,D,5)+line(L,186,x,186,R,7)+dot(x,123,radius,P,B)+line(x+radius*Math.sin(b),123-radius*Math.cos(b),x-radius*Math.sin(b),123+radius*Math.cos(b),B,4)+dot(x,123,6,I)+dot(x-radius*Math.sin(b),123+radius*Math.cos(b),9,R)+txt(x,35,'直径 '+d,I,22);
 };
 return quiz('直径 '+d+' 厘米的轮子向前滚一整圈，不打滑，滚了多少厘米？'+approx,a,'厘米',[['滚一圈＝一个周长','从红点接触地面开始，红线记录轮子走过的路。'],['周长＝π × 直径','红点再次接触地面，红线正好等于圆的周长。'],['3.14 × '+d+' ＝ '+a,'一圈的长度大约是直径的 3.14 倍。']],
 x=>roll(u(x))+show(txt(300,221,a+' 厘米',R),x-1),'拖动轮子，让红点再次落地',
 dial(12,12,'滚过','格',v=>roll(v/12),()=> '把红点从接触地面滚到再次落地。'));
});
reg('circle-area',6,'圆的面积','剪拼 扇形 化圆为方 半径 圆周率',[[3],[5],[4],[6]],r=>{
 const a=round(pai*r*r);
 function assemble(count,t){
  const radius=83,h=pi/count,d=radius*Math.sin(h),e=radius*Math.cos(h),cx=155,cy=129;
  return each(count,i=>{
   const top=i%2===0,p=-pi/2+(2*i+1)*h,q=top?-pi/2:pi/2,m=p+(q-p)*t;
   const X=441+(i-(count-1)/2)*d,H=130+(top?1:-1)*e/2;
   return arc(cx+(X-cx)*t,cy+(H-cy)*t,radius,m-h,m+h,top?B:G,1.4,top?P:A);
  });
 }
 return quiz('圆形花坛的半径是 '+r+' 米，占地多少平方米？'+approx,a,'平方米',[['把圆等分成扇形','扇形交错摆放，上下两边各占半个圆周。'],['半个周长＝π × '+r,'分得越细，拼出的图形越像长方形，宽越接近半径。'],['3.14 × '+r+' × '+r+' ＝ '+a,'圆的面积等于 π 乘半径的平方。']],
 x=>assemble(16+2*Math.round(16*u(x,1)),u(x))+show(txt(441,55,'半个圆周',B)+txt(441,209,'宽接近半径 '+r,G)+dot(155,129,83,N,D)+line(155,129,238,129,R)+txt(196,104,r,R),u(8*x-7)),'拖动，把圆切成小扇形再拼起来',
 dial(20,20,'多切','组',v=>assemble(8+2*v,1)+txt(300,207,'切成 '+(8+2*v)+' 份'),()=> '多分几份，看上下两边怎样变化。'));
});
reg('annulus',6,'圆环的面积','外圆 内圆 面积差 环形',[[5,3],[7,4],[8,6],[6,2]],(o,i)=>{
 const a=round(pai*(o*o-i*i)),r=102*i/o;
 return quiz('圆环的外圆半径 '+o+' 厘米、内圆半径 '+i+' 厘米。圆环的面积是多少平方厘米？'+approx,a,'平方厘米',
 [[o+' × '+o+' ＝ '+o*o,'先算外圆半径的平方。'],[i+' × '+i+' ＝ '+i*i,'再算内圆半径的平方。'],['3.14 ×（'+o*o+' − '+i*i+'）＝ '+a,'外圆的面积减去内圆的面积。']],
 x=>dot(217,130,102,Y,B)+dot(217,130,r,W,G)+line(217,130,319,130,B)+line(217,130,217-r,130,G)+dot(217,130,6,I)+
 move(show(dot(217,130,r,A,G),x),236*u(x))+
 txt(455,32,'外半径 '+o,B,23)+txt(456,231,'内半径 '+i,G,23)+show(txt(453,130,'减去',G),x-1),'拖出内圆，看剩下的圆环');
});
reg('sector',6,'扇形和圆心角','圆 扇形 占几分之一 等分',[[4,1],[6,2],[8,3],[5,2]],(n,k)=>{
 let a=360*k/n;
 return quiz('一个圆平均分成 '+n+' 份，把'+(k>1?'相邻的 ':'其中 ')+k+' 份涂色。涂色扇形的圆心角是多少度？',a,'°',[['整个圆 360°','每一小份的圆心角都相等。'],['360° ÷ '+n+' ＝ '+360/n+'°','先算其中一份。'],[360/n+'° × '+k+' ＝ '+a+'°','从圆心看，数涂色部分占了几份。']],
 x=>each(n,j=>arc(233,130,105,-pi/2+j*2*pi/n,-pi/2+(j+1)*2*pi/n,I,2,j<k?Y:P))+
 arc(233,130,34,-pi/2,-pi/2+2*pi/n*(u(x)+(k-1)*u(x,1)),R,5)+dot(233,130,6,I)+show(note(463,136,'每份',360/n+'°'),x),'拖动，把小扇形的角加在一起');
});
const ch=[[3,5],[4,6],[2,7],[5,4]];
function cylinder(r,h){
 const d=Math.min(82/r,144/h),radius=r*d,y=130-h*d/2;
 return cyl(157,y,radius,h*d)+line(157,y,157+radius,y,R)+dot(157,y,5,R)+txt(157,y-radius*.28-22,'半径 '+r,R,22)+
 txt(157,y+h*d/2,'高 '+h,B,23);
}
reg('cylinder-wall',6,'圆柱的侧面积','圆柱的认识 沿高剪开 展开图 标签纸 长方形 底面周长 曲面',ch,(r,h)=>{
 const c=round(pai*2*r),a=round(c*h);
 const scale=Math.min(260/c,149/h),X=438-c*scale/2,H=130-h*scale/2;
 return quiz('圆柱底面半径 '+r+' 厘米、高 '+h+' 厘米。只在侧面贴满一层纸，接缝不重叠。需要多少平方厘米？'+approx,a,'平方厘米',[
 ['沿高剪开','侧面铺平后是长方形。'],['2 × 3.14 × '+r+' ＝ '+c,'一条边等于底面周长，另一条边等于圆柱的高。'],[c+' × '+h+' ＝ '+a,'底面周长乘高，得到侧面积。']],
 x=>cylinder(r,h)+box(X,H,c*scale*u(x),h*scale,A,G)+show(txt(438,H-25,'底面周长 '+c,G,22)+txt(438,H+h*scale+24,'高 '+h),x)+show(txt(438,130,a,G,23),x-1),'拖动，把圆柱侧面展开');
});
reg('cylinder-surface',6,'圆柱的表面积','圆柱展开图 两个底面 总面积',ch,(r,h)=>{
 const s=round(2*pai*r*h),b=round(pai*r*r),a=round(s+2*b);
 const d=205/(h+4*r),X=435-pi*r*d,H=130-h*d/2;
 return quiz('底面半径 '+r+' 厘米、高 '+h+' 厘米的封闭圆柱，表面积是多少平方厘米？'+approx,a,'平方厘米',[
 ['2×3.14×'+r+'×'+h+'＝'+s,'先算侧面展开的长方形面积。'],['3.14×'+r+'×'+r+'＝'+b,'算一个圆形底面的面积。'],[s+' ＋ '+b+' × 2 ＝ '+a,'上下两个圆面都要算。']],
 x=>cylinder(r,h)+box(X,H,2*pi*r*d,h*d,A,G)+txt(435,130,s,G,22)+each(2,j=>show(dot(435,H-r*d+j*(2*r+h)*d,r*d,Y,R)+txt(435,H-r*d+j*(2*r+h)*d,b,I,20),x-j)),'拖动，给侧面配齐上下两个底面');
});
reg('cylinder-volume',6,'圆柱的体积','底面积乘高 圆柱 叠层',ch,(r,h)=>{
 let b=round(pai*r*r),a=round(b*h);
 const layers=v=>each(h,i=>show(cyl(432,200-(i+1)*144/h,75,144/h,i%2?A:P),v-i));
 return quiz('圆柱底面半径 '+r+' 厘米，高 '+h+' 厘米，体积是多少立方厘米？'+approx,a,'立方厘米',
 [['3.14 × '+r+' × '+r+' ＝ '+b,'先求底面圆的面积。'],['高度 '+h+' 厘米','每层高 1 厘米，横截面都一样大。'],[b+' × '+h+' ＝ '+a,'每层的体积乘层数，得到总体积。']],
 x=>cylinder(r,h)+layers(1+u(x)*(h-1))+show(box(360,109,144,42,W,N,0,8)+txt(432,130,a+' cm³',I,22),x-1),'拖动，把圆形薄片叠到指定高度',
 dial(h,h,'层数','层',v=>cylinder(r,h)+layers(v),()=> '叠到和左边圆柱一样高。',1));
});
reg('cone',6,'圆锥的体积','等底等高 容积 圆柱 三分之一',[[3,6],[4,9],[2,12],[5,3]],(r,h)=>{
 let b=round(pai*r*r),a=round(b*h/3),c=round(a*3);
 const pour=v=>poly([[65,202],[159,48],[253,202]],Y,I)+oval(159,202,94,24,F,I)+line(159,48,159,202,G,3,'6 6')+line(159,202,253,202,R)+txt(116,151,'高 '+h,G,21)+txt(159,242,'半径 '+r,R,21)+
 cyl(440,48,94,154,W)+ (v>0?cyl(440,202-v*154/3,94,v*154/3,A):'')+each(2,j=>line(350,48+154*(j+1)/3,530,48+154*(j+1)/3,I,2,'6 6'))+txt(440,242,'等底等高',B,21);
 return quiz('圆锥底面半径 '+r+' 厘米、高 '+h+' 厘米，体积是多少立方厘米？'+approx,a,'立方厘米',[
 ['3.14 × '+r+' × '+r+' ＝ '+b,'找一个等底等高的圆柱来比较。'],[b+' × '+h+' ＝ '+c,'这是对应圆柱的体积。'],[c+' ÷ 3 ＝ '+a,'恰好三杯圆锥装满对应的圆柱，取圆柱体积的三分之一。']],
 x=>pour(1+u(x)+u(x,1)),'拖动，试试几杯能装满右边的圆柱',
 dial(3,3,'倒入','杯',pour,()=> '每次倒入一满杯圆锥形容器里的水。'));
});

reg('tri-by-side',4,'按边给三角形分类','等边三角形 正三角形 等腰三角形 不等边 三边长度',[[5,5,6],[4,4,4],[4,5,6],[5,5,8]],(a,b,c)=>{
 const choices=['等边三角形','只有两边相等','三边都不相等'],type=a===b?(a===c?0:1):2;
 const foot=(a*a+c*c-b*b)/(2*c),h=Math.sqrt(a*a-foot*foot);
 const d=Math.min(360/c,149/h),L=300-c*d/2,K=600-L,T=L+foot*d,H=202-h*d;
 const tick=(x,y,X,Z,m)=>{let ang=Math.atan2(Z-y,X-x)*180/pi;return move(g(each(m,i=>line(8*(i-(m-1)/2),-9,8*(i-(m-1)/2),9,I,3)),'rotate('+ang+')'),(x+X)/2,(y+Z)/2)};
 return quiz('三条边分别长 '+a+'、'+b+'、'+c+' 厘米。下面哪一项准确描述了这个三角形？',choices[type],'',[
 ['对照三条边','先找一样长的边。'],[[a+' ＝ '+b+' ＝ '+c,a+' ＝ '+b+' ≠ '+c,a+' ＜ '+b+' ＜ '+c][type],'相同的短线记号表示长度相等。'],[['等边三角形','等腰三角形','不等边三角形'][type],['三边一样长，等边三角形也是特殊的等腰三角形。','两条相等的边叫腰，另一条边叫底。','三条边的长度各不相同。'][type]]],
 x=>poly([[L,202],[K,202],[T,H]])+line(L,202,T,H,B,5)+line(K,202,T,H,type===2?G:B,5)+line(L,202,K,202,type===0?B:R,5)+
 txt((L+T)/2-27,(202+H)/2-10,a,B)+txt((K+T)/2+27,(202+H)/2-10,b,type===2?G:B)+txt(300,233,c,type===0?B:R)+
 show(tick(L,202,T,H,1)+tick(K,202,T,H,type===2?2:1),x)+show(tick(L,202,K,202,type===0?1:type===1?2:3),x-1),'拖一拖，找出标记相同的边',null,choices);
});
reg('scale',6,'图形的放大与缩小','比例 按比例放大 按比例缩小 相似 长度比 对应边',[[3,2,2,1],[8,4,1,2],[3,2,3,1],[9,6,1,3]],(a,b,m,n)=>{
 const k=m/n,v=k>1?'放大':'缩小',ans=b*k,ratio=m+'∶'+n,draw=factor=>{
  const w=27*a*factor,h=27*b*factor;
  return grid(35,42,9,6,27)+grid(321,42,9,6,27)+box(35,204-27*b,27*a,27*b,P,B)+
   box(321,204-h,w,h,'#ffdd6299',R)+txt(157,231,'原图',B,23)+txt(443,231,'新图',R,23);
 };
 return quiz('把长 '+a+' 格、宽 '+b+' 格的长方形按 '+ratio+' '+v+'。新图的宽有几格？',ans,'格',[
 ['新图∶原图＝'+ratio,'比例的前项代表新图里的长度。'],[a+(k>1?' × '+m:' ÷ '+n)+' ＝ '+a*k,'长先按比例改变。'],[b+(k>1?' × '+m:' ÷ '+n)+' ＝ '+ans,'宽也要按相同的比例改变，图形的形状才不变。']],
 x=>draw(1+(k-1)*u(x))+show(txt(441,21,'长 '+a*k+' 格',R,22),x)+show(txt(156,21,'宽 '+b+' 格',B,22),x-1),'拖动，比较新旧长方形的长和宽',
 dial(Math.min(6,Math.floor(9*b/a)),ans,'新图宽','格',v=>draw(v/b),v=>v<ans?'新图的两条边都还短。':'新图的两条边都偏长。',b));
});
// Fold a cross-shaped cube net in 3D. A parallel projection keeps opposite faces parallel.
reg('net',5,'正方体展开图与相对面','正方体 六个面 折叠 对面 立体图形',[[1],[0],[4],[3],[2],[5]],i=>{
 const labels='甲乙丙丁戊己'.split(''),op=[2,3,0,1,5,4][i];
 function fold(v,mark=false){
  const theta=pi*.5*v,c=Math.cos(theta),s=Math.sin(theta),d=67+v*13;
  const verts=[(p,q)=>[-.5-p*c,q-.5,p*s],(p,q)=>[p-.5,q-.5,0],(p,q)=>[.5+p*c,q-.5,p*s],
    (p,q)=>[.5+c+p*Math.cos(2*theta),q-.5,s+p*Math.sin(2*theta)],(p,q)=>[p-.5,-.5-q*c,q*s],(p,q)=>[p-.5,.5+q*c,q*s]];
  function project([x,y,z]){return [237+d*(x+z*.54),139+d*(y-z*.38)]}
  return verts.map((fn,j)=>{
   const ps=[[0,0],[1,0],[1,1],[0,1]].map(([p,q])=>project(fn(p,q))),cen=fn(.5,.5),loc=project(cen);
   const fill=j===i?Y:j===op&&mark?A:P;
   return {z:cen[2]+(j===5?.48:j===4?-.48:j===0?.33:j===2?-.33:0)*v,s:poly(ps,fill,I,2.7)+show(txt(...loc,labels[j],I,24),1-2.8*v)};
  }).sort((a,b)=>b.z-a.z).map(obj=>obj.s).join('')+txt(504,94,'黄色面',I,22)+txt(504,136,labels[i],R,32)+(mark?txt(504,188,'对面 '+labels[op],G,23):'');
 }
 return quiz('把展开图折成正方体，和“'+labels[i]+'”相对的是哪个面？',labels[op],'',[['认准黄色面','折起四周，再把盖子合上。'],['相对面不共用棱','四个横排的面折成一圈，隔一格的是相对面。'],[labels[i]+' 和 '+labels[op]+' 相对','横排第一格对第三格，第二格对第四格。上下伸出的两个面互相正对。']],
 x=>fold(x<=1?x:2-x,x>1.65),'先折成立方体，再摊开看对应的面',
 dial(10,10,'折叠','格',v=>fold(v/10),()=> '留意纸片上哪些面会碰到一起。'),labels.filter((_,j)=>i!==j));
});

// Construction tools and spatial reasoning
reg('copy-segment',4,'用尺规作等长线段','圆规 直尺 画线段 截取 等长 搬运长度',[[2,5],[3,6],[1,4],[2,6]],(c,n)=>{
 const d=41,L=69,U=92,V=180,S=L+3*d,X=L+c*d,end=c+n;
 // Rigid arms: their tips are the endpoints of a rotating chord.
 function compassAt(x,y,w,theta){
   const mid=w/2,h=52;
   const s=line(0,0,mid,-h,I,7)+line(mid,-h,w,0,B,7)+dot(mid,-h,9,Y,I)+dot(0,0,6,I)+dot(w,0,6,R);
   return move(g(s,'rotate('+theta+')'),x,y);
 }
 function scene(t){
   const k=u(t),s=u(t,1),angle=10*(s-1)*pi/180,mark=u(t,2);
   const tool=compassAt(S+(X-S)*k,U+(V-U)*k,n*d,k*angle*180/pi);
   return line(S,U,S+n*d,U,B,7)+dot(S,U)+dot(S+n*d,U)+txt(S-23,U,'A')+txt(S+n*d+24,U,'B')+show(txt(S+n*d/2,117,n+' 厘米',B,22),1-k)+
    arrow(L,V,536,V,I)+each(12,j=>line(L+j*d,V,L+j*d,V+12,I,2)+txt(L+j*d,217,j,j===c?B:I,22))+
    dot(X,V,7,B)+txt(X-18,V-26,'C',B)+show(arc(X,V,n*d,-pi/18,angle,R,4),s)+
    show(line(X,V,X+n*d,V,G,6)+dot(X+n*d,V,7,R)+txt(X+n*d+20,V-24,'D',R),s)+show(tool,1-mark);
 }
 // The upper workbench is compact. Keep the compass hinge visible when measuring AB.
 const armHeight=n=>Math.sqrt(132*132-(n*d/2)**2);
 const bench=v=>line(S,66,S+n*d,66,B,7)+dot(S,66)+dot(S+n*d,66)+txt(S-25,66,'A')+txt(S+n*d+25,66,'B')+
  line(S,81,S,236,D,2,'7 5')+line(S+n*d,81,S+n*d,236,D,2,'7 5')+
  line(S,222,S+v*d/2,222-armHeight(v),I,7)+line(S+v*d/2,222-armHeight(v),S+v*d,222,B,7)+dot(S+v*d/2,222-armHeight(v),9,Y,I)+dot(S,222,6,I)+dot(S+v*d,222,7,R);
 return quiz('线段 AB 长 '+n+' 厘米。从刻度 '+c+' 厘米处的 C 点向右作 CD，使它和 AB 一样长。D 点落在哪个刻度？',end,'厘米',[
 ['量出 AB＝'+n+' 厘米','圆规两脚对准 A、B，固定开口。'],['针尖移到 C 点','保持两脚距离不变，让笔尖靠近射线。'],['画弧交射线于 D','针尖不动，转动圆规。CD 和 AB 一样长。'],[c+' ＋ '+n+' ＝ '+end,'D 的刻度是起点刻度加上这段长度。']],
 scene,'拖一拖，把 AB 的长度搬到射线上',dial(6,n,'圆规开口','厘米',bench,v=>v<n?'把笔尖再向右移，对准 B。':'圆规张得太大了。',2));
});
reg('draw-angle',4,'用量角器画角','角的度量 反向读数 从零刻度画角',[[40],[120],[70],[150]],d=>{
 const r=180,H=209,b=180-d;
 const render=v=>arc(300,H,r,-pi,0,B,3)+line(120,H,480,H,D,3)+
  each(19,j=>{const a=j*pi/18,c=Math.cos(a),s=Math.sin(a);
   return line(300+167*c,H-167*s,300+180*c,H-180*s,I,2)+(j%3===0?txt(300+139*c,j%18===0?H+23:H-139*s,10*j,I,22):'');
  })+line(101,H,300,H,B,5)+dot(300,H,6,I)+txt(80,H,'A',B)+txt(300,H+26,'O')+
  arc(300,H,54,-pi,-pi+v*pi/180,R,4)+angle(180-v,203,300,H,R)+dot(300+180*Math.cos((180-v)*pi/180),H-180*Math.sin((180-v)*pi/180),6,R);
 return quiz('OA 指向量角器左端的 180°。从 OA 向上画一个 '+d+'° 的角。每小格 10°，另一条边经过的刻度读数是多少度？',b,'°',[
 ['先让 OA 对准左端','左端印着 180°，从这里开始数格。'],[d+'°÷10°＝'+d/10+' 格','由左向右数，每走一格，盘上的读数减少 10°。'],['180° − '+d+'° ＝ '+b+'°','连接 O 和所标的点，画出另一条边。']],
 x=>render(d*u(x))+show(txt(482,52,'读 '+b+'°',R,23),x-1),'从左端出发，转动红色的边',
 dial(18,d/10,'转过','格',v=>render(v*10),v=>v<d/10?'还要再张开一点。':'角太大了，往回转。'));
});
reg('shortest',3,'两点之间线段最短','线段 两点距离 比较路线 直线 绕路',[[7,2],[6,3],[8,4],[5,1]],(w,h)=>{
 const d=41,X=300-w*d/2,Z=600-X,H=210;
 const route=v=>grid(X,46,w,4,d)+line(X,H,Z,H,B,8)+line(X,H,X,H-v*d,R,5)+line(X,H-v*d,Z,H-v*d,R,5)+line(Z,H-v*d,Z,H,R,5)+
   dot(X,H,7,I)+dot(Z,H,7,I)+txt(X-25,H,'A')+txt(Z+25,H,'B')+txt(300,237,'每格 1 米',I,22);
 return quiz('从 A 到 B，每格边长 1 米。走蓝色直路比走橙色绕路少走几米？',h*2,'米',[
 ['直路长 '+w+' 米','连接两点的线段最短。'],[w+' ＋ '+h+' × 2 ＝ '+(w+h*2),'绕路横着走的距离不变，另有两段竖路。'],[(w+h*2)+' − '+w+' ＝ '+2*h,'把两段竖路缩到零，绕路就和直路重合了。']],
 x=>route(h*(1-u(x,1)))+show(txt(300,21,'绕路 '+(w+h*2)+' 米',R,22),u(x)-u(x,1)),'拖动橙色路线，找最短的走法',
 dial(4,0,'向上绕','格',v=>route(v),()=> '缩短两段竖路，让橙线和蓝线重合。',h));
});
reg('mirror-grid',4,'补全轴对称图形','画图 方格纸 对应点 对称轴 垂直距离',[[2],[3],[4],[1]],a=>{
 const axis=6,D=35,X=90,H=129,t=2*axis-a;
 const pts=[[axis,3],[5,2],[5,1],[a,0],[5,-1],[5,-2],[axis,-3]];
 const xy=([k,j])=>[X+k*D,H-j*D];
 const frame=v=>grid(X,H-3*D,12,6,D)+each(13,j=>txt(X+j*D,247,j,j===axis?B:I,20))+
   poly(pts.map(xy),P,B)+line(300,12,300,234,I,3,'6 6')+dot(...xy([a,0]),7,R)+
   line(...xy([a,0]),300,H,R,3,'5 5')+line(300,H,...xy([v,0]),G,4)+dot(...xy([v,0]),7,G);
 const match=v=>show(poly(pts.map(([k,j])=>xy([axis+(axis-k)*v,j])),A,G),v*.78);
 return quiz('沿第 6 列的竖直虚线补全轴对称图形。红点在第 '+a+' 列，它的对应点应该在第几列？',t,'列',[
 ['6 − '+a+' ＝ '+(6-a),'沿着方格线，数红点到对称轴有多远。'],['6 ＋ '+(6-a)+' ＝ '+t,'从对称轴向右走同样的距离。'],['对应点在第 '+t+' 列','其余顶点也这样找。对应点连好，两边就能重合。']],
 x=>frame(axis+(axis-a)*u(x))+match(u(x,1)),'拖动绿点，补出图形的另一半',
 dial(12,t,'绿点列号','',v=>frame(v)+match(u(1-Math.abs(v-t))),v=>v<=axis?'把绿点移到虚线右边。':v<t?'再向右移几格。':'离虚线太远了。',axis));
});
reg('estimate',5,'用方格估算不规则图形面积','整格 半格 近似面积 数方格',[[[0,1,2,3,3,3,2,1,0]],[[0,1,2,3,4,3,2,1,0]],[[0,1,2,2,2,1,1,1,0]],[[0,1,2,2,3,4,4,3,2]]],profile=>{
 const d=39,X=42,H=208;
 let whole=0,bits=[],outline='M'+X+' '+H;
 for(let j=0;j<8;++j){
  const a=profile[j],b=profile[j+1],low=Math.min(a,b);
  whole+=low;
  if(a!==b)bits.push([X+j*d,H-(low+1)*d]);
  outline+=' Q'+(X+(j+.5)*d)+' '+(H-((a+b)/2+(a===b?0:.33))*d)+' '+(X+(j+1)*d)+' '+(H-b*d);
 }
 const total=whole+bits.length/2;
 function area(packed,tint=1){
  return '<path d="'+outline+' L'+(X+8*d)+' '+H+'Z" fill="'+A+'" stroke="'+G+'" stroke-width="3"/>'+
   grid(X,H-4*d,8,4,d,I)+show(bits.map(([x,y])=>box(x+2,y+2,d-4,d-4,'#ffdd6266',R,2)).join(''),tint)+
   txt(461,43,'两半拼一格',B,22)+each(bits.length/2,j=>box(397+(j%2)*70,76+Math.floor(j/2)*67,54,54,W,D,2))+
   bits.map(([x,y],i)=>{const k=u(packed-i),l=397+(i%4)*27+Math.floor((i%4)/2)*16,h=76+Math.floor(i/4)*67;
     return show(box(x+(l-x)*k,y+(h-y)*k,d+(27-d)*k,d+(54-d)*k,Y,R,2),k);
   }).join('');
 }
 return quiz('每格 1 平方厘米。整格算 1，每个没占满的格子按半格算。图中绿色图形的面积约多少平方厘米？',total,'平方厘米',[
 ['整格有 '+whole+' 个','只数完全被绿色铺满的小格。'],[bits.length+' ÷ 2 ＝ '+bits.length/2,'有颜色又没铺满的格子，每两个估作一整格。'],[whole+' ＋ '+bits.length/2+' ＝ '+total,'把两部分相加。边缘不一定恰好占一半，所以这是估计值。']],
 x=>area(bits.length*u(x,1),u(x)),'把不满一格的部分按两半拼一格',
 dial(bits.length,bits.length,'已取半格','个',v=>area(v),()=> '把橙框里的半格送到右边。'));
});
// Keep the object in the practice question when observing it is part of the task.
// The practice feedback describes the motion only. The answer belongs to the child.
const modes={
 pieces:['拼一拼','数边长','拼好以后，数一数长边有几格。'],ruler:['量一量','看刻度','注意小棒的左端在哪里。'],solids:['翻一翻','看各面','转动之后还看得见哪些面？'],faces:['印一印','看轮廓','想想贴住纸的面，留下什么形状？'],flat:['描一圈','看边角','走完一圈，想想有没有拐角、拐了几次。'],
 view:['换方向','看各面','只看问题指定的方向。'],stack:['换方向','数方格','对着露出的正方形数一遍。'],
 protractor:['量一量','读刻度'],angle:['比大小','看开口','把图中标出的角和直角比较。'],lines:['拉一拉','找端点','数一数有几个固定不动的端点。'],
 parallel:['推尺子','看交角','借助直角，看两条线的关系。'],triangles:['找大角','比直角','将最大的角和直角比较。'],
 'tri-by-side':['比边长','找等边','看齐头摆放的三根线段。'], 'triangle-sides':['摆小棒','比长度','当两端相碰时，中间能不能留出空地？'],
 'move-type':['动一动','看轨迹','观察标记点走的是直线还是弧线。'], mirror:['折一折','看两半','注意虚线两边的角能不能对齐。'],
 shift:['移一移','数格子','比较移动前后红点的位置。'],axes:['试折痕','看重合'],rotate:['转箭头','看方向','停下来后，箭头尖朝哪里？'],direction:['转一转','辨方向','按题目要求转过直角，看箭头朝哪边。'],
 route:['走一走','看路线','站在校门口直望操场。'],bearing:['掉个头','看偏角','两条虚线的方向怎么变了？'],
 quads:['延长边','找平行','上下一组，左右一组，各自平行吗？'],pair:['找位置','看行列'],net:['折盒子','找对面'],
 'copy-segment':['用圆规','搬长度'], 'draw-angle':['画一画','读刻度','注意起点在量角器左端。'],
 shortest:['拉一拉','比长度','记住橙线原来比蓝线多走了哪两段。'], perimeter:['走一圈','算周长','绕完一圈要走几条长、几条宽？'], area:['铺一铺','算面积','每行几个格？一共有几行？'],notch:['移一移','算周长','平移两条内边，比较新旧周长。'],
 parallelogram:['拼一拼','算面积','拼好的长方形的两条邻边分别多长？'],'tri-area':['转一转','算面积','拼成的大图里有几个一样的三角形？'],'trap-area':['转一转','算面积','看上底和下底怎样接在一起。'],
 compound:['补缺口','算面积','补上的部分属于原来要求的面积吗？'],estimate:['凑整格','估面积','记得把原来的整格也算上。'],scale:['缩放','算比例'],
 edge:['拆一拆','数棱长','分成几组？每组各有几条棱？'],surface:['配成对','算面积','一共要把哪些面的面积加起来？'],volume:['叠一叠','算体积'],cube:['摆一摆','看算法','分清题目问的是外面的纸片，还是里面的方块。'],
 tank:['放石头','算体积','留意水面升高了几厘米。'],capacity:['装一装','换单位','先试试 1 升能装多少，再换算题目里的数量。'],radius:['拉一拉','看长度'],
 circumference:['滚一圈','算周长','想想一圈有多长。'],'circle-area':['拼一拼','算面积','拼成的图接近什么形状？'],annulus:['取小圆','算面积','只求留下的那部分。'],sector:['涂扇形','算角度','一整圈分成几份，涂了其中的几份？'],
 'cylinder-wall':['拆标签','算面积','拉开的长边对应罐身上的哪条线？'],'cylinder-surface':['拆圆柱','算面积','一共需要几块纸，各是什么形状？'],
 'cylinder-volume':['叠圆片','算体积','想想每一层有多厚。'],cone:['倒一倒','算体积','留意右杯盛了几杯水。']
};
function interactive(id,m,pars){
 revolution(id,m,pars)||basic(id,m,pars)||measuring(id,m,pars)||shapeBench(id,m,pars)||ground(id,m,pars)||solidsBench(id,m,pars)||circles(id,m,pars);
 const p=m.lab,mode=modes[id];
 if(['rotate','direction','tri-area','trap-area','straight','sector'].includes(id)){
  const render=p.draw;
  p.draw=(v,o)=>render(v)+(o?.turn?.notice?labelChip(498,25,o.turn.notice,R,21):'');
 }
 // Keep the scale legible when the moving ray lies exactly on a numbered tick.
 if(id==='protractor'||id==='draw-angle'){
  const onTop=render=>v=>{
    const labels=[],scene=render(v).replace(/<text x="([^"]+)" y="([^"]+)"[^>]*>([^<]+)<\/text>/g,(s,x,y,t)=>{
      const width=t.length*13.5+4;
      labels.push((/^\d+$/.test(t)&&+y<211?box(+x-width/2,+y-19,width,24,W,N,0,6):'')+s);return '';
    });
    return scene+labels.join('');
  };
  p.draw=onTop(p.draw);m.draw=onTop(m.draw);
 }
 if(!mode)return m;
 let [tab,explain,prompt]=mode;p.tab=tab;m.explainTab=explain;
 if(id==='solids'&&pars[0]===2){p.tab='翻一翻';m.explainTab='看展开';prompt='两张圆印比完，再看看罐子中间那层纸。'}
 if(id==='solids'&&pars[0]===3){p.tab='滚一滚';m.explainTab='看轨迹';prompt='它的表面上有没有平的地方？'}
 if(id==='protractor')p.question='让红线从量角器右边的 0° 转到绿线上，读出张开的角度。';
 if(prompt){
  const reset=['solids','faces','view','stack','rotate','direction','bearing','tri-area','trap-area'].includes(id)?'转回去':'重新摆';
  m.exam={...p,reset,hint:()=>prompt};
  if(id==='solids'&&pars[0]===3)m.exam.goal='按住图里的东西向右推，观察红点和接触地面的地方。';
  if(id==='solids'&&pars[0]===2)Object.assign(m.exam,{hint:p.hint,label:v=>ix(v)===4?'两个底面一样大':p.label(v)});
  if(id.startsWith('cylinder-'))Object.assign(m.exam,{reset:id==='cylinder-volume'?'重新叠':'重新卷好',hint:v=>id==='cylinder-volume'&&p.solved(v)?prompt:p.hint(v)});
  if(id==='faces'&&pars[0]===2)Object.assign(m.exam,{goal:'把罐子往上翻，再点「印两个面」，观察两张纸。',label:v=>['看上面','平着看','看下面','两个印记','合起来比'][ix(v)]});
  if(id==='ruler')m.exam.draw=pv=>m.play.draw(+pv.toFixed(1));
  if(['move-type','parallel','triangle-sides','lines','shortest','shift','pieces','perimeter','area'].includes(id))m.exam.label=v=>at(v,p.init)?'起点':p.solved(v)?'观察结果':'试一试';
 }
 if(id==='draw-angle'){
  // Read the opening and the printed scale separately during exploration.
  // Keep the practice protractor unlabeled except for its native tick marks.
  const render=p.draw;
  p.draw=v=>render(v)+txt(96,35,'张开 '+ix(v)*10+'°',R,23)+txt(504,35,'读数 '+(180-ix(v)*10)+'°',B,23);
  m.exam.goal='从左边的 180° 处向上拖红点，画出 '+pars[0]+'° 的角。数一数刻度，把盘面读数填在下面。';
 }
 return m;
}

// Interactive objects. Lab gestures and explanations share the same projection.
const mix=(a,b,t)=>a+(b-a)*t,cl=(x,a,b)=>Math.max(a,Math.min(x,b));
const hit=(id,art)=>'<g data-hit="'+id+'">'+art+'</g>';
const rim=(x,y,r,ry,c=I,w=3,dash='')=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+r+'" ry="'+ry+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-dasharray="'+(dash||'none')+'"/>';
const aim=(x,y,r=12)=>hit('handle',dot(x,y,r+8,'#fffdf6aa',R,2)+dot(x,y,r,R,W,3));
const slide=(dist,axis='x')=>o=>o.v0+(o[axis]-o[axis+'0'])/dist;
const limitTo=(min,max,fn)=>o=>{let p=fn(o);return p===null?null:cl(p,min,max)};
const pick=(ask,yes,no,why)=>({ask,choices:ask.length%2?[no,yes]:[yes,no],answer:yes,why});
function activity(m,kind,goal,max,draw,label,hint,solved,move,opt={}){
 const {init=0,min=0,step=1,buttons=[],tap=o=>o.v0>=max?min:Math.min(max,Math.floor(o.v0)+1),...rest}=opt;
 m.kind=kind;
 m.lab={goal,min,max,init,step,draw:v=>draw(cl(v,min,max)),label,hint,solved,move:limitTo(min,max,move),tap:limitTo(min,max,tap),buttons,...rest};
 return m;
}
function teach(m,point,ask,y,n){
 m.insight=point;m.checkpoint=pick(ask,y,n,point);
 return m;
}
function labelChip(x,y,t,c=I,z=22){
 const width=Array.from(t).reduce((s,a)=>s+(/[^\x00-\x7F]/.test(a)?1:.62),0)*z+26;
 return box(x-width/2,y-z*.77,width,z*1.54,W,c,2,z*.77)+txt(x,y,t,c,z);
}
// Signed viewing angle: up and down have opposite depth order. A distant cap
// disappears behind the side. As the eye crosses zero both caps reduce to rims.
function disk(x,y,r,h,top,ink=true){
 let ry=Math.max(.4,h),stroke=top?'#8e510d':'#096855',face=top?Y:'#73d6c0';
 return oval(x,y,r,ry,face,stroke,3.3)+rim(x,y,r*.85,ry*.85,stroke,1.7)+
 (ink?show(oval(x,y,r*.62,ry*.62,N,top?'#e3a526':'#39b89d',2.1)+oval(x,y,r*.085,ry*.085,stroke,N),ry/12):'');
}
function can(x,y,r,h,degrees,tint=false){
 const a=degrees*pi/180,k=Math.sin(a),dy=h*Math.cos(a)/2,ry=Math.abs(k*r),pos=k>=0;
 const top=y-dy,bot=y+dy,visible=pos?top:bot;
 const shape=(l,b,fill,sw=0,c=N)=>{
  const pt=(z,Y)=>[x+r*z,Y+k*r*Math.sqrt(Math.max(0,1-z*z))];
  const slice=Math.max(3,Math.ceil((b-l)*15));
  const pts=Array.from({length:slice+1},(_,j)=>mix(l,b,(1-Math.cos(pi*j/slice))/2));
  return poly(pts.map(z=>pt(z,top)).concat(pts.reverse().map(z=>pt(z,bot))),fill,c,sw);
 };
 const bands=shape(-1,1,tint?'#abded8':'#899af2',3,I)+shape(-.91,.71,tint?'#c8f3e1':'#bec8ff')+
 shape(-.77,.31,tint?'#d5fff3':'#dbe1ff')+shape(-.65,-.53,'#ffffffbb')+shape(.74,.94,tint?'#4fbaa9':'#6577dc');
 const shadow=show(oval(x,Math.min(241,y+dy+ry+10),r*.92+12,7,'#28308d',N),.1);
 return hit('can',shadow+bands+disk(x,visible,r,ry,pos)+
  (Math.abs(k)<.04?line(x-r,pos?bot:top,x+r,pos?bot:top,I,3):''));
}
function twoFaces(v){
 const start=cl(v,0,4),turn=32-32*u(start)-90*u(start,1)+114*u(start,2);
 const top=u(start/.95),bottom=u(start,2),together=u(start,3),r=60;
 const p=157,dist=(1-together)*77,left=433-dist,right=433+dist;
 const face=(ex,t,isTop)=>{
  const cx=mix(p,ex,t),cy=mix(isTop?72:134,124,t),rad=mix(79,r,t);
  return hit(isTop?'top':'bottom',show(disk(cx,cy,rad,mix(36,r,t),isTop),t*3));
 };
 const base=can(p,125,81,143,turn);
 const cue=show(arrow(43,186,43,68,B)+dot(43,134,9,Y,I),1-u(start));
 const a=hit('top',rim(left,124,r,r,D,2,'6 6'))+hit('bottom',rim(right,124,r,r,D,2,'6 6'));
 return base+cue+a+show(txt(433,29,'两张印纸',I,23),1-2*top)+
 face(left,top,true)+face(right,bottom,false)+show(rim(433,124,r+3,r+3,'#bc7200',5),8*(together-.875))+
 show(txt(left,214,'上面',I,24)+txt(right,214,'下面',I,24),1-3*together)+
 show(txt(433,214,'正好重合',G,25),4*together-3)+show(txt(433,29,bottom<.8?'另一面呢？':'一样大吗？',I,22),2*top-1-2*together);
}
// Geometry of the paper sleeve, shared by the first look and both area tasks.
// The cylindrical part and the flat part meet at a common vertical tangent.
// Removing an angle dθ from the roll adds r·dθ to the flat paper. The same
// green rim and red cut edge follow the paper in both directions.
const SX=147,SY=127,RMAX=49,openAngle=20,capX=527;
const spreadY=i=>66+i*122;
function seam(x,y,h,r,angle,progress){
 const a=angle*pi/180,H=h*Math.cos(a),Y=y+r*Math.sin(a),top=Y-H/2;
 const k=u(progress/.86),tip=top+H*k;
 return hit('cut',line(x,top,x,top+H,W,8)+line(x,top,x,top+H,R,4,'6 6')+
  line(x,top,x,top+H*k,R,5)+aim(x,tip,9));
}
// The slit springs open. Its smaller arc angle is offset by a larger
// radius so that the sheet retains its full length, even during the cut.
function slit(r,t,opened=1){
 const delta=.32*opened*u(1-t/.16),theta=2*pi*(1-t);
 const radius=delta?r*theta/(theta-2*delta):r;
 return {radius,start:delta+2*pi*t,end:2*pi-delta,offset:radius*Math.sin(delta),depth:radius*Math.cos(delta)};
}
function sleeveShell(x,y,r,h,angle,t,opened=1){
 const k=Math.sin(angle*pi/180),half=h*Math.cos(angle*pi/180)/2;
 const {radius,start,end,offset,depth}=slit(r,t,opened);
 const length=2*pi*r*t,rimY=y+k*depth;
 const top=rimY-half,bottom=rimY+half,join=x+offset;
 // Each patch stops at an apparent silhouette. Paint the rear semicircle
 // first, then the near strips. This also uncovers the inside after cutting.
 function patch(a,b,fill,back=false){
  a=Math.max(start,a);b=Math.min(end,b);
  if(b<=a+1e-6)return '';
  const n=Math.max(2,Math.ceil((b-a)*10));
  const edge=Array.from({length:n+1},(_,j)=>{
   const p=a+j*(b-a)/n;return [f(x-radius*Math.sin(p)),f(y+k*radius*Math.cos(p))];
  });
  const upper=edge.map(([X,Y])=>[X,f(Y-half)]),lower=edge.map(([X,Y])=>[X,f(Y+half)]);
  const path=(pts,c,w)=>'<polyline points="'+pts.join(' ')+'" fill="none" stroke="'+c+'" stroke-linecap="round" stroke-width="'+w+'"/>';
  return poly(upper.concat([...lower].reverse()),fill,fill,1.2)+path(upper,G,5)+path(lower,I,3)+
   line(...upper.at(-1),...lower.at(-1),back?I:fill,1.5)+
   (a===start?line(...upper[0],...lower[0],R,5):'');
 }
 const curved=patch(pi/2,1.5*pi,'#9aa8eb',true)+patch(1.5*pi,1.72*pi,'#7185e7')+
   patch(1.72*pi,2*pi,'#bdc8ff')+patch(0,.21*pi,'#dde4ff')+
   patch(.21*pi,.26*pi,'#f6f9ff')+patch(.26*pi,.38*pi,'#bcc8ff')+patch(.38*pi,pi/2,'#8697ea');
 const left=top+half*.75;
 const flat=t>0?box(join,top,length,2*half,P,N)+box(join,left,length,half*.49,'#cdd8ff',N)+
  line(join,top,join+length,top,G,5)+line(join,bottom,join+length,bottom,I,3)+
  show(line(join,top,join,bottom,R,4),20*t-19)+each(7,i=>{
   const X=join+2*pi*r*(i+1)/8;
   return show(line(X,top,X,top+7,G,3),u(16*t-2*(i+1)));
  }):'';
 return hit('paper',curved+flat);
}
function pullHandle(x,mid,h,lift=1){
 const y=mid+(1-lift)*h/2;
 return hit('edge',line(x,mid-h/2,x,mid+h/2,R,5)+dot(x,y,18,W,R,2)+dot(x,y,10+4*lift,R)+
  show(line(x-8,y,x+8,y,W,2.5)+line(x-8,y,x-4,y-4,W,2)+line(x-8,y,x-4,y+4,W,2)+
  line(x+8,y,x+4,y-4,W,2)+line(x+8,y,x+4,y+4,W,2),lift)+dot(x,y,30,'transparent'));
}
function roundPiece(x,y,r,ry,i,marked=true){
 return hit(i?'bottom':'top',disk(x,y,r,ry,!i)+(i===0&&marked?rim(x,y,r,ry,G,4):''));
}
// During the cut, the can keeps its proportions as the camera pulls back to
// leave room for the full circumference. Stamps stay separate from real caps.
function detach(v,r,h,fromStamps){
 const start=fromStamps?0:.4,t=u((v-start)/(1-start));
 const pose=fromStamps?24: -51+71*u(v/.4);
 const k=mix(pose,openAngle,t);
 const scale=fromStamps?81:Math.min(74,151*r/h);
 const X=mix(fromStamps?157:SX,SX,t),Y=mix(fromStamps?125:SY,SY,t);
 const R0=mix(scale,r,t),H=h*R0/r,D=H*Math.cos(k*pi/180)/2;
 const pieces=each(2,i=>{
   const dx=mix(X,capX,t),dy=mix(Y+(2*i-1)*D,spreadY(i),t);
   const ry=R0*mix(Math.sin(k*pi/180),1,t);
   return show(roundPiece(dx,dy,R0,Math.max(.5,ry),i),t*7);
 });
 const slitProgress=u((t-.86)/.14),{offset,depth}=slit(R0,0,slitProgress);
 const shell=t>0?sleeveShell(X,Y,R0,H,k,0,slitProgress):'';
 const solid=t<.27?show(can(X,Y,R0,H,k),1-t/.27):'';
 const marked=slitProgress===0?seam(X,Y,H,R0,k,t):
  pullHandle(X+offset,Y+depth*Math.sin(k*pi/180),2*D,slitProgress);
 const note=fromStamps?show(roundPiece(433,124,60,60,1)+rim(433,124,63,63,'#bc7200',5)+txt(433,214,'正好重合',G,25),1-6*t):'';
 return note+pieces+shell+solid+show(marked,fromStamps?1:t*8)+
  show(txt(408,66,'上底',I,22)+txt(408,188,'下底',I,22),t*10-9)+
  show(arrow(226,144,320,144,R)+txt(271,113,'往右拉',R,22),6*t-5);
}
function sheet(r,h,w,fold,dimensions=null,stage=-1){
 const closed=dimensions?.closed;
 const fit=Math.min(1,214/(4*r+h)),size=u(fold/.46);
 const radius=r*mix(1,fit,size),H=h*radius/r;
 const angle=openAngle*(1-w),a=angle*pi/180;
 const {offset,depth}=slit(radius,w);
 const edge=SX+offset+2*pi*radius*w,mid=(SX+edge)/2;
 const lining=sleeveShell(SX,SY,radius,H,angle,w);
 const showSize=u(5*w-4)*u(1-6*fold),flat=u(4*w-3);
 const length=dimensions?'长＝底面周长 '+dimensions.circumference+' 厘米':'长＝底面周长';
 const width=dimensions?'宽＝圆柱的高 '+dimensions.h+' 厘米':'宽＝圆柱的高';
 const sweep=u(stage,3);
 const area=sweep?show(box(SX+2,SY-H/2+3,(edge-SX-4)*sweep,H-6,'#93b6ee',N),.45):'';
 const labels=show(txt(mid,SY-H/2-26,length,G,22)+txt(mid,SY+H/2+26,width,R,22),showSize)+
   show(txt(mid,SY,stage>=3.8?dimensions.part+' 平方厘米':'长方形',I,stage>=3.8?20:23),flat)+
   show(txt(72,SY-24,'向左卷',B,21)+arrow(115,SY+7,34,SY+7,B),showSize);
 const caps=each(2,i=>{
   // First move the two circles clear of the paper, then bring them in.
   const q=u((fold-.46)/.54),x=mix(capX,mid,q);
   const y=mix(spreadY(i),SY+(i-.5)*(H+2*radius),size);
   const amount=(stage>=5+i?' '+dimensions.one:'');
   const paint=u(stage,4+i);
   return roundPiece(x,y,radius,radius,i)+
    show(oval(x,y,radius*paint,radius*paint,i?G:'#e7a018',N),.26)+
    show(line(x+radius+5,y,441,y,D,2)+txt(515,y,(i?'下底':'上底')+amount,I,22),u(5*q-4));
 });
 const pull=show(pullHandle(edge,SY+depth*Math.sin(a),H*Math.cos(a)),1-4*fold);
 const start=show(txt(408,66,'上底',I,22)+txt(408,188,'下底',I,22)+
  arrow(226,144,320,144,R)+txt(271,113,'往右拉',R,22),1-5*w);
 const final=closed?show(line(edge+6,SY,441,SY,D,2)+txt(515,SY,'侧面',I,22),8*fold-7):'';
 return lining+area+start+caps+labels+pull+final;
}
function teachTin(m,isPrint=false){
 const r=RMAX,h=r*143/81;
 const msg=['从上往下看','平视侧面','从下往上看','两个圆面',isPrint?'边缘完全重合':'圆柱 · 两底一样大','沿高剪开','展开成长方形'];
 const render=v=>{
   if(isPrint)return twoFaces(v);
   if(v<=4)return twoFaces(v)+show(seam(157,125,143,81,24,0),6*v-23);
   if(v<5)return detach(v-4,r,h,true);
   return sheet(r,h,v-5,0);
 };
 m.steps=[['先看黄色的面','眼睛在罐子上方。下边那个面在远处，被罐身挡着。'],['和罐子一样高','看，黄色的面越来越扁。平着看时，两个面都只露出一条边。'],['把罐底翻过来','薄荷绿的面原来藏在下面。从正下方看，它是个完整的圆。'],['两头各印一次','黄色和绿色是两个不同的面，各留下一张圆形印记。'],[isPrint?'印出来是圆':'两头一样大','把两个印记叠在一起，边缘正好重合。两个圆面一样大。']];
 if(!isPrint)m.steps.push(
   ['沿着红线剪开','两头的圆叫底面。中间这层弯弯的纸叫侧面，从上到下沿着高剪一刀。'],
   ['侧面展开成长方形','跟着绿边看，它原本绕着底面一整圈。红边从上到下，和罐子一样高。'],
   ['再卷回圆柱','把两条红边合在一起，纸又围成了弯弯的侧面。给它盖上两个一样大的圆，圆柱就回来了。']);
 m.q=isPrint?'罐子的两头各蘸一次颜料，印到纸上的是什么图形？':'翻一翻罐子，再拆开中间那层纸，看看这是什么立体图形。';
 m.draw=x=>render(!isPrint&&x>6?6-2*u(x,6):x);
 const hint=v=>v<.72?'罐底被罐身挡住了。把罐子往上翻。':v<1.25?'平着看，两头都只露边。再往上翻。':v<2.47?'看到绿色的底了！点「印两个面」。':v<3.65?'右边两张印纸都有圆了。把绿色圆拖到黄色圆上。':isPrint?'两张圆印的边缘完全重合。':v<4.5?'两头一样大。现在按住罐子上的红点，沿红线往下剪。':v<5.5?'把红点向右拉到底。看看绿色的一圈怎么变直。':'绿边绕底面一圈，红边和罐子一样高。往左拖红点，把纸卷回去。';
 const drag=o=>{
   if(o.v0<3)return Math.min(3,o.v0+(o.y0-o.y)/57);
   if(o.v0<4||isPrint)return o.x0>270||o.tag==='bottom'?Math.min(4,o.v0+(o.x0-o.x)*(o.x0>=433?1:-1)/145):Math.min(3,o.v0+(o.y0-o.y)/57);
   if(o.v0===4){
    if(o.x0>270)return cl(4-Math.abs(o.x-o.x0)/90,3,4);
    if(Math.abs(o.x-o.x0)>Math.abs(o.y-o.y0)&&o.x>o.x0)return 4+2*(o.x-o.x0)/(2*pi*r);
    return cl(4+(o.y-o.y0)/130,3,5);
   }
   return cl(o.v0+(o.x-o.x0)/(2*pi*r),5,6);
 };
 const buttons=[['看上面',0],['翻看下面',2],['印两个面',3],['叠一叠',4]];
 if(!isPrint)buttons.push(['沿高剪开',5],['拉平侧面',6],['卷回去',4]);
 teach(m,'从上面看不见下底，是因为罐身挡住了视线。翻过来，下面也能印出一样大的圆。'+(isPrint?'':'中间的曲面沿高剪开，就能摊成长方形。'),isPrint?'只看见上面一个圆，下面的圆去哪儿了？':'把罐身的纸沿红线剪开，铺平后是什么形状？',isPrint?'被罐身挡住了':'长方形',isPrint?'原来就没有':'和底面一样的圆');
 return activity(m,'shape',isPrint?'按住罐子往上翻。印出两面，拖到一起比大小。':'向上翻罐子，印出两个面，叠一叠。再沿红线往下剪，把中间的纸往右拉开。',isPrint?4:6,render,v=>msg[Math.round(v)],hint,v=>v>(isPrint?3.92:5.92),drag,
  {buttons,tap:o=>o.v0<1.6?2:o.v0<2.8?3:o.v0<3.8?4:isPrint?0:o.v0<5.8?o.v0+1:4,
   end:o=>!isPrint&&o.v0===6&&o.v<5.22?4:o.v});
}

function sleeve(m,r,h,closed){
 const circumference=round(2*pai*r),part=round(circumference*h),one=round(pai*r*r);
 const dim={r,h,circumference,part,one,closed};
 const radius=Math.min(RMAX,153*r/h),height=h*radius/r,wide=Math.min(74,151*r/h),H=h*wide/r;
 function scene(v,stage=-1){
   if(v>=2)return sheet(radius,height,u(v,2),closed?u(v,3):0,dim,stage);
   const angle=25-76*u(v),rad=angle*pi/180;
   const faceY=SY+(angle>0?-.5:.5)*H*Math.cos(rad);
   const top=can(SX,SY,wide,H,angle)+show(rim(SX,faceY,wide,wide*Math.abs(Math.sin(rad)),G,4),angle/9)+
    show(line(SX,faceY,SX+wide,faceY,R,4)+dot(SX,faceY,5,R)+dot(SX+wide,faceY,5,R),angle/10);
   const caption=txt(410,78,'底面半径 '+r+' 厘米',B,24)+txt(410,126,'高 '+h+' 厘米',I)+txt(410,179,v<.55?'先看上底':'再看下底',G,23);
   return (v<1?top:detach(v-1,radius,height,false))+show(caption,1-u((v-1)*3));
 }
 m.q=closed?'要给一个底面半径 '+r+' 厘米、高 '+h+' 厘米的圆柱盒全身贴纸，盖子和盒底都贴，接缝不重叠。至少要多少平方厘米？'+approx:'给底面半径 '+r+' 厘米、高 '+h+' 厘米的圆柱罐贴一圈标签，不盖住上下两个面。接缝不重叠，标签面积是多少平方厘米？'+approx;
 m.steps=[['找上底的半径','从圆心到边缘是 '+r+' 厘米。绿色一圈要沿着圆边量，不能把半径直接当成标签的长。'],
  ['再看下底','翻过来，这里还有一个一样大的圆。'+(closed?'盖子和盒底都要贴。':'这两个面都不用贴标签。')],
  ['沿高剪开侧面','上下两底之间的距离叫高。沿高剪一刀，红色的剪口就和圆柱一样高，长 '+h+' 厘米。'],
  ['2 × 3.14 × '+r+' ＝ '+circumference,'标签摊成了长方形。绿色的长边原来围满一圈，长 '+circumference+' 厘米，等于底面周长。'],
  [circumference+' × '+h+' ＝ '+part,'长方形的宽等于圆柱的高。长乘宽就得到侧面积，单位是平方厘米。']];
 if(closed)m.steps.push(['3.14 × '+r+' × '+r+' ＝ '+one,'看展开图，上底和下底是两个同样大的圆。这一步只算一张圆形纸的面积。'],[part+' ＋ '+one+' × 2 ＝ '+m.a,'一张长方形纸，加两张圆形纸，一共要用 '+m.a+' 平方厘米。']);
 m.draw=x=>scene(Math.min(x,3)+(closed?u(x,4):0),x);
 const max=closed?4:3;
 const flatHint=closed?'一张标签＋两张圆纸。标签长 '+circumference+' 厘米'+approx+'，宽 '+h+' 厘米。点圆片，补齐两底。':
   '绿边绕底面一周，长 '+circumference+' 厘米'+approx+'。红边和罐子一样高，是 '+h+' 厘米。';
 teach(m,'绿边绕底面一周，红边和圆柱一样高。如果两边相等，展开后就是正方形。'+(closed?'上底和下底各算一次。':'侧面积不包含任何一个底面。'),closed?'给整个封闭圆柱贴纸，长方形以外还要几张圆形纸？':'摊平后，哪条边等于绕罐子一周？',closed?'两张':'横着拉出的边',closed?'一张':'沿高剪开的红边');
 return activity(m,'math',closed?'上翻看底，取下两头，沿高剪开。向右拉平侧面，点圆片补齐两底。':'上翻看底，取下两头，沿高剪开。拖红点向右摊平标签，再向左卷回来。',max,scene,
  v=>['找上底','看下底','沿高剪开','侧面展开','两底一侧'][Math.round(v)],
  v=>v<.5?'按住罐子往上翻。':v<1.5?'绿色的是下底。点「取下两头」，沿高剪开。':v<2.89?'从红点往右拉。看看绿色的圆边怎样变直。':closed&&v>=3.97?'一张长方形标签＋两张圆纸。点「卷回去」，看它们分别贴在哪里。':flatHint,
  v=>v>=max-.02,o=>o.v0<1.6?cl(o.v0+(o.y0-o.y)/72,0,2):
    closed&&o.v0===3&&o.x0>466?3+(o.x0-o.x)/230:o.v0===4?4-Math.abs(o.x-o.x0)/185:cl(o.v0+(o.x-o.x0)/(2*pi*radius),2,3),
  {buttons:[['翻看下面',1],['取下两头',2],['拉平侧面',3],...(closed?[['补齐两底',4]]:[]),['卷回去',0]],
   tap:o=>Math.min(max,o.v0+1),end:o=>o.v0===3&&o.v<2.18?0:o.v});
}

function stacks(m,r,h){
 const b=round(pai*r*r),unit=Math.min(77/r,143/h),rad=r*unit;
 const tilt=Math.asin(.27),scale=unit*Math.cos(tilt),H=h*scale;
 function pile(v,stage=-1){
  const a=u(v),start=u(v,1),k=24-68*a+(44+tilt*180/pi)*start,j=cl(v-2,0,h),Y0=197;
  const cy=mix(124,Y0-H/2,start),angle=k*pi/180,capY=cy+h*unit*Math.cos(angle)*(k>0?-.5:.5);
  const empty=oval(430,Y0-H,rad,rad*.27,N,D,2)+line(430-rad,Y0-H,430-rad,Y0,D,2,'6 5')+
    line(430+rad,Y0-H,430+rad,Y0,D,2,'6 5')+oval(430,Y0,rad,rad*.27,N,D,2);
  const ring=(y,i,col)=>oval(430,y,rad,rad*.27,col,I,2.4);
  const layer=(i,p)=>{
    let y=Y0-scale*(i+p),base=y+scale*p;
    return ring(base,i,A)+box(430-rad,y,2*rad,scale*p,i%2?'#8b9ff7':P,N)+line(430-rad,y,430-rad,base,B,3)+line(430+rad,y,430+rad,base,B,3)+
      ring(y,i,i===h-1?Y:A);
  };
  const position=124+h*unit*Math.cos(44*pi/180)/2;
  const mark=show(line(161,capY,161+rad,capY,R,4)+dot(161,capY,5,R)+dot(161+rad,capY,5,R),Math.abs(k)/12*(1-start));
  const level=show(line(161+rad+5,Y0-j*scale,425-rad,Y0-j*scale,G,2,'5 6'),j);
  const answer=u(stage,3);
  return can(161,cy,rad,h*unit,k)+mark+level+
   show(txt(424,76,'底面半径 '+r+' 厘米',B)+txt(424,130,'高 '+h+' 厘米')+txt(424,182,a<.5?'从上面看':'从下面看',G,22),1-u(4*start))+
   show(empty,start)+show(disk(mix(161,430,start),mix(position,Y0,start),rad,rad*(.7-.43*start),false),u(start*3))+
   each(h,i=>show(layer(i,u(j-i)),u((j-i)*6)))+
   show(txt(430,237,'每层 1 厘米',I,22)+line(531,Y0,531,Y0-scale*j,R,4)+each(h+1,i=>line(523,Y0-i*scale,539,Y0-i*scale,i<=j?R:D,2)),start)+
   show(txt(559,Y0-scale*j,Math.floor(j+.001),R,22),j)+
   show(box(25,221,272,36,W,N,0,9)+txt(161,237,'底面积 '+b+' 平方厘米',I,22),u(stage*2-3))+
   show(labelChip(161,cy,m.a+' 立方厘米',G,22),answer);
 }
 m.q='圆柱形饼干筒的内底半径是 '+r+' 厘米，内高是 '+h+' 厘米。筒内空间有多少立方厘米？'+approx;
 m.steps=[['先看筒口','筒口是圆的，沿着同一个方向往下看，底面也是这么大。'],['找到下底','上底和下底是两个一样大的圆。求筒内空间先用一个底面。'],['3.14 × '+r+' × '+r+' ＝ '+b,'从下面开始铺。每层高 1 厘米，每层体积就是 '+b+' 立方厘米。'],[h+' 层，每层 1 厘米','一层一层往上叠，横截面的大小不变。'],[b+' × '+h+' ＝ '+m.a,'底面积乘高，单位是立方厘米。']];
 m.draw=x=>pile(x<=1?x:x<=2?1+2*u(x,1):3+(h-1)*u(x,2),x);
 teach(m,'填满里面的空间，要看底面积。底面周长只量边上一圈。每层高 1 厘米，筒高几厘米就放几层。','把筒做得高一倍，底面不变，能装多少？','原来的两倍','和原来一样多');
 return activity(m,'math','翻到下底，把绿圆片移到右边，再沿红刻度往上拖，填满空筒。',h+2,pile,
  v=>v<1.5?(v<.5?'看筒口':'找下底'):'叠了 '+Math.max(0,Math.round(v)-2)+' 层',
  v=>v<.5?'按住筒身往上翻。':v<1.5?'点「取下底面」给空筒垫底。':v<h+1.96?'把绿色的面往上拖，每次升高 1 厘米。':'上下边缘齐平了，数一数有几层。',
  v=>v>=h+1.98,o=>o.v0<1.6?o.v0+(o.y0-o.y)/70:o.v0+(o.y0-o.y)/scale,
  {buttons:[['看下底',1],['取下底面',2],['铺一层',3],['叠到顶',h+2]]});
}
function measureCone(m,r,h){
 const s=Math.min(85/r,143/h),w=s*r,H=s*h,base=202,top=base-H,cr=round(3*m.a),area=round(pai*r*r);
 const fill=v=>{
  const j=Math.floor(v),p=v-j,q=v>=3?0:Math.cbrt(1-p),t=base-H*q;
  const cone=poly([[139-w,top],[139+w,top],[139,base]],'#e7eaff',I,3.4)+
   show(poly([[139-w*q,t],[139+w*q,t],[139,base]],'#61c8b0',N)+oval(139,t,w*q,.25*w*q,A,G,2.6),9*q)+
   rim(139,top,w,.25*w,I)+line(139,top,139,base,I,2,'5 5')+dot(139,base,5,G)+txt(139,237,'圆锥杯',I,23);
  const y=base-v*H/3;
  const glass=oval(449,base,w,.25*w,W,B)+box(449-w,top,2*w,H,'#eff2ff',N)+show(oval(449,base,w,.25*w,A,B)+box(449-w,y,2*w,base-y,'#9bdecb',N)+oval(449,y,w,.25*w,'#6fceb3',G,2.3),u(v*9))+
   line(449-w,top,449-w,base,B,3)+line(449+w,top,449+w,base,B,3)+rim(449,top,w,.25*w,B)+each(3,i=>line(449-w,base-H*(i+1)/3,449+w,base-H*(i+1)/3,I,1.8,'5 5')+(H>=66?txt(553,base-H*(i+1)/3,i+1,i<v?G:I,20):''))+
   txt(449,237,'圆柱杯',I,23);
  return hit('cone',cone)+glass+txt(294,48,'同底、同高',I,21)+arrow(246,131,340,131,G)+
   each(4,i=>{const t=u((p-.105*i)/.685);return show(dot(245+99*t,128-45*Math.sin(t*pi),8-i*.8,G,W,2),4*Math.sin(pi*t))})+txt(294,185,'已倒 '+j+' 杯',G,22);
 };
 m.q='用一个圆锥量杯往圆柱杯里装水。两个杯子的内底半径都是 '+r+' 厘米，内高都是 '+h+' 厘米。圆锥量杯能装多少立方厘米水？'+approx;
 m.steps=[['底一样大，高也一样','圆锥杯尖朝下。它和右边的圆柱杯口径相同，高度也相同。'],['3.14 × '+r+' × '+r+' ＝ '+area,'倒入第一满杯，水位刚到下面的刻度。两只杯子的底面积相同。'],[area+' × '+h+' ＝ '+cr,'再来一杯，水位又上升同样多。这道式子算出整个圆柱的容积。'],[cr+' ÷ 3 ＝ '+m.a,'三满杯正好装满圆柱。一个圆锥杯只装它的三分之一。']];
 m.draw=fill;
 teach(m,'这两只杯子底面积相同，高也相同，所以圆锥杯三次刚好装满圆柱杯。只把圆柱杯加高，三杯就装不满了。','只知道两杯底面一样大，就能确定恰好倒三次吗？','还要比较高度','可以');
 return activity(m,'math','点左边的圆锥杯，每次装满再倒入右杯。数一数倒几次才装满。',3,fill,
  v=>Math.round(v)+' 杯',v=>v<.9?'右边是空的，点一下圆锥杯。':v<2.95?'看水位到了哪里。再点一下左边的杯子。':'第三杯刚好到杯口！',v=>v>=2.98,
  slide(90),{tap:o=>o.v0>=3?0:Math.floor(o.v0)+1,buttons:[['倒一杯',1],['倒两杯',2],['倒三杯',3]]});
}
function revolution(id,m,p){
 if(id==='solids'&&p[0]===2||id==='faces'&&p[0]===2)return teachTin(m,id==='faces');
 if(id==='cylinder-wall'||id==='cylinder-surface')return sleeve(m,p[0],p[1],id==='cylinder-surface');
 if(id==='cylinder-volume')return stacks(m,...p);
 if(id==='cone')return measureCone(m,...p);
}


// Numerical activities retain continuous gesture coordinates. Only a released
// handle is snapped by the host; counters and hints round independently.
const ix=Math.round,at=(a,b)=>Math.abs(a-b)<.025;
const fromX=(l,d)=>o=>(o.x-l)/d;
const fromY=(y,h)=>o=>(o.y-y)/h;
function polar(o,X,H){return (Math.atan2(H-o.y,o.x-X)*180/pi+360)%360}
const halfDial=(X,H)=>o=>o.y<=H?polar(o,X,H):o.x>=X?0:180;
// Screen y grows downwards, so positive sweeps are clockwise. Measure successive
// turns, not just the final bearing. Clamp each increment to avoid dead travel
// when a child changes direction after passing the end of the allowed arc.
// Keep the handle under the same part of a fingertip throughout a sweep.
function grabDial(cx,cy,r,radians){
 return o=>{
  const a=radians(o.v0),dx=o.x0-cx-r*Math.cos(a),dy=o.y0-cy-r*Math.sin(a)
  if(Math.hypot(dx,dy)<20){o.gripDX=dx;o.gripDY=dy}
  return true
 }
}
function turnBy(cx,cy,degrees,sign,max){
 const azimuth=(x,y)=>Math.hypot(x-cx,y-cy)<18?null:Math.atan2(y-cy,x-cx);
 return o=>{
   const state=o.turn??={last:azimuth(o.x0-(o.gripDX||0),o.y0-(o.gripDY||0)),v:o.v0,notice:''};
   const at=azimuth(o.x-(o.gripDX||0),o.y-(o.gripDY||0)),before=state.last;
   state.last=at;
   if(before==null||at==null)return state.v;
   const delta=sign*Math.atan2(Math.sin(at-before),Math.cos(at-before));
   // A sweep across the centre has no direction. Re-anchor without jumping.
   if(Math.abs(delta)>pi/2+.001||Math.abs(delta)<1e-9)return state.v;
   const next=state.v+delta*180/(pi*degrees);
   state.notice=next<-.0001?(sign>0?'往顺时针转':'往逆时针转'):'';
   return state.v=cl(next,0,max);
 };
}
function kit(m,kind,goal,max,target,draw,label,move,hint,opts={}){
 return activity(m,kind,goal,max,draw,label,v=>at(v,target)?opts.done||'对上了！再想想为什么。':hint(v),v=>at(v,target),move,opts);
}
function press(m,kind,goal,labels,draw,move,hs,buttons=[]){
 const end=labels.length-1;
 return kit(m,kind,goal,end,end,draw,v=>labels[ix(v)],move,v=>hs[ix(v)],{buttons,done:hs[end]});
}
function basic(id,m,[i,b,c]){
 if(id==='solids'){
  if(i===3){
   const ball=v=>{
    const X=116+v*349,t=v*349/86;
    return line(24,219,576,219,I,4)+dot(X,130,86,P,I)+oval(X,130,84*Math.abs(Math.cos(t)),85,N,B,4)+
     dot(X-31,87,18,W)+show(dot(X+82*Math.sin(t),130,11,R),5*Math.cos(t))+
     show(line(116,219,X,219,R,6),v*10);
   };
   m.draw=t=>ball(t/2);
   teach(m,'球转过来还是圆圆的，没有一块平平的面。圆柱有两个能站住的平底。','把球推到另一边，能找到平底吗？','没有','能看到两个');
   return press(m,'shape','把球往右推，看红点转到哪里、下面有没有一块平底。',['起点','转了一段','滚到右边'],v=>ball(v/2),slide(174.5),['按住球向右推。','红点转到背面了，接着推。','哪一面朝下，球都只能碰到地面上的一个点。']);
  }
  const w=i?176:130,h=i?93:130,d=i?89:130;
  function turn(t){
   const θ=.41+t*pi/2,dx=Math.cos(θ),dz=Math.sin(θ),q=.17,Y0=129;
   const proj=(a,y,z)=>[300+a*dx+z*dz,Y0+y+q*(a*dz-z*dx)];
   const walls=[[[-1,-1],[1,-1]],[[1,-1],[1,1]],[[1,1],[-1,1]],[[-1,1],[-1,-1]]];
   const top=poly(walls.map(([[x,z]])=>proj(x*w/2,-h/2,z*d/2)),A,I,3);
   let visible=walls.map(([[a,z],[b,s]],j)=>{
    const pts=[[a,z,-1],[b,s,-1],[b,s,1],[a,z,1]].map(([x,p,y])=>proj(x*w/2,y*h/2,p*d/2));
    return {pts,j};
   }).filter(({pts:q})=>q[0][0]<q[1][0]);
   return top+visible.map(({pts,j})=>poly(pts,[P,Y,F,A][j],I,3)).join('')+
    show(txt(300,235,i?(t>1.55?'看到背面了':'侧面旋到前面了'):'换了颜色，面一样大',B,23),u(t));
  }
  m.draw=x=>turn(x);
  teach(m,i?'这个盒子几条棱的长度不同，转到侧面就能看出宽窄的区别。':'正方体的每个面都是一样大的正方形。转动不会改变边长。',i?'这个盒子的正面和侧面一样大吗？':'正方体只有正面是正方形吗？',i?'不一样大':'六个面都是',i?'一样大':'只有正面是');
  return press(m,'shape','左右拖动方盒，看看转到前面的那些面是不是一样大。',['看正面','转到侧面','再转一面'],turn,slide(155),['按住盒子向右拖。','盯住刚刚的那条竖边。',i?'正面和侧面一宽一窄。':'换了颜色，还一样大。'],[['看正面',0],['转到侧面',1],['翻到背面',2]]);
 }
 if(id==='faces'){
  const x=i?162.5:165,y=i?143.5:141;
  const stamp=v=>solid(i)+box(336,39,233,181,W,D,3,10)+
   g(flat(i,452,130),'',u(v,1))+
   show(move(flat(i,x,y),u(v)*(452-x),u(v)*(130-y)),1-u(v,1))+
   show(g(flat(i,452,130).replace('fill="'+Y+'"','fill="none"').replace('stroke="'+I+'"','pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="'+(1-u(v,1))+'" stroke="'+R+'"')),u(v,1)*6);
  m.draw=stamp;
  teach(m,'纸上只会留下贴住纸的那个面的轮廓，旁边的面不会跟着印出来。','把盒子印在纸上，描的是整个盒子吗？','只描贴住纸的面','要把背面也描上');
  return press(m,'shape','把盒子的黄色面拖到纸上，再点纸面描一圈。',['选中正面','放到纸上','描完一圈'],stamp,slide(279),
   ['按住黄色面，往右拖。','点一下纸上的黄色面，描出它的边。','纸上留下的轮廓就是'+m.a+'。'],[['贴到纸上',1],['沿边描',2]]);
 }
 if(id==='flat'){
  const ns=[4,4,1,3][i],points=[[[119,69],[241,69],[241,191],[119,191]],[[84.5,80.5],[275.5,80.5],[275.5,179.5],[84.5,179.5]],[],[[90,191],[270,191],[180,55]]][i];
  const segment=(a,j)=>{const p=points[j%ns],q=points[(j+1)%ns];return [mix(p[0],q[0],a),mix(p[1],q[1],a)]};
  const render=v=>{
   const z=i===2?[180+77*Math.cos(2*pi*v),130+77*Math.sin(2*pi*v)]:segment(v%1,Math.floor(v)%ns);
   const trace=i===2?arc(180,130,77,0,v*2*pi-.00001,R,6):each(ns,j=>show(line(...points[j],...segment(u(v-j),j),R,6),10*u(v-j)));
   return flat(i)+trace+aim(...z,8)+txt(441,98,i===2?'一直是弯边':'描过几条边？',I,23)+txt(441,151,i===2?(v===1?'一整圈':'沿边走'):Math.floor(v)+' 条',B,33);
  };
  m.draw=x=>render(ns*u(x/2));
  teach(m,'沿边走，遇到转角才换一条边。圆边一直在弯，没有突然拐弯的角。','数完一圈，回到起点还要再数一次这个角吗？','不用','再数一次');
  return kit(m,'shape',i===2?'向右滑动，让红点沿边走一圈，找找有没有角。':'点红点，沿一条边走到下个角。一直走到起点。',ns,ns,render,v=>i===2?ix(100*v)+'%':Math.floor(v)+' 条边',slide(307/ns),()=>i===2?'找找有没有突然转向的地方。':'再点一下，描下一条边。',{done:i===2?'没有角，整圈都是弯的。':'数完一圈，把首尾的同一个角只算一次。'});
 }
 if(id==='pieces'){
  teach(m,'方块要紧挨着拼，不留缝也不叠在一起。每块的上边只算一次。','两块小方块中间空一格，能直接算作拼好了吗？','还留着缝','可以');
  const start=300-44*i;
  function snap(o){const n=cl(Math.floor((o.x0-start)/88),0,i-1);return o.v0+(o.y-o.y0)/((n%2?-1:1)*49)}
  return kit(m,'shape','从左往右，依次把小方块推入浅色框。也可以点下一块。',i,i,m.play.draw,v=>ix(v)+' 块就位',snap,()=> '上方的往下推，下方的往上推。',{done:'整排拼好了，每块贡献一条上边。'});
 }
 if(id==='where'){
  const shifts=[[106,0],[0,77],[-106,0],[0,-77]],names=['右','下','左','上'],[dx,dy]=shifts[i];
  const draw=v=>m.draw(0)+each(4,k=>hit('dir'+k,labelChip(300+(k%2?50:0)+shifts[k][0]*1.9,130+shifts[k][1]*1.39,names[k],v===k+1?G:B,22)))+
    (v>.51?arrow(300,130,300+shifts[ix(v)-1][0]*.73,130+shifts[ix(v)-1][1]*.73,v===i+1?G:R):'');
  const choose=o=>o.tag?.startsWith('dir')?Number(o.tag.slice(3))+1:Math.abs(o.x-300)>Math.abs(o.y-130)?o.x>300?1:3:o.y>130?2:4;
  teach(m,'先找问题里拿来比较的东西，再从它看另一件东西。换个起点，方向就反过来了。','如果反过来问蓝块在红片的哪边，方向会怎样？','相反','一样');
  return kit(m,'shape','从蓝块拖向红片，或点你选的方向。',4,i+1,draw,v=>v<.5?'从蓝块出发':names[ix(v)-1]+'边',choose,()=> '先看看红片是在蓝块的哪一边。',{tap:choose,done:'对了，从蓝块往'+names[i]+'看就能找到红片。'});
 }
 if(id==='view'||id==='stack'){
  const count=id==='view',goal=count?i+1:b+1,names=count?['斜着看','前面','右面','上面']:['斜着看','前面','上面','右面'];
  const render=v=>{
   const side=ix(v),base=m.draw(0),face=count?base:base.replace(/<text[^>]*>[^<]*<\/text>/g,'');
   if(!side)return face+show(txt(457,129,'换个方向看',B,22),1-2*v);
   const t=u(1-2*Math.abs(v-side)),col=[B,R,G][side-1];
   const from=[[[92,99],[240,99],[240,197],[92,197]],[[240,99],[302,54],[302,152],[240,197]],[[92,99],[154,54],[302,54],[240,99]]];
   const plate=()=>{
    const w=[74,44,74][side-1],h=[49,49,31][side-1],q=side===3?[3,0,1,2]:[0,1,2,3];
    return poly(from[side-1].map(([x,y],k)=>[mix(x,458+[-w,w,w,-w][q[k]],t),mix(y,130+[-h,-h,h,h][q[k]],t)]),col,I)+
     (side===1?faceMark(mix(166,458,t),mix(148,130,t)):'');
   };
   const blocks=()=>{
    const vis=[i,i.map(()=>1),[Math.max(...i)]][side-1];
    return each(vis.length,j=>each(vis[j],k=>{
     const index=side===3?i.length-1-[...i].reverse().findIndex(n=>n>k):j,level=side===2?i[index]-1:k;
     return box(mix(52+51*index,452-24*vis.length+48*j,t),mix(157-51*level,154-48*k,t),51-3*t,51-3*t,Y,I);
    }));
   };
   return face+show((count?arrow(325,130,365,130,I):arrow(302,130,332,130))+txt(457,232,'从'+names[side]+'看',B,22),3*t-2)+show(count?plate():blocks(),4*t);
  };
  teach(m,'正对一个方向看，挡在后面的部分就看不见。从上面看同一摞积木，只有顶上那块露出来。','三块积木叠成一摞，从正上方看到几个方格？','1 个','3 个');
  return kit(m,'shape','按下「'+names[goal]+'」，从指定方向看。也可以切换视角比较。',3,goal,render,v=>names[ix(v)],slide(122),v=>v<.5?'先选一个观察位置。':'这一面看完，换到'+names[goal]+'试试。',{buttons:names.slice(1).map((s,k)=>[s,k+1]),done:count?'看到的是'+m.a+'面。':'对着露出来的方格数，不要把挡住的再数一次。'});
 }
}


function measuring(id,m,[a,b,c,d]){
 function dragTo(goal,max,target,draw,label,move,hint,done,init=0,kind='measure',opts={}){
  return kit(m,kind,goal,max,target,draw,label,move,hint,{init,done,...opts});
 }
 if(id==='ruler'){
  const x=fromX(50,50);
  teach(m,'刻度表示位置。小棒从第 '+a+' 厘米开始，要减去左边这段空出来的长度。','刻度 3 到刻度 4，中间有几厘米？','1 厘米','2 厘米');
  return dragTo('把红线从小棒左端拖到右端，观察跨了几个大格。',10,b,
   v=>m.play.draw(+v.toFixed(1))+each(Math.floor(Math.max(v-a,0)),j=>txt(75+50*(a+j),231,j+1,G,21)),v=>'刻度 '+ix(v),
   x,v=>v<a?'红线在小棒左侧。':v<b?'把红线移到小棒右端。':'往左退一点。',
   '小棒右边对着 '+b+'，中间跨了 '+(b-a)+' 个大格。',a,'measure',{tap:x});
 }
 if(id==='millimeter'){
  const max=a*10+b,X=fromX(55,490/max);
  teach(m,'每两个相邻红色长刻度之间都有 10 小格。先算整段，再数最后剩下的小格。','从第一个红色长刻度到下一个，要走多少小格？','10 小格','100 小格');
  return dragTo('沿尺子拖红点，先数一大格里的小格，再一直量到末尾。',max,max,
   v=>m.play.draw(+v.toFixed(1))+aim(55+v*490/max,181,8),v=>ix(v)+' '+d,o=>Math.abs(X({x:o.x0})-o.v0)*490/max<22?o.v0+(o.x-o.x0)*max/490:X(o),
   v=>v<10?'蓝线到刻度 1 时，看看走了几小格。':'还差 '+Math.ceil(max-v)+' 小格。','红色整段和剩下的小格都量到了。',0,'measure',{tap:X,buttons:[['量一大格',10],['量整段',10*a],['量到底',max]]});
 }
 if(id==='length'||id==='kilometer'){
  const ribbon=id==='length',k=ribbon?100:1000,unit=ribbon?'米':'千米',small=ribbon?'厘米':'米',all=a*k+b;
  const X=54,W0=490,D0=W0/(a+b/k),at=v=>X+(v<=a?v:a+(v-a)*b/k)*D0;
  const measure=v=>each(a,j=>box(X+D0*j,91,D0,63,j+.5<=v?A:P,B,2)+txt(X+D0*(j+.5),122,j+.5<=v?k:'1 '+unit,B,21))+
   box(X+a*D0,91,b*D0/k,63,Y,R)+txt(480,58,b+' '+small,R,21)+line(480,74,X+D0*(a+b/k/2),90,R,2)+
   line(X,178,at(v),178,G,6)+aim(at(v),178,9)+txt(300,223,'已经量了 '+ix((at(v)-X)/W0*all)+' '+small,G,23);
  const move=o=>{const t=(o.x-X)/D0;return t<a?t:a+(t-a)*k/b};
  teach(m,'先把每个完整的 '+unit+' 换成 '+k+' '+small+'。最后的黄色一段本来就是'+small+'，直接加上。','黄色这一段还要乘 '+k+' 吗？','不用，单位已相同','还要再乘');
  return dragTo('把红点从左拖到右，给每段换成同一种单位，再接上黄色一段。',a+1,a+1,measure,v=>v>=a+1?'合起来 '+all+' '+small:ix(Math.min(a,v))+' 段整'+unit,move,v=>v<a?'每过一个整段就多 '+k+' '+small+'。':'还剩黄色的一小段。','单位相同，长度才能直接相加。',0,'measure',{tap:move});
 }
 if(id==='copy-segment'){
  const X=fromX(192,41);
  teach(m,'圆规两脚的距离就是要搬过去的长度。移动圆规时，开口不能变。','从左边挪到右边，圆规哪一处要保持不变？','两脚的距离','针尖的位置');
  return dragTo('按住圆规的红色笔尖，拖到 B 点正下方。再看怎样把长度搬到 C 点。',6,b,m.play.draw,v=>'开口 '+ix(v)+' 厘米',X,v=>v<b?'再张开一些，让笔尖对齐右边的虚线。':'收小一点。','针尖对着 A，笔尖对着 B。记住这个开口。',2,'measure',{tap:X});
 }
 if(id==='shortest'){
  const y=fromY(210,-41);
  teach(m,'两条路线向右走得一样远。橙线还得先往上走、再往下走，这两段都是多走的路。','绕路高出直路 2 格，上下合起来多走几格？','4 格','2 格');
  return dragTo('把橙色横线往下拖，看看怎样能让路最短。',4,0,m.play.draw,v=>v===0?'比原来少走 '+2*b+' 米':'现在绕路多走 '+ix(v)*2+' 米',y,
   ()=> '上下两段还没消失。','原来上、下各绕了 '+b+' 米。两条线重合后，这两段都省下了。',b,'measure',{tap:y});
 }
 if(id==='direction'||id==='rotate'){
  const dir=id==='direction',quads=dir?1:a,start=dir?a:0,sign=b;
  const arrowAt=v=>{
   const theta=(start+sign*v)*pi/2,d=dir?68:91,X=300+d*Math.sin(theta),Y0=130-d*Math.cos(theta);
   return (dir?compass(300,130):each(4,j=>angle(90*j,107,300,130,D)))+
    arc(300,130,45,start*pi/2-pi/2,theta-pi/2,G,5)+arrow(300,130,X-15*Math.sin(theta),Y0+15*Math.cos(theta),dir?R:B)+dot(300,130,9,dir?B:R)+aim(X,Y0,7);
  };
  const roundMover=turnBy(300,130,90,sign,3);
  const chooseDirection=o=>{
   const θ=(90-polar(o,300,130))/90-start;
   const wrapped=((sign*θ%4)+4)%4;
   return wrapped>3.5?0:wrapped;
  };
  teach(m,'中心不动，想象自己和箭头一起转。转一个直角换一个方向，转四个直角又回到原处。','转半圈相当于几个直角？','2 个','4 个');
  return dragTo('拖动箭头尖的红点，'+(sign===1?'顺时针':'逆时针')+'转 '+quads+' 个直角。',3,quads,arrowAt,v=>'转过 '+ix(v)*90+'°',roundMover,
   v=>v<quads?'还没转够。':'退回一个方向试试。','指向'+m.a+'方了。旋转中心一直没有动。',0,'shape',{tap:chooseDirection});
 }
 if(id==='route'){
  const X=313-a*73,H=130-b*65;
  const pin=v=>m.draw(0)+line(X+146*a,H,X+146*a,H+b*130,G,3,'6 6')+
   show(arrow(X,H,X+146*a,H+b*130),u(v-1))+aim(X+u(v)*146*a,H+u(v,1)*130*b,9);
  const mover=o=>{
   const p=(o.x-X)*a/146,q=(o.y-H)*b/130;
   return p+q<1?p:1+q;
  };
  teach(m,'走到拐弯处不等于走到了目的地。看整条路线，从最初的校门直望操场。','要说操场在校门的哪边，该站在哪里？','校门','拐弯处');
  return dragTo('按住红点，先往'+(a>0?'东':'西')+'走到转角，再往'+(b>0?'南':'北')+'走到操场。',2,2,pin,v=>['校门','转角','操场'][ix(v)],mover,
   v=>v<1?'沿蓝色线走到另一端。':'接着沿绿色线走。','连起校门和操场，再看左边的方向盘。',0,'shape',{tap:mover});
 }
 if(id==='pair'||id==='mirror-grid'){
  const pair=id==='pair';
  if(pair){
   const route=v=>m.draw(0)+line(165,207,165+Math.min(v,a)*35,207,B,5)+line(165+a*35,207,165+a*35,207-Math.max(0,v-a)*35,G,5)+
     aim(165+Math.min(v,a)*35,207-Math.max(0,v-a)*35,9);
   const move=o=>o.x<165+35*a-16&&o.v0<a?(o.x-165)/35:a+(207-o.y)/35;
   teach(m,'数对里的第一个数是列号，第二个数是行号。交换顺序，位置通常也会跟着变。','写数对时，先写哪一个数？','第几列','第几行');
   return dragTo('从左下角出发，拖动小圆环。先到红点正下方，再往上找红点。',a+b,a+b,route,v=>ix(Math.min(v,a))+' 列 · '+ix(Math.max(v-a,0))+' 行',move,
    v=>v<a?'沿横轴向右，先找列。':'竖直向上，再数行。','记住，列在前，行在后。',0,'measure',{tap:move,buttons:[['先找列',a],['再找行',a+b]]});
  }
  const from=fromX(90,35);
  teach(m,'对应点和原点在对称轴两边，到轴的距离相等。先找到红点的对应点，再逐个补齐。','把点翻到对面，离对称轴的距离会变吗？','一样远','变成两倍');
  return dragTo('把绿点拖到虚线右边，让它和红点离虚线同样远。',12,12-a,
   v=>m.play.draw(v),v=>'第 '+ix(v)+' 列',from,
   v=>v<=6?'先越过中间的虚线。':v<12-a?'离虚线还太近。':'往左退一点。','折痕两边都是 '+(6-a)+' 格。',6,'measure',{tap:from});
 }
 if(id==='bearing'){
  const X=300-a*Math.sin(b*pi/180)*81,H=130+Math.cos(b*pi/180)*81;
  const d=v=>m.draw(v)+aim(mix(X,600-X,u(v)),mix(H,260-H,u(v)),9);
  teach(m,'原路返回，箭头掉头。原来的北换成南，东和西也交换。同一段路的长度和偏角都不变。','原路返回，距离会变吗？','不会','会变成一半');
  return press(m,'measure','把观察点从家拖到学校，再点学校掉头，看看回家时朝哪边。',['从家出发','站到学校','原路返回'],d,o=>o.v0<.8?(o.x-X)/(600-2*X):1+(o.x-600+X)/(2*X-600),
   ['按住家旁边的红点。','已经到学校。点一下学校，把箭头转过来。','方向反了，偏角还是 '+b+'°。'],[['从家看',0],['到学校',1],['掉头',2]]);
 }
}


function shapeBench(id,m,[a,b,c]){
 if(['angle','protractor','draw-angle'].includes(id)){
  const plain=id==='angle',read=id==='protractor',step=!plain&&!read?10:5,
    target=a,H=plain?190:read?212:209,arm=plain?151:182,max=180/step;
  const dialAngle=halfDial(300,H),fromRight=id!=='draw-angle';
  const map=o=>{const a=dialAngle({x:o.x-(o.gripDX||0),y:o.y-(o.gripDY||0)});return (fromRight?a:180-a)/step};
  const at=v=>{
   const rad=(fromRight?v*step:180-v*step)*pi/180;
   const base=plain?arc(300,H,65,-a*pi/180,0,R,4,Y)+angle(a)+angle(0)+line(300,H,300,34,G,3,'5 5')+box(300,H-25,25,25,N,G,2)+angle(v*step,arm,300,H,R)+dot(300,H,6,I):m.play.draw(v);
   return base+aim(300+arm*Math.cos(rad),H-arm*Math.sin(rad),7);
  };
  if(plain)teach(m,'两条边张开的大小决定角的大小。把一条边画得更长，角不会变大。','只把角的一条边延长，角会变大吗？','不会','会');
  else teach(m,'先对准圆心和一边，再从这条边所在的一端开始数。用反了起点，40° 会读成 140°。','从左边出发，但左端印的是 180°，向上走 10° 后刻度是多少？','170°','10°');
  return kit(m,'measure',plain?'拖红点，让红线对准另一条蓝边，再和绿色虚线比一比。':read?'沿量角器的弧线拖红点，从右边的 0° 转到绿线。每一小格是 5°。':'从左端的 180° 向上拖红点，张开 '+a+'°。看看角变大时，刻度读数怎样变。',max,target/step,at,v=>(plain?'红线已转 ':read?'读数 ':'张开 ')+ix(v)*step+'°',map,
   v=>v*step<target?'开口还小，沿弧线继续转。':'张得太大，往回收。',{init:0,begin:grabDial(300,H,arm,v=>-(fromRight?v*step:180-v*step)*pi/180),tap:map,done:plain?(a===90?'红线和绿线重合了。':a<90?'还没有转到直角那里。':'超过了直角，还没有到平角。'):read?'从右端数到了 '+a/step+' 格。':'角张开了 '+a+'°，盘面从 180° 减到 '+(180-a)+'°。填的是盘面读数。'});
 }
 if(id==='straight'){
  const d=a-b,r=a===360?100:154,y=a===360?130:188;
  const draw=v=>m.draw(v<d? v/d:1)+aim(300+r*Math.cos((v+b)*pi/180),y-r*Math.sin((v+b)*pi/180),8);
  const turn=turnBy(300,y,1,-1,d);
  const selectArc=o=>{
   const p=a===360?polar(o,300,y):halfDial(300,y)(o);
   return a===360&&p<2.5?d:p-b;
  };
  teach(m,'先看角的两条外边。方向相反补成半圈，绕一整圈才是 360°。','一个平角可以拼成几个直角？','两个','四个');
  return kit(m,'measure','从黄色角的边开始，逆时针拖动红点，把剩下的蓝色区域都涂绿。',d,d,draw,v=>'已补 '+ix(v)+'°',turn,
   ()=> '顺着蓝色区域继续转。',{step:5,begin:grabDial(300,y,r,v=>-(v+b)*pi/180),tap:selectArc,done:'两块合起来刚好是 '+a+'°。',buttons:[['先补一段',5*ix(d/10)],['刚好补满',d]]});
 }
 if(id==='lines'){
  const ends=[2,1,0][a],names=['线段','射线','直线'];
  const draw=v=>line(152,135,448,135,B,5)+(a===2?arrow(152,135,152-102*v,135,B):dot(152,135,8,R))+
   (a?arrow(448,135,448+102*v,135,B):dot(448,135,8,R))+
   dot(152,135,26,'transparent')+dot(448,135,26,'transparent')+show(txt(300,72,'留下 '+ends+' 个端点',I),v)+show(txt(300,199,a?'箭头方向还能继续延伸':'两头都固定住了',G,22),v);
  teach(m,'纸画到边就停了，箭头却表示还可以一直往外延长。只有两端都固定，长度才定下来。','带箭头的那一头算端点吗？','不算','算一个');
  return kit(m,'shape','按住线的一头向外拉，试试哪些端点能延伸。',1,1,draw,v=>v>.91?names[a]:'试着拉一拉',o=>Math.abs(o.x-o.x0)/100,()=> '拖动或点一下线的端点。',{done:'它有 '+ends+' 个固定端点。',buttons:[['拉开试试',1]]});
 }
 if(id==='parallel'){
  const draw=v=>{
   if(!a)return m.draw(0)+line(150+300*v,90,150+300*v,168,G,5)+box(150+300*v,90,17,17,N,G)+box(150+300*v,151,17,17,N,G)+aim(150+300*v,129,8);
   return m.draw(1)+move(poly([[300,132],[300,49],[413,132]],'#ffdf6c',I)+box(300,111,21,21,N,I),120*(1-v),0)+
   line(300,132,300+(a===1?0:132),44,R,4);
  };
  const map=a?o=>(420-o.x)/120:fromX(150,300);
  teach(m,'垂直的两条线一定相交，但相交处必须有直角才叫垂直。平行的两条直线则始终不会相交。','两条直线交在一起就一定互相垂直吗？','还要看是不是直角','一定垂直');
  return kit(m,'shape',a?'把三角尺向左推，让直角顶点和两条线的交点重合。':'把绿色尺子沿两条线向右推，看看间隔有没有变化。',1,1,draw,v=>v>.95?m.a:'对齐再判断',map,
   ()=>a?'直角顶点是带小方框的角。':'看看尺子两头是不是一直碰着两条线。',{done:['两条直线间的垂直距离始终相等。','两条线刚好沿着直角两边。','斜线没有和直角的竖边重合。'][a]});
 }
 if(id==='triangle-sum'){
  const draw=v=>m.draw(v/2)+show(rim(449,182,12,12,R,3,'4 4'),1-u(v-.8));
  teach(m,'底边的两个角摆在两头，顶角正好填满中间。三个角拼在一起是一条直线上的平角。','把三角形画得更大，内角和会变吗？','一直是 180°','跟着变大');
  return kit(m,'shape','把三块彩色的角向右推，顶点都对到红色圆圈上。',2,2,draw,v=>v>1.98?'拼成平角':'拼三个角',slide(136),()=> '三个顶点要落在同一个点上。',{done:'三块没有空隙，合起来正好是半圈。'});
 }
 if(id==='triangle-sides'){
  const ok=a+b>c;
  teach(m,'两根短棒加起来刚好和长棒一样长，只能摊成一条线。要围出里面的空地，还得再长一点。','短棒合起来和底边一样长，能围出三角形吗？','不能，只能摊平','能');
  return press(m,'shape','向下压两根彩色短棒，再点一下试着把它们的尖端碰到一起。',['试摆','摊平比较',ok?'围起来了':'没围起来'],m.draw,
    o=>o.v0<1?o.v0+(o.y-o.y0)/102:o.v0+(o.y0-o.y)/97,
    ['先压平，对比两根短棒合起来有多长。',ok?'两根短棒有重叠，再抬起来试试。':'没有多余长度，再试试能不能围。',ok?'尖端刚好碰到，里面留出了空间。':'两根短棒没有余量围出空地。'],[['先摊平',1],['试着合拢',2]]);
 }
 if(id==='triangles'){
  let t=a*pi/180,h=135,len=h/Math.tan(t)+h/Math.tan(b*pi/180),X=292-len/2,K=X+h/Math.tan(t);
  const pts=[[X,200],[X+len,200],[K,65]],vals=[a,b,180-a-b];
  const choose=o=>pts.map(([x,y],i)=>[Math.hypot(x-o.x,y-o.y),i+1]).sort((u,v)=>u[0]-v[0])[0][1];
  const draw=v=>m.draw(0)+pts.map(([x,y],j)=>hit('corner'+j,rim(x,y,12,12,Math.abs(v-(j+1))<.5?R:G,4)+dot(x,y,24,'transparent'))).join('');
  teach(m,'只看一个锐角还不能定类别，直角三角形也有两个锐角。找到最大的角再和直角比。','有一个锐角，就能确定是锐角三角形吗？','要看最大的角','可以确定');
  return activity(m,'shape','点出最大的那个角。若三个角一样大，任选一个。',3,draw,v=>v>.5?vals[ix(v)-1]+'°':'找最大角',
   v=>v<.5?'比较三个角的度数。':vals[ix(v)-1]===a?'它'+(a===90?'就是直角':a<90?'比直角小':'比直角大')+'。':'还有比它大的角。',v=>v>=.5&&vals[ix(v)-1]===a,choose,{tap:choose});
 }
 if(id==='tri-by-side'){
  teach(m,'判断两边是否相等要看长度。三条边一样长时，叫等边三角形，它也是一种等腰三角形。','三条边都相等，还能找到两条相等的边吗？','当然能','不能');
  const cols=['#bbbfe2',B,G,R];
  const draw=v=>m.draw(v)+show(box(407,24,164,118,W,D,2,10)+[a,b,c].map((n,j)=>line(429,49+35*j,429+121*n/c,49+35*j,cols[1+[a,b,c].indexOf(n)],7)).join(''),v);
  return press(m,'shape','把三条边往右拉出来，左端对齐，看哪几条一样长。',['看边长','对齐比较','标记相等的边'],draw,slide(100),['从图形往右拉。','右端齐不齐？','相同的短线记号代表相同的长度。']);
 }
 if(id==='move-type'){
  const map=a?o=>cl((Math.atan2(o.y-130,o.x-289)*180/pi*b)/45,0,2):slide(156*b);
  teach(m,'平移时，图形上各点移动的方向和距离都一样。旋转时，图形绕一个固定的点转。','推门时把手沿弧线走，门轴不动，门在做什么？','旋转','平移');
  return press(m,'shape',a?'拖蓝点，绕红色固定点'+(b>0?'顺':'逆')+'时针转。':'按住红点往'+(b>0?'右':'左')+'推到底，看它有没有转向。',['起点','留意红点',m.a],m.draw,map,[a?'看蓝点怎么走，红点动不动。':'记下红点开始的位置。','再动一动，看看朝向变了没有。',a?'蓝点在转，中心的红点不动。':'红点沿直线走，物体的朝向没变。']);
 }
 if(id==='mirror'){
  teach(m,'有一部分折过去能盖住还不够。每条边、每个角都要刚好贴在一起，折痕才是对称轴。','折过去有个小角露在外面，算完全重合吗？','不算','算');
  return press(m,'shape','按住黄色半边往右翻，看看有没有角露在外面。',['折之前','立起来','贴在一起'],m.draw,slide(132),
   ['虚线是折痕。','再往右推过去。',a%2?'边没有全部对上，这条折痕不是对称轴。':'两半边完全重合，这条线是对称轴。']);
 }
 if(id==='shift'){
  const map=o=>(o.x-66)/39;
  teach(m,'数同一个顶点从原处到新位置走了几格。中间的空白不包括图形自身占的格子，不能只数空白。','移动前的那个点算第一格吗？','走到下一条线才是一格','起点也算一格');
  return kit(m,'measure','按住左上角红点向右拖，与右边的红点重合。',10,a+b,m.play.draw,v=>'向'+(v>=a?'右':'左')+' '+ix(Math.abs(v-a))+' 格',map,
   v=>v<a+b?'留意两个红点之间还差几格。':'移过头了，往左退。',{init:a,tap:map,done:'每个顶点都向右走了 '+b+' 格。'});
 }
 if(id==='axes'){
  const z=m.a,theta=[[0,90,45,135],[0,90],[90,30,150]][a];
  const points=[[[216,46],[384,46],[384,214],[216,214]],[[163,67],[437,67],[437,193],[163,193]],
    [[300,26],[300+52*Math.sqrt(3),182],[300-52*Math.sqrt(3),182]]][a];
  const fold=v=>{
   const t=v%1;
   if(t<.001)return m.draw(2*ix(v)/z);
   const α=theta[Math.floor(v)]*pi/180,nx=-Math.sin(α),ny=Math.cos(α);
   const dist=([x,y])=>(x-300)*nx+(y-130)*ny;
   // Split the paper at the crease. Orthographic projection shortens the
   // perpendicular distance by cos(angle), leaving the crease itself fixed.
   const half=side=>points.flatMap((p,j)=>{
    const next=points[(j+1)%points.length],x=dist(p)*side,y=dist(next)*side;
    const ps=x>=-.0001?[p]:[];
    if(x*y<-.0001)ps.push([mix(p[0],next[0],x/(x-y)),mix(p[1],next[1],x/(x-y))]);
    return ps;
   });
   const folded=half(1).map(p=>{const d=dist(p)*(Math.cos(2*pi*t)-1);return [p[0]+d*nx,p[1]+d*ny]});
   return show(m.draw(0),.24)+poly(half(-1),A,G)+show(poly(folded,Y,R),.87)+line(300-118*ny,130+118*nx,300+118*ny,130-118*nx,I,3,'6 5');
  };
  teach(m,'折痕沿直线延伸，反过来折还算同一条。长宽不等的长方形，沿对角线折没法完全重合。','同一条折痕，正折和反折要算两条吗？','只算一条','算两条');
  return kit(m,'shape','点一下图形，试一条折痕。找出所有能让两半重合的直线。',z,z,fold,v=>ix(v)+' 条折痕',slide(312/z),()=> '沿新的方向再折一次。',{done:'换方向也不能重复数同一条折痕。'});
 }
 if(id==='quads'){
  teach(m,'看的是两组对边。只找到一组平行边时，还不能马上认作梯形，先查另一组。','平行四边形为什么不归到梯形里？','它有两组平行的对边','它的边都一样长');
  return press(m,'shape','沿着两条蓝边向外拉，再把左右两条边也延长，逐组判断。',['看上下','查第一组','查第二组'],m.draw,
   o=>o.v0+(Math.abs(o.x-300)-Math.abs(o.x0-300))/84,
   ['先拉开两条蓝色边。','再点一次，对照左右两边。',['两组对边都平行。','只有上下两边互相平行。','两组对边都不平行。'][a]], [['延长上下边',1],['再查左右边',2]]);
 }
}


function ground(id,m,[a,b,c,h]){
 if(id==='perimeter'){
  const d=151/b,p=2*(a+b),l=300-a*d/2;
  const pt=v=>v<=a?[l+d*v,53]:v<=a+b?[600-l,53+d*(v-a)]:v<=2*a+b?[600-l-d*(v-a-b),204]:[l,204-d*(v-2*a-b)];
  const follow=o=>{
    let x=cl((o.x-l)/d,0,a),y=cl((o.y-53)/d,0,b);
    let sides=[[y,x],[a-x,a+y],[b-y,2*a+b-x],[x,p-y]];
    let v=sides.sort((s,t)=>s[0]-t[0])[0][1];return v<.6&&(o.v??o.v0)>p*.65?p:v>p-.6&&(o.v??o.v0)<p*.35?0:v;
  };
  teach(m,'半圈只有一条长和一条宽。围栏要回到起点，另一半还需要一条长和一条宽。','沿长方形走过一条长、一条宽，走完了吗？','只走了一半','已经一整圈');
  return kit(m,'measure','从左上角开始，顺时针拖红点，围着外边走一整圈。',p,p,v=>m.play.draw(v)+aim(...pt(v),8),
   v=>'走过 '+ix(v)+' 厘米',follow,v=>v<p/2?'先沿上边向右，再往下。':'沿下边回到左侧，最后向上走。',{tap:follow,buttons:[['走一条边',a],['走半圈',a+b],['回到起点',p]],done:'一圈走完，四条边一条也没少。'});
 }
 if(id==='notch'){
  const d=155/b,r=300+a*d/2,v=c*d;
  const draw=t=>m.draw(t)+show(aim(r-v+t*v,53+v*(1-t),7),1-u(t));
  teach(m,'剪掉的是角上的小正方形，少了外面两条边，却又添了里面同样长的两条边。换成在边中间挖洞就不一样了。','从长方形剪掉一个小正方形角，周长会像面积一样减小吗？','周长没变','周长也变小');
  return press(m,'measure','把缺口处的红点向右上方拖，把两条内边推到原来的外框。',['找缺口','推回原位','绕一圈'],draw,
   o=>o.v0+((o.x-o.x0)+(o.y0-o.y))/(2*v),['红色两段就是新出现的边。','再点一下，看补回后的外框。','长度相同，没有多出围栏。'],[['推回原位',1],['绕一圈',2]]);
 }
 if(id==='area'){
  const d=157/b,l=300-a*d/2;
  const cover=o=>{const col=cl(1+(o.x-l-d*.5)/d,0,a),row=cl(Math.floor((o.y-53)/d),0,b-1);return col+row*a};
  teach(m,'一个小方格的边长 1 厘米，面积是 1 平方厘米。每行的格数一样多，乘法能一次数完所有的行。','量桌面能铺多少小方格，量的是哪一种？','面积','周长');
  return kit(m,'measure','点一个格子，铺到那一格。先铺满第一行，再铺到右下角。',a*b,a*b,
   v=>m.play.draw(v)+show(txt(300,236,'铺满 '+Math.floor(v/a)+' 行',G,22),u(v)),v=>ix(v)+' 格',cover,
   v=>v<a?'一行有 '+a+' 个位置。':'每一行都能铺 '+a+' 格。',{tap:cover,buttons:[['铺一行',a],['铺满',a*b]],done:'共 '+b+' 行，每行 '+a+' 格。'});
 }
 if(id==='area-unit'||id==='hectare'){
  const land=id==='hectare',size=land&&!b?100:1,hi=land?(b?'平方千米':'公顷'):b,lo=land?(b?'公顷':'平方米'):c;
  const fill=v=>box(92,34,190,190,W,D)+box(92,34,190,19*v,A,N)+
    grid(92,34,10,10,19,B)+line(92,34+19*v,282,34+19*v,R,4)+aim(282,34+19*v,8)+txt(187,241,'1 '+hi,I,21)+
    txt(446,72,'每格 '+size+' '+lo,B,22)+txt(446,128,'铺好 '+ix(v)*10+' 格',G,23)+txt(446,176,ix(v)*10*size+' '+lo,I,24);
  const y=fromY(34,19);
  teach(m,land?'先看格子代表的地有多大。每一小格代表 '+size+' '+lo+'，每一行有十格，一共十行。':'一条边分成十份，另一条边也分成十份。每行十个小格，一共十行，所以一共是一百格。','边长都变成原来的 10 倍，面积会变成多少倍？','100 倍','10 倍');
  return kit(m,'measure','沿方格把红点往下拖。先铺一行，再铺满 1 '+hi+'。',10,10,fill,v=>'已铺 '+ix(v)+' 行',y,()=> '看右边一行增加多少'+lo+'。',{tap:y,buttons:[['铺一行',1],['铺十行',10]],done:'这张图是 1 '+hi+'，等于 '+100*size+' '+lo+'。题中有 '+a+' 份，共 '+a*100*size+' '+lo+'。'});
 }
 if(id==='parallelogram'){
  const d=148/b;
  teach(m,'切下的小三角形没有丢掉。拼成的长方形和原图一样大，它的宽正好是原图的高。','长方形的宽对应原图中的哪条线？','垂直于底的高','斜着的边');
  return kit(m,'measure','把黄色三角形向右平移，让它嵌进右边的空位。',a,a,v=>m.play.draw(v)+show(m.draw(2),u(v-a+1)),v=>'右移 '+ix(v)+' 厘米',slide(d),()=> '右边补齐以后，外框应该是长方形。',{done:'底没有变，高没有变，面积也没有变。',buttons:[['先移一段',ix(a/2)],['拼成长方形',a]]});
 }
 if(id==='tri-area'||id==='trap-area'){
  const tri=id==='tri-area',name=tri?'三角形':'梯形';
  const twist=turnBy(300,tri?131:130,30,1,6);
  const angle=v=>pi*.85+v*pi/6
  const scene=v=>m.play.draw(v)+(tri?aim(300+96*Math.cos(angle(v)),131+96*Math.sin(angle(v)),8):'')
  teach(m,tri?'拼好以后，平行四边形的面积算进了两个完全一样的三角形。只求一块，记得分成两份。':'两个梯形拼成平行四边形，上底和下底首尾相接，高不变。求一个梯形只取总面积的一半。','拼成的平行四边形是原来一个'+name+'面积的几倍？','2 倍','1 倍');
  return kit(m,'measure',(tri?'抓红点，':'')+'绕深色转轴顺时针拖动黄色'+name+'，转半圈，和蓝色的拼成平行四边形。',6,6,scene,v=>ix(v)*30+'°',twist,
   v=>v<3?'两块还叠在一起。沿顺时针方向转。':'还差一点，把斜边拼在一起。',{begin:tri?grabDial(300,131,96,angle):undefined,buttons:[['转 90°',3],['转 180°',6]],done:'拼成两块的面积，求一块要除以 2。'});
 }
 if(id==='compound'){
  const d=147/b,X=69,L=X+(a-c)*d;
  const draw=v=>poly([[X,57],[L,57],[L,57+h*d],[X+a*d,57+h*d],[X+a*d,204],[X,204]])+txt(X+d*a/2,231,a)+txt(X-27,130,b)+
   move(box(0,0,c*d,h*d,Y,R)+txt(c*d/2,h*d/2,c+'×'+h,I,21),mix(416,L,v),57);
  teach(m,'黄色是补出来的那块。先算完整的纸，最后还要把不属于蓝色的面积减掉。','求剩余面积，补上的黄色块最后怎么办？','减掉','再加一次');
  return kit(m,'measure','把右边缺失的黄色纸片向左拖，刚好补回长方形。',1,1,draw,
   v=>v>.97?'拼好':'找缺块',slide(L-416),()=> '把黄色块的边和缺口的边对齐。',{done:'整张纸包含这块黄色纸，蓝色面积应把它减掉。'});
 }
 if(id==='scale'){
  const newWidth=b*c/h,y=fromY(204,-27);
  teach(m,'放大和缩小时，长和宽要同时按相同比例改变。只改一条边，图形就会变窄或变胖。','把一个正方形按 2∶1 放大，哪两条边要变长？','长和宽都变成两倍','只有长变成两倍');
  return kit(m,'measure','拖动右图右上角的红点，让长和宽一起按 '+c+'∶'+h+' 改变。',m.play.max,newWidth,
    v=>m.play.draw(v)+aim(321+27*a*v/b,204-27*v,8),v=>'宽 '+ix(v)+' 格',y,
    v=>v<newWidth?'还可以再放大一些。':'再缩小一些。',{init:b,tap:y,done:'长和宽都和原图保持 '+c+'∶'+h+' 的比例。'});
 }
 if(id==='estimate'){
  const count=m.play.max;
  teach(m,'沿着边缘数，不满一格的按半格估算。它们有大有小，所以算出来的是近似面积。','把每个边缘小块都算成半格，得到什么？','大约的面积','一定准确的面积');
  return kit(m,'measure','把橙框里的零头拖到右边。每块当半格，看看能凑出几格。',count,count,
   m.play.draw,v=>'零头凑成 '+Math.floor(v/2)+' 整格'+(ix(v)%2?'＋半格':''),slide(365/count),v=>ix(v)%2?'再移一块来，凑成一格。':'继续给零头配对。',{done:'边缘估出 '+count/2+' 格，再加完整的格子。',buttons:[['移两块',2],['全部配对',count]]});
 }
}


function solidsBench(id,m,[a,b,c,h]){
 if(id==='edge'){
  const d=Math.min(180/a,116/c),x=68,y=194,w=a*d,k=.77*b*d,s=k*.62,z=c*d;
  const render=v=>{
   let p=[[],[],[]];
   for(let j=0;j<2;j++)for(let l=0;l<2;l++){
    p[0].push([x+j*k,y-l*z-j*s,x+w+j*k,y-l*z-j*s]);
    p[1].push([x+l*w,y-j*z,x+l*w+k,y-j*z-s]);
    p[2].push([x+l*w+j*k,y-j*s,x+l*w+j*k,y-j*s-z]);
   }
   return p.map((r,i)=>{
    const color=[B,G,R][i],t=u(v-i);
    return r.map(([x,y,X,H],j)=>line(x,y,X,H,D,2,'4 5')+line(mix(x,421,t),mix(y,34+78*i+11*j,t),mix(X,421+[a,b,c][i]*16,t),mix(H,34+78*i+11*j,t),color,4.5)).join('')+
     show(txt(373,52+i*78,['长','宽','高'][i],color,23),6*t-5);
   }).join('')+txt(174,232,'把棱分成三组',I,22);
  };
  teach(m,'一个角上能碰到长、宽、高各一条。把所有平行的棱归到一起，三个方向各有四条。','每个方向的棱有几条？','4 条','3 条');
  return press(m,'shape','把三种颜色的棱向右拉出来分组。每种颜色有几根？',['看框架','取出长','再取宽','最后取高'],render,slide(109),
   ['先把蓝色的长边移出来。','长有四条，再看绿色。','还剩橙色的高。','一共三组，每组四条。'],[['分出长',1],['再分宽',2],['看全部',3]]);
 }
 if(id==='surface'){
  const d=Math.min(410/(2*(a+b)),180/(2*b+c)),X=300-(a+b)*d,T=127-c*d/2;
  const panels=[
   [X,T-b*d,a*d,b*d,1],[X,T+c*d,a*d,b*d,1],[X,T,a*d,c*d,2],[X+(a+b)*d,T,a*d,c*d,2],[X+a*d,T,b*d,c*d,3],[X+(2*a+b)*d,T,b*d,c*d,3]];
  const render=v=>panels.map(([x,y,w,h,k])=>hit('face'+k,box(x,y,w,h,W,D,2)+show(box(x,y,w,h,[W,A,P,Y][k],[N,G,B,R][k])+
   txt(x+w/2,y+h/2,[0,a*b,a*c,b*c][k],I,21),u(v+1-k)))).join('')+
   txt(300,240,['点一个面，找它的伙伴','上下两面','再加前后两面','最后加左右两面'][ix(v)],I,21);
  teach(m,'每个面都和正对面的形状、大小相同。把正对着的面放在一组，六个面就变成三对。','一组长乘宽，表示几个面的面积？','一个面','两个面');
  return kit(m,'shape','点展开图的面，按颜色找出三对一样大的面。',3,3,render,v=>ix(v)+' 对面',slide(105),v=>v<1?'先试试上下两块。':'再点一块空白的面。',{
   tap:o=>o.tag?.startsWith('face')?Number(o.tag.slice(4)):ix(o.v0)+1,buttons:[['上下',1],['加前后',2],['加左右',3]],done:'每种颜色两块，六个面都找齐了。'});
 }
 if(id==='volume'){
  const d=Math.min(292/(a+b*.62),187/(c+b*.39)),y=123+(c*d+b*d*.62*.62)/2,dx=.62*b*d,x=300-(a*d+dx)/2;
  const draw=v=>poly([[x,y],[x+a*d,y],[x+a*d+dx,y-.62*dx],[x+dx,y-.62*dx]],P,D,1.5)+
   each(a+1,i=>line(x+i*d,y,x+i*d+dx,y-.62*dx,D,2))+each(b+1,j=>line(x+j*d*.62,y-j*d*.62*.62,x+j*d*.62+a*d,y-j*d*.62*.62,D,2))+
   m.play.draw(v).replace(/<text x="529"[^>]*>[^<]*<\/text>/g,'')+
   line(491,y,491,y-c*d,D,3)+each(c+1,j=>line(483,y-j*d,501,y-j*d,D,2)+txt(528,y-j*d,j,I,20))+aim(491,y-v*d,7);
  const map=fromY(y,-d);
  teach(m,'上面能看到一层。被盖住的每一层也有同样多的小方块，总数是每层个数乘层数。','从正上方数完所有方格，刚才数的是哪一部分？','一层','全部');
  return kit(m,'measure','把右边红点往上推，按每层高 1 厘米，把方块叠到 '+c+' 层。',c,c,draw,v=>ix(v)+' 层，'+ix(v)*a*b+' 块',map,
   v=>v<1?'先铺满一层。':'往上加一层，增加 '+a*b+' 块。',{tap:map,buttons:[['一层',1],['两层',2],['叠满',c]].filter((e,i)=>i!==1||c>2),done:'底下一层层都算进去了。'});
 }
 if(id==='cube'){
  const dim=b?'层':'面',goal=b?a:6;
  const gridD=128/a,draw=v=>m.draw(1)+
   (b?each(a,j=>show(cub(370,196-(j+1)*gridD,128,gridD,37),u(v-j))):
    each(6,j=>show(box(341+j%3*74,52+Math.floor(j/3)*74,67,67,Y,I)+txt(374+j%3*74,85+Math.floor(j/3)*74,a*a,I,21),u(v-j))))+
   txt(447,238,ix(v)+' '+dim,B,22);
  teach(m,b?'体积看里边装了几层。每个方向都长 '+a+' 厘米，所以每层有 '+a*a+' 块，共 '+a+' 层。':'表面积看外面贴了几张纸。无论多大，一个正方体都有六个面。',b?'把正方体装满，数的是小方块还是纸片？':'给正方体包外皮，要包几个面？',b?'小方块':'六个面',b?'纸片':'四个面');
  return kit(m,'shape',b?'从底下往上拖，叠出和左边一样高的正方体。':'点正方体，每次取一张正方形纸。要几张才能包上六个面？',
   goal,goal,draw,v=>ix(v)+' '+dim,b?slide(-128/a,'y'):slide(47),
   ()=>b?'每层高 1 厘米。':'别漏掉看不见的面。',{done:b?'每一层都有 '+a*a+' 块。':'六个面都一样大。'});
 }
 if(id==='capacity'){
  const hi=b?'升':'立方分米',lo=b?'毫升':'立方厘米';
  const draw=v=>m.draw(1).replace(/<text x="441"[^>]*>[^<]*<\/text>/g,'')+
   show(box(67,220-14.5*v,145,14.5*v,G,N)+poly([[212,220],[267,185.9],[267,185.9-14.5*v],[212,220-14.5*v]],G,N),.46)+aim(211,220-14.5*v,8)+txt(432,80,'每层 100 '+lo,I,23)+
   txt(432,140,ix(v)*100+' '+lo,G,b?30:26)+txt(432,195,'10 层装满',I,22);
  const move=o=>Math.abs(220-o.v0*14.5-o.y0)<22?o.v0+(o.y0-o.y)/14.5:(220-o.y)/14.5;
  teach(m,'边长一分米的正方体水箱，一层能装 100 个一立方厘米的小水块。十层合起来是 1000 毫升，也就是 1 升。','1 毫升水占多大的空间？','1 立方厘米','1 立方分米');
  return kit(m,'measure','把红点往上提，给 1 '+hi+'的小水箱加水。每层有 100 '+lo+'。',10,10,draw,v=>'水深 '+ix(v)+' 厘米',move,
   ()=> '留意右边的水量，每层增加 100 '+lo+'。',{tap:move,done:'1 '+hi+' 是 1000 '+lo+'。题里有 '+a+' '+hi+'，就是 '+a*1000+' '+lo+'。'});
 }
 if(id==='tank'){
  // The upper lip and stone move independently. The water starts rising only at contact.
  const draw=v=>{
   const lo=215-22*c,hi=215-22*h,V=u(v),low=V*120+92,depth=low-lo;
   const amount=u(depth/(78-(lo-hi))),level=mix(lo,hi,amount);
   const rock=move(poly([[217,195],[253,141],[294,134],[342,172],[326,212],[244,212]],'#979abc',I),0,-120*(1-V));
   return line(120,35,120,215,I)+line(458,35,458,215,I)+line(120,215,458,215,I)+
    box(122,level,334,215-level,A,N)+hit('rock',rock)+show(box(122,level,334,215-level,'#26a298',N),.26)+
    line(120,lo,458,lo,B,3,'5 5')+line(122,level,458,level,G,4)+txt(64,lo,c+' cm',B,22)+
    show(txt(520,level,h+' cm',G,22),u(7*amount-6))+
    show(box(123,hi,332,lo-hi,Y,N)+txt(290,(lo+hi)/2,'升高 '+(h-c)+' 厘米',I,22),u(v,1))+
    txt(289,239,'底面 '+a+' × '+b,I,22);
  };
  m.steps=[['看原水位 '+c+' 厘米','水面和蓝色虚线一样高。'],['水位升到 '+h+' 厘米','石头完全没入水中，水面到了绿色的线。'],...m.steps];
  m.draw=x=>draw(Math.min(x,2));
  teach(m,'放石头前水箱里已经有水。石头占的空间，只等于水面新升高的那一层。','应该把哪一段高度拿来乘底面积？','前后水深的差','最后的水深');
  return press(m,'measure','把石头向下拖到水里，再点一下看水面升高了多少。',['原水位','完全浸没','标出差值'],draw,slide(120,'y'),
   ['观察蓝色虚线。','水面到绿线了，点一下标出新增加的那一层。','黄色部分就是石头排开的水。'],[['放入石头',1],['标出水位差',2]]);
 }
 if(id==='net'){
  teach(m,'横排的四个面折成一圈，隔一个面才正对。连着的两个面共用一条棱，不会成为相对面。','平面展开图里共用一条边的两面，折起来会怎样？','仍是邻面','正好相对');
  return kit(m,'shape','把纸片向上推，先折成盒子。再点「摊开找对面」看哪一面和黄色面相对。',2,2,m.draw,
   v=>v<.5?'展开图':v<1.5?'合成正方体':'找到对面',o=>o.v0<1?o.v0+(o.y0-o.y)/124:o.v0+(o.y-o.y0)/124,
   v=>v<1?'盯住黄色面，观察和它相连的四个面。':'往下拉，把盒子摊开。',{buttons:[['合起来',1],['摊开找对面',2]],done:'绿色面就是黄色面的对面。'});
 }
}


function circles(id,m,[r,k]){
 if(id==='radius'){
  const v=k?0:2,target=k?2:1;
  const trace=n=>dot(300,130,104,P,B)+dot(300,130,5,I)+line(300,130,300+104*u(n),130,R,6)+line(300,130,300-104*u(n,1),130,G,6)+
   show(txt(352,165,r,R),u(n)*2)+show(txt(248,165,r,G),u(n,1)*2)+txt(300,94,'圆心',I,23)+
   aim(300+104*(n<1?n:1-n),130,7);
  teach(m,'直径的两端都在圆上，而且要经过圆心。圆心正好把它分成相等的两条半径。','连接圆上两点，只要画得够长就一定是直径吗？','还必须经过圆心','是的');
  return kit(m,'measure',k?'先从圆心向右拉到圆边。再从圆心向左拉，补齐另一条半径。':'从绿色左端向右拖回圆心，把整条直径分出一条半径。',2,target,
   trace,n=>['找圆心','一条半径','两条半径'][ix(n)],o=>o.v0<1?(o.x-300)/104:1+(300-o.x)/104,
   ()=>k?'从圆心量到圆边，左右各一次。':'绿色这半段收回到圆心。',{init:v,buttons:[['一条半径',1],['连成直径',2]],tap:o=>k?ix(o.v0)+1:1,done:k?'两条半径拼成一条直径。':'直径的一半就是半径。'});
 }
 if(id==='circumference'){
  const d=pi*126;
  teach(m,'车轮不打滑时，轮子的每一小段边都在路上滚过一次。红点再次落到地上的距离就是一圈的长度。','滚过一整圈，车轮向前走多远？','一个圆的周长','一个圆的直径');
  return kit(m,'measure','按住车轮向右滚。红点离开地面，再次碰到地面时停下。',12,12,m.play.draw,
   v=>v>=11.99?'正好一圈':'转过 '+ix(v)*30+'°',slide(d/12),
   v=>v<6?'红点正在爬到轮子的上方。':'红点往下走了，等它接触地面。',{buttons:[['半圈',6],['一整圈',12]],done:'地面上的红线就是轮子一圈的长度。'});
 }
 if(id==='circle-area'){
  const draw=v=>{
   if(v<=4)return m.draw(v/4);
   return m.draw(1+(v-4)/8);
  };
  teach(m,'交错排列后，上边用了半圈，下边用了另外半圈。分得越细，弯边看起来越直，拼出的宽越接近半径。','拼成的长方形，一条长边大约用几圈？','半圈','一整圈');
  return kit(m,'shape','拖圆片到右边，把小扇形交错排好。继续拖，比较粗分和细分后的上下两条边。',12,12,
   draw,v=>v<4?'交错摆放':'切成 '+(16+2*ix((v-4)*2))+' 份',slide(33),
   v=>v<4?'把小扇形的尖交替朝上和朝下。':'每一份更窄了，上下的弯边还明显吗？',{buttons:[['排成一行',4],['切得更细',12]],done:'长接近半个圆周，宽接近半径，圆片没有丢。'});
 }
 if(id==='annulus'){
  const R0=102*k/r;
  const draw=v=>dot(220,130,102,Y,B)+dot(220,130,R0,W,G)+
   hit('plug',move(dot(220,130,R0,A,G)+line(220,130,220+R0,130,G,4)+dot(220,130,5,I),222*v))+
   txt(446,31,'外半径 '+r,B,23)+txt(446,231,'内半径 '+k,G,23)+
   show(txt(446,110,'拿走这块',I,20),R0>=55?u(4*v-3):0);
  teach(m,'拿走的是一个完整的小圆。要用大圆面积减小圆面积。直接把环的宽度当作半径，会得到另一个小圆。','应该先减半径再平方吗？','分别算圆面积再相减','先减半径再平方');
  return kit(m,'shape','把绿色小圆向右拖出来。看清要算的是剩下的黄色圆环。',1,1,draw,v=>v<.9?'取出内圆':'剩下圆环',
   slide(222),()=> '外圆没有变小，移走的是中间一整块。',{done:'黄色部分的面积等于大圆面积减小圆面积。'});
 }
 if(id==='sector'){
  const draw=v=>each(r,j=>hit('slice'+(j+1),arc(233,130,105,-pi/2+j*2*pi/r,-pi/2+(j+1)*2*pi/r,I,2,j<ix(v)?Y:P)))+
   (v>=r-1e-6?rim(233,130,42,42,R,5):arc(233,130,42,-pi/2,-pi/2+2*pi*v/r,R,5))+dot(233,130,6,I)+aim(233+92*Math.sin(v*2*pi/r),130-92*Math.cos(v*2*pi/r),7)+
   txt(453,93,'一圈 '+r+' 份',B)+txt(453,147,'已涂 '+ix(v)+' 份',R);
  const map=turnBy(233,130,360/r,1,r);
  teach(m,'扇形的角在圆心。只有平均分，每份才有同样大的角。先用 360° 除以总份数，再乘涂色份数。','从圆心看完整一圈，总共是多少度？','360°','180°');
  return kit(m,'measure','从最上面的红点顺时针转，涂出 '+k+' 份。也可以点要涂到的那一块。',r,k,draw,
   v=>'涂了 '+ix(v)+' 份',map,v=>v<k?'还没有涂够。':'涂多了，往回转。',{tap:o=>o.tag?.startsWith('slice')?Number(o.tag.slice(5)):ix(o.v0)+1,done:'看红弧，它只占一整圈的一部分。'});
 }
}

registry.forEach(register=>register());
})();
