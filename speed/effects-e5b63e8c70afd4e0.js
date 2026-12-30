/* 红包小帮手 · A 至 I
 * 两秒为一个周期，48 帧。所有轨迹均以实际封面或透明图为坐标系。
 * 角色与底图保持不动。透明层按原件轮廓分段，运动以实测接点为轴。
 */
(function (bag) {
'use strict';
const PI=Math.PI,T=PI*2,S=Math.sin,C=Math.cos,P=u=>u-Math.floor(u),Sin=(u,d=0)=>S(T*(u+d)),Cos=(u,d=0)=>C(T*(u+d)),bell=p=>Math.pow(Math.max(0,S(PI*p)),.78),soft=x=>x*x*(3-2*x);
const honey='#ffc969',sun='#fff0ae',rose='#ff6851',cream='#fff5d8',ice='#93ecff',mint='#b9eb96';
function pen(g,c,w){g.strokeStyle=c;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.stroke()}
function fill(g,c){g.fillStyle=c;g.fill()}
function round(g,x,y,r,c){g.beginPath();g.arc(x,y,r,0,T);fill(g,c)}
function oval(g,x,y,w,h,a,c){g.beginPath();g.ellipse(x,y,w,h,a,0,T);fill(g,c)}
function line(g,c,w,...xy){g.beginPath();g.moveTo(xy[0],xy[1]);for(let j=2;j<xy.length;j+=2)g.lineTo(xy[j],xy[j+1]);pen(g,c,w)}
function bez(g,c,w,...xy){g.beginPath();g.moveTo(xy[0],xy[1]);for(let i=2;i<xy.length;i+=6)g.bezierCurveTo(...xy.slice(i,i+6));pen(g,c,w)}
function local(g,x,y,a,fade,draw,sx=1,sy=sx){g.save();g.translate(x,y);g.rotate(a);g.scale(sx,sy);g.globalAlpha*=Math.max(0,Math.min(1,fade));draw(g);g.restore()}
function glow(g,x,y,r,c=sun,a=.55){if(a<=.002)return;g.save();g.globalAlpha*=Math.min(1,a);let h=g.createRadialGradient(x,y,0,x,y,r);h.addColorStop(0,c);h.addColorStop(.42,c+'63');h.addColorStop(1,c+'00');round(g,x,y,r,h);g.restore()}
function star(g,x,y,r,c=sun,a=1,turn=0){if(a<=.003)return;local(g,x,y,turn,a,()=>{glow(g,0,0,r*2.8,c,.43);g.beginPath();g.moveTo(0,-r);for(let i=0;i<4;i++){g.quadraticCurveTo(0,0,r,0);g.rotate(PI/2)}fill(g,c);round(g,0,0,r*.16,'#ffffff')})}
function petal(g,x,y,r,a,c=rose,v=1,flip=1){local(g,x,y,a,v,()=>{g.beginPath();g.moveTo(0,r);g.bezierCurveTo(-1.25*r,-.02*r,-.5*r,-1.35*r,0,-r*.72);g.bezierCurveTo(.47*r,-1.35*r,1.16*r,-.07*r,0,r);fill(g,c);bez(g,'#ffe6bba8',Math.max(.65,r*.085),-r*.06,r*.76,-r*.3,r*.45,-r*.5,-r*.12,-r*.31,-r*.5)},Math.max(.18,Math.abs(flip)),1)}
function leaf(g,x,y,r,a,c,v=1){local(g,x,y,a,v,()=>{g.beginPath();g.moveTo(-r,0);g.quadraticCurveTo(-.1*r,-.79*r,r,0);g.quadraticCurveTo(0,.79*r,-r,0);fill(g,c);line(g,'#fff8b693',1,-r,0,r*.7,0)})}
function ring(g,x,y,w,h,c,a=1,lw=2,angle=0,start=0,len=T){if(a<=0)return;g.save();g.globalAlpha*=Math.min(1,a);g.beginPath();g.ellipse(x,y,Math.abs(w),Math.abs(h),angle,start,start+len);pen(g,c,lw);g.restore()}
function point(path,u){
 const n=path.length/2-1,at=Math.max(0,Math.min(u,1))*n,i=Math.min(n-1,at|0),d=at-i;
 function get(k){const q=j=>path[2*Math.max(0,Math.min(n,j))+k],a=q(i-1),b=q(i),c=q(i+1),e=q(i+2);return b+.5*d*(c-a+d*(2*a-5*b+4*c-e+d*(3*b-a-3*c+e)))}
 return [get(0),get(1)]
}
function run(g,t,path,n,draw,delay=0){for(let j=0;j<n;j++){const p=P(t+delay+j/n),[x,y]=point(path,p);draw(x,y,p,bell(p),j)}}
function drift(g,t,path,n,r,kind,c,delay=0,w=12){
 run(g,t,path,n,(x,y,p,a,i)=>{let z=r*(.7+.34*Cos(i*.39)),k=T*(2*p+i*.24);x+=w*Sin(2*p+i*.27);y+=w*.35*Cos(2*p+i*.21);
 if(kind==='leaf')leaf(g,x,y,z,k*.51,c,a);
 else if(kind==='petal')petal(g,x,y,z,k*.61,c,a,C(k));
 else if(kind==='star')star(g,x,y,z,c,a,k/4);
 else if(kind==='dot'){glow(g,x,y,z*2.7,c,a*.35);local(g,x,y,0,a,()=>round(g,0,0,z,c))}
 else if(kind==='confetti')local(g,x,y,k/2,a,()=>{g.fillStyle=c;g.fillRect(-z*.45,-z*.8,z*.9,z*(.45+Math.abs(C(k))))});
 else if(typeof kind==='function')local(g,x,y,0,a,()=>kind(g,z,p,i));
 },delay)
}
function thread(g,t,path,c=sun,w=3,size=7,delay=0,distance=.18){
 let p=P(t+delay),a=bell(p),q=Math.max(0,p-distance),r=point(path,p);
 for(let j=0;j<10;j++){const u=q+(p-q)*j/10,v=q+(p-q)*(j+1)/10;g.save();g.globalAlpha*=a*(.12+.088*j);line(g,c,w*(.35+.065*j),...point(path,u),...point(path,v));g.restore()}
 if(size>0)star(g,r[0],r[1],size,c,a,t*PI)
}
function rings(g,t,x,y,w,h,c,n=2,angle=0){for(let i=0;i<n;i++){const p=P(t+i/n);ring(g,x,y,2+p*w,1+p*h,c,bell(p)*(.9-.33*p),3-1.4*p,angle)}}
// 切分透明行，仅移动指定物件。长线与穗子用斜切矩阵，起点始终留在原画接点。
function pose(g,s,lo,hi,x,y,rad=0,dx=0,dy=0,sx=1,sy=sx,l=0,r=1053){
 g.save();g.translate(x+dx,y+dy);g.rotate(rad);g.scale(sx,sy);g.translate(-x,-y);g.drawImage(s,l,lo,r-l,hi-lo,l,lo,r-l,hi-lo);g.restore()
}
function flex(g,s,lo,hi,dx,dy=0,base=lo,l=0,r=1053){
 const n=base===lo?hi-lo:lo-hi;
 g.save();g.translate(0,base);g.transform(1,0,dx/n,1+dy/n,0,0);g.translate(0,-base);g.drawImage(s,l,lo,r-l,hi-lo,l,lo,r-l,hi-lo);g.restore()
}
function flat(g,s,lo=0,hi=1746,l=0,r=1053){if(hi>lo)g.drawImage(s,l,lo,r-l,hi-lo,l,lo,r-l,hi-lo)}
function safe(g){for(const z of [[126,322,801,396],[144,1326,765,324],[359,1206,335,331]])g.clearRect(...z)}
function piece(id,material,action,edge,main,mark){
 if(bag[id])throw Error('重复的动效编号 '+id);
 bag[id]={material,action,edge,
 main(g,t,src,H){g.save();main(g,P(t),src,H);g.restore()},
 mark(g,t,src,H){if(src.width!==1053||src.height!==1746)throw Error(id+' 挂件尺寸不符');g.save();mark(g,P(t),src,H);g.restore();g.save();g.setTransform(1,0,0,1,0,0);safe(g);g.restore()}}
}

// A · 锦绣光影
piece('A01','描金窗格与透光花瓣，梅心呈暖蜜色','一阵穿窗风把几片红梅从左窗沿送到手中的花枝，花瓣途中轻轻翻面，在小羊鼻尖前收住。','喜鹊以踩枝的脚爪为轴探头，右下花枝轻颤，零落的花瓣顺着探头的节奏飘向画外。',
 (g,t)=>{drift(g,t,[76,166,44,342,106,476,276,558,382,704],5,14,'petal','#ffaf8f',0,16);drift(g,t,[887,230,924,330,848,526],3,9,'petal','#ff775c',.1,24);glow(g,385,707,27,honey,.31-.24*Cos(t));},
 (g,t,s)=>{pose(g,s,0,300,157,182,.061*Sin(t),0,2.7*(1-Cos(t)));flat(g,s,300,1170);pose(g,s,1170,1354,959,1300,.065*Sin(t,-.15));pose(g,s,1354,1649,981,1450,.055*Sin(t),-4*Sin(t),7*Cos(t));pose(g,s,1649,1746,892,1699,.055*Sin(t),8*Sin(t),4*Cos(t));drift(g,t,[250,162,282,214,297,295],2,11,'petal','#ff8f69',0,6)});
piece('A02','朱红伞绸、琥珀色云光与细金吊绳','让一只盖有金扣的小红包从伸出的手旁腾起，旋转一小圈，向左方的云海滑落。两条吊绳依次反射一道金光。','降落伞以两侧扣眼所在的水平线为支点呼吸鼓起，远近云朵反向流动，下方散落的小红包微微旋降。',
 (g,t)=>{const p=P(t),a=bell(p),[x,y]=point([296,635,201,505,109,489,83,615,18,792],p);local(g,x,y,1.1+T*p,a,()=>{g.beginPath();g.roundRect(-22,-31,44,62,4);fill(g,'#d8321d');pen(g,honey,1.5);line(g,honey,2,-22,-17,0,-5,22,-17);round(g,0,-4,5,honey)},.68+.37*a);thread(g,t,[28,78,50,229,115,449,187,657,276,866],sun,3.4,8,0,.1);thread(g,t,[932,76,917,182,852,412,770,658,681,862],honey,3,7,.4,.08)},
 (g,t,s)=>{pose(g,s,0,245,527,186,0,0,0,1+.004*Sin(t),.976+.036*Cos(t));pose(g,s,245,760,57,665,.16*Sin(t),6*Cos(t),14*Sin(t));pose(g,s,760,960,90,852,0,14*Cos(t),-6*Sin(t));pose(g,s,960,1280,950,1158,0,-9*Cos(t),4*Sin(t));pose(g,s,1280,1620,90,1510,.12*Sin(t),3*Cos(t),14*Sin(t),1,1,0,449);pose(g,s,1280,1620,977,1553,-.12*Sin(t),3*Cos(t),9*Sin(t),1,1,449);pose(g,s,1620,1746,120,1700,0,16*Sin(t),3*Cos(t),1,1,0,461);pose(g,s,1620,1746,907,1685,.08*Cos(t),12*Sin(t),5*Cos(t),1,1,461)});
piece('A03','双股捻金线穿过层叠牡丹，黄铜铃泛暖光','一抹暖金色顺着手中红线传到小羊嘴边，线轴外侧的余线接着亮起，牡丹花瓣贴着两侧绸面慢慢旋落。','盘长结轻摆，流苏连着绳身错拍荡开，绳尾的黄铜铃略晚半拍摆回。',
 (g,t)=>{thread(g,t,[447,848,497,852,556,849,618,837],sun,4.4,10,0,.29);thread(g,t,[543,1012,586,1063,646,1104,771,1118,908,1135],honey,4,9,.42,.22);drift(g,t,[905,65,949,209,878,329],4,15,'petal','#fd7967',.2,20);drift(g,t,[85,753,53,820,141,959],3,13,'petal','#f79d80',.15,10)},
 (g,t,s)=>{flex(g,s,0,481,13*Sin(t),2.3*Cos(t),481);flat(g,s,481,1308);flex(g,s,1308,1746,18*Sin(t,-.17),-5*(1-Cos(t,-.17)));thread(g,t,[127,274,105,399,58,545,127,683,59,822],honey,3.4,8,.39);});
piece('A04','透光红绢与金线竹骨，柳叶带着柔和的夕照','沿指尖到风筝的细线送出一点金色反光，斜风把几片窄柳叶从右岸吹向远山，另一缕柳叶从左上垂下。','羊面风筝绕系线点小幅迎风侧倾，绢尾向外舒展，旁边的柳叶顺势转动。',
 (g,t)=>{thread(g,t,[396,773,601,681,761,600,840,512,866,394],honey,2.5,8,0,.13);drift(g,t,[933,609,819,712,703,737,561,846],6,19,'leaf','#ffe093',0,20);drift(g,t,[99,201,56,337,106,427,38,549],3,18,'leaf','#edb45f',.16,13)},
 (g,t,s)=>{pose(g,s,0,335,811,288,.052*Sin(t),3*Sin(t),-6*(1-Cos(t)));flex(g,s,335,668,14*Sin(t,-.18),-10*(1-Cos(t)));flat(g,s,668,870);flex(g,s,870,1484,-17*Sin(t,-.23),-2*Cos(t));pose(g,s,1484,1648,961,1568,.12*Sin(t),7*Cos(t),7*Sin(t));pose(g,s,1648,1746,885,1704,.094*Sin(t),12*Cos(t),3*Sin(t));});
piece('A05','织锦金箔的细碎反光与晚霞下的水面倒影','指尖送出的星光沿弯曲锦带奔向纸鹤。两簇狭长水纹从纸船的船舷向外铺开，慢慢隐入红色水面。','金纸鹤以尾部折角为轴轻抬双翅，水纹向两边荡开，画框下方的小金浪随水流左右摆动。',
 (g,t)=>{thread(g,t,[577,686,665,633,847,555,924,458,902,318,804,213,778,95],cream,7,19,0,.23);star(g,576,685,16+6*Cos(t),sun,.72+.27*Cos(t));rings(g,t,321,1031,166,15,honey,2,-.017);rings(g,t+.26,707,1044,126,11,'#f9cb91',2,.025)},
 (g,t,s)=>{pose(g,s,0,276,813,195,.047*Sin(t),1.6*Sin(t),1.6*Cos(t),1,.967+.042*Cos(t));pose(g,s,276,1127,986,1053,.08*Sin(t),3*Cos(t));pose(g,s,1127,1400,113,1184,0,6*Sin(t),5*Cos(t),1,1,0,552);pose(g,s,1127,1400,965,1184,0,-7*Sin(t),-5*Cos(t),1,1,552);pose(g,s,1400,1746,185,1690,.022*Sin(t),13*Cos(t),3*Sin(t));});
piece('A06','果皮的油润橙光、花瓣的半透白与细金抽绳','白色橘花从右上枝头飘下，几颗叶片跟着花瓣翻面，落在福袋边缘。袋口的金绳像被轻轻拉过，浮起一线亮色。','枝头金橘上下回弹，沿右侧的两颗果子依次向袋里沉落，抽绳末端的小铃随后轻摆。',
 (g,t)=>{drift(g,t,[848,62,908,243,872,380,935,598,862,883],7,13,'petal',cream,0,21);drift(g,t,[86,189,48,328,96,542,165,676],3,18,'leaf','#efc561',.12,16);thread(g,t,[28,1091,72,1057,137,1073,207,1092,293,1094],honey,5,8,.6,.28)},
 (g,t,s)=>{pose(g,s,0,188,1020,57,.064*Sin(t),0,2*Cos(t));pose(g,s,188,440,994,356,-.10*Sin(t),4*Cos(t),14*Sin(t));pose(g,s,440,676,970,515,.044*Sin(t),0,9*Sin(t,-.1));pose(g,s,676,976,1000,762,.072*Sin(t,-.14),-4*Cos(t),17*Sin(t,-.14));flat(g,s,976,1360);flex(g,s,1360,1746,18*Sin(t,-.2),-4*(1-Cos(t)),1360,0,549);pose(g,s,1360,1746,940,1690,.05*Sin(t),5*Cos(t),-5*(1+Sin(t)),1,1,549)});

// B · 素红留白
function heart(g,x,y,r,a,c,rot=0){local(g,x,y,rot,a,()=>{g.beginPath();g.moveTo(0,r);g.bezierCurveTo(-1.73*r,-.32*r,-.62*r,-1.46*r,0,-.5*r);g.bezierCurveTo(.62*r,-1.46*r,1.73*r,-.32*r,0,r);fill(g,c);oval(g,-.41*r,-.41*r,r*.18,r*.08,-.62,'#fff8d0d0')})}
function bloom(g,x,y,r,a,c,rot=0){local(g,x,y,rot,a,()=>{for(let i=0;i<5;i++){g.rotate(T/5);oval(g,0,-.55*r,.41*r,.58*r,.02,c)}round(g,0,0,r*.23,honey);round(g,-r*.06,-r*.06,r*.08,cream)})}
function bubble(g,x,y,r,a,c='#ffc4e5',q=0){local(g,x,y,0,a,()=>{let grad=g.createRadialGradient(0,0,0,0,0,r);grad.addColorStop(0,'#ffffff00');grad.addColorStop(.68,c+'09');grad.addColorStop(.9,c+'4f');grad.addColorStop(1,'#fffceec0');round(g,0,0,r,grad);ring(g,0,0,r*.88,r*.86,cream,.9,Math.min(3,r*.15),q,3.68,.92);ring(g,0,0,r*.94,r*.91,ice,.88,2,q,.23,1.07);oval(g,-r*.4,-r*.57,r*.19,r*.067,-.66,'#ffffff')})}
function foot(g,s,t,x=16,y=5,rad=.064){
 pose(g,s,1460,1746,166,1682,rad*Sin(t),x*Cos(t),y*Sin(t),1,1,0,529);
 pose(g,s,1460,1746,906,1682,-rad*Cos(t),-x*Cos(t),-y*Sin(t),1,1,529)
}
function press(u,at=.3,width=.1){let d=Math.abs(P(u-at+.5)-.5);return d>=width?0:.5+.5*C(PI*d/width)}
function beat(t){return press(t,.25,.123)+.65*press(t,.48,.108)}
piece('B01','暖白毛毡爱心有细软纤维，背景只留一点杏粉色反光','手中爱心轻轻跳两下，几枚小小的心形沿拥抱外侧向上浮，第二下比第一下轻。','红绳系住的绒心跟着跳动，右边小心形顺势升起，下沿细小的心形像回声一样回应。',
 (g,t)=>{const k=beat(t);glow(g,432,989,124,'#ffd2bc',.13+.57*k);run(g,t,[232,829,141,758,94,661,37,572],3,(x,y,p,a,i)=>heart(g,x+13*Sin(p*2),y,14+i*3,a,['#ffbaab',sun,'#ff7165'][i],.27*Sin(p)));heart(g,439,990-13*k,14+18*k,.73*k,'#eb6754',-.1)},
 (g,t,s)=>{let k=beat(t);pose(g,s,0,280,886,152,.037*Sin(t),0,-7*k,1+.102*k);pose(g,s,280,555,965,450,.03*Sin(t),2*Sin(t),-14*k);pose(g,s,555,1460,978,785,.02*Cos(t),1, -15*beat(t-.1));foot(g,s,t,5,5,.02);heart(g,172,1688,12+11*beat(t-.2),beat(t-.2),'#ffbac4')});
piece('B02','红纸礼花筒、卷曲金箔和彩纸，边缘闪出短促的暖光','礼花从手中的筒口喷出，卷带在半空弯转，几片小金纸越过弧顶后翻面下落，再逐渐消失。','左上礼花筒先向下一顿，再轻轻弹回，筒口喷出第二簇短彩带，底边彩纸散开。',
 (g,t)=>{glow(g,252,669,81,sun,press(t,.14,.13)*.85);for(let j=0;j<3;j++){const path=[252,668,182-20*j,562,75+j*54,472-j*30,36+j*100,583,48+j*127,741];drift(g,t,path,3,14,j===1?'leaf':'confetti',[sun,'#ff9044','#ffdf84'][j],j*.106,20)}thread(g,t,[255,666,193,604,114,584,49,602,26,646],cream,6,0,.05,.36)},
 (g,t,s)=>{let k=press(t,.31,.19);flex(g,s,0,714,18*k,-22*k,714);flat(g,s,714,1460);foot(g,s,t,18,8,.11);drift(g,t,[165,126,209,89,278,57,334,159,322,236],4,13,'confetti',honey,-.22,11)});
piece('B04','山茶花像重叠的胭脂绢片，花蕊有细小金粉','从羊鼻尖衔着的花里吹出三瓣山茶，依次越过右侧空隙，花瓣由近及远地翻转变小。','右上山茶轻轻绽开，花药和花粉沿枝叶洒落。底角的小花错开半拍转动。',
 (g,t)=>{run(g,t,[627,672,725,683,819,601,898,536,922,395],3,(x,y,p,a,i)=>petal(g,x,y+19*Sin(p+i*.27),21-11*p,p*6+i,'#ff7553',a,C(p*T+i)));drift(g,t,[606,675,737,645,860,586],9,3.6,'dot',sun,0,15)},
 (g,t,s)=>{pose(g,s,0,256,914,200,.078*Sin(t),0,-3*Sin(t),1+.071*Sin(t));pose(g,s,256,1460,961,509,.012*Sin(t),3*Cos(t),11*Sin(t));drift(g,t,[897,175,946,225,975,285],5,5,'dot',sun,.3,14);foot(g,s,t,8,4,.103)});
piece('B05','酒红天鹅绒幕布、编金垂绳与金黄色丝穗','两束暖光一前一后沿左右帘褶掠过，在角色和小羊对视的间隙弹出三笔金色惊喜线，再收拢。','右上蝴蝶结随着幕绳微微扭动，两条细穗有一拍回弹，底边金色流苏顺势掠出。',
 (g,t)=>{thread(g,t,[196,-6,207,136,162,311,124,496,59,662],honey,5,0,.1,.33);thread(g,t,[895,108,877,333,837,502,795,563,743,644],sun,4,5,.48,.2);const k=press(t,.52,.25);if(k>0)local(g,565,700,0,k,()=>{for(const a of [-.54,-.08,.40]){g.save();g.rotate(a);line(g,sun,5,0,-8-12*k,0,-15-k*44);g.restore()}})},
 (g,t,s)=>{pose(g,s,0,1460,941,105,.078*Sin(t),0,-3*Sin(t));foot(g,s,t,14,4,.055);for(let i=0;i<2;i++)thread(g,t,[858+i*111,129,850+i*110,174,842+i*120,232],sun,3,6,.4+i*.1,.36)});
piece('B06','肥皂膜边缘有粉紫与湖蓝双色折射，泡泡内部通透','吹泡棒边生出小泡泡，先被拉长，再轻轻脱离，沿弯曲路线升向左上，泡壁的一点高光随角度转动。','两颗大泡泡弹性地相互挤压后分开，细小泡泡顺着左边往上升，底角气泡跟着颠动。',
 (g,t)=>{run(g,t,[521,754,409,703,285,583,230,483,117,442,48,384],3,(x,y,p,a,i)=>{const z=15+17*Sin(p*.5);local(g,x,y,0,a,()=>bubble(g,0,0,z,1,'#f7c0eb',p*2),1+.32*Math.exp(-p*13),1-.2*Math.exp(-p*13))});ring(g,344,833,60,59,cream,.62,4,0,Sin(t)-.43,.88)},
 (g,t,s)=>{let z=Sin(t);pose(g,s,0,254,147,148,.087*z,8*Sin(t),-13*Cos(t),1+.064*z,1-.041*z);pose(g,s,254,1460,81,389,.045*Sin(t),5*Cos(t),-18*Sin(t));foot(g,s,t,7,10,.09);run(g,t,[91,545,78,384,87,241],3,(x,y,p,a,j)=>bubble(g,x+10*Sin(p+j),y,8+6*j,a))});
piece('B07','柔软的蜜糖拉丝呈琥珀色，糖纸是半透明红白玻璃纸','两端的糖丝先后拉亮，中央那一小块蜜糖像软糖一样弹颤。几粒糖霜从碰撞处弹起再落下。','上沿红白旋纹糖像被糖丝拉动，左右轻拧回弹，细小糖粒顺着右侧线条往下滑。',
 (g,t)=>{thread(g,t,[305,974,379,998,482,1001,596,980,673,936],cream,5.6,8,0,.26);const k=beat(t);glow(g,489,996,57,sun,.45*k);for(let i=0;i<5;i++){let p=P(t-i*.044);local(g,485+(i-2)*49*p,982-113*S(p*PI)*(1-.13*Math.abs(i-2))+32*p,3*p,bell(p),()=>round(g,0,0,3.4+i%3,sun))}},
 (g,t,s)=>{pose(g,s,0,258,934,242,.112*Sin(t));flat(g,s,258,1460);foot(g,s,t,10,6,.075);drift(g,t,[948,245,966,422,959,685,989,879,949,1050],7,6,'confetti',sun,0,5)});
piece('B08','鎏金狮钮压上绛红印泥，压印边缘透出细密金砂','沿印面花纹描出流动金线，落印处荡出两道扁而薄的红金波纹，一圈细碎金砂向两边溅出。','上角小金印短促地向下落，停一瞬后弹回，侧边的小方印依次下沉，底角碎金向外散开。',
 (g,t)=>{const p=P(t-.16);rings(g,p,539,1242,171,23,'#ffd271',2,-.065);thread(g,t,[328,1222,367,1156,553,1098,720,1073,709,1134],honey,6,9,.2,.23);for(let i=0;i<9;i++){const k=P(p-i*.019),s=i%2?1:-1;local(g,557+s*(142+k*(125+i*7)),1216-(56+i*6)*S(k*PI)+18*k,4*k,bell(k),()=>round(g,0,0,2.7+i%4,sun))}},
 (g,t,s)=>{const k=press(t,.28,.2);flex(g,s,0,795,1,24*k-5*press(t,.52,.19),795);pose(g,s,795,1460,968,912,0,0,12*press(t,.45,.23));foot(g,s,t,12,6,.15);drift(g,t,[934,209,969,415,955,672,965,1032],5,8,'confetti',sun,-.2,7)});

// C · 剪纸灯影
function shimmer(g,t,x,y,r,c=honey,offset=0){let b=press(t,P(.25+offset),.235);glow(g,x,y,r,c,.68*b);star(g,x,y,r*.32,sun,b,PI*t)}
function send(g,t,x,y,w,h,c,n=8){for(let j=0;j<n;j++){let p=P(t-j*.032);local(g,x+(j/(n-1)-.5)*w*p,y-(.6+.4*Sin(j*.4))*h*S(p*PI)+p*h*.33,p*7+j,bell(p),()=>{g.fillStyle=j%3===1?sun:c;g.fillRect(-4,-8,8,13)})}}
function flyer(g,t,s,x,y,end,angle,dy,lag=.1){pose(g,s,0,end,x,y,angle*Sin(t),0,-dy*Sin(t));pose(g,s,end,1460,x,531,.014*Sin(t,-lag),0,9*Cos(t,-lag));foot(g,s,t,9,5,.075)}
function bird(g,x,y,r,p,a,c='#2c2a44'){local(g,x,y,-.3,a,()=>{const h=r*(.18+.71*Sin(3*p));g.beginPath();g.moveTo(-r,-h);g.quadraticCurveTo(-.22*r,-.16*r,0,-.02*r);g.quadraticCurveTo(.37*r,-.23*r,r,-h);g.quadraticCurveTo(.25*r,.08*r,0,.22*r);g.quadraticCurveTo(-.22*r,.04*r,-r,-h);fill(g,c);pen(g,honey,1.3)})}
piece('C01','青花镂空纸龙，龙脊有一层薄薄的金箔','细金火星从龙吻吐出，一道金色亮纹依次游过拱起的龙背与回卷的龙尾，纸屑随气流打旋。','龙珠在焰尖中小幅起伏，珠串沿左侧回荡，龙珠的金线绕球面转过半圈。',
(g,t)=>{thread(g,t,[105,605,274,671,410,629,505,564,685,692,842,650,926,739,807,819],sun,7,15,0,.17);drift(g,t,[68,655,29,580,52,445],5,8,'confetti',honey,0,15);drift(g,t,[7,1104,181,1045,422,1123],5,13,'leaf','#ffe6a7')},
(g,t,s)=>{flex(g,s,0,725,25*Sin(t),12*Cos(t),725);foot(g,s,t,11,4);thread(g,t,[128,187,158,140,235,145,252,191,216,233],sun,4,9,.2,.28)});
piece('C02','红色剪纸层叠在暖白纤维纸上，纸边带细金色','从剪刀尖弹出几片镂空的纸屑，三只剪纸羊依次亮起，像新展开的剪纸。','上方的连体纸羊横向展开再合拢，方形纸片沿右边细线次第滑下，下端的方胜结轻轻转动。',
(g,t)=>{send(g,t,343,949,250,139,'#d8462a');for(let i=0;i<4;i++)glow(g,390+119*i,992-i*14,56,'#ffca5a',press(t,.24+.14*i,.19)*.61);thread(g,t,[234,999,418,1070,633,1067,793,1032],honey,4,0,.3,.2)},
(g,t,s)=>{let z=Sin(t);pose(g,s,0,191,902,182,.028*z,0,0,1+.093*z,1-.03*z);flat(g,s,191,1460);drift(g,t,[912,185,950,302,962,680,971,884,921,1001],5,9,'confetti',honey,0,4);foot(g,s,t,5,7,.14)});
piece('C03','琥珀色透光纱幕与深绯色皮影，锣面有柔和金属反光','锣面荡开几道金色声纹，纱幕后有火苗摇曳的暖光。马蹄下扬起一小串赭色尘点，逐粒散去。','马形皮影绕下方牵引杆昂首小跳，杆上的铜扣向下传递这一下颤动，底角摇铃随之摆动。',
(g,t)=>{rings(g,t,666,989,66,57,sun,3);glow(g,620+93*Sin(t),765,240,'#ffab33',.18+.13*Sin(2*t));drift(g,t,[700,895,607,911,503,897,440,870],9,5,'dot','#ae4a18',0,10);thread(g,t,[378,566,533,533,684,511,849,511],honey,4,5,.22)},
(g,t,s)=>{let k=press(t,.35,.3);pose(g,s,0,234,909,205,-.16*k,0,-4*k);flat(g,s,234,1460);thread(g,t,[926,240,960,342,980,474,954,526],sun,4,7,-.36);foot(g,s,t,7,9,.06)});
piece('C04','石榴籽呈通透的宝石红，纸花边缘透金','一颗颗石榴籽从手心跃起，沿斜线飘到左上方，在半空逐渐展开成小花。','左上方的纸石榴朝着飞来的石榴籽摆动，枝头有朵小花绽放，下方籽粒轻轻滚过。',
(g,t)=>{run(g,t,[475,830,404,768,274,714,168,640,58,552],5,(x,y,p,a,i)=>{let m=soft(Math.min(1,Math.max(0,(p-.4)*3)));local(g,x,y,-p*PI,a*(1-m),()=>{oval(g,0,0,19,11,.2,'#d72811');oval(g,3,-4,8,3,.3,'#ffdda2')});bloom(g,x,y,17,a*m,i%2?'#ffb773':'#ff5d42',p*T)})},
(g,t,s)=>{flyer(g,t,s,169,149,257,.107,5);bloom(g,118,212,17+9*Sin(t),.88,'#ff7046',t*T);drift(g,t,[85,674,101,439,93,251],4,7,'petal',honey,0,7)});
piece('C05','灯纸暖黄通透，剪影为深朱红，灯沿有一圈黄铜反光','走马灯内的烛光沿马队前进方向依次照亮灯纸，灯沿的细金线跟着绕行，流苏旁落下几粒剪纸金屑。','上方剪纸奔马向前探身再轻跳落地，后蹄的金色细线接着亮起，底边方片有节奏地起落。',
(g,t)=>{let p=P(t);glow(g,26+920*p,1076+94*Cos(p),167,'#ffbf45',bell(p)*.63);thread(g,t,[29,1102,174,969,434,911,637,918,895,1020],cream,8,10,.07,.24);drift(g,t,[892,868,930,958,881,1155],5,11,'confetti',sun,.23,18)},
(g,t,s)=>{let k=press(t,.36,.28);pose(g,s,0,238,916,215,.15*k,-3*k,-9*k);flat(g,s,238,1460);thread(g,t,[927,212,954,295,961,463,977,636,944,689],sun,5,8,-.36,.26);foot(g,s,t,7,8,.09)});
piece('C06','剪纸书页露出米金色纤维，黛蓝纸燕带有金边','书脊升起一线暖光，依次勾亮楼阁屋檐。一只小纸燕从左侧屋檐离开，拍翅飞向画外。','上沿纸燕随下方小燕轻振双翼，左侧金色叶片被带起，底角两页纸似乎被风掀动。',
(g,t)=>{thread(g,t,[453,1200,373,1088,307,980,261,878,168,900],sun,6,10,.12,.24);run(g,t,[237,881,139,769,68,685,49,504],1,(x,y,p,a)=>bird(g,x,y,35,p,a));drift(g,t,[536,1117,588,1043,680,989],4,10,'leaf',honey,.3,21)},
(g,t,s)=>{pose(g,s,0,239,177,177,.061*Sin(t),5*Sin(t),-8*Cos(t),1,.94+.105*Sin(2*t));pose(g,s,239,1460,88,460,.035*Sin(t),0,-17*Sin(t));foot(g,s,t,11,6,.099)});
piece('C07','暖白花馍和胭脂牡丹以套色剪纸层层叠起','落笔时在花馍顶上漾开一点胭脂红，花蕊依次冒出一圈小金点，几瓣牡丹轻落到宴席两侧。','上缘牡丹花馍轻轻鼓起，碎小的花瓣从右侧翻落，底角小花跟着转动。',
(g,t)=>{const p=P(t);glow(g,542,747,82,'#ff5d4a',.55*bell(p));for(let i=0;i<9;i++){let a=T*i/9;glow(g,541+67*C(a),745+28*S(a),14,sun,press(t,i/12,.2))}drift(g,t,[738,642,770,759,833,920],3,14,'petal','#ff8568',.12,16);drift(g,t,[146,914,96,1052,127,1185],4,14,'petal','#ff9474',.5,26)},
(g,t,s)=>{let v=press(t,.48,.41);pose(g,s,0,263,889,209,.049*Sin(t),0,0,1+.058*v,1+.103*v);pose(g,s,263,1460,955,612,.018*Sin(t),3*Cos(t),13*Sin(t));foot(g,s,t,8,4,.092);drift(g,t,[922,188,963,315,969,568,954,731],4,11,'petal','#ff956f',.17,7)});

// D · 羊毛绒绒
function spin(g,s,x,y,r,a){g.save();g.translate(x,y);g.beginPath();g.arc(0,0,r,0,T);g.clip();g.rotate(a);g.drawImage(s,x-r,y-r,2*r,2*r,-r,-r,2*r,2*r);g.restore()}
function puff(g,t,x,y,r,h,c=cream,opacity=.46){for(let i=0;i<17;i++){let p=P(t+i/17);glow(g,x+r*.79*Sin(1.26*p+x*.16)+r*.21*Sin(t+2*p),y-h*p,r*(.32+.68*p),c,bell(p)*opacity*.4)}}
function flake(g,x,y,r,rot,a){local(g,x,y,rot,a,()=>{for(let i=0;i<6;i++){g.rotate(PI/3);line(g,'#effbff',Math.max(1,r*.135),0,0,0,-r);line(g,'#e5f9ff',Math.max(.8,r*.12),-.28*r,-.81*r,0,-.59*r,.28*r,-.81*r)}})}
function snow(g,t,path,n,r,w){run(g,t,path,n,(x,y,p,a,i)=>{const v=x+w*Sin(i*.39+p*1.5),sz=r*(.61+.39*Cos(i*.29));if(i%3)local(g,v,y,0,a,()=>oval(g,0,0,sz*.43,sz*.46,p,'#ffffffba'));else flake(g,v,y,sz,T*p*.64,a)})}
function stitch(g,t,path,col,n=16,weight=3.3){for(let i=0;i<n;i++){let q=P(t-i/n);if(q<.39){g.save();g.globalAlpha=bell(q/.39);line(g,col,weight,...point(path,(i+.07)/n),...point(path,(i+.67)/n));g.restore()}}}
piece('D01','针戳绒球、粗捻毛线与软毡地毯，少量茸毛从球边弹起','主画里的毛线球顺着追逐方向滚动，球边带起短短的几簇绒毛。弯曲毛线上跑过一点橙色反光。','左上毛线球跟着下方的线圈回荡，织针一起晃动，一串小线结沿着长线向下跑。',
(g,t,s)=>{spin(g,s,404,977,87,T*t);stitch(g,t,[0,980,63,1017,192,961,284,1009,311,1004],'#ffc481',24,5);for(let i=0;i<5;i++){let p=P(t+i/5);local(g,325-164*p,1065-53*S(PI*p)+14*Sin(i*.16),p*6,bell(p),()=>oval(g,0,0,5,3,i,cream))}},
(g,t,s)=>{pose(g,s,0,226,118,215,.135*Sin(t));flat(g,s,226,1460);stitch(g,t,[122,217,85,411,79,681,33,1017],sun,36,4.8);foot(g,s,t,12,4,.12)});
piece('D03','绒毡羊角包表面有酥皮纹理，热气呈淡淡的奶油白','两只羊角包一前一后冒出弯曲的细热气，几粒糖粉贴着玻璃缓慢飘下。','上沿羊角包轻轻膨起又落下，左侧糖粉跟着蓬松的面包抖落，底部的糖霜碎屑轻颤。',
(g,t)=>{puff(g,t,216,1078,27,122);puff(g,t+.42,691,1097,30,97,cream,.58);drift(g,t,[95,393,43,515,87,606,48,732],9,4,'dot',cream,0,28);drift(g,t,[459,935,499,1070,505,1178],6,3,'dot',sun,.56,21)},
(g,t,s)=>{let k=Sin(t);pose(g,s,0,247,167,214,.037*k,0,-7*k,1+.036*k,1+.097*k);pose(g,s,247,1460,98,473,.008*k,3*Cos(t),15*k);foot(g,s,t,9,4,.055);drift(g,t,[131,183,77,357,93,544,92,817],7,5,'dot',cream,.4,13)});
piece('D04','毡绒雪花呈粉蓝色，积雪柔软，有一点淡金色夕照','一片较大的雪花旋着落在胡萝卜鼻尖，碰到鼻尖时碎成几粒小白点。其余细雪慢慢沿两侧落下。','上角小胡萝卜俏皮地歪头，轻轻抖下一串旋转的雪花，底角的雪花也跟着打转。',
(g,t)=>{snow(g,t,[73,128,34,440,97,609],12,13,43);snow(g,t+.33,[896,201,893,404,871,745],12,12,61);let p=P(t);const [x,y]=point([731,589,667,674,698,723,690,816],p);flake(g,x,y,19,p*4,bell(p));drift(g,t,[696,822,659,798,652,866],4,4,'dot','#dbf4ff',0,17)},
(g,t,s)=>{flyer(g,t,s,837,228,281,.126,5);snow(g,t,[966,300,951,519,989,809],6,10,9);flake(g,185,1692,17,T*t,.94)});
piece('D05','暖金针织月牙配细软星形布偶，夜空是紫蓝色绒布','月牙内侧的短针脚从左向右亮起，旁边的小星星依次接住光，几粒星屑洒落到云层里。','顶端缝制的大星星顺着垂绳轻轻摇荡，细星链的亮点逐级传向下方，底角金线随之起伏。',
(g,t)=>{stitch(g,t,[171,947,314,1048,552,1085,754,979,847,849,890,632],cream,34,5.1);for(let [i,p]of [[60,222],[109,357],[811,643]].entries())shimmer(g,t,...p,50,sun,.24*i);drift(g,t,[826,893,898,1076,744,1192],7,9,'star',sun,0,22)},
(g,t,s)=>{flex(g,s,0,617,-11+15*Sin(t),7*Cos(t),617);flat(g,s,617,1460);thread(g,t,[956,249,959,365,979,507,924,605],sun,3,8,.3);foot(g,s,t,12,6,.08)});
piece('D07','毛毡红心配奶油色棉线，缝纫机铜件有柔和旧金反射','缝纫机手轮转动，机针有规律地上下穿刺，红布边缘一针一针浮起米白的线脚。','上方毛毡心绕着穿线点轻摆，内缘小心形依次缝出浅金短针，底部线头轻轻抖动。',
(g,t,s)=>{spin(g,s,445,772,21,2*T*t);line(g,cream,3,470,825,470,870+8*Sin(5*t));stitch(g,t,[389,906,461,989,590,950,644,937],cream,17,4.6);thread(g,t,[548,675,600,610,762,579,891,573,924,470],sun,2.8,5,.44,.19)},
(g,t,s)=>{let k=.074*Sin(t);pose(g,s,0,1460,888,242,k,0,0);local(g,888,242,k,1,()=>stitch(g,t,[0,-123,-33,-140,-46,-116,-32,-86,0,-61,39,-91,37,-133,23,-141,0,-123],cream,19,4));foot(g,s,t,8,6,.067)});

// E · 掐丝珐琅
function orb(g,t,x,y,w,h,a,r,c){let dx=w*Cos(t),dy=h*Sin(t);local(g,x,y,a,1,()=>{let z=r*(.93+.24*Sin(t));ring(g,0,0,w,h,c,.43,1.5);glow(g,dx,dy,z*3,c,.55);round(g,dx,dy,z,c);round(g,dx-z*.25,dy-z*.32,z*.29,cream)})}
piece('E02','钴蓝珐琅、细金轨道与双色镀膜镜片','镜片方向有一颗蓝金小星沿轨道运行，镜面反光由紫转蓝。星光顺着望远镜的轴线往右上方移动。','浑天仪微微倾斜，小星沿斜着的金属圆环绕行一周，底角的星轨跟着倾转。',
(g,t)=>{orb(g,t,867,692,82,26,-.31,10,sun);glow(g,689,646,63,ice,.46+.37*Cos(t));thread(g,t,[661,660,719,631,821,588,923,551],ice,4,13,0,.24);thread(g,t,[353,774,430,743,599,687],honey,4,9,.5)},
(g,t,s)=>{pose(g,s,0,258,875,222,.071*Sin(t));flat(g,s,258,1460);orb(g,t,887,128,91,34,-.41,7,cream);foot(g,s,t,7,2,.033)});
piece('E06','孔雀蓝釉彩托着一股融金般的星河，星砂通透','金星从壶嘴接连涌出，沿弯曲星河落进掌心，碰到掌心化成几颗细小光点再轻轻弹开。','顶角的星壶朝下倾倒，星屑越过壶口后分成两股，一股向下，一股掠向右边。',
(g,t)=>{const path=[652,528,568,554,491,609,428,689,387,776];drift(g,t,path,8,13,'star',cream,0,12);thread(g,t,path,sun,8.5,21,.3,.22);glow(g,391,773,63,honey,.42+.3*Sin(t*3));drift(g,t,[386,767,422,719,479,737,499,811],7,5,'dot',sun,.26,17)},
(g,t,s)=>{pose(g,s,0,281,846,148,.125*Sin(t));pose(g,s,281,1460,963,376,0,6*Sin(t),8*Cos(t));drift(g,t,[835,181,796,213,758,308],4,10,'star',sun,.31,9);drift(g,t,[835,192,859,239,969,322],3,7,'star',ice,.2,10);foot(g,s,t,6,3,.032)});
piece('E07','紫晶珐琅云朵和白金细线，炉烟呈温柔淡紫色','香炉上的两缕烟丝回旋上扬，细金色云纹沿着云座下缘流过，小段霞光掠过云头。','上沿小香炉徐徐晃动，炉顶浮出一圈白金烟絮，两道细芒沿侧边长线轻轻向上飘。',
(g,t)=>{puff(g,t,136,1001,26,165,'#e4ccff',.65);puff(g,t+.27,110,943,31,117,'#ffe6ac',.53);thread(g,t,[237,989,293,1056,436,1096,626,1158,756,1123,924,989],cream,6.8,14,.26,.23);glow(g,893,968,63,'#ffceac',.29+.25*Sin(t))},
(g,t,s)=>{flex(g,s,0,786,14*Sin(t),5*Cos(t),786);flat(g,s,786,1460);puff(g,t,218,116,21,87,cream,.73);thread(g,t,[51,771,82,572,82,387,108,219],cream,4,7,0,.15);foot(g,s,t,13,5,.06)});
piece('E08','嵌金绿釉花叶与累丝工艺，细小珠饰映出柔和的暖光','两端秋千金链上的珠光一上一下交替流过，花藤间有几片玉色小叶顺着秋千的方向飘落。','上沿珐琅花鸟以落脚点为轴探头，羽翼轻扬，枝旁的花瓣落向金链，底角叶片回应。',
(g,t)=>{thread(g,t,[48,198,110,397,199,583,283,783,326,912],sun,5,13,.05,.17);thread(g,t,[724,764,758,566,797,345,899,177],sun,5,13,.42,.18);drift(g,t,[863,220,784,414,897,594,869,834],4,17,'leaf','#90c798',.46,17);drift(g,t,[80,341,129,445,87,622],3,11,'petal','#ffad88')},
(g,t,s)=>{pose(g,s,0,241,938,228,.069*Sin(t),0,0,1,1+.064*Sin(2*t));flat(g,s,241,1460);drift(g,t,[880,121,907,230,975,296],3,11,'petal',sun,0,11);foot(g,s,t,11,7,.091)});

// F · 朱砂水墨
function ink(g,t,x,y,h,c){for(let i=0;i<2;i++){const v=Sin(t+i*.24);local(g,x+i*16,y,0,.39+.23*Cos(t+i*.33),()=>{bez(g,c,2.7,0,0,52*v,-h*.37,-37,-h*.21,-9,-h*.52,37+16*v,-h*.73,-43*v,-h*.84,14*v,-h);puff(g,t+i*.2,-4,1,29,h,c,.43)})}}
function gust(g,t,x,y,c){for(let i=0;i<3;i++)local(g,x,y,0,press(t,i*.08+.31,.29)*.81,()=>{const z=60+i*22;bez(g,c,2.8,z*.9,-z*.75,z*1.4,-z*.2,z*1.26,z*.15,z*.9,z*.66)})}
piece('F01','朱砂水墨、炭火的橙红反光和半透明白色热气','炉火在栗子下面明暗交替，刚夹起的栗子上升起一丝白气。远处梅梢的雪顺枝滑落。','左上栗蓬随着热气轻轻摇动，细细的绒屑沿左侧边缘落下，底部雪点轻移。',
(g,t)=>{ink(g,t,576,804,151,'#fff0d4');puff(g,t,538,1174,35,217,cream,.54);for(let i=0;i<4;i++)glow(g,372+i*76,1214+14*Cos(t+i*.25),66,'#ff8f30',.34+.2*Sin(2*t+i*.32));drift(g,t,[849,214,815,333,901,454],7,6,'dot',cream,.05,26)},
(g,t,s)=>{flyer(g,t,s,185,202,281,.091,8);drift(g,t,[131,214,78,360,97,752,68,1067],6,6,'petal','#efd8ad',.2,10)});
piece('F02','宣纸浅赭的山影与飞白积雪，足迹晕出浅茶色','薄雪沿着山坡斜落，一对对浅茶色的小足迹从右侧雪坡依次显现，仿佛有小动物跑向灌木丛。','抱松果的小松鼠向前探一探，再小幅蹦起落回枝头，边缘雪粒被轻轻抖落。',
(g,t)=>{snow(g,t,[33,255,136,405,282,570],12,12,81);snow(g,t+.5,[596,43,754,234,946,506],14,11,80);for(let i=0;i<6;i++)local(g,772+i*22,1096-i*27,.69,press(t,i*.104+.19,.24)*.48,()=>{oval(g,-4,0,3,7,.11,'#875343');oval(g,5,-3,3,7,-.06,'#875343')})},
(g,t,s)=>{const k=press(t,.49,.23);pose(g,s,0,259,171,234,.10*Sin(t),8*k,-19*k);pose(g,s,259,1460,84,429,0,6*Sin(t),13*Cos(t));snow(g,t-.44,[119,213,77,352,87,572],5,9,11);foot(g,s,t,10,4)});
piece('F04','薄水彩晕染出竹笼和热腾腾的白雾，窗花投下微暖的影子','两道蒸汽从刚出锅的饺子间先后升起，绕开面部，散向笼边。窗侧的红梅落下几片花瓣。','上方笼盖像被热气托了一下，露出一缕向左卷的白雾，右侧蒸汽细点逐级上升。',
(g,t)=>{ink(g,t,340,1061,166,'#fff9ea');ink(g,t+.37,646,1072,199,'#fff6dd');puff(g,t+.6,533,1036,28,127);drift(g,t,[172,572,89,650,56,777],3,11,'petal','#e95946',.18,21)},
(g,t,s)=>{let k=press(t,.33,.32);pose(g,s,0,257,953,158,.072*k,0,-14*k);pose(g,s,257,1460,969,565,.015*Sin(t),0,-16*Sin(t));puff(g,t,851,124,23,99,cream,.77);foot(g,s,t,9,4,.06)});
piece('F06','朱砂晕染、墨赭铜钟与疏淡的金色余音','从撞木对面的钟口推出三圈由浓转淡的弧形余音，远山上两只白鸟先后掠过，梅枝抖落几点朱红。','一只白鹤顺着回响抬翼掠起，画框左侧飘散的细叶和下方金叶被风吹动。',
(g,t)=>{for(let j=0;j<3;j++){let p=P(t-.102*j);ring(g,92,609,57+250*p,48+210*p,'#ffe9ae',bell(p)*.65,3.8-2*p,-.34,-1.18,1.82)}run(g,t,[584,489,772,367,910,321],2,(x,y,p,a)=>bird(g,x,y,22,p,a,'#fff8d8'));drift(g,t,[921,523,819,624,894,741],5,10,'petal','#ff7554',0,16)},
(g,t,s)=>{pose(g,s,0,261,148,171,-.079*Sin(t),-11*Sin(t),-11*Sin(t),1,.94+.104*Sin(2*t));pose(g,s,261,1460,83,512,.021*Sin(t),0,16*Cos(t));drift(g,t,[152,152,85,304,70,501],4,10,'leaf',sun,.15,7);foot(g,s,t,12,6,.072)});
piece('F07','淡墨木檐与淡粉桃花，竹风铃有浅金色边缘','竹风铃边逸出几笔细弧，桃花从右枝吹过空隙落到藤椅旁。两三片低处的花瓣掠过地面。','檐角小风铃随风摆动，绳穗先慢后快地扫过左边，底下的小珠也左右摇摆。',
(g,t)=>{gust(g,t,202,348,'#fff1bf');drift(g,t,[886,456,763,548,615,577,482,497],5,17,'petal','#ffd0c1',.1,29);drift(g,t,[887,711,815,901,888,1095],4,14,'petal','#fba9a1',0,32);drift(g,t,[353,1223,179,1192,23,1219],3,12,'petal','#ffbdac',.17,17)},
(g,t,s)=>{pose(g,s,0,1460,168,39,.057*Sin(t));foot(g,s,t,19,3,.037)});

// G · 鎏金商务
function trace(g,t,pts,c,w=4,span=.21){let n=pts.length/2-1;for(let j=0;j<n;j++){const f=P(t-j/n),u=Math.min(1,f*n),v=Math.min(1,Math.max(0,(f-span)*n));if(u<=v)continue;const x=pts[2*j],y=pts[2*j+1],dx=pts[2*j+2]-x,dy=pts[2*j+3]-y;local(g,x,y,0,bell(t),()=>{line(g,c,w,v*dx,v*dy,u*dx,u*dy);if(u<1)glow(g,u*dx,u*dy,w*5,sun,.74)})}}
function flecks(g,t,x,y,d,w,n,c=sun){for(let i=0;i<n;i++){let p=P(t+i/n);local(g,x+w*Sin(i*.387+p*.4),y+p*d,PI*p,bell(p),()=>round(g,0,0,1.5+1.9*Cos(i*.25)**2,c))}}
piece('G01','哑光绛红与拉丝香槟金，阶梯边缘呈窄而清晰的反射','一道金线沿建筑阶梯折返攀升，每上一级便点亮附近一扇小窗，最后抵达右上方的平台。','上缘三阶金梯随节拍拾级上升，侧边的折线由下向上点亮，底边金色刻度向前推进。',
(g,t)=>{trace(g,t,[155,1228,451,1184,770,1019,637,981,479,987,826,846,577,744,796,713,955,646],cream,6,.18);for(const [i,[x,y]]of [[97,1100],[377,1031],[567,880],[799,921],[921,848]].entries())glow(g,x,y,22,honey,press(t,i*.15+.16,.22)*.86)},
(g,t,s)=>{let k=press(t,.26,.15)+press(t,.51,.15)+press(t,.76,.15);pose(g,s,0,245,922,230,0,0,-8*k);flat(g,s,245,1460);trace(g,t,[978,770,978,530,954,499,954,398,980,390,980,269,904,227],sun,4);foot(g,s,t,17,2,.012)});
piece('G04','黑金锁孔配缎面黄铜，缝隙漏出琥珀色侧光','金属反光沿钥匙的圆柱形齿杆滑入锁孔，一束暖光再从锁孔散开，门缝由中间向上下两端亮起。','悬在右上方的钥匙绕钥匙齿转动，细亮边沿门缝向下传，底端的光点随之散开。',
(g,t)=>{thread(g,t,[559,871,665,858,774,838],cream,8,13,.08,.36);let k=press(t,.54,.36);glow(g,790,810,124,'#ffb238',.66*k);for(const y of [162,1211])thread(g,t,[920,802,929,(802+y)/2,933,y],cream,5,10,-.33,.33);for(let i=0;i<3;i++)local(g,769,790,.1*i-.05,k*.42,()=>line(g,honey,2,0,0,-158*i*.5-50,-61-15*i))},
(g,t,s)=>{let k=.62*Sin(t)+.38*Sin(2*t);pose(g,s,0,204,992,148,.074*k,0,0,1,.97+.123*k);flat(g,s,204,1460);thread(g,t,[933,205,976,377,978,701,964,860],cream,4,8,.16);foot(g,s,t,11,3,.055)});
piece('G05','水晶沙漏与微小金砂，玻璃曲面有一线淡金辉光','金砂从沙漏的细颈持续落下，在砂面上弹开几颗小金粒。弧形高光从上方玻璃滑向腰部。','上角小沙漏轻轻侧倾又立稳，金粒从窄口匀速下漏，沿左边缘落进底角。',
(g,t)=>{flecks(g,t,311,800,212,4,24);flecks(g,t,309,961,73,34,12);thread(g,t,[193,551,162,612,197,712,287,784],sun,4,7,.04,.21);glow(g,311,1009,43,honey,.35+.22*Sin(t*3))},
(g,t,s)=>{pose(g,s,0,278,166,148,.09*Sin(t));pose(g,s,278,1460,81,496,0,3*Sin(t),21*Cos(t));flecks(g,t,166,147,49,2,7);flecks(g,t,87,259,591,18,13);foot(g,s,t,10,4,.04)});
piece('G07','暗红建筑图纸、细密铜版刻线与金属圆规','圆规脚边扫出一段椭圆弧线，塔楼从地基到塔尖依次亮起，周围方格窗跟着错落点亮。','上方圆规围绕轴心转动小角度，右侧透视辅助线从上向下逐段绘出，底部平行刻线轻移。',
(g,t)=>{
 const p=P(t+.075),theta=T*p+.18,dx=109*Cos(p+.028),dy=33*Sin(p+.028);
 // 一根规脚落点固定。墨金弧在图纸上先落线，后透出一层窄亮边。
 const x=457+dx*.994-dy*.106,y=999+dy*.994+dx*.106;
 ring(g,457,999,109,33,'#91461b',.77,7,.106,theta-2.02,2.03);
 ring(g,457,999,109,33,'#fff8c8',1,3.9,.106,theta-1.87,1.87);
 glow(g,x,y,34,'#ffa738',.86);round(g,x,y,5.3,cream);
 const u=P(t-.05),yLine=1120-568*(.19*u+.81*soft(u)),fade=bell(u);
 // 只在建筑本身的台阶轮廓内做自下而上的楼层投光。
 g.save();g.beginPath();
 const wall=[239,1088,239,1043,267,1035,267,1007,292,1001,292,922,316,908,316,854,334,843,334,763,339,757,339,740,348,733,348,689,364,678,364,645,370,639,370,613,376,613,376,648,387,658,387,707,402,718,402,755,411,763,411,895,425,904,425,958,455,976,455,993,488,1002,488,1054,374,1067];
 g.moveTo(wall[0],wall[1]);for(let j=2;j<wall.length;j+=2)g.lineTo(wall[j],wall[j+1]);g.closePath();g.clip();
 let wash=g.createLinearGradient(0,yLine-175,0,yLine+130);
 [[0,'#5e170c3e'],[.36,'#8a2e143c'],[.49,'#c5631536'],[.57,'#ffdb7160'],[.61,'#fff9d59e'],[.69,'#ffcd5d59'],[1,'#f4891410']].forEach(q=>wash.addColorStop(...q));
 g.globalAlpha=.98*fade;g.fillStyle=wash;g.fillRect(229,592,273,511);
 for(let i=0;i<9;i++){
   const w=[10,10,9,7,6,5,5,4,3][i],yy=1021-i*43,sz=16+i%3*2;
   for(let j=-w;j<=w;j++){
     let xx=372+j*11,k=press(t,.186+i*.064+.043*Sin(j*.39),.21);
     if(!k)continue;
     g.globalAlpha=.85*k;g.fillStyle=j%3?'#fff6bd':'#ffce63';g.fillRect(xx-3,yy-6,6,sz)
   }
 }
 g.restore();
 glow(g,369,yLine,79,honey,.53*fade);
 thread(g,t,[264,1056,307,943,335,865,344,720,375,620,375,571],cream,5.7,11,-.06,.24);
 const peak=press(t,.842,.152);star(g,374,572,32,sun,.98*peak,.13);glow(g,374,572,55,honey,.56*peak)
},
(g,t,s)=>{
 const a=.144*Sin(t);pose(g,s,0,264,885,81,a);flat(g,s,264,1460);
 const r=885+86*C(a)-173*S(a),h=81+86*S(a)+173*C(a);
 line(g,'#ffe897bc',2.2,r,h,975,264);
 const path=[973,254,975,355,958,369,958,489,974,475,974,613,986,599,986,777,937,811];
 trace(g,t,path,'#ffefb1',5,.29);thread(g,t,[974,258,975,410,974,599,981,782],honey,4.2,13,.02,.19);
 for(const [j,o]of [[960,492],[976,697],[986,783]].entries())shimmer(g,t,...o,38,cream,.14+j*.21);
 foot(g,s,t,20,4,.045)
});
piece('G08','薄壁水晶高脚杯，金色气泡与烛台的暖白反射','两只杯沿相触处跳起一串大小不同的香槟气泡，升高后逐个破成细亮圆环。两边烛台的火光交错摇曳。','上方两只金杯轻轻晃动，杯沿碰出一圈柔光，细小气泡沿右边缘向上升，底角透明泡泡跟着浮动。',
(g,t)=>{run(g,t,[529,838,553,751,527,677],6,(x,y,p,a,i)=>bubble(g,x+18*Sin(i*.4+p),y,5+7*p,a,sun));rings(g,t,544,692,20,20,sun,1);for(const x of [111,881])glow(g,x,501,53,'#ffcc68',.45+.17*Sin(3*t+x*.01)+.15*Sin(5*t+x*.07))},
(g,t,s)=>{let k=.5+.5*Cos(t);pose(g,s,0,277,885,117,.047*Sin(t),0,0,1+.054*k,1-.029*k);rings(g,t,887,97,30,32,sun,1);pose(g,s,277,1460,969,585,0,4*Cos(t),-19*Sin(t));run(g,t,[977,670,954,493,966,269],5,(x,y,p,a)=>bubble(g,x,y,7+4*p,a,sun));foot(g,s,t,6,10,.05)});

// H · 奇境篇
function bubbles(g,t,path,n,r,w,c=ice){run(g,t,path,n,(x,y,p,a,i)=>bubble(g,x+w*Sin(p+i*.27),y,r*(.57+.36*Sin(i*.438)+.17*p),a,c,.31*Sin(t+i*.28)))}
function pix(g,x,y,n,c){g.fillStyle=c;g.fillRect(Math.round(x/n)*n-n*2,Math.round(y/n)*n,5*n,n);g.fillRect(Math.round(x/n)*n,Math.round(y/n)*n-2*n,n,5*n)}
function streaks(g,t,x,y,dx,dy,n,col){for(let i=0;i<n;i++){const z=P(t+i*.377),xx=x+dx*z+42*Cos(i*.369),yy=y+dy*z+i*17;local(g,xx,yy,0,bell(z)*(.5+.37*Sin(i*.42)),()=>line(g,col,2+i%5,0,0,.28*dx,.28*dy))}}
piece('H01','深蓝琉璃水境，锦鲤的鳞片与泡壁折射湖蓝色细光','一串透明小气泡从锦鲤嘴边缓缓上浮，尾鳍旁冒出第二串较小的泡泡。下方水波在海床上荡开。','右上的小锦鲤游过一小段弧线，尾端柔和摆动，边缘气泡上升，在下方水纹旁留下涟漪。',
(g,t)=>{bubbles(g,t,[846,848,927,739,889,589,924,381],7,20,19);bubbles(g,t,[161,956,70,861,127,728,51,501],6,13,24);rings(g,t,528,1184,239,23,ice,3,-.12)},
(g,t,s)=>{pose(g,s,0,321,896,159,.079*Sin(t),-7-8*Cos(t),6*Sin(t),1,1+.053*Sin(2*t));pose(g,s,321,1400,509,851,0,-2,-19*Sin(t));foot(g,s,t,9,5,.035);flat(g,s,1400,1460);bubbles(g,t,[994,748,965,513,976,291],4,15,13);rings(g,t,200,1703,80,13,ice,2,-.08)});
piece('H02','16 位灯会像素，方块边缘利落，金色与桃红色交替','击掌处跳出八位像素火花，矩形小光点再沿着右上方金币的阶梯逐级爬升，底座由中间向两边跑灯。','上沿三枚像素心从左至右逐个弹起，底部金币跃起，四格能量条跳动一轮。',
(g,t)=>{for(let i=0;i<7;i++){const u=P(t*2),a=-2.85+i*.42;local(g,0,0,0,bell(u),()=>pix(g,553+C(a)*(32+80*u),601+S(a)*(34+90*u),i%2?3:5,i%2?cream:honey))}for(const [i,p] of [[685,527],[775,471],[836,406],[884,341],[898,270],[877,185]].entries())local(g,0,0,0,press(t,.12+i*.142,.106),()=>pix(g,p[0],p[1],7,cream));for(let d of [-1,1])pix(g,479+d*352*bell(t),1129,4,honey)},
(g,t,s)=>{g.save();g.imageSmoothingEnabled=false;let v=[0,729,859,1028,1053];for(let i=0;i<4;i++){let k=press(t,.21*i+.17,.136);pose(g,s,0,255,657+i*132,97,0,0,-Math.round(k*6)*4,1,1,v[i],v[i+1])}flat(g,s,255,1400);pose(g,s,1400,1660,117,1520,0,0,Math.round(4*Sin(t))*4);flat(g,s,1660,1746);for(let i=0;i<4;i++){g.fillStyle='#ffdc5f';g.fillRect(77+63*i,1681,44,-4*Math.floor(10*press(t,.16+i*.216,.15)))}g.restore()});
piece('H03','冰晶切面、冰蓝极光与速度感鲜明的松雪','雪橇右侧卷起一片倾斜的粉雪，细长雪道向左下掠过，远处极光像一层薄纱沿山脊游动。','上方大雪晶匀速转动，冰屑成串追进橇旁的雪迹，边角雪花跟着向外扫开。',
(g,t)=>{streaks(g,t,904,968,-307,231,11,'#d6edff');streaks(g,t,408,1098,-326,146,7,'#edfcff');snow(g,t,[937,572,897,796,940,944],12,12,29);glow(g,678+88*Sin(t),590+21*Cos(t),97,'#4fffd3',.24+.11*Sin(t))},
(g,t,s)=>{pose(g,s,0,324,896,132,T*t);flat(g,s,324,1460,0,620);flat(g,s,324,1746,620);pose(g,s,1460,1746,135,1676,.092*Sin(t),6*Cos(t),-6*Sin(t),1,1,0,620);snow(g,t,[1002,1145,1037,1417,945,1679],8,11,8);thread(g,t,[1013,1280,1031,1474,978,1622,919,1699],ice,4,7)});
piece('H04','莓紫色抓娃娃机，电镀金属抓手配粉色弹簧线','抓手的金属亮边经过一次短促闪动，小星币从空隙弹起，向旁边的玩偶堆落下。背景散景灯温和起伏。','抓手吊着星币轻轻回弹，贴着画框的弹簧线跟着伸缩，下方几枚星币依次跳起。',
(g,t)=>{thread(g,t,[890,627,839,594,752,629,714,690],sun,4,9,.1,.3);run(g,t,[748,958,828,805,902,837,931,1072],2,(x,y,p,a,i)=>local(g,x,y,p*T,a,()=>{round(g,0,0,18,honey);ring(g,0,0,15,15,cream,.9,2);star(g,0,0,12,cream)},.32+.68*Math.abs(C(T*p)),1));glow(g,51,1045,91,'#ff97df',.25+.16*Sin(t))},
(g,t,s)=>{flex(g,s,0,679,9*Sin(t),15*(1-Cos(t)),679);pose(g,s,679,1300,997,847,0,0,-13*Sin(t));pose(g,s,1300,1649,78,1539,0,4*Cos(t),-15*Sin(t));pose(g,s,1649,1746,180,1684,.032*Sin(t),0,6*Sin(t));star(g,907,179+14*(1-Cos(t)),14,cream,press(t,.52,.25))});
piece('H05','玫红云海、半透粉云和彩虹折射的暖边','柔软的云絮从画面左侧向后散开，云面留下几缕弯弯的暖色尾迹，彩色星点顺着波峰跟过去。','上方彩虹云朵轻柔起伏，右下方彩带上有一束细光向外奔跑，带动尾部小云朵浮动。',
(g,t)=>{for(let i=0;i<6;i++){let p=P(t+i/6);glow(g,331-315*p,1032+82*p+38*Sin(i*.28),42+51*p,'#ffdbc9',bell(p)*.5)}thread(g,t,[422,1110,336,1113,224,1191,76,1194],cream,5,0,.2,.42);drift(g,t,[69,509,168,551,254,589],5,10,'star',sun,.21,16);drift(g,t,[925,1071,769,1137,731,1205],5,10,'star','#feb3de',0,12)},
(g,t,s)=>{pose(g,s,0,420,155,207,.057*Sin(t),5*Sin(t),-11*Cos(t));flat(g,s,420,1172);flex(g,s,1172,1746,11*Cos(t),7*Sin(t));thread(g,t,[974,1194,1017,1311,964,1473,947,1599,978,1680],cream,5,12,.09,.16);drift(g,t,[191,136,122,198,84,360],3,8,'star',sun,.3,8)});
piece('H06','玻璃雪景球、浅蓝雪尘与微缩小屋的暖灯','球里的雪片缓慢打旋，指尖碰到的一片雪花短暂发亮，冷色弧光轻轻擦过球壳边缘，屋里的暖灯呼吸明灭。','上沿的小雪景球轻轻摇晃，球内有一圈旋转的雪粒，沿边的雪片和底角碎雪相继飘动。',
(g,t)=>{snow(g,t,[246,518,165,668,203,821,121,907],14,11,73);snow(g,t+.34,[622,455,805,656,813,872],12,10,40);shimmer(g,t,755,662,42,cream);thread(g,t,[848,549,783,467,656,398,477,355],ice,5,7,0,.24);glow(g,166,696,41,honey,.49+.27*Sin(t))},
(g,t,s)=>{flyer(g,t,s,887,237,259,.065,5);snow(g,t,[852,78,906,111,935,157,879,182],8,7,11);snow(g,t,[978,266,955,432,986,638],5,10,9)});
piece('H07','通透翠绿芋叶与露珠透镜，叶脉呈薄荷色轮廓光','一颗水珠沿着滑梯般的芋叶从右上滚到叶尖，身后拖着一串更小的水星。叶尖悬着的大露珠泛起高光。','瓢虫所在的小叶轻轻向下点头，叶梢滴落一颗水珠，下面几滴水随碰撞错落起跳。',
(g,t)=>{const k=[897,717,888,817,714,981,518,1090,285,1145,130,1113,61,1158];bubbles(g,t,k,4,17,8,'#abffeb');thread(g,t,k,'#caffde',3.5,7,.03,.14);shimmer(g,t,66,1161,35,cream,.52);bubbles(g,t+.2,[222,1058,143,950,90,903],5,7,8)},
(g,t,s)=>{let k=press(t,.34,.27);pose(g,s,0,248,793,160,.086*k,0,5*k);pose(g,s,248,1460,969,460,.013*Sin(t),0,14*Sin(t));bubbles(g,t-.27,[971,217,960,385,976,649],3,16,5);foot(g,s,t,8,9,.067)});

// I · 趣玩篇
function sugar(g,x,y,r,a){local(g,x,y,0,a,()=>{round(g,0,0,r,'#efb777');round(g,-.09*r,-.17*r,r*.83,'#ffedd0');round(g,-.34*r,-.43*r,.29*r,'#ffffff')})}
function fizz(g,t,x,y,r,col,n,delay=0){let p=P(t-delay),a=bell(p),u=1-(1-p)**3;local(g,x,y,0,a,()=>{glow(g,0,0,r*(1-u*.7),col,.7);for(let i=0;i<n;i++){let th=i*T/n,dx=r*C(th)*(.8+.2*Sin(i*.36)),dy=r*S(th)*(.8+.2*Sin(i*.36));const s=soft(p)*u;bez(g,i%3?col:cream,1.3+1.3*(1-p),dx*s,dy*s+s*s*r*.4,dx*(u+s)/2,dy*(s+u)/2,dx*u,dy*u+r*.24*p*p,dx*u,dy*u+p*p*r*.47);round(g,dx*u,dy*u+p*p*r*.47,2.4,sun)}})}
function kernel(g,x,y,r,a,angle){local(g,x,y,angle,a,()=>{for(let j=0;j<4;j++){const q=j*T/4;let xx=C(q)*r*.49,yy=S(q)*r*.42;round(g,xx,yy,r*.59,'#e28a28');round(g,xx-.04*r,yy-.1*r,r*.53,j===2?'#ffd27e':'#ffe9ae');oval(g,xx-r*.11,yy-r*.39,r*.25,r*.14,-.31,'#fffadb')}oval(g,0,0,r*.46,r*.31,.55,'#ffbb5a');oval(g,0,0,r*.22,r*.17,-.44,'#ca672a')})}
piece('I01','丝滑奶油、半透明糖珠与草莓表面的小颗粒反光','手指在小羊鼻尖点出一小朵奶油，几粒珍珠糖从裱花边缘弹起，裙边洒落淡粉色糖屑。','草莓奶油花蓬松地弹一下，糖珠沿奶油线滚向下方，底侧两朵小奶油花也轻轻弹起。',
(g,t)=>{let v=beat(t);bloom(g,558,803,9+9*v,v,'#fff6da',.3*Sin(t));for(let i=0;i<8;i++){let p=P(t+i*.312),x=i%2?803:113; sugar(g,x+65*Cos(i*.37)+64*(p-.5),944-114*S(p*PI)+22*Sin(i*.28),5+i%5,bell(p))}drift(g,t,[166,1000,290,1115,313,1240],6,5,'confetti','#ffd2c1',0,15);thread(g,t,[865,133,919,253,871,521,902,792],cream,4,9,.15,.2)},
(g,t,s)=>{const k=beat(t);pose(g,s,0,371,913,247,.056*Sin(t),0,0,1+.057*k,1+.048*k);pose(g,s,371,1510,989,1384,0,0,11*Sin(t));pose(g,s,1510,1746,163,1717,0,0,-9*beat(t-.17),1+.075*k,1,0,441);pose(g,s,1510,1746,909,1717,0,0,-15*beat(t-.29),1+.062*k,1,441);run(g,t,[914,248,965,316,945,408],3,(x,y,p,a)=>sugar(g,x,y,7,a))});
piece('I03','粗线漫画的黑胶唱机、霓虹跳格和紫红镜面闪球','黑胶盘的弧形反光绕盘旋转，右侧音箱放出两圈短声波，调音台上几列彩色电平格随着击拍跳动。','上沿镜面球沿轴心轻摆，方形反光在球面横移，下方两组彩色电平柱交替起落。',
(g,t)=>{for(let j=0;j<2;j++)ring(g,171,1099,166,32,'#eafa64',.89,5,-.057,2*T*t+PI*j,.83);for(let j=0;j<2;j++){let p=P(t*2+j*.5);ring(g,951,847,67+109*p,74+102*p,'#d6ff29',bell(p)*.94,6,0,2.33,1.63)}for(let i=0;i<7;i++){let h=Math.floor(2.4+2.2*Sin(3*t+.17*i));for(let j=0;j<h;j++){g.fillStyle=j===3?'#ff6758':'#efef38';g.fillRect(392+i*16,1117-j*8,12,5)}}},
(g,t,s)=>{pose(g,s,0,312,885,19,.058*Sin(t));flat(g,s,312,1648);for(let i=0;i<2;i++){let cx=i?893:126,k=beat(t-i*.12);pose(g,s,1648,1746,cx,1720,0,0,-6*k,1,1+.24*k,i?525:0,i?1053:525)}for(let j=0;j<4;j++){const p=P(t*2+j/4);local(g,805+146*p,138+36*Sin(j*.3),0,bell(p),()=>{g.fillStyle='#fffac4';g.fillRect(-7,-8,14,13)})}star(g,937,110,23,sun,.4+.39*Sin(t*3),PI*t)});
piece('I04','蓝紫色夜空里，烟花由橙红渐变为浅金，座舱的漆面映出红光','远处游乐园上方先后绽开两朵烟花，细小焰尾形成自然弧形后熄灭，座舱栏杆也掠过一条金色反光。','顶沿两束花火依次舒张、垂落，底角隔半拍再开出小朵烟花，接回下一轮。',
(g,t)=>{fizz(g,t,802,461,115,'#ffbe67',21,.18);fizz(g,t,202,317,81,'#ffc4af',15,.56);thread(g,t,[61,1182,370,1163,644,1144,824,1106,860,1019],sun,5,13,.33,.2);thread(g,t,[866,727,895,556,910,330,826,161],sun,3,9,.1,.17)},
(g,t,s)=>{pose(g,s,0,354,864,248,0,0,0,.94+.092*Sin(t),.94+.082*Sin(t));flat(g,s,354,1393);pose(g,s,1393,1746,110,1611,0,0,4*Cos(t),1+.066*Sin(t),1,0,540);pose(g,s,1393,1746,960,1618,0,0,4*Sin(t),1+.05*Cos(t),1,540);fizz(g,t,832,107,94,'#ffa54f',27);fizz(g,t,937,164,66,'#ffc5c9',16,.32);fizz(g,t,77,1495,52,honey,12,.61);fizz(g,t,969,1666,61,sun,17,.75)});
piece('I05','红漆敞篷跑车与铬银反光，暖白灯影化成速度线','绿色出发灯亮一下，前灯的反光沿着车头掠过，车后几道长短不同的橘色光迹迅速向后掠去。','上方方格旗贴着旗杆迎风鼓起，右侧赛道有一道跑动的高光，底下的小旗跟着翻动。',
(g,t)=>{glow(g,35,369,63,'#66ffa9',.5+.38*Sin(t));glow(g,667,1068,63,'#ffcf83',.34+.3*Cos(2*t));thread(g,t,[468,963,631,936,782,912,913,921],cream,5,11,.25,.23);streaks(g,t,285,913,-283,-106,6,'#ffb14c');streaks(g,t+.3,143,1167,-189,-128,5,'#ffdeb2')},
(g,t,s)=>{g.save();g.translate(84,52);g.transform(.96+.049*Sin(2*t),.065*Sin(2*t),0,1,0,0);g.translate(-84,-52);flat(g,s,0,300);g.restore();flat(g,s,300,1746,509);pose(g,s,300,1746,113,1684,.069*Sin(2*t),7*Cos(2*t),0,1,1,0,509);thread(g,t,[955,1207,1019,1328,1034,1466,989,1596,927,1677],sun,4,12,.02,.24)});
piece('I06','电影厅暖红灯光、奶油爆米花和双色立体眼镜的镜片反射','几朵爆米花从桶沿分批弹出，有大有小，沿抛物线翻转着落向两侧。镜片上掠过一线放映机的反光。','上缘迷你爆米花桶先压低再弹起，桶口几朵爆米花跟着跳起，散落的几颗往下滚。',
(g,t)=>{for(let i=0;i<8;i++){const p=P(t+.347*i),d=i%2?1:-1;kernel(g,474+d*(207+194*p+26*Cos(i*.31)),1027-(206+89*Sin(i*.38))*S(p*PI)+p*96,13+6*Sin(.28*i),bell(p),p*6*d)}thread(g,t,[364,850,437,849,491,836],cream,4,4,0,.21);thread(g,t,[551,885,626,894,681,913],cream,3,4,.41,.28)},
(g,t,s)=>{let k=beat(t);pose(g,s,0,259,887,244,.057*Sin(t),0,-12*k,1+.03*k,1-.075*k);pose(g,s,259,1460,978,469,.023*Sin(t),0,18*Cos(t));for(let i=0;i<4;i++){let p=P(t+.227*i);kernel(g,812+52*i+8*Cos(p),96-64*S(PI*p),13,bell(p),6*p)}foot(g,s,t,5,9,.025)});
piece('I08','果冻表面有通透覆盆子色折射，失重气泡和糖星透着软光','果冻台面从落点向两边荡出弯曲的亮边，两簇透明气泡飘向空中，失重的小糖星顺着弧线翻转上升。','上沿星形软糖与草莓漂浮着翻动，像果冻一样略微压扁再回弹。右侧一串小泡泡带动底边泡泡一起浮起。',
(g,t)=>{for(let i=0;i<2;i++){let p=P(t+i*.5);ring(g,499,1114,54+p*398,3+25*p,'#ffdbcb',bell(p)*.82,4,.014)}bubbles(g,t,[122,1080,75,895,154,660],6,15,21,'#ff9be0');bubbles(g,t+.42,[720,1102,816,918,917,728],5,16,27,'#ffa2cf');run(g,t,[589,1066,715,962,862,737],2,(x,y,p,a)=>star(g,x,y,14,'#fff0bd',a,T*p))},
(g,t,s)=>{let k=Sin(t);pose(g,s,0,281,884,145,.153*k,5*Cos(t),11*k,1+.071*Sin(t*2),1-.064*Sin(t*2));pose(g,s,281,1460,977,565,0,5*Cos(t),-14*Sin(t));bubbles(g,t,[966,765,952,452,972,255],5,14,9,'#f2b6ff');foot(g,s,t,8,8,.052)});

})(window.WXMoves);
;
/* 江南、青绿、花笺、泼彩、水彩、敦煌、洒金、像素灯会。主图 957×1278，挂件 1053×1746。 */
(function(){
'use strict';
const book=window.WXMoves, PI=Math.PI, TAU=2*PI, cos=Math.cos,sin=Math.sin, S=x=>sin(x*TAU), C=x=>cos(x*TAU), p=x=>x-Math.floor(x), ease=x=>.5-.5*C(x), bell=x=>Math.max(0,sin(PI*x)), GOLD='#ffda81',MILK='#fff5cf',JADE='#a4f0e8',INK='#789497',SNOW='#e5f8ff',ROSE='#ffa898';
const iRand=i=>p(Math.sin((i+1)*12.9898+4.53)*43758.5453);
function guard(g,mark,id){
 g.beginPath();
 if(mark){
   g.rect(0,0,1053,1746);g.rect(126,322,801,396);
   g.moveTo(359,1206);g.lineTo(694,1206);g.lineTo(694,1326);g.lineTo(909,1326);g.lineTo(909,1650);g.lineTo(144,1650);g.lineTo(144,1326);g.lineTo(359,1326);g.closePath();
 }else{g.rect(0,0,957,1278);if(id[0]==='O')g.rect(270,208,350,390);else if('RMP'.includes(id[0]))g.rect(248,208,461,396);else g.rect(78,208,801,396);g.rect(311,1092,335,186)}
 g.clip('evenodd');
}
function play(id,action,edge,material,main,mark){
 const wrap=(f,m)=>(g,t,src,H)=>{
  g.save();try{guard(g,m,id);g.lineCap='round';g.lineJoin='round';f(g,p(t),src,H)}finally{g.restore()}
 };
 book[id]={action,edge,material,main:wrap(main,false),mark:wrap(mark,true)};
}
function pose(g,x,y,a,sx,sy,f){
 g.save();g.translate(x,y);if(a)g.rotate(a);g.scale(sx,sy);f();g.restore()
}
function oval(g,x,y,r,ry,col,alpha=1,angle=0){
 if(alpha<=0||r<=0||ry<=0)return;
 g.save();g.globalAlpha*=alpha;g.fillStyle=col;g.beginPath();g.ellipse(x,y,r,ry,angle,0,TAU);g.fill();g.restore()
}
function glow(g,x,y,r,c,a,sy=1){
 if(a<=0||r<=0)return;
 pose(g,x,y,0,1,sy,()=>{const v=g.createRadialGradient(0,0,0,0,0,r);v.addColorStop(0,c);v.addColorStop(.36,c+'85');v.addColorStop(1,c+'00');g.globalAlpha*=a;g.fillStyle=v;g.fillRect(-r,-r,2*r,2*r)})
}
function path(g,pts,c,w=2,a=1){
 if(a<=.001||w<=0)return;
 g.save();g.globalAlpha*=a;g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(pts[0],pts[1]);
 for(let i=2;i<pts.length;i+=2)g.lineTo(pts[i],pts[i+1]);g.stroke();g.restore()
}
function arc(g,x,y,rx,ry,c,w,a,st=0,len=TAU,rot=0){
 if(a<=.001||rx<=0||ry<=0)return;
 g.save();g.globalAlpha*=a;g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.ellipse(x,y,rx,ry,rot,st,st+len);g.stroke();g.restore()
}
function xy(q,u){
 const v=1-u;
 if(q.length===4)return[q[0]*v+q[2]*u,q[1]*v+q[3]*u];
 if(q.length===6)return[q[0]*v*v+2*q[2]*v*u+q[4]*u*u,q[1]*v*v+2*q[3]*v*u+q[5]*u*u];
 return [0,1].map(k=>v*v*v*q[k]+3*v*v*u*q[2+k]+3*v*u*u*q[4+k]+u*u*u*q[6+k])
}
function tail(g,t,q,c,w=3,a=.8,len=.27,head=1){
 const u=p(t),alpha=bell(u)**.65;
 for(let i=0;i<11;i++){
   const f=i/11,b=Math.max(0,u-len*(1-f)),e=Math.max(0,u-len*(1-(i+1)/11));
   if(e>b)path(g,[...xy(q,b),...xy(q,e)],c,w*(.2+f*.8),a*alpha*(.2+.8*f))
 }
 if(head)oval(g,...xy(q,u),w*head,w*head,c,a*alpha)
}
function spark(g,x,y,r,c=GOLD,a=1,ang=0){
 if(r<.4||a<=.001)return;
 pose(g,x,y,ang,1,1,()=>{
 g.globalAlpha*=a;g.beginPath();g.moveTo(0,-r);for(let i=0;i<4;i++){
 g.quadraticCurveTo(0,0,r*.8,0);g.rotate(PI/2)}
 g.closePath();g.fillStyle=c;g.fill();
 })
}
function glowStar(g,x,y,r,t,col=GOLD){
 const z=ease(t);glow(g,x,y,r*2.1,col,.27+.32*z);spark(g,x,y,r*(.48+.7*z),MILK,.66+.34*z,S(t)*.18)
}
function lens(g,x,y,r,a,col,v=1,wide=.35){
 pose(g,x,y,a,1,1,()=>{g.globalAlpha*=v;g.fillStyle=col;g.beginPath();g.moveTo(-r,0);g.bezierCurveTo(-.26*r,-wide*r*1.6,.35*r,-wide*r,r,0);g.bezierCurveTo(.5*r,wide*r,-.18*r,wide*r*1.1,-r,0);g.fill();
 path(g,[-r*.77,0,r*.28,-r*.09],MILK,Math.max(1,r*.09),.58)})
}
function petal(g,x,y,r,a,c,op,flip=1){
 pose(g,x,y,a,1,.22+.78*Math.abs(flip),()=>{g.globalAlpha*=op;
 g.fillStyle=c;g.beginPath();g.moveTo(-r,0);g.bezierCurveTo(-.16*r,-1.05*r,1.17*r,-.95*r,.87*r,-.06*r);g.bezierCurveTo(1.08*r,.91*r,-.23*r,.67*r,-r,0);g.fill();
 path(g,[-r*.86,0,.22*r,-r*.21],MILK,Math.max(.9,r*.14),.68)})
}
function bloom(g,x,y,r,t,cols=[ROSE,MILK],n=5,op=1){
 for(let i=0;i<n;i++){const a=TAU*(i/n+t);petal(g,x+.49*r*cos(a),y+.49*r*sin(a),r*.53,a,cols[i%cols.length],op)}
 oval(g,x,y,r*.19,r*.19,GOLD,.92*op)
}
function float(g,t,q,n,r,col,kind='petal',wind=14,op=.9){
 for(let i=0;i<n;i++){
 const u=p(t+i/n),v=bell(u),[cx,cy]=xy(q,u),x=cx+wind*(S(u+i*.27)+.65*(iRand(i)-.5))*v,y=cy+wind*.46*C(u+i*.54)*v,rr=r*(.61+.47*iRand(i*3)),a=2.5*u+S(u+i*.83)*.8+i*.9,alpha=op*v**.5,cc=Array.isArray(col)?col[i%col.length]:col;
 if(kind==='leaf')lens(g,x,y,rr,a,cc,alpha,.2+.21*Math.abs(C(u+i*.75)));
 else if(kind==='petal')petal(g,x,y,rr,a,cc,alpha,C(u+i*.18));
 else if(kind==='bloom')bloom(g,x,y,rr,a/TAU,[cc,cc],4,alpha);
 else if(kind==='snow')flake(g,x,y,rr,a,cc,alpha);
 else if(kind==='foil')foil(g,x,y,rr,a,cc,alpha);
 else if(kind==='bubble'){arc(g,x,y,rr,rr,cc,2,alpha);oval(g,x-.31*rr,y-.37*rr,rr*.25,rr*.25,MILK,alpha)}
 else {oval(g,x,y,rr*.79,rr,cc,alpha,a);oval(g,x-rr*.2,y-rr*.35,rr*.28,rr*.25,MILK,alpha)}
 }
}
function flake(g,x,y,r,a,c,op){
 pose(g,x,y,a,1,1,()=>{for(let j=0;j<6;j++){path(g,[0,0,r,0],c,Math.max(1,r*.15),op);if(r>5)path(g,[r*.87,-.25*r,r*.58,0,.87*r,r*.25],c,Math.max(1,r*.11),op);g.rotate(PI/3)}})
}
function foil(g,x,y,r,a,c,o){
 pose(g,x,y,a,1,.24+.76*Math.abs(sin(a)),()=>{g.globalAlpha*=o;g.fillStyle=c;g.beginPath();g.moveTo(-r,-.34*r);g.lineTo(.58*r,-.83*r);g.lineTo(.87*r,.34*r);g.lineTo(-.41*r,.83*r);g.fill();path(g,[-r,-.34*r,.58*r,-.83*r],MILK,1.5,.81)})
}
function ripple(g,t,x,y,rx,ry,c=MILK,n=2,op=.82){
 for(let i=0;i<n;i++){
 const u=p(t+i/n),a=(1-u)**.6*bell(u)**.4*op,sc=.2+.8*u;
 arc(g,x,y,rx*sc,ry*sc,c,2.8*(1-u)+.9,a,.21+u*.85,2.47);
 arc(g,x,y,rx*sc,ry*sc,c,2.5*(1-u)+.8,a*.86,3.2+u*.78,2.39);
 arc(g,x+9,y+3,rx*sc,ry*sc,c,1.4,a*.9,1.1,1.45)
 }
}
function wet(g,t,x,y,w,h,n=15,c=SNOW){
 for(let i=0;i<n;i++){let a=p(t*2+iRand(i*2)),X=x+w*iRand(i*3+4)-a*19,Y=y+a*h;
 path(g,[X,Y,X-3,Y+18+10*iRand(i)],c,.8+1.4*iRand(i+1),.5*bell(a))}
}
function fire(g,x,y,t,r=1){
 const z=S(t*3)+.38*S(5*t+.22);
 glow(g,x,y-4*r,75*r,'#ffad43',.54+.15*z);
 pose(g,x,y,.15*S(3*t),r,r*(1+.14*z),()=>{
 g.fillStyle='#ffbe3b';g.beginPath();g.moveTo(0,-23);g.bezierCurveTo(-5,-11,-14,3,-1,3);g.bezierCurveTo(11,4,7,-10,0,-23);g.fill();oval(g,0,-4,3.5,7,MILK,.98)})
}
function mote(g,t,q,n=6,r=4,c=GOLD,w=10){
 for(let i=0;i<n;i++){
 const u=p(t+i/n),a=bell(u),[x,y]=xy(q,u),X=x+w*S(i*.65+u)*a,Y=y+w*.54*C(u+i*.31)*a,sz=r*(.62+.72*iRand(i));
 glow(g,X,Y,sz*3.4,c,.5*a);oval(g,X,Y,sz,sz,c,a);oval(g,X,Y,sz*.5,sz*.5,MILK,a)
 }
}
/* 按源图透明的水平间隙切分。相连的细线围绕固定接点做刚性微转。 */
function piece(g,src,y,h,x0,y0,dx=0,dy=0,rot=0,sx=1,sy=1,op=1,x=0,w=1053){
 if(h<=0||op<=0)return;
 pose(g,x0+dx,y0+dy,rot,sx,sy,()=>{g.globalAlpha*=op;g.drawImage(src,x,y,w,h,x-x0,y-y0,w,h)})
}
function parts(g,t,src,cut,pivot,x=0,y=0,rot=0,sx=1,sy=1,style=0){
 piece(g,src,0,cut,pivot[0],pivot[1],x,y,rot,sx,sy);
 piece(g,src,cut,1200-cut,0,0);
 for(let i=0;i<2;i++){
  const a=S(t+i*.4+.13),l=i?527:0,w=i?526:527;
  piece(g,src,1200,546,l+180,1690,style===1?0:3.3*a,style===1?0:3*C(t+i*.47),0,1,1,.9+.1*a,l,w)
 }
}
function edgeDrift(g,t,right,c,shape,r=7,n=4,end=768,start=250){
 const x=right?977:78,d=right?-1:1;
 float(g,t,[x+d*41,start,x-d*29,start+121,x+d*30,end-170,x,end],n,r,c,shape,14)
}
function fallSnow(g,t,x,y,w,h,n,r){
 for(let i=0;i<n;i++){const u=p(t+iRand(9*i+1)),X=x+w*iRand(i)+18*S(u+i),Y=y+h*u,rr=r*(.24+.8*iRand(2*i+4)),a=bell(u)**.55;
 if(i%5===0)flake(g,X,Y,rr*1.55,i+u,SNOW,a*.96);else oval(g,X,Y,rr,rr,SNOW,a*.91)}
}
function splash(g,t,x,y,n=8,r=58,c=SNOW){
 for(let i=0;i<n;i++){
 const u=p(t+i/n),a=bell(u),X=x+(i%2?1:-1)*(u+.15)*r*(.38+.77*iRand(i)),Y=y-r*(.46+.81*iRand(i*4))*4*u*(1-u),s=(2+4*iRand(i))*a;
 oval(g,X,Y,s*.67,s*1.4,c,a,(i%2?1:-1)*(.23+.7*u));oval(g,X-1,Y-2,s*.42,s*.82,MILK,a)
 }
}

// 烟雨江南
play('J02','细雨顺着黑瓦斜落，燕喙下方的新柳轻摆，一片嫩叶旋到伸出的掌心前，窗下河面接连泛起小圈。','画外衔柳燕向左下轻掠后回升，翼尖跟着转向，柳叶沿右缘错落飘下，底边疏叶随风错开。','淡墨纸面留住湿润的青灰层次，细雨用断续的冷白丝线，叶片有克制的浅绿透光。',
 (g,t)=>{
 wet(g,t,0,395,118,458,15);wet(g,t,841,418,131,505,16);wet(g,t,360,604,220,202,10);
 const a=S(t)*.14;
 pose(g,711,746,a,1,1,()=>{path(g,[0,0,-19,5,-43,20,-67,54,-76,87],'#718042',2.5,.88);[[20,9],[44,22],[61,46],[73,73]].forEach(([x,y],i)=>lens(g,-x+(i%2?-8:9),y+6,13,i%2?-1:.96,'#92a65b',.84,.29))});
 float(g,t,[686,772,645,736,590,820,586,851],1,16,'#a8bc69','leaf',9);
 ripple(g,t,813,1223,73,12,SNOW,2,.87);ripple(g,t+.46,705,1173,42,8,SNOW,1)
 },(g,t,s)=>{
 parts(g,t,s,314,[851,139],-19*S(t),12*S(t)+4*C(2*t),-.077*C(t)+.017*S(t*2),1,1+.045*S(3*t));
 float(g,t,[795,152,874,294,975,165,978,389],3,14,['#94c96e','#c9dc8c'],'leaf',16);
 edgeDrift(g,t+.16,true,['#84ae69','#b9c97b'],'leaf',11,3,694,320);
 float(g,t,[56,1423,105,1475,64,1618,114,1687],3,9,'#8ab776','leaf',8)
});
play('J03','石桥中央的纸灯由芯向外暖亮两次，灯纸上的金色明暗随之收放，桥洞下的水面映出一组稍慢半拍的细碎灯影。','檐外纸灯围绕吊点缓缓往复摆动，穗下几颗金粉随摆幅落向左沿，底角水纹向两侧荡开。','宣纸上的朱红纸灯透出杏黄暖光，墨蓝水面用极细的横向亮笔表现倒影。',
 (g,t)=>{
 const q=ease(2*t-.08)*(.84+.16*C(t-.25)),dx=4*S(t*3),hot=815+5*C(t*2);
 // 透光纸罩的暗部、灯芯和打在石栏上的暖光分开计算。
 glow(g,506,810,138,'#ff832b',.08+.59*q);
 g.save();g.beginPath();g.moveTo(482,761);g.bezierCurveTo(444,770,446,837,480,857);g.lineTo(533,857);g.bezierCurveTo(566,838,571,778,532,761);g.closePath();g.clip();
 oval(g,507,811,60,66,'#a72713',.45*(1-q));glow(g,507+dx,hot,40+46*q,'#ffbd31',.47+.49*q,1.26);
 glow(g,506+dx,hot,16+38*q,'#fff5c4',.49+.5*q,1.13);
 oval(g,506+dx,hot,5+7*q,10+11*q,'#fffbd5',.32+.51*q);
 for(let i=0;i<6;i++){const y=768+16*i;arc(g,506,y,60,5,'#b63716',2.2,.56-.25*q,.1,2.95);arc(g,506,y+2,57,5,'#ffe7a0',2.6,.68*q,.18,2.78)}
 g.restore();
 glow(g,506,872,115,'#ff9e37',.08+.55*q,.28);mote(g,t,[476,792,404,766,427,726],4,3.8,'#ffcf67',8);
 mote(g,t+.21,[546,787,576,772,555,734],3,3.7,MILK,7);
 const reflected=ease(2*t-.28);
 glow(g,505,1068,87,'#ffba78',.32*reflected,.27);
 for(let i=0;i<6;i++){const u=p(t+i*.19),x=498+24*S(u),y=1054+i*6+3*S(u);path(g,[x-14-i*3,y,x+16+i*3,y+1.5*S(u)],i%2?'#ffa16e':MILK,3.2,(.21+.73*reflected)*bell(u))}
 for(let i=0;i<9;i++){const u=p(t+i*.21),x=(i%2?264:702)+16*S(u),y=1111+i*15+6*u;path(g,[x-25,y,x+25,y+1.5*S(u)],'#f7bf8b',3.2,.83*bell(u))}
 ripple(g,t+.32,208,1203,91,13,MILK,1,.58)
 },(g,t,s)=>{
 const z=.085*S(t),q=ease(2*t-.08);
 parts(g,t,s,700,[172,17],0,0,z);
 glow(g,172-113*z,129,96,'#ffbd54',.16+.67*q);
 glow(g,172-115*z,136,52,'#fff0af',.74*q);
 mote(g,t,[166-z*224,238,76,315,105,468,75,656],9,7.8,GOLD,14);
 ripple(g,t,886,1691,65,13,GOLD,2)
});
play('J04','莲灯中央的小焰左右轻晃，亮度随火尖高低改变，细长波圈从花底一圈圈推开，零星朱瓣顺水漂向右下。','画外莲灯沿短弧轻轻浮沉，灯芯与船边同拍，侧沿一串薄瓣漂下，边底水纹回应余波。','以淡胭脂晕开纸莲边缘，用半透明琥珀光和断笔的银白波纹保留江南水色。',
 (g,t)=>{
 fire(g,558,1051,t,.94);glow(g,554,1064,93,'#ffad78',.48+.28*S(2*t),.46);
 ripple(g,t,558,1080,214,26,'#ffe5bd',3,.95);
 float(g,t,[647,1078,744,1118,845,1094,927,1175],3,11,['#ffaca4','#eb927a'],'petal',9);
 for(let i=0;i<8;i++){const y=1086+10*i,x=751+8*i+11*S(t+i*.21);path(g,[x-22,y,x+34,y-2],MILK,2.4,.55*ease(t*2+i*.11))}
 },(g,t,s)=>{
 const x=10*C(t),y=9*S(t);
 parts(g,t,s,303,[878,146],x,y,.05*S(t+.21));
 fire(g,882+x,119+y,t,.96);ripple(g,t+.17,880+x,198+y,91,16,'#ffddb0',2);
 edgeDrift(g,t,true,['#ffd7b6','#f29c91'],'petal',11,4,715,246);
 float(g,t,[84,1421,31,1510,86,1587,106,1693],3,10,ROSE,'petal',14)
});
play('J06','梅花枝头先落几粒积雪，重瓣梅上轻轻飘下一枚朱红花瓣，远处的河面与廊檐前各有一层不同大小的飞雪。','画外梅枝像被细雪压低再回弹，浅蓝雪晶从右缘缓慢打转，落向下角的红梅。','墨色枯枝和暖朱梅瓣保留飞白，雪点近大远小，六角冰晶用淡蓝细线描出。',
 (g,t)=>{
 fallSnow(g,t,586,465,344,570,23,5.8);fallSnow(g,t+.19,28,500,97,533,10,3.8);fallSnow(g,t+.55,186,606,300,96,10,2.8);
 float(g,t,[725,662,856,726,634,825,735,986],2,15,['#cd4b47','#eb716a'],'petal',24);
 float(g,t+.09,[787,578,805,601,804,664],4,4.5,SNOW,'drop',16);
 ripple(g,t+.48,828,1205,62,10,SNOW,1)
 },(g,t,s)=>{
 parts(g,t,s,303,[982,58],0,1,-.071*S(t)-.017*S(2*t-.15));
 edgeDrift(g,t,true,SNOW,'snow',14,3,935,250);fallSnow(g,t+.44,61,1395,39,310,10,6.3);
 float(g,t+.19,[888,123,874,188,976,238,980,375],1,12,'#df584f','petal',20)
});
play('J08','金黄枇杷熟果下结出一颗透明雨滴，沿枝尖坠入左下河面，水圈错开扩散。另一片绿叶轻轻掠过石岸。','左侧枇杷枝在风中微倾，枝尾与画内树枝的接点保持固定，细小雨珠沿枝叶滑下，浅叶在底部打转。','淡花青湿墨衬托果皮上的蜡黄微光，水滴留白，水纹轻薄。',
 (g,t)=>{
 wet(g,t,0,484,87,410,13);wet(g,t,845,498,107,566,13);
 const u=p(t),q=Math.min(1,u/.63),X=102+6*S(q*.5),Y=820+222*q*q;
 if(u<.63){oval(g,X,Y,5,7+4*q,'#b4d5d2',.94);oval(g,X-1,Y-3,2.8,4,'#faffff',.97)}
 ripple(g,t+.38,102,1042,88,14,SNOW,2);ripple(g,t,66,1149,66,11,MILK,1);
 float(g,t+.4,[153,813,230,894,80,988,147,1066],1,17,'#7a9858','leaf',15);
 glow(g,246,850,33,'#ffb630',.16+.27*ease(t))
 },(g,t,s)=>{
 parts(g,t,s,798,[38,757],0,0,.024*S(t));
 tail(g,t,[138,178,85,271,89,504,75,686],MILK,3.5,.91,.12,1.62);
 float(g,t+.38,[162,120,149,225,62,235,81,414],2,12,['#a2b971','#c0d19b'],'leaf',17);
 float(g,t,[980,1556,967,1663,887,1691],2,11,'#d2dfb9','leaf',11)
});
// 青绿山水
function cascade(g,t,curve,n,spread,s=1){
 for(let j=0;j<n;j++){
 const bend=(iRand(j)-.5)*spread,q=curve.map((v,i)=>i%2?v+(iRand(j+5)-.5)*12:v+bend*(.43+.63*i/curve.length));
 tail(g,2*t+iRand(j+13),q,j%3===0?JADE:SNOW,(2.4+3.4*iRand(j))*s,.5+.44*iRand(6*j),.21+.15*iRand(j+1),0)
 }
}
function song(g,t,x,y,l,amp,col,w,opacity){
 const dots=[];for(let i=0;i<42;i++){const u=i/41;dots.push(x+u*l,y+amp*S(2.4*u-t)*bell(u))}
 path(g,dots,col,w,opacity)
}
play('K02','远山水帘分成数股，沿右侧崖壁先缓后急地落进潭里，崖底腾起一簇水雾，几滴细水落在摊开的掌心。','右上翠鸟沿尖喙方向俯冲再抬起，鸟喙下方的水珠沿弧线一颗接一颗坠向瀑口，底部水花随落点荡开。','延续石青、石绿叠染的山水质感，瀑布以细银线和薄青水雾交错，水滴有明暗两面。',
 (g,t)=>{
 cascade(g,t,[865,647,791,666,814,798,741,933],17,115);
 cascade(g,t+.25,[830,667,752,718,744,879,706,924],6,64,.71);
 splash(g,2*t,758,964,13,43,SNOW);
 for(let i=0;i<5;i++){const u=p(t+i*.2);glow(g,770+88*S(u),973-55*u,49+40*u,SNOW,.28*bell(u),.52)}
 float(g,t,[600,828,577,791,555,803,551,861],4,5.7,JADE,'drop',14);ripple(g,t,713,1067,83,13,SNOW,2)
 },(g,t,s)=>{
 parts(g,t,s,840,[953,803],0,0,-.022*S(t),1,1-.020*S(t));
 float(g,t,[807,223,883,369,984,183,970,489],4,9.5,JADE,'drop',14);
 tail(g,t+.3,[973,312,946,543,1006,654,951,807],SNOW,3.4,.77,.16,1.5);
 splash(g,t,170,1684,7,36,JADE);ripple(g,t,168,1694,78,12,JADE,2)
});
play('K03','一颗细金星从石阶边逐级跳起，越过中间一级后落向指间；指尖的星芒舒展，再缓缓收回。','画外云头托着星星小幅起伏，四角星长短交替，金色星尘循右沿朝上飞回云层，底部山线亮起。','青金云气与点金山石保持纸本质感，星光有清晰的金芯和柔和的浅黄外晕。',
 (g,t)=>{
 const u=t,stops=[[154,1115],[283,1063],[450,1014],[531,963],[514,877],[532,791]],v=Math.min(.9999,u*1.36),i=Math.floor(v*5),f=p(v*5),[x,y]=xy([...stops[i],...stops[i+1]],f),h=41*bell(f),a=bell(u)**.4;
 glow(g,x,y-h,38,GOLD,.53*a);spark(g,x,y-h,16,GOLD,a,TAU*t);
 for(let k=0;k<5;k++){const b=p(u-k*.146);if(b<.31)ripple(g,b/.31,...stops[k],47,8,GOLD,1)}
 glowStar(g,532,791,23,t+.52);mote(g,t,[548,784,570,751,535,679],5,3.4,GOLD,11)
 },(g,t,s)=>{
 const y=10*S(t),x=5*C(t);
 parts(g,t,s,324,[878,115],x,y,.024*S(t+.15));
 glowStar(g,884+x,107+y,41,2*t);
 mote(g,t,[956,655,998,527,959,347,893,186],9,4.9,GOLD,11);
 tail(g,t,[92,1693,141,1662,198,1689,262,1713],MILK,3,.94,.27,1.33)
});
play('K05','从指尖落下晶莹的水珠，锦鲤跃起处溅出一圈碎水花，内外涟漪沿碧潭扩散，尾鳍旁跟出两道金色弧光。','上沿锦鲤向斜上方轻跃，回落时鱼尾带出弧形水珠，青金水滴沿右侧落回下角的金色水纹。','孔雀青的水面保留石色颗粒感，鱼鳞用金橘细光，飞溅的水花清透留白。',
 (g,t)=>{
 ripple(g,t,519,1076,225,41,'#ffe5a2',3,.87);ripple(g,t+.13,538,1074,154,26,JADE,2,.72);
 splash(g,t*2,525,1073,15,77,SNOW);float(g,t,[455,968,468,988,466,1027],2,5,JADE,'drop',4);
 tail(g,t,[539,1059,624,1100,643,1144,536,1199],GOLD,4,.95,.37,0);tail(g,t+.11,[555,1074,651,1115,604,1164,572,1189],MILK,2.5,.9,.23,0)
 },(g,t,s)=>{
 parts(g,t,s,305,[873,141],10*S(t),13*C(t),.111*S(t-.12));
 float(g,t,[900,198,1047,117,956,366,980,620],4,10.5,[JADE,MILK],'drop',14);
 splash(g,t,886,234,6,51,JADE);ripple(g,t+.4,186,1694,91,14,GOLD,2);
 float(g,t+.17,[75,1429,29,1560,93,1679],3,9,JADE,'drop',12)
});
play('K07','右手边的桥索先绷出一条短金线，亮纹沿绳捻奔向右端木桩，索桥下方有两片红叶翻转而过，早雾里露出的细瀑顺势落下。','金色波动从右侧桥桩下的悬索传到画外桥头，绳纹依次泛亮，桥桩固定不漂移，底角几颗秋色露珠轻跳。','小青绿山水上以赭金勾索，谷底用薄白水雾，秋叶只留少量朱砂。',
 (g,t)=>{
 // 高光从握绳处穿过两枚绳结，准确沿最外一段弧形缆绳移动。
 const rope=[773,879,806,875,869,850,906,840];
 const [x,y]=xy(rope,t),v=bell(t)**.48;
 glow(g,x,y,35,GOLD,.85*v,.62);tail(g,t,rope,'#fff2b2',7.5,.98,.49,1.11);
 for(let i=0;i<9;i++){const [X,Y]=xy(rope,i/8);path(g,[X-5,Y+6,X+4,Y-7],MILK,3.6,ease(t-i*.084)**4)}
 for(let j=0;j<3;j++)tail(g,t-.075*j,[897,847-j*8,915,838-j*9,937,841-j*8,954,831-j*7],GOLD,4.7,.98,.42,1.16);
 tail(g,t+.39,[835,874,827,925,811,1037,788,1067],'#ffdc79',4.3,.94,.38,1.1);
 // 朱砂枫叶随峡谷上升气流翻面，避开桥板上的人和羊。
 for(let j=0;j<2;j++){
  const u=p(t+j*.5),a=bell(u)**.43,[X,Y]=xy(j?[8,873,186,901,100,1055,273,1108]:[15,904,120,861,60,1043,218,1097],u);
  pose(g,X+19*S(u),Y+10*C(2*u),2.86*u+S(u)*.72+j,.72+.13*j,.21+.62*Math.abs(C(u*1.5+j*.28)),()=>{
   g.globalAlpha*=a*.88;const dye=g.createLinearGradient(-14,-24,14,14);dye.addColorStop(0,'#ec9355');dye.addColorStop(.46,j?'#b93720':'#d76a2c');dye.addColorStop(1,'#9d301f');g.fillStyle=dye;
   g.beginPath();poly(g,[0,-30,6,-14,13,-18,10,-6,24,-13,21,-2,29,0,14,8,21,15,5,14,0,19,-5,14,-21,16,-16,9,-29,2,-21,-1,-24,-12,-9,-6,-13,-18,-6,-14]);g.fill();
   path(g,[0,27,0,-20],GOLD,1.52,.7);path(g,[-19,-3,0,10,18,-3],GOLD,1.2,.63)
  })
 }
 cascade(g,t,[94,882,92,905,112,893,103,936],6,19,.93);
 cascade(g,t+.29,[104,943,134,963,118,1014,140,1048],9,35,1.07);
 for(let i=0;i<4;i++){const a=p(t+i*.25);glow(g,132+29*S(a),1040-a*27,34,SNOW,.29*bell(a),.52)}
 },(g,t,s)=>{
 parts(g,t,s,802,[971,773],0,0,0);
 const wire=[973,771,958,489,975,255,906,197];
 const [x,y]=xy(wire,t);glow(g,x,y,29,'#ffe48f',.81*bell(t));tail(g,t,wire,GOLD,7.6,.99,.33,1.08);
 for(let i=0;i<2;i++){
 const q=[962,125+29*i,926,160+37*i,870,145+53*i,823,101+43*i],u=p(t+.23-i*.17);
 const [X,Y]=xy(q,u);glow(g,X,Y,29,JADE,.89*bell(u));tail(g,u,q,i?GOLD:JADE,6.7,.98,.47,1.1)
 }
 for(let i=0;i<3;i++){const u=p(t+i*.33);oval(g,107+i*45,1695-33*bell(u),7.8,7.8,i===1?'#dc583c':GOLD,.94)}
});
play('K08','指尖落弦处交错传出两道短颤动，弦上的金光向左滑出琴尾，穿过松枝下的青气，松针顺着余韵打旋。','左侧细长弦波由下往上依次传到山雀喙边，衔松针的山雀绕接点轻轻点头，底部音纹错开浮动。','石绿苍松和赭色琴木仍清楚可见，声波使用纤细的浅青与淡金双线。',
 (g,t)=>{
 for(let j=0;j<4;j++)song(g,3*t+j*.19,264,1016+j*5,414,2.6+3.7*ease(t+j*.24),j%2?MILK:GOLD,1.55,.79);
 tail(g,t*2,[600,1019,400,1013,255,1024],MILK,3.7,.95,.3,1);
 for(let i=0;i<3;i++)tail(g,t+i*.18,[259,1014,164,1017-i*12,92,903+i*12,9,944-i*14],i%2?GOLD:JADE,2.8,.85,.54,0);
 float(g,t,[207,823,130,872,151,929,67,997],3,12,'#829967','leaf',11)
 },(g,t,s)=>{
 parts(g,t,s,1100,[101,774],0,0,.017*S(t)+.004*S(3*t));
 for(let i=0;i<3;i++)tail(g,t+i*.2,[75+i*5,777,88+i*7,589,79+i*8,281,138,187],i%2?GOLD:JADE,2.6,.91,.26,1.23);
 song(g,2*t,786,1686,155,7,GOLD,2.4,.81)
});
// 没骨花笺
function poly(g,pts){
 g.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)g.lineTo(pts[i],pts[i+1]);g.closePath()
}
/* 只分离原有挂件里的单个物件。底层的花瓣、细绳、枝梗均保留。 */
function isolate(g,s,pts,x,y,dx,dy,a,sx=1,sy=1){
 g.save();g.beginPath();g.rect(0,0,s.width,s.height);poly(g,pts);g.clip('evenodd');g.drawImage(s,0,0);g.restore();
 pose(g,x+dx,y+dy,a,sx,sy,()=>{g.translate(-x,-y);g.beginPath();poly(g,pts);g.clip();g.drawImage(s,0,0)})
}
function wing(g,x,y,len,r,a,c,v){
 pose(g,x,y,a,1,1,()=>{
 oval(g,len*.49,0,len*.51,r,c,v);arc(g,len*.49,0,len*.51,r,MILK,1.7,v*.88);
 for(let i=-1;i<=1;i++)path(g,[0,0,len*.68,i*r*.72],MILK,1.2,.78*v)
 })
}
function steam(g,t,x,y,r,c='#fff7e4'){
 for(let i=0;i<3;i++){
 const u=p(t+i/3),a=bell(u);
 for(let j=0;j<13;j++){
 const f=j/13,v=(u*.62+f*.38);
 const X=x+(i-1)*r*.22+r*.15*S(v*1.3+i*.28),Y=y-v*r;
 glow(g,X,Y,r*(.068+.111*v),c,.18*a*bell(f+.001),1.25)
 }
 }
}
play('L01','簪在羊耳边的海棠花蕊轻轻舒开，左上的花枝落下两瓣浅粉，花瓣翻过亮面再停入下方花丛。','左上花簇绕枝梗轻点，花瓣从下垂的花苞旁斜斜离枝，沿左侧和下角接续飘落。','保留没骨海棠从浅粉到胭脂的自然渗色，花瓣中间一笔鹅黄留白，花蕊细如针尖。',
 (g,t)=>{
 const q=ease(t);bloom(g,383,870,10+13*q,.1+S(t)*.03,['#ed8187','#ffc2b2'],5,.46+.35*q);
 mote(g,t,[383,856,332,789,272,792],5,2.4,'#fdd88e',13);
 float(g,t,[119,714,262,794,-38,926,135,1093],3,16,['#ee8f9e','#ffbfa9','#f9a6b6'],'petal',20);
 float(g,t+.19,[106,1019,47,1112,138,1163,236,1209],2,14,ROSE,'petal',22)
 },(g,t,s)=>{
 parts(g,t,s,310,[80,48],0,2,.071*S(t));
 float(g,t,[181,159,123,230,47,246,75,465],3,14,['#ffd3c4','#ed99a1'],'petal',12);
 edgeDrift(g,t-.2,false,'#ffd4c0','petal',11,3,860,360);
 float(g,t,[1008,1429,933,1546,1032,1623,912,1681],3,12,'#ffb8a8','petal',9)
});
play('L02','羊鼻尖上的小黄蝶轻轻开合双翅，浅金花粉从蝶翼沿右上方的花瓣弧线飞出，两朵牡丹之间掠过一瓣粉红。','右上金蝶沿一个小椭圆起落，翅面绕蝶身收展，浅粉花瓣错开飘落，画内的花粉轨迹在边沿接上。','以鹅黄、杏白和淡粉透明叠色，蝶翼薄如绢纱，粉尘细小柔亮，保持没骨画的晕染。',
 (g,t)=>{
 const q=ease(3*t);
 wing(g,540,852,48,9+9*q,-1.86-.23*q,'#ffe585',.66);wing(g,541,852,61,7+10*q,-1.27+.43*q,'#ffe69b',.7);
 mote(g,t,[571,801,644,723,790,722,858,644],10,3.6,GOLD,11);
 float(g,t,[157,981,261,950,242,1090,349,1133],2,16,['#f59995','#f9b9b6'],'petal',14)
 },(g,t,s)=>{
 isolate(g,s,[759,18,961,18,961,172,938,201,898,201,769,187],841,155,-13*S(t),11*C(t),.066*S(t),.84+.16*C(3*t),1);
 mote(g,t,[950,649,1029,514,924,412,875,237],8,4,'#ffe99c',9);
 float(g,t,[934,208,1022,253,947,410,990,548],3,13,'#ffe0c7','petal',15);
 float(g,t+.3,[66,1600,85,1658,185,1693],3,10,'#ffc2a8','petal',7)
});
play('L04','几朵细小金桂从右上桂枝旋落，依次落进青瓷盏，茶汤轻轻荡开两圈，薄白热气从杯心缓缓升起。','画外的金桂簇轻轻点头，四瓣小花和细小花蕊循右沿飘落，下角的花朵先后绽开。','桂黄由淡金过渡到橙黄，茶盏水面是透亮浅金，蒸汽像洇在熟宣上的一层白粉。',
 (g,t)=>{
 steam(g,t,483,933,104);float(g,t,[582,653,601,772,478,828,496,935],4,11.6,['#ffde79','#f9ba44'],'bloom',15);
 ripple(g,2*t,491,937,44,8,'#fff2be',2);mote(g,t,[617,681,563,739,518,855],6,2.4,GOLD,18)
 },(g,t,s)=>{
 parts(g,t,s,308,[980,64],0,1,-.075*S(t));
 edgeDrift(g,t,true,['#efb543','#ffdb78'],'bloom',12,5,849,198);
 float(g,t+.23,[84,1411,26,1534,123,1607,123,1691],4,10,'#ffce59','bloom',12);
 for(let i=0;i<3;i++)bloom(g,126+28*i,1687-5*S(i*.23),11*ease(t-.13*i),.07,[GOLD,MILK],4,.87)
});
play('L05','怀里的圆柿子沿弧面掠过一笔莹亮的水色，一颗小露珠从柿蒂滚向果皮左侧，薄叶沿画面右下翻旋。','左上熟柿以果梗为轴微摆，金橘色小果子沿一侧滚落，两颗果实落到下角时轻轻弹起。','用朱砂和橘黄薄染果实，反光边沿柔和，叶片保留灰绿笔纹。',
 (g,t)=>{
 const a=ease(t);
 tail(g,t,[465,1004,364,982,314,1035,300,1080],MILK,6,.83,.34,0);
 glow(g,414+34*S(t),1038-9*C(t),55,'#ffe0a2',.24+.41*a,.6);
 float(g,t,[554,973,479,959,414,995,374,1083],1,10,'#ffcf8a','drop',3);
 float(g,t+.23,[909,983,785,1059,882,1120,725,1217],2,21,['#78826a','#b7a265'],'leaf',14)
 },(g,t,s)=>{
 parts(g,t,s,307,[204,59],0,2,.094*S(t));
 for(let i=0;i<4;i++){const u=p(t+i*.25),x=80+23*S(u+i*.67),y=229+506*u,r=(11+3*C(i*.32))*bell(u)**.46;
 oval(g,x,y,r,r*.84,'#ec8832',.95);oval(g,x-2,y-r*.34,.44*r,.21*r,'#ffe499',.9);
 lens(g,x,y-r*.78,.61*r,S(u)*.43,'#6f8951',bell(u))}
 for(let i=0;i<2;i++){const u=p(t+i*.46);oval(g,904+36*i,1694-40*bell(u),10,8,'#fa9743',.93)}
});
play('L06','长尾鸟鸣时喙前生出两道淡淡的弧形声纹，尾羽方向带出藏蓝细线，一枚白玉兰瓣缓缓飘向下方。','玉兰枝上的蓝鸟顺风稍稍俯身，花枝跟着回弹，玉白花瓣在右边缘翻面下落，底角再落一瓣。','粉白玉兰薄施石粉，青蓝细羽带银色边光，声纹像淡墨擦出的短弧。',
 (g,t)=>{
 for(let i=0;i<2;i++){const u=p(2*t+i*.39);arc(g,663,780,11+49*u,9+42*u,'#ffe6ad',2.8, .95*bell(u),3.3,1.42)}
 tail(g,t,[767,839,879,912,930,1002,879,1058],'#747999',4.9,.77,.46,0);
 float(g,t,[817,713,878,763,655,884,783,1059],2,16,['#ffecd8','#ffe8e3'],'petal',13)
 },(g,t,s)=>{
 parts(g,t,s,302,[937,106],0,5*S(t),-.061*S(t)+.017*S(3*t));
 edgeDrift(g,t,true,['#fff1d6','#ffd8cc'],'petal',14,4,820,183);
 float(g,t+.4,[63,1446,127,1579,38,1618,133,1698],3,14,'#fff2d5','petal',9)
});
play('L08','在指尖停驻的蜜蜂快速轻扇两片薄翅，藤花下垂的花瓣随风错开，一缕淡金花粉绕到指尖上方。','左上方的小蜜蜂绕独立的紫藤花串走一个小小的八字，叶梢落下两片淡紫花瓣，侧边花粉沿卷须滑落。','紫藤以浅紫和灰青层叠晕染，蜂翼留半透明的乳白薄光，花粉点出微暖藤黄。',
 (g,t)=>{
 // 薄翅压在背部的真实接点，腹部和停在指尖的足不移动。
 const a=ease(5*t),b=ease(5*t-.17);
 wing(g,379,734,41+8*a,6+4*a,-3.04+.94*a,'#fff6eb',.74);
 wing(g,381,735,35+7*b,5+4*b,-2.77+1.03*b,'#f5e9ff',.68);
 const petals=['#9469af','#c78ad3','#ebcaef'];
 float(g,t,[200,624,218,732,91,675,107,814],3,21,petals,'petal',21,.78);
 float(g,t+.13,[292,633,369,682,261,722,311,795],2,18,['#d99be4','#aa78bd'],'petal',8,.77);
 // 细蕊沿完整弧线明灭，亮点经过时有一小撮花粉跟在后面。
 const route=[203,683,321,602,417,613,388,710];
 mote(g,t,route,9,5.2,'#ffce5a',14);
 tail(g,t,route,'#fff0a1',4,.95,.17,1.41);
 for(let i=0;i<5;i++){const u=p(t+i*.14),X=303+52*S(u),Y=701-53*C(u);oval(g,X,Y,4.6,3.1,'#ffdc75',bell(u)**.72)}
 },(()=>{
 const layers=new WeakMap();return (g,t,s)=>{
 const dx=29*S(t),dy=25*S(t*2);
 // 紫藤轻摆时固定卷须根，蜜蜂从独立透明区域取出后沿八字飞行。
 if(!layers.has(s)){
  const make=(w,h)=>{
   if(typeof OffscreenCanvas==='function')return new OffscreenCanvas(w,h);
   if(typeof document!=='undefined'){const v=document.createElement('canvas');v.width=w;v.height=h;return v}
   return new g.canvas.constructor(w,h)
  };
  const vine=make(325,445),bee=make(80,78),vg=vine.getContext('2d'),bg=bee.getContext('2d');
  vg.drawImage(s,0,0);const spr=vg.getImageData(197,94,80,78),clean=vg.getImageData(197,94,80,78);
  for(let y=0;y<78;y++)for(let x=0;x<80;x++){
   const i=(x+y*80)*4+3,a=spr.data[i],X=x-39,Y=y-38,
   k=Math.hypot((X-.24*Y)/32,(Y+.15*X)/25);
   spr.data[i]=a*Math.max(0,Math.min(1,(1.13-k)*4,(a-21)/52));
   clean.data[i]=a*Math.max(0,Math.min(1,(k-.93)*2.9))
  }
  vg.putImageData(clean,197,94);bg.putImageData(spr,0,0);layers.set(s,{vine,bee})
 }
 const {vine,bee}=layers.get(s);
 pose(g,79,394,.045*S(t+.12),1,1,()=>g.drawImage(vine,-79,-394));
 piece(g,s,445,s.height-445,0,0,2*S(t),2*C(t));
 const x=263+dx,y=152+dy;
 pose(g,x,y,.19*C(2*t),1.32,1.25,()=>{
  g.drawImage(bee,-36,-42)
 });
 wing(g,x+2,y-6,33,7,-1.2+.76*ease(5*t),'#fff8e5',.83);
 mote(g,t,[163,169,94,205,75,246,87,405],6,4.8,GOLD,11);
 float(g,t,[122,184,26,254,115,400,69,587],3,17,['#d99eea','#eed6f4'],'petal',14);
 float(g,t,[995,1577,945,1671,866,1685],2,12,'#dfc8e7','petal',6)
 }
})());
// 元宵灯会，每一帧以整像素方块构造，不开模糊滤镜。
const grid=(x,q=5)=>q*Math.round(x/q);
function bit(g,x,y,s,c,a=1,w=1,h=1){
 if(a<=0)return;g.save();g.globalAlpha*=a;g.fillStyle=c;g.fillRect(grid(x,s),grid(y,s),s*w,s*h);g.restore()
}
function pxstar(g,x,y,t,q=5,c=GOLD){
 const u=ease(t);bit(g,x,y,q,MILK,.5+.5*u);
 for(let i=0;i<4;i++)for(let j=1;j<=(u>.72?3:2);j++)bit(g,x+q*j*C(i/4),y+q*j*S(i/4),q,c,u*(1-j*.13))
}
function blocklight(g,x,y,r,t,c='#ffb639',n=6){
 const f=ease(t);for(let i=-n;i<=n;i++){const v=Math.round(Math.sqrt(n*n-i*i)*.93);if(v)bit(g,x-v*r,y+i*r,r,c,(.2+.53*f)*(1-Math.abs(i/n))*.85,2*v,1)}
 pxstar(g,x-2,y-3,t,r)
}
function pixflow(g,t,path,n,q,c=GOLD,show=true){
 for(let i=0;i<n;i++){const u=p(t+i/n),a=bell(u),[x,y]=xy(path,u);
 bit(g,x,y,q,i%2?c:MILK,a);if(show&&!(i%3))pxstar(g,x,y,u,q,c);
 for(let j=1;j<3;j++)bit(g,...xy(path,Math.max(0,u-j*.013)),q,c,(1-j*.29)*a)}
}
function pixwater(g,t,x,y,r,c){
 for(let i=0;i<3;i++){
 const u=p(t+i/3),w=r*(.12+.88*u),a=bell(u);
 for(let j=0;j<2;j++){const d=j?1:-1;
 for(let b=0;b<4;b++)bit(g,x+d*w*(.24+.25*b)-(j?2:4)*5,y+w*.14*(1-b*.26),5,b%3?c:MILK,a*.87,Math.max(1,Math.round((.28-.025*b)*w/5)))}
 }
}
function rocket(g,t,x,y,r,cols,n){
 const u=p(t),a=bell(u)**.65;for(let i=0;i<n;i++){
 const k=i/n+iRand(i)*.007,l=r*(.72+.38*iRand(i)),q=i%2?5:6;
 for(let j=0;j<5;j++){
 const z=Math.max(0,u-j*.057),d=1-(1-z)**2,X=x+C(k)*l*d,Y=y+S(k)*l*d+r*z*z*.5;
 if(z>0)bit(g,X,Y,q,j===0&&u<.43?MILK:cols[i%cols.length],a*(1-.175*j))}
 }
 pxstar(g,x,y,2*u,6,cols[0])
}
function pxmark(g,t,s,end,dx,dy){
 g.imageSmoothingEnabled=false;piece(g,s,0,end,0,0,grid(dx,3),grid(dy,3));piece(g,s,end,s.height-end,0,0)
}
const arcade='复古十六位像素灯会，保留蓝紫夜色、朱红楼宇和橙黄金边。光影用整齐的方形色阶，运动沿像素格推进。';
play('R01','手里的羊灯从灯心到灯裙分三段点亮，城门两边的灯笼接力亮起。路面反光跟随灯芯节拍，在青石板上跳动。','上沿羊灯与下方三盏小灯一明一暗接力传光，亮点沿灯绳从上到下逐格行走，灯穗轻轻收放。',arcade,
 (g,t)=>{
 blocklight(g,500,929,7,t);for(let i=0;i<3;i++)for(const x of [60,896])blocklight(g,x,578+i*79,5,t-.1*i,'#ff972a',5);
 for(let i=0;i<4;i++)bit(g,480+grid(S(t+i*.24)*11),1025+15*i,5,i%2?GOLD:'#ff8726',ease(t-i*.1),9,1);
 pixflow(g,t,[480,977,500,1017,488,1057],3,4)
 },(g,t,s)=>{
 pxmark(g,t,s,662,3*S(t),3*C(t));blocklight(g,862,141,7,t);
 pixflow(g,t,[879,30,1050,61,1007,380,945,620],11,5);
 for(let i=0;i<3;i++){blocklight(g,[1000,967,954][i],[301,438,546][i],5,t-.14*i,'#ff932a',4);blocklight(g,820+i*71,1691-(i===2?25:0),4,t-.14*i-.43,'#ffc837',4)}
 bit(g,861,213,6,GOLD,.81,2,3+Math.round(3*ease(t)))
});
play('R02','琥珀色糖画先点亮小羊的弯角，再亮到鼻尖。铜锅里冒出两颗方形小糖泡，锅沿掠过一笔橙黄反光。','画外小铜勺轻轻向锅侧倾斜，金色糖浆沿右边的曲线逐段下淌，回到锅心后再沿弧线溅向糖画。',arcade,
 (g,t)=>{
 pixflow(g,t,[483,839,482,793,553,756,568,837],6,5,GOLD);
 pixflow(g,t+.28,[571,827,521,922,420,867,439,828],6,5,'#ffbd46');
 blocklight(g,515,838,6,t,'#ffae28',7);pixwater(g,t,832,1084,71,GOLD);
 for(let i=0;i<3;i++){let u=p(t+i/3);bit(g,817+i*18+7*S(u),1076-38*bell(u),6,MILK,bell(u),1,2)}
 },(g,t,s)=>{
 g.imageSmoothingEnabled=false;piece(g,s,0,194,967,172,0,0,.052*S(t));piece(g,s,194,1552,0,0);
 pixflow(g,t,[960,107,1000,283,997,419,964,548],6,6,'#ffda73');
 pixflow(g,t-.36,[965,548,959,820,1112,994,880,1205],8,6,'#ffbc46');
 pixflow(g,t-.59,[921,1161,960,757,705,774,618,959],11,5);
 blocklight(g,892,1700,5,t-.69,'#ffad33',5)
});
play('R04','河心莲灯的烛火逐格升起又回落，粉橘水纹以左右对称的台阶向岸外扩展，桥下倒影轻轻跳动。','画外莲灯上下浮动两格，右侧小莲灯错拍点亮，阶梯水纹从下方向右推出，底边莲花跟着泛起涟漪。',arcade,
 (g,t)=>{
 blocklight(g,553,1040,6,t*2,'#ffa637',7);bit(g,551,1034-5*Math.round(3*ease(2*t)),5,MILK,.97,2,3+Math.round(3*ease(2*t)));
 pixwater(g,t,552,1068,249,'#ffb176');
 for(let i=0;i<9;i++)bit(g,794+29*S(t+i*.32),748+14*i,5,i%2?'#e672bb':GOLD,.33+.64*ease(t+i*.2),4,1)
 },(g,t,s)=>{
 const y=grid(9*S(t),3);pxmark(g,t,s,232,8*C(t),y);
 blocklight(g,890,111+y,5,2*t);pixwater(g,t,891,188+y,123,'#ffd376');
 for(const [x,v,z] of [[953,307,.2],[997,725,.43],[970,1088,.64],[906,1690,.84]])blocklight(g,x,v,4,t-z,'#ffaf80',4);
 pixwater(g,t+.39,892,1120,157,'#ffb6ad');pixwater(g,t+.17,906,1710,103,'#ffa789')
});
play('R06','夜空左右两朵焰火分别沿原来花芯扩散，先是黄白火芯，再出粉紫与橘红火星，末端弯向下方。栏边小灯接住最后一抹亮色。','左侧引线点亮画外的三朵焰火，三色像素依次绽放，火星向外散落，右下角再回放一朵小烟花。',arcade,
 (g,t)=>{
 rocket(g,t,127,553,127,['#ff6493','#bd87fd','#ffd674'],19);
 rocket(g,t+.48,853,575,140,['#ffad52','#ff79c2','#c699ff'],21);
 blocklight(g,847,1065,7,t+.35,'#ffba46',7)
 },(g,t,s)=>{
 g.drawImage(s,0,0);pixflow(g,t,[102,616,32,493,68,339,138,155],7,5,'#ff8fc2');
 rocket(g,t-.22,150,116,104,['#ff6c99','#ff93ce',GOLD],17);rocket(g,t-.48,293,162,62,['#ff9d47',GOLD],12);
 rocket(g,t-.57,65,234,53,['#a78bff','#b6e3ff'],10);rocket(g,t+.32,946,1658,74,[GOLD,'#ff8b66','#d590ff'],14)
});
play('R07','从掌心跳出的橙黄火种逐格飞进孔明灯，灯芯变亮后，暖色方块沿纸褶攀升。河面将升起的亮色折成短短几笔。','右侧的孔明灯由下向上逐个亮起，最上方那盏缓缓离开原位一小段再回落，像素火星紧跟灯底。',arcade,
 (g,t)=>{
 pixflow(g,t,[593,744,643,726,683,692,687,631],6,5);
 blocklight(g,690,617,8,t-.22,'#ffc550',8);
 for(let j=0;j<5;j++)bit(g,645+j*7+8*S(t+j*.08),607-21*j,6,'#ffdb89',.49*ease(t-.22-.12*j),12,2);
 for(let i=0;i<8;i++)bit(g,815+39*S(t+i*.27),997+26*i,5,i%2?'#ff897e':GOLD,.7*ease(t+i*.21),6)
 },(g,t,s)=>{
 pxmark(g,t,s,320,9*S(t),12+12*C(t));
 pixflow(g,t,[738,771,971,830,1042,539,917,244],12,5);
 for(const [x,y,z] of [[976,630,0],[984,406,.22],[868,176,.4]])blocklight(g,x,y,6,t-z,'#ffaa31',6);
 bit(g,858+9*S(t),205+10*C(t),5,MILK,.91,2,2+Math.round(2*ease(t*3)))
});
play('R08','糖葫芦的糖衣依次亮出三道白色小方格，从最下面一颗跳到顶部，再从顶端划过一小串糖光。后方夜市灯笼渐次收亮。','金光从画中糖串沿左边碎星向上折返，画外糖串沿竹签方向稍稍上提，逐颗亮起，底角的横排山楂依次接光。',arcade,
 (g,t)=>{
 for(let i=0;i<3;i++){const a=ease(t-i*.17);blocklight(g,394,877-i*39,4,t-i*.17,'#ff993d',4);bit(g,379+10*a,866-i*39,5,MILK,a,2);bit(g,377+10*a,872-i*39,5,MILK,a)}
 pixflow(g,t+.19,[392,788,283,774,194,736,79,686],7,4,'#ffb96e');
 blocklight(g,906,397,7,t,'#ff9742',7);blocklight(g,733,503,6,t-.22,'#f7952d',6)
 },(g,t,s)=>{
 pxmark(g,t,s,362,-6*ease(t),12*ease(t));pixflow(g,t,[446,892,150,876,74,789,82,636],10,5);
 pixflow(g,t-.32,[84,653,40,511,115,382,131,184],9,5);
 for(let i=0;i<3;i++){pxstar(g,127+25*i,173-64*i+12*ease(t),t-i*.15,6);pxstar(g,161+49*i,1663-i*6,t-.38-i*.13,5)}
});
// 透明水彩
function ribbonDash(g,t,q,c,n=10,w=3){
 for(let i=0;i<n;i++){const u=p(t+i/n);path(g,[...xy(q,u),...xy(q,Math.min(1,u+.45/n))],c,w,Math.pow(bell(u),.42))}
}
function dew(g,x,y,r,c,t){
 const a=.35+.56*ease(t);arc(g,x,y,r,r*.91,c,2.1,a,2.8,1.65);oval(g,x-r*.36,y-r*.39,r*.23,r*.18,MILK,a)
}
play('N01','掌心吹出一缕乳白色的短虚线，在纸飞机机尾绕一个小回环；篮筐右侧的云缝飘出几颗细小的暖色光点。','画外纸飞机先轻轻俯冲再抬起机头，机尾一段弯曲的折线随飞行渐隐，下方小信封左右微晃。','透明水彩由珊瑚粉渐变到杏色，飞行虚线像干净的白色铅笔线，纸翼有温柔反光。',
 (()=>{
 const skies=new WeakMap(),plane=[701,652,734,671,741,710,771,694,792,708,858,627];
 // 仅在纸翼的轮廓内由两侧原纸采样，填回微小升降露出的粉色天空。
 function sky(g,src){
  if(skies.has(src))return skies.get(src);
  const patch=g.getImageData(680,487,196,243),dst=patch.data,raw=dst.slice();
  const pix=(x,y,c)=>raw[((y-487)*196+x-680)*4+c];
  for(let x=697;x<=862;x++){
   const points=[];
   for(let around=-5;around<=5;around++){
   const xq=Math.min(857.8,Math.max(701.1,x+around));
   for(let i=0;i<plane.length;i+=2){
    const nx=plane[(i+2)%plane.length],ny=plane[(i+3)%plane.length],xx=plane[i],yy=plane[i+1];
    if(xq>=Math.min(xx,nx)&&xq<Math.max(xx,nx))points.push(yy+(xq-xx)*(ny-yy)/(nx-xx))
   }
    }
   if(!points.length)continue;
   const y0=Math.floor(Math.min(...points))-5,y1=Math.ceil(Math.max(...points))+6;
   for(let c=0;c<3;c++){
    let top=0,bt=0;
    for(let dx=-1;dx<2;dx++)for(let j=0;j<3;j++){top+=pix(x+dx,y0-j,c);bt+=pix(x+dx,y1+j,c)}
    top/=9;bt/=9;
    for(let y=y0;y<=y1;y++){
     const u=(y-y0)/(y1-y0),i=((y-487)*196+x-680)*4+c;
     const feather=Math.min(1,(y-y0)/3,(y1-y)/3,(x-697)/3,(862-x)/3);
     const grain=(iRand(x+y*197)-.5)*7+(iRand((x>>1)+(y>>1)*101)-.5)*5;
     dst[i]=raw[i]*(1-feather)+feather*((1-u)*top+u*bt+grain)
    }
   }
  }
  skies.set(src,patch);return patch
 }
 return (g,t,s)=>{
 const dx=23*S(t),dy=-13*S(t-.12),angle=.061*C(t+.08);
 g.putImageData(sky(g,s),680,487);
 const flight=[543,737,611,619,675,752,735+dx,685+dy];
 ribbonDash(g,t,flight,'#fffbed',7,5.2);
 tail(g,t,[570,719,665,664,608,593,567,678],'#fff9ea',4.7,.99,.28,1.2);
 tail(g,t+.35,[577,694,615,767,705,692,745+dx,695+dy],MILK,5.4,.98,.38,1.12);
 pose(g,763+dx,672+dy,angle,1,1,()=>{
  g.translate(-763,-672);g.beginPath();poly(g,plane);g.clip();g.drawImage(s,672,603,208,126,672,603,208,126);
  tail(g,t+.22,[710,650,760,650,839,632],MILK,5.1,.9,.52,0)
 });
 glow(g,756+dx,675+dy,23,'#ffb18b',.33*ease(2*t));
 mote(g,t,[623,1004,746,978,818,838],8,7.2,'#ffe7a4',30);
 for(let i=0;i<3;i++){const u=p(t+i*.31);spark(g,748+76*S(u),1014-155*u,13*bell(u),MILK,bell(u))}
 }
 })(),(g,t,s)=>{
 const x=27*C(t),y=28*S(t);
 parts(g,t,s,311,[866,148],x,y,.145*S(t+.17));
 ribbonDash(g,t,[541,221,602,272,709,51,813+x,152+y],MILK,9,5.4);
 ribbonDash(g,t+.35,[972,670,934,489,1012,323,953,208],'#ffdcdf',10,4.2);
 tail(g,t,[89,1691,178,1649,254,1694],MILK,4.9,.92,.42,1.1)
});
play('N02','鲸背的喷泉从出水孔冲起，一高一低两股白浪向右展开，透明水泡随水柱扬起又落下，鲸颌旁泛起一圈小浪。','上沿小鲸上下游动，喷泉顶端的水珠飞出一小段抛物线。左边缘和右下角都有水珠顺势回落。','晴空和海面保留群青与湖蓝水彩的透亮叠色，白浪有清楚的细边、轻薄的水汽和通透泡光。',
 (g,t)=>{
 for(let j=0;j<7;j++){
 const a=(j/6-.5)*112;
 tail(g,t*2+j*.13,[646,870,657+a*.41,720,753+a,501,925,704+a],j%2?JADE:SNOW,3+j*.55,.91,.27,1.25);
 tail(g,t+j*.14,[649,862,684,732,572+a,561,607+a,683],SNOW,2.8,.92,.26,1.5)
 }
 float(g,t,[687,813,693,568,829,652,920,780],6,10,SNOW,'bubble',21);
 splash(g,t,714,1132,11,51,SNOW);ripple(g,t,770,1149,116,21,JADE,2)
 },(g,t,s)=>{
 parts(g,t,s,306,[150,172],-13*S(t),15*C(t),.092*S(t));
 float(g,t,[142,112,114,14,26,49,57,244],4,10,JADE,'drop',7);
 edgeDrift(g,t,false,SNOW,'bubble',11,5,741,204);
 float(g,t+.09,[960,1450,1001,1583,915,1674],3,13,JADE,'drop',15)
});
play('N03','自行车前轮的细辐条带出一圈银白流光，车篮前的雏菊轻轻开放。柠檬树上落下两片嫩叶，乘风掠过小径。','左上两枚柠檬挂在枝桠上轻摆，花瓣和小叶子向下飘落，底边叶片接力翻面。','清透青绿与柠檬黄薄叠，叶子有浅色中脉，车轮的光线细得像水彩纸上的留白。',
 (g,t)=>{
 for(let j=0;j<4;j++){
  const a=TAU*(t+j/4);arc(g,266,1118,109,128,'#fffbc7',4.2,.81,a,.72,.24);
  const x=266+103*cos(a)-26*sin(a),y=1118+111*sin(a);
  if(y>1040)path(g,[266,1118,x,y],'#fffac7',2,.66)
 }
 bloom(g,169,849,10+7*ease(t),.08+.05*S(t),['#fffde1','#fffde8'],6,.87);
 float(g,t,[898,646,768,812,958,861,798,1102],3,16,['#a8c94c','#87b264'],'leaf',18);
 float(g,t+.27,[103,744,19,829,154,1075],2,11,MILK,'petal',12)
 },(g,t,s)=>{
 parts(g,t,s,307,[204,71],0,3,.088*S(t));
 edgeDrift(g,t,false,['#a7c451','#a3c473'],'leaf',13,4,787,194);
 edgeDrift(g,t+.21,false,MILK,'petal',9,2,671,223);
 float(g,t,[985,1415,927,1503,1009,1622,845,1688],3,14,'#afce63','leaf',9)
});
play('N04','一枚白羽从信鸽的翅梢打着旋落向邮筒。信封上的红色封缄透出暖光，街边窗灯依次亮起，给石板路留下一片淡金。','衔信的白鸽略向右上飞行，翼尖先抬后落，白羽沿右侧飘下，画外底角的信封微微起伏。','蓝紫晚霞和街灯的橙黄水彩交叠，白羽中间有一根微暖的细线，边缘柔和。',
 (g,t)=>{
 float(g,t,[708,619,602,692,832,688,711,849],2,17,['#fff4d7','#ffefe4'],'leaf',14);
 glow(g,741,888,31,'#ff9b56',.32+.43*ease(t));
 for(const [x,y,z]of [[232,636,.1],[65,768,.23],[117,801,.4],[55,903,.57]])glow(g,x,y,47,'#ffb145',.1+.59*ease(t-z),1.29);
 tail(g,t,[214,1136,282,1097,291,1248],GOLD,5,.64,.37,0)
 },(g,t,s)=>{
 parts(g,t,s,311,[847,154],15*S(t),-12*S(t)+4*C(2*t),.059*C(t),1,1+.065*S(3*t));
 edgeDrift(g,t,true,['#fff4de','#ffdca3'],'leaf',13,4,765,186);
 float(g,t,[79,1401,23,1547,127,1671],3,10,MILK,'leaf',14)
});
function firefly(g,t,q,n,r){
 for(let i=0;i<n;i++){
 const u=p(t+i/n),[x,y]=xy(q,u),v=bell(u),a=v*(.64+.36*S(3*u+i*.31)),X=x+14*S(u*2+i),Y=y+12*C(u+i*.27);
 glow(g,X,Y,r*4.8,GOLD,.77*a);oval(g,X,Y,.71*r,r,MILK,a);
 wing(g,X,Y,1.4*r,.46*r,-2.18+.58*S(5*t+i),MILK,.75*a);wing(g,X,Y,1.4*r,.46*r,-.85-.58*S(5*t+i),MILK,.75*a)
 }}
play('N05','掌中提灯温柔明灭，萤火穿过蘑菇伞下的金色光晕，绕过右侧小蘑菇。溪水上的倒影随着水圈碎开。','画外蘑菇轻轻探头，灯下的一群小萤火绕过菌盖飞向暗处，右缘光点错落下降，下方小蘑菇接起余光。','深松绿水彩中保留透明的菌伞纹理，萤火虫带一对细小白翅，金色亮芯外有一圈柔晕。',
 (g,t)=>{
 glow(g,412,926,84,'#ffbb39',.32+.48*ease(t));glow(g,183,685,159,GOLD,.23+.23*S(t-.16),.38);
 firefly(g,t,[579,891,881,550,1004,884,727,961],6,5.8);
 firefly(g,t+.34,[78,1014,37,790,63,717,186,679],3,4.4);
 ripple(g,t,760,1198,109,18,'#ffe2a4',2)
 },(g,t,s)=>{
 parts(g,t,s,311,[873,233],0,-3,.055*S(t),1,1+.024*C(t));
 firefly(g,t,[799,183,702,26,981,12,987,265],5,6.8);
 firefly(g,t+.41,[975,626,948,391,1017,320,913,161],5,5.1);
 glow(g,185,1674,51,'#ffce62',.4+.3*S(t))
});
play('N06','蓝紫色雪夜里，六角雪晶轻轻转落到掌心，融成一点透亮的水珠。远处火车白汽向右上散开，窗檐前的积雪簌簌落下。','画外的大雪花在原位慢慢转过一个花角，周围小雪晶错拍下落，右侧结霜，底角留一小片落在铁轨上的雪。','冷蓝雪夜用白粉留出清透六角冰棱，蒸汽薄如湿纸水痕，车窗透出微暖灯色。',
 (g,t)=>{
 fallSnow(g,t,578,449,352,679,27,4.9);fallSnow(g,t+.14,25,602,152,275,12,4.7);
 const u=Math.min(1,t*1.38),[x,y]=xy([731,617,707,777,531,681,560,833],u);
 flake(g,x,y,17*bell(t)**.42,t*2.4,SNOW,.97);
 dew(g,561,834,9,SNOW,t+.6);
 steam(g,t,782,924,214,'#fff5fd');glow(g,130,714,63,'#ffa352',.36+.26*ease(t))
 },(g,t,s)=>{
 parts(g,t,s,261,[881,142],4*S(t),11*C(t),.35*S(t),.95+.05*C(t),.95+.05*C(t));
 edgeDrift(g,t,true,SNOW,'snow',14,5,786,246);
 fallSnow(g,t,57,1450,50,234,10,4);flake(g,206,1662+16*S(t),15,3*t,SNOW,bell(t))
});
// 飞彩贺岁
function inkflies(g,t,x,y,span,n,colors){
 for(let i=0;i<n;i++){const u=p(t+iRand(i)),v=bell(u),a=(iRand(8*i)-.5)*2.45,l=span*(.38+.63*iRand(3*i)),d=1-(1-u)**2;
 const X=x+l*d*sin(a),Y=y-l*d*cos(a)+.42*l*u*u,col=colors[i%colors.length],r=2+6*iRand(i*17);
 oval(g,X,Y,r*.66,r*(1.1+.57*v),col,.89*v**.54,a);oval(g,X-r*sin(a),Y+r*cos(a),r*.29,r*.36,MILK,v*.82)}
}
function fanBrush(g,t,q,c,w,a=1){
 for(let k=0;k<4;k++){const pts=q.map((z,i)=>z+(k-1.5)*w*(i%2?.26:.11));tail(g,t+k*.013,pts,c,w*(k===2?.72:.24),a*(k===2?.91:.6),.34,0)}
}
play('M01','大笔锋落下一道朱砂飞白，弯过左下角转向梅枝，几点墨珠向笔势外侧弹开，枝上的梅花由蕊向外舒展。','上方毛笔绕笔尖顿挫，墨点与朱砂顺着笔头飞向左边，底角小梅跟着绽开。','朱砂泼彩里穿插浓墨和枯笔，速度快处露出纸白，花心用细金粉勾出。',
 (g,t)=>{
 fanBrush(g,t,[453,1037,277,1295,-160,1081,228,987],'#e73220',30);
 fanBrush(g,t+.043,[416,1052,252,1229,48,1133,102,1049],MILK,9);
 inkflies(g,t,213,1017,95,12,['#b8291c','#472120','#ee984f']);
 for(const [x,y,a] of [[282,817,0],[338,935,.14],[258,1011,.26]])bloom(g,x,y,8+19*ease(t-a),.1,['#c91818','#ec4524'],5,.63+.34*ease(t-a))
 },(g,t,s)=>{
 parts(g,t,s,304,[134,213],1,2,.117*S(t)+.025*S(3*t));
 inkflies(g,t,115,236,73,9,['#d3281c','#ffce65','#512330']);
 edgeDrift(g,t,false,['#ffe18a','#de452a'],'drop',7,5,731,240);
 bloom(g,899,1681,7+10*ease(t),.12,['#db3021','#fc6043'])
});
play('M02','鼓槌与鼓面相接处连出一重一轻两次波环，鼓面沿金边震开，朱红和藤黄的墨滴从击点溅起。','右上的小鼓随击点压下又回弹，鼓缘外扩两圈金色声浪，下沿红绸的金边顺着节拍起伏。','飞扬的朱砂和藤黄墨滴具有干湿变化，金色声纹略带纸面的颗粒感。',
 (g,t)=>{
 const v=p(t*2);ripple(g,2*t,467,957,166,36,'#ffbb41',2,.99);
 ripple(g,2*t+.24,504,962,141,27,MILK,1);
 inkflies(g,2*t,493,943,124,16,['#ed391e','#ffad16','#ffd986']);
 glow(g,468,953,154,GOLD,.67*(1-v)**3,.23);
 tail(g,t,[624,872,694,752,776,764,834,658],'#ed492a',7,.88,.28,0)
 },(g,t,s)=>{
 const a=ease(2*t);
 parts(g,t,s,310,[879,226],0,-8*a,.052*S(2*t),1+.031*a,1-.066*a);
 ripple(g,t*2,876,129,166,57,GOLD,2,.97);inkflies(g,t*2,878,102,63,10,[MILK,'#ec512d']);
 edgeDrift(g,t,true,GOLD,'foil',7,4,705,221);song(g,2*t,98,1682,162,11,GOLD,3,.85)
});
play('M03','沿蓝绿扇骨从左下角依次扫出金色细光，两条带飞白的风线从扇缘扬向右方，竹叶顺势打旋。','上方朱扇绕扇钉摆动，扇面一收一展，扇骨由左至右依次受光，翻飞的竹叶落向左沿。','孔雀青、石青与朱砂对照，竹叶保留尖锐的墨锋，金线沿扇骨描出。',(g,t)=>{
 for(const [i,[x,y]] of [[19,1007],[95,978],[199,1007],[310,959],[427,1088]].entries())tail(g,t-i*.065,[18,1255,x,y],i%2?JADE:GOLD,4.8,.95,.42,.95);
 fanBrush(g,t,[259,1102,556,1034,708,834,944,937],'#159b9d',12);
 float(g,t,[507,1065,665,973,844,882,909,757],4,23,['#087e81','#114e60','#1ea18d'],'leaf',21);
 float(g,t+.26,[578,672,780,571,903,643],3,17,'#407d7c','leaf',16)
 },(g,t,s)=>{
 const a=.156*S(t),sx=.87+.13*C(t);
 parts(g,t,s,315,[189,175],0,1,a,sx,1);
 pose(g,189,175,a,sx,1,()=>{for(let i=0;i<7;i++){let theta=3.12+i*.39;path(g,[0,0,106*cos(theta),106*sin(theta)],GOLD,2.3,.74*ease(t-i*.09))}});
 edgeDrift(g,t,false,['#82cca6','#3eaf98'],'leaf',17,5,764,219)
});
play('M04','葫芦瓶口掠过一道暖金色弧线，从金色肩部沿红绳游到绳结，流苏分成两束向下扫出朱砂笔锋。','上方小葫芦随果梗左右轻摆，斜倾时带出一弧细金屑，沿侧边细碎飘落，底部双色缎线回应。','葫芦的赤金弧面留亮部，朱红笔锋由粗至细，散落的箔片翻转时一明一暗。',
 (g,t)=>{
 arc(g,615,600,45,17,'#ffe28a',4.2,.94,t*TAU,2,.22);
 tail(g,t,[561,619,446,702,549,768,677,842],GOLD,6,.88,.32,1.13);
 tail(g,t+.14,[495,777,544,742,644,813,681,884],MILK,4,.93,.4,0);
 fanBrush(g,t+.12,[681,911,667+17*S(t),1003,598,1040,477+24*S(t),1088],'#bf1c16',16);
 fanBrush(g,t+.19,[712,935,743,998,726,1064,666+19*S(t),1110],'#e34322',12)
 },(g,t,s)=>{
 parts(g,t,s,305,[224,38],0,0,.115*S(t));
 float(g,t,[173,191,62,147,113,302,75,588],7,9,GOLD,'foil',10);
 song(g,t,765,1687,171,8,'#ffbd63',3,.84)
});
play('M05','手举的鱼灯先从鱼腹透出暖光，随后鳞片逐片亮起，鱼尾的两条朱红细带沿原有弧线掠向前方。','画外鱼灯绕上方吊点轻摆，鱼腹与画内同步发亮，金鳞从红穗旁沿右沿滑落。','石青夜空上保留飞白，鱼灯的朱砂有纸灯透光与细金描鳞，红绸带有墨色渐变。',(g,t)=>{
 glow(g,125,640,87,'#ffb53f',.45+.31*C(2*t),.62);
 for(let i=0;i<5;i++){const a=ease(t-i*.09);arc(g,86+17*i,638,11,17,'#ffefab',3.5,a*.9,-1.23,2.64)}
 fanBrush(g,t,[181,649,305,597,273,723,437,703],'#e44523',10);
 fanBrush(g,t+.11,[255,683,471,632,458,853,612,842],'#e6a430',8);
 float(g,t,[170,622,207,615,245,688,382,703],5,6,GOLD,'foil',13)
 },(g,t,s)=>{
 parts(g,t,s,516,[966,486],0,0,.039*S(t),1,1+.018*C(t));
 glow(g,847+14*S(t),133,71,'#ffb634',.41+.29*C(2*t));
 float(g,t,[888,218,1015,317,916,490,980,687],6,9,GOLD,'foil',12);
 tail(g,t,[83,1681,171,1733,206,1636,257,1695],MILK,3,.85,.31,1.14)
});
play('M06','两侧金雨向中央红纸汇拢。纸口细碎金箔先扬起，再以不同的弧度和翻转角度落回红纸，底部映出暖光。','右上流金如扇形依次扬开，亮点沿弯曲的边线回落，底边几根弧线掠过一颗较亮的箔片。','保留朱砂泼彩与哑金底色，箔片形状不规则，翻面时边亮面暗。',(g,t)=>{
 float(g,t,[52,632,245,467,446,836,507,920],13,9,[MILK,GOLD,'#ffbd38'],'foil',32);
 float(g,t+.29,[942,593,816,431,667,857,526,910],15,10,[MILK,'#ffe36c','#ffc849'],'foil',29);
 inkflies(g,t,506,886,144,16,[GOLD,MILK,'#ffb228']);
 glow(g,525,916,145,'#ff9e2a',.19+.41*ease(t),.36)
 },(g,t,s)=>{
 parts(g,t,s,790,[980,728],0,0,.011*S(t));
 for(let i=0;i<7;i++)tail(g,t+i*.056,[979,392,936,161,876+i*22,15,733+i*42,67],i%2?MILK:GOLD,3.8,.96,.29,1.11);
 edgeDrift(g,t+.23,true,[GOLD,MILK],'foil',8,7,868,221);tail(g,t,[86,1692,145,1667,244,1666],MILK,4,.96,.4,1.4)
});
play('M07','脚尖上方抛起朱红和青蓝的两笔飞白，笔势托向铜钱底托。彩毽的三缕长翎依次扬起，细小的金点沿弧线向前跳。','右上羽毛毽绕铜钱小幅翻转、抬高后再回落，三色余线沿抛物线接近毽底，细羽从上沿飘开。','以泼彩长锋刻画速度，红、黄、青的细丝保留不同的笔触，铜钱底托闪过一笔暖金。',(g,t)=>{
 fanBrush(g,t,[244,1143,422,1079,573,992,551,756],'#dd3827',13);
 fanBrush(g,t+.09,[335,1143,575,1033,578,908,564,758],'#179b98',8);
 for(const [i,col] of ['#d61613','#2546a7','#efa823'].entries()){
 let u=t-i*.05;
 tail(g,u,[549,734,535+i*23,625+31*i,594,593+45*i,675+21*S(t+i*.04),612+i*43],col,8,.94,.51,0);
 tail(g,u+.073,[547,731,545+i*17,631+29*i,593,601+38*i,675,611+44*i],MILK,2,.87,.36,0)
 }
 arc(g,550,743,17,7,MILK,3,.92,t*TAU,2,.34);inkflies(g,t,512,835,83,7,[GOLD,'#c53615'])
 },(g,t,s)=>{
 parts(g,t,s,675,[981,631],0,0,.032*S(t),1,1+.026*C(t));
 tail(g,t,[978,632,950,448,1002,268,907,207],GOLD,4.5,.95,.36,1.21);
 float(g,t,[964,601,994,392,926,294],3,9,['#f9c25b','#62afac'],'leaf',11)
});
function rotor(g,src,x,y,t){
 const vertices=[-55,-69,-44,-59,-14,-50,3,-35,19,-50,49,-53,82,-45,57,-30,42,-8,54,8,64,33,61,59,45,82,37,52,14,40,-13,55,-48,68,-34,58,-62,60,-90,53,-47,30,-37,18,-49,5,-56,-14,-59,-34];
 const colors=['#cc3223','#f2b936','#117578','#d65723'];
 pose(g,x,y,0,1,1,()=>{
  const v=g.createRadialGradient(0,0,1,0,0,98);v.addColorStop(0,'#fde6ce');v.addColorStop(1,'#fae7d3');g.fillStyle=v;
  g.beginPath();poly(g,vertices);g.fill();
  g.beginPath();poly(g,[-62,-66,-45,-85,-1,-66,23,-52,4,-23,-33,-38]);g.fill();
  g.beginPath();poly(g,[-62,-50,-52,-64,-2,-45,-28,-4,-52,-13]);g.fill();
  g.beginPath();poly(g,vertices);g.strokeStyle='#fbe6d1';g.lineWidth=5;g.stroke();
  path(g,[4,7,19,63],'#9c522e',10,.98);path(g,[2,4,18,64],'#ecb869',3);
  const angle=TAU*t+.24*S(t);
  for(let i=0;i<4;i++)arc(g,0,0,69+2*i,68+3*i,colors[i],2.8,.68,angle+i*PI/2,.49);
  g.save();g.rotate(angle);g.scale(.767,.767);g.beginPath();poly(g,vertices);g.clip();g.drawImage(src,x-109,y-110,218,220,-109,-110,218,220);g.restore();
  oval(g,0,0,8,8,'#b96925');oval(g,-1,-1,6,6,GOLD);oval(g,-2,-3,2.5,2.5,MILK)
 })
}
play('M08','手里小风车以铜钉为轴完整转一圈，木柄和手指保持固定。朱红、藤黄和孔雀青的风线顺着左侧大风车的方向攀升。','画外四叶风车与手里小风车同向旋转，木杆原地不动，几粒小彩点从左缘向上卷起，底角带出短短的彩风。','保留水墨纸面和原来的彩色风车叶片，旋转时有弧形的水粉笔痕，金色铜钉清晰固定。',(g,t,s)=>{
 rotor(g,s,454,916,t);
 for(let i=0;i<3;i++)fanBrush(g,t+i*.1,[113,719,322,394-i*12,-105,536,60,267],['#e23d28','#fabc36','#168e90'][i],9,.81);
 arc(g,140,687,105,105,MILK,3,.93,t*TAU,.97)
 },(g,t,s)=>{
 const q=[68,27,280,27,280,209,176,209,174,184,154,162,146,180,89,210,69,206];
 g.save();g.beginPath();g.rect(0,0,s.width,s.height);poly(g,q);g.clip('evenodd');g.drawImage(s,0,0);g.restore();
 path(g,[168,126,166,181],'#b67b3e',8);path(g,[168,126,166,181],GOLD,2,.9);
 pose(g,168,121,TAU*t+.24*S(t),1,1,()=>{g.translate(-168,-121);g.beginPath();poly(g,q);g.clip();g.drawImage(s,0,0)});
 oval(g,168,121,10,10,'#ebb443');oval(g,166,118,4,4,MILK);
 float(g,t,[81,553,25,420,137,275,117,188],6,7,['#1ca6aa','#ef4e3f','#ffca52'],'foil',15);
 song(g,t,764,1688,180,11,GOLD,3,.86)
});
// 敦煌流彩
function silk(g,t,q,c,w,alpha=.85){
 const points=[[],[],[]],base=q.slice();
 for(let i=0;i<=34;i++){
 const u=i/34,[x,y]=xy(base,u),[xx,yy]=xy(base,u+.001),d=Math.hypot(yy-y,xx-x)||1,nx=(y-yy)/d,ny=(xx-x)/d,off=w*.52*S(u*1.45-t)*bell(u),r=w*(.57+.44*S(t-u*1.2))*bell(u)*.48;
 for(let j=0;j<3;j++){const v=off+(j-1)*r;points[j].push(x+v*nx,y+v*ny)}
 }
 g.save();g.fillStyle=c;g.globalAlpha*=alpha;g.beginPath();g.moveTo(...points[0].slice(0,2));
 for(let i=2;i<points[0].length;i+=2)g.lineTo(points[0][i],points[0][i+1]);
 for(let i=points[2].length-2;i>=0;i-=2)g.lineTo(points[2][i],points[2][i+1]);g.closePath();g.fill();g.restore();
 path(g,points[0],GOLD,1.7,alpha);path(g,points[2],'#ebc47c',1.1,alpha*.89)
}
function lotusRay(g,t,x,y,rad,n,col){
 for(let i=0;i<n;i++){
 const s=t-i/n,a=ease(s)**2,u=TAU*i/n;
 pose(g,x,y,u,1,1,()=>{arc(g,0,-rad*.58,rad*.17,rad*.35,col,2.4,.75*a);tail(g,s,[0,-.24*rad,rad*.14,-.49*rad,-rad*.08,-.82*rad,0,-rad],MILK,2.5,.9,.36,.72)})
 }
}
function sweep(g,t,x,y,a,b,dx=0,dy=0,c=GOLD){
 const u=ease(t);
 arc(g,x+dx,y+dy,a,b,c,3.5,.92,u*1.64+2.9,.73);
 glow(g,x+dx+a*cos(3.27+u*1.64),y+dy+b*sin(3.27+u*1.64),15,c,.69)
}
const mineral='保留壁画颗粒和铁线描，青金、石绿与土红薄叠，亮部只在泥金线与矿物颜料的边缘流动。';
play('O01','花篮上方扬起一小簇花瓣，金边披帛的轻浪向右传递，展开的掌心前散出朱红、杏白花瓣，随风翻转飘下。','画外花篮顺着手臂扬起的方向微微倾斜，花朵沿左缘落下，画底一青一红两条窄带先后舒卷。',mineral,
 (g,t)=>{
 silk(g,t,[564,586,726,707,889,439,937,639],'#b5432e',21,.86);
 silk(g,t+.13,[21,759,65,681,94,771,121,755],'#488678',14,.75);
 float(g,t,[578,678,797,613,780,795,577,816],5,14,['#cc5436','#f8d1a5','#efb880'],'petal',24);
 float(g,t+.13,[109,546,16,431,165,411,194,646],3,12,['#e6744d','#ffe1aa'],'petal',17)
 },(g,t,s)=>{
 parts(g,t,s,303,[173,77],7*S(t),9*C(t),.087*S(t+.15));
 edgeDrift(g,t,false,['#ffe5b7','#df7a59'],'petal',13,4,803,202);
 silk(g,t,[792,1697,876,1614,923,1743,967,1670],'#308377',13);
 silk(g,t+.21,[810,1698,859,1651,934,1735,978,1678],'#bf4d2f',8)
});
play('O02','从指间的嫩叶浮起三粒金粉，靠近鹿鼻后沿肩头彩斑依次亮起，前蹄落水的地方向外荡出细细的青金波纹。','画外彩鹿轻跃，前蹄先向上抬再回落，金屑从后蹄扬起，沿右边缘星点般落下，下面山脊一笔描亮。',mineral,
 (g,t)=>{
 mote(g,t,[549,858,578,834,539,818,582,779],4,3.8,GOLD,9);
 for(let i=0;i<7;i++){const x=688+40*i,y=664-18*i+11*S(i*.24),v=ease(t-.08*i);glow(g,x,y,19,GOLD,.53*v);oval(g,x,y,4+3*v,3+2*v,MILK,v*.78)}
 ripple(g,t,706,1096,109,20,'#a9e2dc',2);ripple(g,t+.39,818,1067,72,14,GOLD,1)
 },(g,t,s)=>{
 parts(g,t,s,337,[880,166],8*S(t),16*C(t),.068*S(t+.1));
 float(g,t,[791,212,706,303,988,190,970,398],6,6,GOLD,'foil',11);
 edgeDrift(g,t+.47,true,GOLD,'foil',6,6,736,341);
 tail(g,t,[92,1691,126,1637,198,1677,260,1710],MILK,4,.9,.38,1)
});
play('O03','骆驼颈前铃口的金属反光左右交替，两串短弧像铃声一样逐渐散开，蹄边卷起的细沙顺着行进方向向后飞。','画外黄铜铃围绕挂环往复摇摆，铃下的红穗晚半拍扫动，金珠的光顺着编绳下行，落到画中驼铃旁。',mineral,
 (g,t)=>{
 const z=S(2*t);sweep(g,2*t,749,937,46,32,6*z,-6,MILK);
 for(let j=0;j<2;j++){const u=p(2*t+j*.5);arc(g,753,964,44+67*u,19+41*u,GOLD,2.5,.96*bell(u),.20,2.3,-.17)}
 float(g,t,[755,1197,644,1172,609,1208,488,1194],12,4.3,'#f6c780','drop',18);
 float(g,t+.2,[184,1181,127,1154,53,1204,5,1184],8,4.5,'#dcb575','drop',12)
 },(g,t,s)=>{
 parts(g,t,s,1110,[797,1063],0,0,.015*S(t),1,1+.006*C(t),1);
 const z=S(t);silk(g,t+.16,[855+14*z,198,891,255,915,206,959+16*S(t-.17),239],'#b14e2d',15,.86);
 tail(g,t,[901,205,983,423,998,482,973,740],GOLD,4,.92,.24,1.41);
 tail(g,t-.31,[974,736,1006,887,956,1041,809,1072],MILK,4,.9,.28,1.08);
 for(let i=0;i<2;i++){const u=p(2*t+i*.5);arc(g,859+15*z,148,59+35*u,22+36*u,GOLD,2.1,.84*bell(u),.39,2.32)}
 sweep(g,t,894,1698,22,14)
});
play('O04','双手托起的宝珠内部透出青碧光泽，珠面一笔弯月形反光沿弧线缓慢移动。暖金细线从珠底向两侧莲瓣分开。','上沿八瓣莲花以花心为轴轻轻回转，瓣尖的泥金线按次序亮起，细小珠光落到两侧底角。',mineral,
 (g,t)=>{
 glow(g,472,747,73,'#4ee8d8',.28+.54*ease(t));sweep(g,t,472,747,28,25,0,0,MILK);arc(g,472,747,42,42,JADE,2.4,.79,t*TAU,1.45);
 tail(g,t,[437,784,352,822,389,941,268,988],GOLD,3.7,.96,.43,1.3);
 tail(g,t+.21,[515,778,635,805,770,946,923,840],GOLD,3.5,.91,.41,1)
 },(g,t,s)=>{
 parts(g,t,s,312,[881,132],0,4*S(t),.125*S(t),.976+.024*C(t),.976+.024*C(t));
 lotusRay(g,t,881,132+4*S(t),83,8,GOLD);
 edgeDrift(g,t,true,[JADE,MILK],'drop',7.2,5,704,222);
 float(g,t,[75,1426,63,1607,110,1684],3,9,[JADE,MILK],'petal',11)
});
play('O05','月牙泉上一圈青金水纹沿弯月形岸线传开，两道细白羽光掠过水面，近岸浅沙跟着风向滑过。','画外两只青鸟同向升降，长尾后的两道青碧细带交错回旋，短羽落向左沿，底边碧泉荡开。',mineral,
 (g,t)=>{
 tail(g,t,[924,718,671,656,452,801,918,910],JADE,5,.97,.32,.73);
 tail(g,t+.31,[943,695,724,673,641,732,615,778],GOLD,3,.86,.28,.6);
 ripple(g,t,764,839,97,14,'#e3e4ba',2);ripple(g,t+.48,868,787,56,10,JADE,1);
 float(g,t,[878,664,818,740,735,690,697,742],2,11,MILK,'leaf',11);
 float(g,t,[922,1029,782,961,747,1006,613,972],8,3.6,'#efce8f','drop',13)
 },(g,t,s)=>{
 parts(g,t,s,301,[184,156],-9*S(t),-12*C(t),.071*S(t),1,1+.03*S(2*t));
 silk(g,t,[231,156,315,242,138,184,170,267],'#499680',8);
 silk(g,t+.18,[133,156,79,229,199,208,89,291],'#326c7a',10);
 edgeDrift(g,t,false,[JADE,'#c2c791'],'leaf',11,4,806,274);
 ripple(g,t,887,1694,81,14,JADE,2)
});
play('O06','镜面中央先现一抹琥珀色弧光，再从铜镜向上送出一道窄金光，莲花藻井的内外花瓣逐层点亮。','画内莲瓣的金线沿右边缘上行，画外八瓣花心按同方向轮流发光，底角小花跟着一朵朵打开。',mineral,
 (g,t)=>{
 glow(g,573,703,51,'#ffca5c',.32+.47*ease(t));sweep(g,t,572,710,22,36,0,0,MILK);
 for(let i=-1;i<=1;i++)tail(g,t+i*.04,[576+i*5,682,623+i*9,623,710+i*7,527],i?GOLD:MILK,i?4:8,.95,.52,.84);
 glow(g,707,534,76,'#ffe190',.53*ease(t-.36));lotusRay(g,t-.41,710,525,84,8,GOLD)
 },(g,t,s)=>{
 parts(g,t,s,617,[965,542],0,0,.017*S(t));
 tail(g,t,[965,540,960,334,989,263,877,143],MILK,4,.99,.23,1.34);lotusRay(g,t-.18,885+7*S(t),143,90,8,GOLD);
 for(let i=0;i<4;i++)bloom(g,136+i*29,1697-i*4,5+8*ease(t-i*.13),i*.2,[GOLD,JADE],5,.85)
});
play('O07','一条石绿与一条朱砂披帛顺着舞姿从左下转到左上，金色包边像波浪向前传。裙摆周围一圈碎金沿旋转方向散开。','画外的双色绸结围绕卷须接点微微回旋，金边沿结心分成两缕，底部细带延续同一方向的回转。',mineral,
 (g,t)=>{
 silk(g,t,[161,1089,-42,900,94,978,171,837],'#457f71',29);
 silk(g,t+.24,[218,602,-83,560,252,191,86,80],'#568474',26);
 silk(g,t+.06,[175,581,-143,520,168,339,301,356],'#ab4c2c',18);
 tail(g,t,[912,1078,796,1214,140,1108,36,994],GOLD,4,.91,.28,1.1);
 float(g,t,[188,1067,48,907,175,910,337,841],6,5.3,GOLD,'foil',8)
 },(g,t,s)=>{
 parts(g,t,s,526,[98,497],0,0,.032*S(t));
 silk(g,t,[164,105,235,103,138,238,280,207],'#4a8e75',16);
 silk(g,t+.11,[158,111,84,145,57,188,91,232],'#b64f31',15);
 tail(g,t,[83,489,72,309,111,218,163,108],GOLD,3,.96,.21,1.3);
 silk(g,t,[788,1698,878,1656,888,1719,966,1677],'#5b9e8f',12)
});
play('O08','画笔尖点到青鸟胸前，石青色沿羽轴向外铺开，细金线随后描过三重飞羽。喙边花枝的花蕊逐粒发亮。','画外青鸟衔着金枝短距上扬，羽尖跟着略微抬高，几片金叶绕过右沿落向壁画，底部小叶随势翻动。',mineral,
 (g,t)=>{
 glow(g,666,646,33,'#50acdc',.36+.44*ease(t));
 for(let i=0;i<4;i++){
 const q=[671,635,728,700-i*13,895,598-i*26,939,500-i*29];
 tail(g,t-.07*i,q,'#548eca',9.4,.83,.47,0);tail(g,t-.079*i-.1,q,GOLD,2.3,.95,.34,1)
 }
 bloom(g,573,550,8+8*ease(t-.3),.1,[GOLD,'#ffe4c2'],5,.9);
 tail(g,t+.17,[735,669,802,667,811,743,912,713],JADE,3.8,.87,.44,0)
 },(g,t,s)=>{
 parts(g,t,s,260,[911,145],8*S(t),-11*S(t)+4*C(t*2),.069*C(t),1,1+.045*S(t*2));
 edgeDrift(g,t,true,['#efbc5b','#ffe8ac'],'leaf',10,4,634,152);
 float(g,t,[94,1572,65,1656,148,1693],3,8,GOLD,'leaf',9)
});
// 御彩洒金
function gleamChain(g,t,points,opt={}){
 const n=points.length/2-1,{c=MILK,w=3.6,r=3.5}=opt;
 for(let k=0;k<n;k++){
 const u=p(t-k/n),v=Math.max(0,1-u*n*.63);
 if(v===0)continue;
 const q=points.slice(k*2,k*2+4);
 const e=Math.min(1,u*n),a=bell(u*n*.63);
 path(g,[q[0],q[1],...xy(q,e)],c,w,a*.84);oval(g,...xy(q,e),r,r,c,a)
 }
}
function cloudGold(g,t,x,y,l){
 tail(g,t,[x,y,x+l*.32,y-33,x+l*.66,y+24,x+l,y-9],GOLD,3.7,.94,.41,1.14);
 tail(g,t+.16,[x,y+6,x+l*.32,y-27,x+l*.66,y+32,x+l,y-4],MILK,1.7,.82,.28,0)
}
function coin(g,x,y,r,t,op){
 const f=.16+.84*Math.abs(C(t));
 pose(g,x,y,.23*S(t),f,1,()=>{
  g.globalAlpha*=op;g.beginPath();g.arc(0,0,r,0,TAU);g.rect(-r*.26,-r*.26,r*.52,r*.52);
  const v=g.createLinearGradient(-r,-r,r,r);v.addColorStop(0,'#b97726');v.addColorStop(.4,'#ffedaf');v.addColorStop(1,'#d48025');g.fillStyle=v;g.fill('evenodd');
  arc(g,0,0,r*.86,r*.86,'#a35518',1.5,.88);g.strokeStyle='#ffd77a';g.lineWidth=1.7;g.strokeRect(-r*.29,-r*.29,r*.58,r*.58)
 })
}
function ginkgo(g,x,y,r,a,op){
 pose(g,x,y,a,1,.45+.55*Math.abs(sin(a)),()=>{
 g.globalAlpha*=op;g.beginPath();g.moveTo(0,0);g.bezierCurveTo(-.35*r,-.32*r,-.84*r,-.29*r,-r,-.53*r);
 g.bezierCurveTo(-.67*r,-1.12*r,-.19*r,-1.2*r,-.08*r,-.89*r);g.bezierCurveTo(.13*r,-1.29*r,.64*r,-1.1*r,r,-.58*r);g.quadraticCurveTo(.72*r,-.43*r,0,0);
 const v=g.createLinearGradient(-r,0,r,0);v.addColorStop(0,'#b8862b');v.addColorStop(.34,'#ffe59a');v.addColorStop(1,'#c99235');g.fillStyle=v;g.fill();
 for(let i=-3;i<=3;i++)path(g,[0,0,r*i*.24,-r*(.87-.03*i*i)],MILK,1.3,.76);
 path(g,[0,0,0,.36*r],GOLD,1.9,.89)
 })
}
function dropLeaf(g,t,q,n,r){
 for(let i=0;i<n;i++){const u=p(t+i/n),a=bell(u),[x,y]=xy(q,u);ginkgo(g,x+18*S(u+i*.38),y,r*(.76+.45*iRand(i)),2.4*u+.7*S(u+i*.29)+i,a**.44)}
}
const gilt='御彩底色保留细纸纹，金箔由赭金、香槟金过渡到极细的象牙亮边。亮度随物件的弧面变化，不做整幅闪烁。';
play('P01','掌心的山脊从山脚起一笔描金，越过峰顶再沿背坡回落。两层山脚云纹错开掠过，峰顶升起一小簇碎金。','金光顺右侧云梯上行，分成远近两层山脊在画外相接，底角的金山随之描出轮廓。',gilt,
 (g,t)=>{
 gleamChain(g,t,[372,911,409,855,452,869,492,798,524,838,556,857,617,914],{w:4,r:5});
 glow(g,491,832,72,'#ffac2b',.27+.36*ease(t-.16));
 cloudGold(g,t,389,912,201);cloudGold(g,t+.31,726,1051,214);
 float(g,t,[486,825,453,777,518,746,489,703],6,6,GOLD,'foil',16)
 },(g,t,s)=>{
 parts(g,t,s,868,[960,828],0,0,.006*S(t));
 tail(g,t,[945,809,1035,653,932,450,965,258],MILK,4.5,.96,.28,1.22);
 gleamChain(g,t-.17,[762,225,803,146,837,168,884,38,926,96,959,136,997,150],{w:4,r:5});
 cloudGold(g,t+.32,755,245,240);cloudGold(g,t+.05,94,1710,191);
 float(g,t,[899,117,968,251,994,306],4,6,GOLD,'foil',10)
});
play('P02','聚宝盆中几枚方孔钱逐枚升起，正面到侧面连续翻转，掠过两人中间的空处。盆口一圈暖金沿椭圆依次闪亮。','金钱沿右边缘的弧线向上滚动，入画外元宝时红宝石亮一下，底端几枚金钱依次转向正面。',gilt,
 (g,t)=>{
 for(let i=0;i<3;i++){const u=p(t+i/3),[x,y]=xy([520,898,584,840,448,644,603,623],u);
 coin(g,x,y,15+3*S(u),u*1.5+i*.18,bell(u)**.55)}
 arc(g,515,886,136,22,'#fff0ab',4.4,.93,t*TAU,1.36);
 glow(g,518,884,126,'#ffca61',.22+.34*ease(t),.36)
 },(g,t,s)=>{
 parts(g,t,s,970,[556,903],0,0,.006*S(t));
 for(let i=0;i<3;i++){const u=p(t+i/3),[x,y]=xy([954,661,1008,561,1026,412,924,191],u);coin(g,x,y,14,u*2+i*.1,bell(u)**.44)}
 glow(g,873,153,26,'#ff705b',.38+.51*ease(2*t));g.save();g.globalCompositeOperation='source-atop';sweep(g,t,866,103,48,42,0,0,MILK);g.restore();
 for(let i=0;i<3;i++){const u=p(t-.18*i);coin(g,824+i*44,1696-16*bell(u),15,u,bell(u))}
});
play('P03','两片金色银杏从右上枝梢翻转落下，叶脉随着翻面交替显亮。手中的扇形大叶从叶柄到叶缘依次展开一束金线。','上沿两片银杏围绕枝脚随风错开摇摆，细枝金线向下传递，侧边和底角有小叶片顺序翻落。',gilt,
 (g,t)=>{
 dropLeaf(g,t,[643,621,552,678,619,716,528,874],2,18);
 for(let i=0;i<9;i++){const a=(i-4)*.31;tail(g,t-.044*i,[524,917,520+48*sin(a),869,525+81*sin(a),909-77*cos(a)],MILK,2.5,.96,.4,.69)}
 dropLeaf(g,t+.35,[897,573,841,682,964,830,871,1016],2,13)
 },(g,t,s)=>{
 parts(g,t,s,259,[824,231],0,1,.078*S(t));
 tail(g,t,[869,198,961,230,977,413,983,549],GOLD,3.8,.95,.32,1.2);
 dropLeaf(g,t,[977,299,930,443,989,491,965,737],3,15);
 dropLeaf(g,t+.34,[93,1553,83,1650,213,1693],2,13)
});
play('P04','白玉如意柄上的柔光沿弯曲轮廓由左向右游动，到达云头后回荡一圈。垂在左侧的红流苏分缕摆动。','玉如意上端的丝结轻轻左右晃动，金珠与玉珠从下往上逐粒点亮，底角一对如意云纹同向舒展。','紫绛底色上玉柄有通透的乳白反光，金珠高光收得小而亮，胭脂丝线边缘留一笔金边。',(g,t)=>{
 tail(g,t,[232,955,447,965,416,843,627,913],MILK,7.2,.87,.33,1.14);
 sweep(g,t,653,884,54,48,0,0,'#fff6da');glow(g,649,889,75,GOLD,.27+.27*ease(t-.23));
 for(let i=0;i<5;i++)silk(g,t+.061*i,[232+i*3,989,238,1029,226,1089,162+i*17+15*S(t+.08*i),1105],'#ae2440',3.2,.68)
 },(g,t,s)=>{
 parts(g,t,s,1030,[95,993],0,0,.014*S(t));
 for(const [i,[x,y]] of [[97,971],[101,731],[104,514],[111,378],[126,296]].entries()){
 const u=ease(t-i*.13);glow(g,x,y,25,i%2?GOLD:MILK,u*.83);oval(g,x-3,y-5,4,4,MILK,u)}
 silk(g,t,[88,158,99,215,117,240,178+16*S(t),245],'#c42527',10,.78);
 cloudGold(g,t,774,1691,192);cloudGold(g,t+.21,126,1695,130)
});
play('P05','捧起的稻束从扎口起逐层亮到穗尖，几颗饱满的金粒随穗梢弯下的方向弹出，在两侧翻转落下。','上方稻穗随风压弯又回弹，穗梗的亮色从红结扫到末端。散开的谷粒沿左沿滑落，底角有一束细小穗影。',gilt,
 (g,t)=>{
 for(let i=0;i<6;i++)tail(g,t-i*.055,[374,924,411,749-i*7,598+i*23,754,600+i*34,775+i*49],i%2?GOLD:MILK,3.3,.9,.36,.72);
 float(g,t,[675,805,807,834,770,984,745,1118],6,10,[GOLD,'#f7bc54'],'leaf',17);
 float(g,t+.25,[451,750,481,622,568,702,496,794],4,8,GOLD,'leaf',8)
 },(g,t,s)=>{
 parts(g,t,s,713,[135,674],0,0,.021*S(t));
 for(let i=0;i<3;i++)tail(g,t-.08*i,[125,179,145,54,205,29+i*44,275,53+i*47],MILK,3.3,.92,.43,1.1);
 edgeDrift(g,t,false,['#f6c463','#ffe7a7'],'leaf',10,6,745,176);
 tail(g,t,[768,1705,873,1664,962,1687],MILK,4,.9,.23,1.15)
});
play('P06','指尖浮起一点温暖的金色微光，顺凤鸟喙尖掠向颈羽。右翼羽脉从内向外依次亮起，尾翎带出两道金色长弧。','画外金羽以羽根为轴缓缓摆动，亮色沿羽轴到达赤金羽眼，碎金在右边缘由下至上聚起。',gilt,
 (g,t)=>{
 glow(g,467,755,39,'#ffbd54',.27+.56*ease(t));mote(g,t,[431,774,461,733,542,708],5,3.5,GOLD,10);
 for(let i=0;i<5;i++)tail(g,t-.066*i,[662,739,741,793,916,600+i*47,941,417+i*65],i%2?GOLD:MILK,3.5,.9,.32,1.04);
 tail(g,t,[896,827,1011,975,763,1127,602,1139],GOLD,4,.97,.29,1.05);
 tail(g,t+.21,[882,866,837,995,796,1023,646,1057],MILK,2.7,.88,.34,0)
 },(g,t,s)=>{
 parts(g,t,s,328,[774,243],0,0,.088*S(t));
 const a=.088*S(t);pose(g,774,243,a,1,1,()=>{tail(g,t,[-1,-1,41,-102,123,-67,154,-151],MILK,4.3,.94,.4,1.02);glow(g,154,-150,34,'#f09a29',.27+.41*ease(t-.22))});
 float(g,t,[1002,614,926,491,1000,387,839,208],7,6.5,[GOLD,MILK],'foil',12);
 cloudGold(g,t,84,1692,137)
});
play('P07','四瓣金桂从树梢一朵一朵落进打开的朱漆盒，擦过盒口时溅起数点金蕊。盒盖上的金边沿着弧面亮起。','上方桂花枝轻轻一颤，四瓣金花逐簇舒展，飘下的金蕊沿右缘落回花枝，底角小花依次开放。','深褐漆底保留柔和反射，桂花的泥金瓣片分出正反色，细碎花粉呈浅金颗粒。',(g,t)=>{
 float(g,t,[533,547,394,634,633,676,439,817],4,14,['#ffcd4d','#ffdf8c'],'bloom',17);
 float(g,t+.36,[623,615,654,672,428,738,460,821],5,9.8,GOLD,'bloom',16);
 inkflies(g,2*t,438,819,49,8,[GOLD,MILK]);sweep(g,t,474,758,60,42,0,0,GOLD);glow(g,436,820,71,'#ff8e26',.24+.4*ease(2*t),.49)
 },(g,t,s)=>{
 parts(g,t,s,267,[966,197],0,0,.069*S(t));
 pose(g,966,197,.069*S(t),1,1,()=>{for(let [i,[x,y]]of [[-77,-113],[-36,-35],[-120,-32]].entries())bloom(g,x,y,6+11*ease(t-i*.15),.11,[MILK,GOLD],4,.62)});
 edgeDrift(g,t,true,[GOLD,'#ecc167'],'bloom',11,5,650,167);
 for(let i=0;i<4;i++)bloom(g,134+i*28,1687+5*S(i*.3),6+7*ease(t-.1*i),.1,[GOLD,MILK],4)
});
function nacre(g,t,q,r){
 const colors=['#81e8e6','#ffebc6','#e5bdff','#8fbce5','#a6e7c9'];
 for(let i=0;i<11;i++){
 const u=i/10,[x,y]=xy(q,u),a=ease(t-u*.61)**2;
 for(let j=0;j<3;j++){
 const c=colors[(i+j)%colors.length];arc(g,x+(j-1)*r*.64,y+(j-1)*r*.42,r,r*.87,c,2.7,.95*a,.35,2.47,.48);
 glow(g,x+(j-1)*r*.64,y+(j-1)*r*.42,r*1.55,c,.47*a)
 }}
}
play('P08','屏风上的鲤鱼从尾鳍到鱼背依次漾开青蓝、浅紫和珍珠白，鳞片逐排改变反光。鱼尾带出的金色水线绕过屏风一角。','画外螺钿鱼贴着浪线摇摆，贝片虹彩顺鱼背传向头部，金线接到画内鱼头，下角的几颗珠滴轻轻落下。','以暗红漆面衬出螺钿细碎的青紫、薄荷和珍珠白虹光，金丝边线保持清晰。',
 (g,t)=>{
 nacre(g,t,[550,679,664,754,670,537,785,491],10);
 nacre(g,t+.3,[676,761,543,893,380,760,504,642],10.5);
 tail(g,t,[451,965,598,899,603,658,873,565],GOLD,3.7,.89,.37,.84);
 ripple(g,t,750,1140,125,22,GOLD,2,.74)
 },(g,t,s)=>{
 parts(g,t,s,548,[976,493],0,0,.029*S(t));
 g.save();g.globalCompositeOperation='source-atop';nacre(g,t,[935,211,741,109,916,50,951,66],10);g.restore();
 tail(g,t,[971,506,924,442,992,331,927,237],MILK,4.5,.97,.34,1.1);
 float(g,t,[976,596,1012,435,944,318],4,7,['#c8abf6',JADE,MILK],'drop',12);
 float(g,t,[83,1519,34,1600,133,1690],3,10,[JADE,MILK],'drop',9)
});
})();
;
/* Q、S、T 羊年互动款。归一化时间，二秒一周，首尾不叠帧。 */
(function () {
'use strict';
const reg=window.WXMoves;
const tau=Math.PI*2, co=u=>Math.cos(tau*u), si=u=>Math.sin(tau*u), phase=u=>u-Math.floor(u), lift=u=>(1-co(u))*.5,
      clamp=x=>Math.max(0,Math.min(1,x)), bump=(u,c,w)=>{let d=Math.abs(phase(u-c+.5)-.5);return d>=w?0:.5+.5*co(d/(2*w))},
      ease=u=>clamp(u)*clamp(u)*(3-2*clamp(u)), bell=x=>Math.sin(Math.PI*clamp(x))**2;
const gold='#ffd471',white='#fffceb',ice='#a1f2ff',rose='#ff8790',pear='#caffab';
function item(id,action,edge,material,paint,trim){
 reg[id]={action,edge,material,main(g,t,src,H){g.save();paint(g,phase(t),src);g.restore()},mark(g,t,src,H){
  g.save();trim(g,phase(t),src);g.restore();
  g.save();if(g.resetTransform)g.resetTransform();else g.setTransform(1,0,0,1,0,0);
  g.clearRect(126,322,801,396);g.clearRect(359,1206,335,331);g.clearRect(144,1326,765,324);g.restore()
 }};
}
function at(g,x,y,r,w,h,fn){g.save();g.translate(x,y);if(r)g.rotate(r);g.scale(w,h);fn();g.restore()}
function clip(g,path,fn){g.save();g.beginPath();path();g.clip();fn();g.restore()}
function alpha(g,k,fn){if(k<=.0001)return;g.save();g.globalAlpha*=clamp(k);fn();g.restore()}
function oval(g,x,y,w,h,c,a=1,r=0){if(a<=0||w<=0||h<=0)return;g.save();g.globalAlpha*=clamp(a);g.fillStyle=c;g.beginPath();g.ellipse(x,y,w,h,r,0,tau);g.fill();g.restore()}
function stroke(g,c,width,a,fn){if(a<=0||width<=0)return;g.save();g.lineCap=g.lineJoin='round';g.strokeStyle=c;g.lineWidth=width;g.globalAlpha*=clamp(a);g.beginPath();fn();g.stroke();g.restore()}
function line(g,x,y,u,v,c,w,a=1){stroke(g,c,w,a,()=>{g.moveTo(x,y);g.lineTo(u,v)})}
function arc(g,x,y,r,s,e,c,w,a=1){if(r>0)stroke(g,c,w,a,()=>g.arc(x,y,r,s*tau,e*tau))}
function ring(g,x,y,w,h,c,th,a=1,s=0,e=1,rot=0){if(w>0&&h>0)stroke(g,c,th,a,()=>g.ellipse(x,y,w,h,rot,s*tau,e*tau))}
function halo(g,x,y,r,c,k=1,h=r){if(r<.1||h<.1||k<=.001)return;g.save();g.translate(x,y);g.scale(r,h);g.globalAlpha*=clamp(k);const b=g.createRadialGradient(0,0,0,0,0,1);b.addColorStop(0,c);b.addColorStop(1,c+'00');g.fillStyle=b;g.fillRect(-1,-1,2,2);g.restore()}
function star(g,x,y,r,c=gold,k=1,rot=0){if(r<.25||k<=.001)return;alpha(g,k,()=>{halo(g,x,y,r*2.4,c,.45);at(g,x,y,rot,r*.74,r,()=>{g.beginPath();g.moveTo(0,-1);g.quadraticCurveTo(.1,-.1,1,0);g.quadraticCurveTo(.1,.1,0,1);g.quadraticCurveTo(-.1,.1,-1,0);g.quadraticCurveTo(-.1,-.1,0,-1);g.fillStyle=white;g.fill()})})}
function glint(g,x,y,r,c=gold,k=1){if(k<=.001)return;halo(g,x,y,r,c,.84*k);halo(g,x,y,r*.54,white,.8*k);star(g,x,y,r*.39,c,k)}
function bubble(g,x,y,r,k=1,c=ice){alpha(g,k,()=>{oval(g,x,y,r,r,c,.13);arc(g,x,y,r,0,1,c,Math.max(1,r*.085),.72);arc(g,x,y,r*.78,.545,.724,white,r*.14,.99);arc(g,x,y,r*.88,.042,.254,c,r*.12,.88);oval(g,x-.26*r,y-.36*r,r*.11,r*.09,white,.94)})}
function pop(g,x,y,r,k=1,c=ice){alpha(g,k,()=>{halo(g,x,y,r*1.5,c,.38);oval(g,x,y,r,r,c,.92);oval(g,x-r*.2,y-r*.3,r*.56,r*.34,white,.92,-.3)})}
function drops(g,t,x,y,w,h,n=12,c=ice,p=.25,d=.42,dir=0){
 for(let i=0;i<n;i++){const u=phase(t-p-.008*(i%4))/d;if(u>=1)continue;let q=(n===1?0:i/(n-1)-.5)*2,r=(3+5*lift(i*.27))*(1-u*.5),X=x+w*(q+dir)*u,Y=y-4*u*(1-u)*h*(.54+.46*lift(.37*i));alpha(g,bell(u)**.47,()=>{oval(g,X,Y,r*.77,r*1.31,c,.94,(.5-u)*1.4*q);oval(g,X-r*.25,Y-r*.5,r*.38,r*.55,white,.95)})}
}
function ripple(g,t,x,y,w,h,delay=0,d=.58,c=ice,th=4){let u=phase(t-delay)/d;if(u>=1)return;let a=bell(u)**.55;ring(g,x,y,8+w*u,1+h*u,c,th,a*.88);ring(g,x,y,5+w*u,1+h*u,white,th*.6,a,.22,.46);ring(g,x,y,8+w*u,1+h*u,white,th*.68,a,.66,.83)}
function sweep(g,x,y,r,u,spread,c=gold,th=5,k=1){for(let i=0;i<12;i++)arc(g,x,y,r,u-spread*(12-i)/12,u-spread*(11-i)/12,c,th,k*((i+1)/12)**1.6);glint(g,x+r*co(u),y+r*si(u),th*4,c,k)}
function sparkle(g,t,pts,c=gold){pts.forEach(([x,y,r=16,p=.2],i)=>{const k=bump(t,p,.16);star(g,x,y,r*k,c,Math.sqrt(k),.34*si(t-p))})}
function turn(g,src,x,y,r,theta,s=1){clip(g,()=>g.arc(x,y,r,0,tau),()=>at(g,x,y,theta,s,s,()=>g.drawImage(src,x-r-2,y-r-2,2*r+4,2*r+4,-r-2,-r-2,2*r+4,2*r+4)))}
function topMove(g,src,cut,x,y,dx,dy,angle=0,s=1,sy=s){
 g.drawImage(src,0,cut,1053,1746-cut,0,cut,1053,1746-cut);
 at(g,x+dx,y+dy,angle,s,sy,()=>g.drawImage(src,0,0,1053,cut,-x,-y,1053,cut))
}
function spun(g,src,x,y,w,h,theta,dx=0,dy=0,s=1,sy=s){
 g.clearRect(x-w/2,y-h/2,w,h);
 at(g,x+dx,y+dy,theta,s,sy,()=>g.drawImage(src,x-w/2,y-h/2,w,h,-w/2,-h/2,w,h))
}
function dots(g,t,coords,c=gold,period=1){coords.forEach(([x,y,r=16],i)=>{const a=bump(t*period,(i+.33)/coords.length,.235);if(a>0){halo(g,x,y,r*1.9,c,a*.84);oval(g,x,y,r*.5,r*.5,white,a*.98)}})}
function gliss(g,t,src,x,y,w,h,c=gold,dx=0,opacity=.74){const u=phase(t);if(!u)return;g.save();g.globalCompositeOperation='source-atop';g.beginPath();g.rect(x,y,w,h);g.clip();let X=x-.24*w+u*1.48*w;let a=g.createLinearGradient(X-w*.16,y,X+w*.16,y+h*.095+dx);a.addColorStop(0,c+'00');a.addColorStop(.5,c);a.addColorStop(1,c+'00');g.fillStyle=a;g.globalAlpha=opacity*bell(u);g.fillRect(x,y,w,h);g.restore()}
function bottom(g,t,right=false,c=gold){const x=right?839:100;gliss(g,t,null,x-60,1651,235,93,white,3,.72);star(g,x+140*(right?1-t:t),1690+8*si(t),14*bell(t),c,bell(t))}
function note(g,x,y,z,a,c=gold){alpha(g,a,()=>at(g,x,y,.12*si(z),z,z,()=>{oval(g,0,0,11,7,c,1,-.38);oval(g,24,-7,11,7,c,1,-.38);line(g,9,-2,9,-32,c,4);line(g,33,-9,33,-39,c,4);line(g,10,-31,33,-38,c,8);line(g,10,-34,33,-41,white,1.5);oval(g,-3,-2,4,1.5,white,.75,-.38)}))}


// Q · 从渔线、壶嘴、雪板、唱针与发条的真实落点起步。
item('Q01','一小段银光沿弯竿末端的钓线滑到金环，金环在水面激出两圈涟漪，细水珠朝抄网方向弹起。','上沿锦鲤随水声向左上跃起，收尾时轻摆鱼尾落回原位，底角金浪掠过一点水光。','清蓝海水透出浅青折射，水滴边缘亮白，鱼鳞与钓环泛柔和赤金色。',
 (g,t)=>{let u=ease(t/.49);glint(g,448+32*(2*u-u*u),635+468*u,19,ice,bell(t/.49));glint(g,478,1107,60,gold,bump(t,.48,.19));ripple(g,t,477,1137,160,25,.36);ripple(g,t,478,1147,103,18,.49,.47,white,3);drops(g,t,478,1123,129,79,14,ice,.4,.45,.27);sparkle(g,t,[[588,1063,14,.63],[630,999,13,.74],[194,1018,11,.17]],ice)},
 (g,t,s)=>{let k=lift(t);topMove(g,s,280,879,135,-82*k,-23*k,-.19*si(t),1+.045*k);drops(g,t,865,242,95,60,9,ice,.04,.76,-.23);bottom(g,t,false,ice)});
item('Q02','让壶嘴垂下的水滴依次滚落，浅蓝水珠触到花瓣时小幅溅起，花瓣从正中向两边逐片透亮。','蜜蜂沿小椭圆绕花悬停，翅尖交替闪过薄薄珠光。右下角小雏菊先后泛亮。','晶透釉面水滴，奶油色花瓣与透光翅膜，温润蜂蜜金高光。',
 (g,t)=>{for(let i=0;i<4;i++){let u=phase(t*2+i/4);let x=472+12*si(u*.93+.05)-8*u,y=882+148*u;alpha(g,bell(u)**.4,()=>{oval(g,x,y,6+3*u,11+3*u,ice,.95);oval(g,x-1.7,y-4,3,5,white,.96)})}drops(g,t*2,472,1035,65,50,10,ice,.02,.7);for(let i=-3;i<=3;i++){let a=-.25+i*.058;let x=478+200*co(a),y=1254+199*si(a);halo(g,x,y,74,gold,bump(t,.24+.15*Math.abs(i),.26)*.86);star(g,x,y-10,16,white,bump(t,.28+.15*Math.abs(i),.12))}},
 (g,t,s)=>{let k=si(t),a=lift(t),x=175+65*a,y=139-21*k;topMove(g,s,280,175,139,x-175,y-139,.108*k,1+.024*si(4*t),1-.023*si(4*t));star(g,x+66,y-46,16,ice,lift(t*4));dots(g,t,[[912,1698],[938,1687],[967,1673]])});
item('Q03','两侧雪板贴着雪坡向后扬起两股细雪，交错的冰蓝速度光从板头退向板尾，远山上方零星落雪。','护目镜与交叉雪板一起在空中压低、侧转、回正，边角雪花掠过一道银白反光。','细颗粒粉雪，护目镜带冷暖偏光，珐琅雪板有清晰的银亮边线。',
 (g,t)=>{for(let i=0;i<29;i++){let u=phase(t+i*.631);oval(g,23+(i*97)%909+18*si(u+i*.2),20+u*(514+i%6*43),1.7+(i%4),2.1+i%4,white,.76*bell(u))}for(let h of [-1,1]){let x=h<0?114:842;drops(g,t*2,x,1104,91,63,13,white,h<0?.1:.32,.63,h*1.11);for(let i=0;i<4;i++){let u=phase(t*2+i*.23);let xx=478+h*(100+315*u);line(g,xx,1166-72*u+i*9,xx+h*(35+40*bell(u)),1159-72*u+i*9,ice,i%2?4:2,.93*bell(u))}}},
 (g,t,s)=>{let k=si(t);topMove(g,s,278,882,140,-50*lift(t),-8*lift(t)+10*si(2*t),.17*k,1-.09*Math.abs(k));gliss(g,phase(t*2),s,714,74,284,118,white);bottom(g,t,false,ice)});
item('Q04','让唱针接触的黑胶沟槽掠过旋转的扇形反光。两侧电平灯随拍子起伏，唱针上方跳出一对小音符。','上沿黑胶音符徽章跟拍摆动，弧形反光沿唱片走一圈，右下角的音符轮流亮起。','黑胶同心细纹，唱针为拉丝金，品红色唱片反光伴随橘红电平灯。',
 (g,t)=>{for(let i=0;i<2;i++){let a=phase(t+.5*i);for(let j=0;j<11;j++)arc(g,478,1255,171+j*7,a-.046,a+.034,j%2?rose:'#fff0d7',4,.27*bell(j/11))}glint(g,398,1060,35,gold,.25+.75*lift(2*t));for(let i=0;i<2;i++){let u=phase(t+i*.5);note(g,402+79*u+8*si(u),1032-217*u,.65+.23*si(u*.5),bell(u),i?rose:gold)}for(let h of [-1,1])for(let i=0;i<4;i++){let x=478+h*(258+32*i),y=1200-i*8;let v=lift(2*t+i*.22);line(g,x,y,x,y-48*v,i%2?gold:rose,11,.8*v)}},
 (g,t,s)=>{let k=si(2*t);topMove(g,s,278,173,141,18*lift(t),-10*lift(2*t),.14*k,1+.04*lift(2*t));sweep(g,172+18*lift(t),140-10*lift(2*t),94,t,.15,rose,5,.92);dots(g,t,[[875,1699],[915,1695],[954,1688]],gold,2)});
item('Q08','镜头固定，手边的黄铜小齿轮慢慢转动，暖光从发条钥匙掠过钟摆，沿桌面刻度来回拨动。','上方怀表的金色秒针匀速转一圈，右侧的小齿轮沿链条交替反向旋转，底部齿轮接力发亮。','黄铜边缘清亮，深红漆面倒映一点暖白钟光，亮度小幅呼吸。',
 (g,t,s)=>{turn(g,s,346,905,22,t*tau);let a=-.25+.146*si(t);sweep(g,486,1234,160,a,.046,gold,5,.98);glint(g,494,914,79,gold,.18+.58*lift(t*2));sparkle(g,t,[[280,855,15,.11],[345,897,14,.24],[641,942,19,.6],[741,981,13,.8]])},
 (g,t,s)=>{g.drawImage(s,0,0);let a=t-.25;line(g,883,181,883+33*co(a),181+33*si(a),gold,3);pop(g,883+33*co(a),181+33*si(a),3.2,1,gold);for(let [i,[x,y,r]]of [[943,268,17],[955,326,15],[960,394,12],[963,473,10],[965,555,9],[967,642,10],[970,731,12],[978,835,18],[976,882,17]].entries()){spun(g,s,x,y,2*r,2*r,(i%2?-1:1)*t*tau);halo(g,x,y,32,gold,bump(t,.085*i,.14))}dots(g,t,[[137,1682],[176,1688],[209,1699]])});


// S · 每枚上饰独立取自对应源图，不重复绘制底板。
function steam(g,x,y,t,h,w,c=white,n=5){for(let j=0;j<n;j++){let u=phase(t+j/n),X=x+u*w+si(u*.7+j*.12)*5,Y=y-u*h,r=5+u*23;halo(g,X,Y,r*1.3,c,.6*bell(u));oval(g,X,Y,r,r*.78,c,.33*bell(u),-.3)}}
function dome(g,t,x,y,r,c=ice){for(let i=0;i<3;i++){let q=t+i/3;arc(g,x,y,r+i*8-.5,.547+.13*si(q),.627+.13*si(q),i===2?white:c,3+i*2,.64*lift(q))}}
function rays(g,x,y,t,r=90,n=12,c=gold,p=.24,d=.36){let u=phase(t-p)/d;if(u>=1)return;for(let i=0;i<n;i++){let a=i/n+.018*si(i*.31),z=r*(.6+.4*lift(i*.23)),q=.18+.9*u;line(g,x+q*z*co(a),y+q*z*si(a),x+(q+.29)*z*co(a),y+(q+.29)*z*si(a),c,3+3*lift(i*.31),bell(u))}}
function armed(g,t,x,y,r,c=gold){for(let j=0;j<2;j++){let u=phase(t+j*.51);arc(g,x,y,r+32*u,.55,.95,c,4,bell(u)*.81);arc(g,x,y,r+32*u,.62,.69,white,3,bell(u))}}
item('S01','指尖点亮服务铃顶部。两侧各荡开两道短弧铃音，暖金倒影顺礼宾台的弧形金边滑开，钥匙尖随后映亮。','黄铜钥匙以钥匙圈为支点，小幅往复摆动，流苏下缘与下方山形标记依次泛金。','抛光黄铜、金边深绿珐琅和酒红木纹，灯光柔和，边缘高光清晰。',
 (g,t)=>{const k=bump(t,.19,.17);glint(g,478,1112,72,gold,k);for(const d of [-1,1]){for(let i=0;i<2;i++){let u=phase(t-.11-i*.105)/.43;if(u<1){let a=d<0?.5:0;arc(g,478,1138,62+148*u,a-.064,a+.064,gold,7-4*u,bell(u));arc(g,478,1138,67+148*u,a-.05,a+.05,white,2,bell(u))}}let v=phase(t-.21)/.55;if(v<1)glint(g,478+d*(210+267*v),1218-83*v*v-22*v,58,gold,bell(v))}sparkle(g,t,[[868,1002,20,.63],[862,904,11,.76],[528,1140,14,.3]])},
 (g,t,s)=>{topMove(g,s,306,913,64,0,4*lift(2*t),.226*si(t));gliss(g,phase(t-.13),s,726,26,296,235,white);dots(g,t,[[126,1671],[175,1671],[225,1671]])});
item('S02','车头大灯由暖到亮，金边车窗掠过柔光，两侧铁轨枕木由内向外依次亮起，向前行驶的节奏轻快。','珐琅列车沿上沿由右向左驶来，车身微颠，烟囱上方冒出柔软白汽，下方一小段轨道有移动的反光。','朱红烤漆、黄铜车头灯、祖母绿玻璃窗与柔白蒸汽。',
 (g,t)=>{let k=lift(t);halo(g,478,1232,226,gold,k*.8);halo(g,478,1232,151,white,k*.92);armed(g,t,478,1256,164);glint(g,497,765,38,gold,bump(t,.21,.14));for(let d of [-1,1])for(let i=0;i<12;i++){let u=i/11,x=478+d*(205+252*u),y=1220-58*u*u-25*u;let a=bump(t*2,u*.82,.174);line(g,x,y-7,x-d*9,y+16,white,6,a);halo(g,x,y,24,gold,a*.63)}},
 (g,t,s)=>{let dx=56*co(t)-5,dy=5*si(t*4);topMove(g,s,367,171,166,dx,dy,.025*si(t*2));steam(g,152+dx,83+dy,t*2,71,69);glint(g,121+dx,147+dy,48,gold,lift(t));gliss(g,phase(t*2),s,770,1653,207,85,white)});
item('S03','从两边的灯笼开始，暖光逐个传到醒狮眼眶，再顺着红绸照亮弧形鼓钉；鼓面弹出两拍金色短穗。','绒狮头先压低再抬起，第二拍轻轻侧头回应，额心宝珠闪一次。下缘鼓钉按节拍点亮。','红绒狮鬃、温暖纸灯和镀金铜钉，带有柔软的灯晕。',
 (g,t)=>{for(let d of [-1,1])for(let [i,[x,y]]of [[425,605],[361,645],[301,687],[426,749],[338,786]].entries()){halo(g,478+d*x,y,53,rose,.9*bump(t,.04+i*.065,.17));halo(g,478+d*x,y,31,gold,bump(t,.04+i*.065,.17))}sparkle(g,t,[[373,610,20,.33],[472,619,15,.43],[606,706,16,.71],[709,738,13,.8]]);for(let d of [-1,1]){let v=bump(t*2,.6,.23);halo(g,478+222*d,1170,192,gold,.55*v,55);rays(g,478+184*d,1166,t*2,75,9,gold,.39,.46)}dots(g,t,[[32,1138],[62,1152],[393,1228],[434,1236],[478,1239],[522,1236],[565,1228],[887,1152],[927,1138]],gold,2)},
 (g,t,s)=>{let k=lift(2*t),r=.126*si(t);topMove(g,s,314,884,143,-15*lift(t),28*k-9*lift(t),r,1+.053*k,1-.061*k);glint(g,882-15*lift(t),88+28*k-9*lift(t),33,gold,bump(t,.55,.18));dots(g,t,[[105,1697],[137,1689],[168,1683],[193,1684],[218,1690],[244,1699]],gold,2)});
item('S04','船头两侧交替掠起白浪，舵轮金边沿左右方向摆过一道亮光，海平面上的远帆被波光照亮。','红帆船随两层波浪起落，船首和船尾交替抬起，船底碎浪顺风扬起，下角小浪峰顺次泛白。','透亮的深海蓝、鎏金船舷和红绸风帆，水珠带明亮青白反射。',
 (g,t)=>{for(let d of [-1,1]){drops(g,t,478+445*d,1097,88,112,15,ice,d>0?.08:.51,.47,-.38*d);for(let i=0;i<5;i++){let u=phase(t+i*.176);let x=478+d*(249+220*u),y=900-161*u+i*20+7*si(u*2);stroke(g,white,3,bell(u)*.85,()=>{g.moveTo(x,y);g.quadraticCurveTo(x+24*d,y-13,x+52*d,y-6)})}}let a=-.25+.187*si(t);sweep(g,478,1257,196,a,.056,gold,5);glint(g,820,754,37,gold,lift(t))},
 (g,t,s)=>{const dx=-27*lift(t),dy=16*si(t);topMove(g,s,337,172,167,dx,dy,.102*si(t+.13));drops(g,t*2,126+dx,232+dy,75,43,8,ice,.08,.74,-.42);dots(g,t,[[818,1686],[866,1686],[919,1686]],ice,2)});
item('S05','让彩色弹珠滑道从两边向中间逐级点亮，罩内红、黄、蓝扭蛋表面的反光相继滚动，最后玻璃罩扫过弧形亮边。','小羊扭蛋在上方轻轻弹跳并向两侧滚转，底边彩珠依序弹起又落下。','圆润透亮的塑胶、糖果色烤漆和透明半球反光，避免过曝。',
 (g,t)=>{dome(g,t,478,1008,363);for(let d of [-1,1])for(let j=0;j<7;j++){let u=j/6;let x=478+d*(472-234*u),y=1118+115*u-19*u*u;let k=bump(t,u*.56,.155);glint(g,x,y,32,j%2?rose:ice,k)}for(let [j,[x,y,r]]of [[158,1010,63],[228,1011,55],[478,1024,54],[608,1019,53],[742,1006,58]].entries()){let u=phase(t-.105*j);arc(g,x,y,r-4,.5+u*.34,.65+u*.34,white,6,.89*bell(u));halo(g,x,y,r,j%2?ice:gold,bell(u)*.32)}},
 (g,t,s)=>{let k=lift(t);topMove(g,s,331,880,141,-67*k,37*k,.42*si(t),1-.036*lift(2*t),1+.038*lift(2*t));gliss(g,t,s,684,39,321,260,white);for(let [i,[x,y]]of [[110,1691],[145,1698],[176,1680],[208,1695],[242,1699]].entries()){let a=bump(t,.08+i*.144,.179);spun(g,s,x,y,30,30,0,0,-23*a)}});
item('S06','黄铜闪光碗先蓄亮再柔闪一次，镜头里的六片光圈随之收拢、复位，两边彩色胶卷过片。','上沿古典相机轻按下沉，镜头反光绕过半圈，底部胶片帧按顺序亮起。','深绿皮革、黄铜刻度、紫蓝镀膜镜头，单次柔白曝光过渡。',
 (g,t)=>{const k=bump(t,.31,.145),v=bump(t,.33,.24);halo(g,784,863,208,gold,v*.6);glint(g,785,860,150,white,k);rays(g,783,860,t,101,11,gold,.21,.24);clip(g,()=>g.arc(478,1256,179,0,tau),()=>{at(g,478,1256,.37*v,1,1,()=>{for(let j=0;j<6;j++)at(g,0,0,j*tau/6,1,1,()=>{let y=-134+86*v;alpha(g,v,()=>{g.fillStyle=['#304055','#273050','#38355b'][j%3];g.beginPath();g.moveTo(-172,-205);g.lineTo(43,-205);g.lineTo(-y*.575,y);g.lineTo(202,y);g.lineTo(-210,y);g.closePath();g.fill();line(g,-196,y,-y*.577,y,'#f6d5a0',2,.96)})})})});for(let d of [-1,1])for(let i=0;i<4;i++){let x=478+d*(258+60*i),y=1210-i*24;halo(g,x,y,44,i%2?gold:rose,bump(t,.4+.12*i,.135),24)}},
 (g,t,s)=>{let k=bump(t,.3,.19);topMove(g,s,320,174,154,0,19*k,-.055*k,1+.047*k,1-.048*k);sweep(g,175,156+19*k,35,t,.12,ice,3);glint(g,171,159+19*k,66,white,bump(t,.32,.14));dots(g,t,[[819,1692],[846,1692],[877,1692],[902,1692],[935,1692]])});


// T 立体画框。只保留原始框、独立透明玩具与前后景遮挡，所有文字和系统界面均未引入。
// 上传页可单独传 src.toy。仅提供定制合成挂件时，使用原挂件上的局部转动与材质光影。
const framework=(()=>{
 let asset=null;
 const cv=(w,h)=>{if(typeof createCanvas==='function')return createCanvas(w,h);if(typeof OffscreenCanvas==='function')return new OffscreenCanvas(w,h);const el=document.createElement('canvas');el.width=w;el.height=h;return el};
 const ctx=c=>c.getContext('2d'),roundbox=(g,x,y,w,h,r,c,ed,sw=1)=>{g.beginPath();g.roundRect(x,y,w,h,Math.min(w*.5,h*.5,r));g.fillStyle=c;g.fill();if(ed){g.strokeStyle=ed;g.lineWidth=sw;g.stroke()}};
 const meta=[null,...[{"key":1,"colors":["#f6342a","#8d0c1b","#ffe5ab"],"pin":[629,713]},{"key":2,"colors":["#c52026","#631322","#bceafa"],"pin":[896,758]},{"key":3,"colors":["#149897","#084969","#8ffdfa"],"pin":[199,770]},{"key":4,"colors":["#f78ba7","#bd245b","#ffe2ed"],"pin":[548,784]},{"key":5,"colors":["#8d49e8","#461149","#80f5ff"],"pin":[899,977]},{"key":6,"colors":["#b8292e","#261c45","#ffe4a0"],"pin":[66,705]},{"key":7,"colors":["#73af44","#583710","#fff26c"],"pin":[515,925]},{"key":8,"colors":["#d22321","#811324","#ffce62"],"pin":[586,564]},{"key":9,"colors":["#4bd4c4","#0b656c","#ffede1"],"pin":[94,844]},{"key":10,"colors":["#d6442d","#6c131c","#dcfaff"],"pin":[887,952]},{"key":11,"colors":["#ed9d48","#853b1f","#ffeec2"],"pin":[549,1194]},{"key":12,"colors":["#b92128","#710515","#ffdd97"],"pin":[452,1007]},{"key":13,"colors":["#e8272e","#7b0818","#ffdd8d"],"pin":[551,964]},{"key":14,"colors":["#f89523","#a13d13","#fff598"],"pin":[369,747]},{"key":15,"colors":["#6094cd","#1c3157","#8eefff"],"pin":[556,988]},{"key":16,"colors":["#239480","#093d47","#a3ece3"],"pin":[293,1087]},{"key":17,"colors":["#f0897b","#aa2c3b","#fff1c2"],"pin":[565,976]},{"key":18,"colors":["#359072","#0f4e4a","#ffe8af"],"pin":[521,802]},{"key":19,"colors":["#485390","#192757","#ffe7a0"],"pin":[402,989]},{"key":20,"colors":["#d49539","#69250d","#fff5b0"],"pin":[508,845]}]];
 const TAU=Math.PI*2,PI=Math.PI,CX=478.5,CY=1257;
 const tau=x=>Math.sin(PI*unit(x)),unit=x=>Math.max(0,Math.min(1,x)),ease=x=>(x=unit(x),x*x*(3-2*x));
 const ramp=(t,a,b)=>ease((t-a)/(b-a)),pulse=(t,a,b)=>tau((t-a)/(b-a));
 const tone=['#653011','#d38324','#fff4ac','#ffc45c','#d47819','#743115','#f9bb4c'];
 const ivory=['#dfe7ff','#fffffa','#fff5e2','#d3cbe2','#94b4d9'];
 function at(g,x,y,rot,s,draw,sy=s){
   g.save();g.translate(x,y);g.rotate(rot);g.scale(s,sy);draw();g.restore();
 }
 function gradient(g,x,y,X,Y,colors=tone){
   const grad=g.createLinearGradient(x,y,X,Y);colors.forEach((c,i)=>grad.addColorStop(i/(colors.length-1),c));return grad
 }
 function ell(g,x,y,w,h,c,r=0){
   g.beginPath();g.ellipse(x,y,w,h,r,0,TAU);g.fillStyle=c;g.fill()
 }
 function stroke(g,p,c,w=3){
   g.lineCap=g.lineJoin='round';g.lineWidth=w;g.strokeStyle=c;g.stroke(typeof p==='string'?new Path2D(p):p)
 }
 function shape(g,p,c,edge,w=1){
   const q=typeof p==='string'?new Path2D(p):p;g.fillStyle=c;g.fill(q);if(edge)stroke(g,q,edge,w)
 }
 function glow(g,x,y,r,c,alpha=1){
   const v=g.createRadialGradient(x,y,0,x,y,r);v.addColorStop(0,c);v.addColorStop(1,c.slice(0,7)+'00');
   g.save();g.globalAlpha*=alpha;ell(g,x,y,r,r,v);g.restore()
 }
 function ball(g,x,y,r,c,d='#841f0d',lit='#fff6c1'){
   const q=g.createRadialGradient(x-r*.32,y-r*.43,0,x,y,r);
   q.addColorStop(0,lit);q.addColorStop(.39,c);q.addColorStop(.83,d);q.addColorStop(1,c);
   ell(g,x,y,r,r,q);ell(g,x-r*.32,y-r*.47,r*.28,r*.135,'#ffffffd8',-.5)
 }
 function glint(g,x,y,r,c='#ffefaa',z=0){
   if(r<.05)return;
   at(g,x,y,z,r,()=>{shape(g,'M0-1Q.05-.08 .87 0Q.05 .08 0 1Q-.05 .08-.87 0Q-.05-.08 0-1',c);ell(g,0,0,.11,.11,'#fffef8')});
 }
 function arc(g,x,y,r,a,b,c,w){
   const p=new Path2D();p.arc(x,y,r,a,b);stroke(g,p,c,w)
 }
 function tube(g,p,w,base,shadow,light='#fff4bc'){
   g.save();g.translate(0,w*.18);stroke(g,p,'#38182d63',w*1.07);g.translate(0,-w*.2);stroke(g,p,shadow,w);
   g.translate(0,-w*.086);stroke(g,p,base,w*.78);g.translate(0,-w*.2);stroke(g,p,light,w*.127);g.restore()
 }
 function gold(g,p,w=9){tube(g,p,w,'#faae38','#8c410a','#fff6a7')}
 function beadArc(g,r,t,scale,c,d){ball(g,r*Math.cos(t),r*Math.sin(t),scale,c,d)}
 function cubic(q,t){
   const u=1-t;return [0,1].map(i=>q[i]*u*u*u+3*q[i+2]*t*u*u+3*q[i+4]*u*t*t+q[i+6]*t*t*t)
 }
 const line=q=>'M'+q.slice(0,2)+' C'+q.slice(2);
 function along(q,t){
   const a=cubic(q,t),b=cubic(q,t+.001);return [...a,Math.atan2(b[1]-a[1],b[0]-a[0])]
 }
 const crops=new WeakMap();
 function sprite(id){
   if(crops.has(asset))return crops.get(asset);
   const im=asset,w=im.width,h=im.height;
   const c=cv(w,h),g=ctx(c);g.drawImage(im,0,0);const a=g.getImageData(0,0,w,h).data;
   let l=w,r=0,b=0,t=h;
   for(let y=0;y<h;y++)for(let x=0,p=(y*w)*4+3;x<w;x++,p+=4)if(a[p]>24){l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y)}
   if(l>=r||t>=b)throw Error('挂件没有可见区域 '+id);
   const k=Math.min(1,640/Math.max(r-l+1,b-t+1)),box=cv(Math.ceil((r-l+1)*k),Math.ceil((b-t+1)*k));
   ctx(box).drawImage(im,l,t,r-l+1,b-t+1,0,0,box.width,box.height);crops.set(asset,box);return box
 }
 function art(g,id,x,y,w,h,rot=0,flip=false,shade=0){
   if(w<=.5||h<=.5)return;
   const a=sprite(id),s=Math.min(w/a.width,h/a.height);
   at(g,x,y,rot,1,()=>{
     if(flip!==!!meta[id].flip)g.scale(-1,1);
     if(shade){g.shadowColor='#36152262';g.shadowBlur=shade;g.shadowOffsetY=shade*.64}
     g.drawImage(a,-a.width*s/2,-a.height*s/2,a.width*s,a.height*s)
   });
 }
 function cloud(g,x,y,s,r=0,tint=ivory){
   at(g,x,y,r,s,()=>{
     const c=gradient(g,0,-63,0,20,tint);
     shape(g,'M-117 11Q-130-13-94-17Q-81-43-51-31C-47-72 12-91 39-47Q80-58 88-20Q142-18 122 12Q89 25 33 20Q-32 31-117 11',c);
     stroke(g,'M-89-13Q-78-36-54-25M-38-37Q-31-58-6-59M49-39Q71-43 78-24','#fffdf9c4',4)
   })
 }

 function puff(g,x,y,w,h,alpha,candy=false){
   if(w<.2||h<.2||alpha<.001)return;
   g.save();g.translate(x,y);g.scale(w,h);g.globalAlpha*=alpha;
   const core=g.createRadialGradient(-.36,-.6,.04,-.07,-.01,1.19);
   const colors=candy?['#fff7eb','#ffdcca','#ffb4c8','#e486a4','#c45e8a91','#eb82ad00']:['#fff9de','#fff2d4','#ffdebb','#ecc7b7','#d7999088','#b58fab00'];
   for(let j=0;j<6;j++)core.addColorStop([0,.27,.53,.77,.915,1][j],colors[j]);
   ell(g,0,0,1.15,1.13,core);
   g.restore()
 }
 function billow(g,x,y,s,rot=0,candy=false){
   if(s<.01)return;
   at(g,x,y,rot,s,()=>{
     
     g.save();g.translate(0,12);g.scale(134,22);
     const underside=g.createRadialGradient(0,0,.12,0,0,1);
     underside.addColorStop(0,candy?'#b65488ad':'#926f9dac');underside.addColorStop(.81,candy?'#c94b8885':'#8f6f9487');underside.addColorStop(1,'#97688500');ell(g,0,0,1,1,underside);g.restore();
     const parts=[[-79,0,35,17],[-62,-15,28,20],[54,-12,32,23],[84,-1,29,13],[-13,-23,43,36],[-33,-4,37,22],[23,-14,28,25],[47,-2,33,18],[1,5,58,15],[78,4,27,10],[-93,5,25,8]];
     for(const [px,py,pw,ph] of parts)puff(g,px,py,pw,ph,.99,candy);
     at(g,0,8,-.007,1,()=>{
       const shade=gradient(g,0,-19,0,22,candy?['#cd619400','#d054856d','#903859ac'] : ['#91769600','#b699b66b','#936686a3']);
       ell(g,0,0,93,12,shade)
     });
     for(const [px,py,pw,ph] of [[-71,-19,12,7],[-28,-38,18,13],[39,-18,14,11],[69,-10,19,8]])puff(g,px,py,pw,ph,.55,candy)
   })
 }
 function vaporTrail(g,q,r0,r1,n=45,fade=0){
   for(let i=0;i<=n;i++){
     const t=i/n,[x,y,a]=along(q,t),r=(r0+(r1-r0)*t)*(.92+.21*Math.sin(i*1.23)),ox=Math.sin(i*2.34)*r*.31;
     const e=fade<0?ramp(t,0,.15):fade>0?1-ramp(t,.83,1):1;
     if(r<.4)continue;
     puff(g,x+ox,y,r*1.43,r*1.28,.24*e);
     puff(g,x+.37*ox,y+r*.06,r*.89,r*.81,.5*e);
     if(i%3===0)puff(g,x+Math.cos(a+1.57)*r*.89,y+Math.sin(a+1.57)*r*.89,r*.56,r*.52,.44*e)
   }
 }
 function syrup(g,paths,width,fade=0){
   g.save();
   const start=paths[0],end=paths[paths.length-1],base=g.createLinearGradient(start[0],start[1],end[6],end[7]);
   for(const [p,c]of [[0,'#ffdddc00'],[.16,'#fff2d79a'],[.47,'#ff93b0b9'],[.72,'#fab6c0d6'],[1,'#ffb6ca8c']])base.addColorStop(p,c);
   const full=new Path2D('M'+start.slice(0,2)+paths.map(q=>' C'+q.slice(2)).join(''));
   g.globalAlpha=.54;stroke(g,full,base,width*.8);g.globalAlpha=.9;
   for(let i=0;i<15;i++){
     const frac=i/14-.5,theta=i*.9,d=width*frac;
     let p=new Path2D();
     for(const [j,q]of paths.entries()){
       for(let n=0;n<=52;n++){
         if(n===0&&j>0)continue;
         const t=n/52,[u,v,a]=along(q,t),sw=tau(t),rr=1+Math.sin(theta)*.14;
         const wave=d*(.35+sw*rr)+Math.cos(theta*1.4)*Math.sin(t*2*PI)*sw*width*.24;
         const du=Math.sin(a)*wave,dv=Math.cos(a)*wave;
         if(j===0&&n===0)p.moveTo(u-du,v+dv);else p.lineTo(u-du,v+dv)
       }
     }
     g.globalAlpha=(.25+.36*(.5+.5*Math.sin(i*1.77)))*(1-fade);
     stroke(g,p,['#ffe2d3','#ff95b4','#fed7dc','#ffeae8','#ec7eac'][i%5],i%4===0?1.85:.98)
   }
   g.restore()
 }
 function bubble(g,x,y,r){
   const v=g.createRadialGradient(x-r*.2,y-r*.1,r*.3,x,y,r);
   ['#ccffff06','#4fe8ff28','#60d8f5b5','#d4ffffef'].forEach((c,j)=>v.addColorStop([0,.61,.94,1][j],c));
   ell(g,x,y,r,r,v);arc(g,x,y,r*.8,3.8,4.57,'#efffffdf',r*.12);arc(g,x,y,r*.87,.36,1.2,'#fff4c1ce',r*.075);ell(g,x-r*.66,y-r*.29,r*.073,r*.13,'#fff')
 }
 function leaf(g,x,y,r,rot,c='#98dd45',d='#247441'){
   at(g,x,y,rot,r/50,()=>{
     shape(g,'M0 0C-9-12-14-10-11-21Q-24-34-7-37Q-4-55 7-51Q22-49 15-33Q27-20 10-14Q12-2 0 0',gradient(g,-10,-50,5,-2,['#f0ff8a',c,d]));
     stroke(g,'M0 0Q-2-24 6-43','#cff579',2.1)
   })
 }
 function root(g,x,y,s,r=0){
   at(g,x,y,r,s,()=>{
    for(const j of [-1,0,1])leaf(g,j*4,-15,31-j*j*6,j*.6);
    shape(g,'M-17 7Q-25-15-3-21Q20-23 19 0Q18 14 3 17L-1 28L-5 17Q-15 15-17 7',gradient(g,-8,-21,0,23,['#91172c','#dc2235','#fa4448','#fff0c3','#f0cd86']));
    ell(g,-8,-9,5,2.3,'#ffb6a6',-.64)
   })
 }
 function film(g,q,w,c='#482036'){
   const n=Math.max(4,Math.floor(Math.hypot(q[6]-q[0],q[7]-q[1])/Math.max(12,w*.83)));
   const edges=(t,h)=>{const [x,y,r]=along(q,t);return [x-Math.sin(r)*w*h,y+Math.cos(r)*w*h]};
   function strip(x0,x1,y0,y1,color){
     let p=new Path2D();
     for(let i=0;i<=8;i++)p.lineTo(...edges(x0+(x1-x0)*i/8,y0));
     for(let i=8;i>=0;i--)p.lineTo(...edges(x0+(x1-x0)*i/8,y1));
     p.closePath();shape(g,p,color)
   }
   const m=gradient(g,q[0],0,q[6],0,[c,'#754028','#ffe598','#be6728',c,'#c56e29']);
   strip(0,1,-.5,.5,m);
   for(let j=0;j<n;j++){
     strip((j+.05)/n,(j+.96)/n,-.31,.31,gradient(g,0,q[1]-w,0,q[1]+w,['#d99736','#6d331f','#230f32']));
     for(let f of [-1,1])for(let l=0;l<3;l++)strip((j+.08+l/3)/n,(j+.25+l/3)/n,f*.365,f*.453,'#ffe8a1');
   }
 }
 function beadChain(g,q,r,c='#ff3931',d='#8f151d'){
   for(let i=21;i>=0;i--){
     const [x,y,a]=along(q,i/21);const sz=r*(.46+.54*(1-i/21));
     at(g,x,y,a,1,()=>{ell(g,1,5,sz*.7,sz,'#631320');ell(g,0,0,sz*.68,sz,gradient(g,0,-sz,0,sz,['#fff38f','#ff8b2a',c,d,'#ff8c16']));arc(g,-sz*.22,0,sz*.76,-.41*PI,.43*PI,'#ffbf43',Math.max(1,.117*sz));if(i%2===0)ell(g,-.07*sz,-.51*sz,.18*sz,.24*sz,'#ffffafbd',-.35)})
   }
 }
 function shine(g,x,y,w,h,red='#e34020',dark='#661a10'){
   at(g,x,y,0,1,()=>{roundbox(g,-w/2,-h/2,w,h,h*.5,gradient(g,0,-h/2,0,h/2,['#fff9ac','#f6c660','#bd6921','#823816','#ffd65c']));roundbox(g,-w/2+4,-h/2+4,w-8,h-8,Math.max(1,h/2-4),gradient(g,0,-h/2,0,h/2,[dark,red,'#ffbb6d',red,dark]));})
 }

 // 天空和轻盈糖丝各自消散在主画边缘，避免为勉强相接而画硬折角。
 function spun(g,a,b,c,d,e,f,h,j,w=30,tint=0){
   g.save();const v=g.createLinearGradient(a,b,h,j);
   const shade=tint?['#f8f1e3','#ffdabb','#ffffff']:['#fef4ed','#ffa1b6','#ffdecc'];
   for(let i=0;i<19;i++){
     const s=(i-9)/9,r=Math.sin(i*2.206),v=g.createLinearGradient(a,b,h,j);
     for(const [t,alpha] of [[0,'00'],[.24,'54'],[.47,'83'],[.7,'61'],[1,'00']])v.addColorStop(t,shade[i%3]+alpha);
     g.globalAlpha=(tint?.37:.61)*(.78+.23*r);
     stroke(g,'M'+[a+s*w*.13,b+r*w*.11]+'C'+[c+s*w,d+r*w,e+r*w,f-s*w,h+.5*w*r,j+s*w*.35],v,.82+(i%4)*.37)
   }
   g.restore()
 }
 function softbank(g,x,y,s,tint=0,opacity=1){
   at(g,x,y,0,s,()=>{
     g.globalAlpha*=opacity;
     const l=tint?['#ffefb2ff','#ffe7aaf2','#fdd393ea','#e3764ea9','#b22e2600']:['#fff2dfff','#ffe8d9ed','#f4dad5ec','#a4a0c5a0','#947eb800'];
     const fill=gradient(g,0,-62,0,43,l);
     const body='M-152 18C-150-10-125-12-116-11C-102-35-82-32-66-27C-64-50-41-69-10-64C5-85 55-71 58-39C88-41 104-24 102-6C117-10 127-2 132 15C91 35-116 42-152 18Z';
     g.save();g.shadowColor=tint?'#ff975272':'#d3baff7a';g.shadowBlur=13;shape(g,body,fill);g.restore();
     for(const [dx,dy,rw,rh,a] of [[-112,8,52,19,.71],[-65,-13,43,25,.56],[-19,-33,35,31,.57],[20,-39,36,32,.43],[58,-8,69,27,.61],[0,2,79,31,.69],[102,8,35,21,.63]]){
       g.save();g.globalAlpha*=a;g.translate(dx,dy);g.scale(rw,rh);
       const v=g.createRadialGradient(-.31,-.31,.02,0,0,1.12);
       v.addColorStop(0,tint?'#fffbdc':'#fffdf0');v.addColorStop(.52,tint?'#ffe9a499':'#ffefe696');v.addColorStop(1,tint?'#ffbe7300':'#f8d8cc00');
       ell(g,0,0,1.3,1.3,v);g.restore()
     }
     if(tint){
       const curl='M-117-11C-98-21-81-28-58-21C-27-7-31-40-10-34C9-29-9-13-17-25M45-15C66-41 90-12 74 1Q65 9 60-1';
       stroke(g,curl,'#ba572942',4);g.save();g.translate(0,-2);stroke(g,curl,'#fffecca0',3);g.restore()
     }
   })
 }
 function collar(g,x,y,r=0){
   at(g,x,y,r,1,()=>{
    for(const [u,v,w,h]of [[0,8,62,38],[0,-10,53,13],[0,24,54,13]]){
      roundbox(g,u-w/2,v-h/2,w,h,7,gradient(g,-31,0,31,0,['#452363','#927acf','#f4f1ff','#787fc2','#3c3061']),'#20183e',2)
    }
    for(const a of [-1,1]){
      ball(g,a*15,7,7,'#ffe46a','#973b22','#fff4ec');
      stroke(g,'M'+[a*15-3,6]+'l6 2','#754926',1.8)
    }
   })
 }
 function festiveLantern(g,x,y,s,angle){
   at(g,x,y,angle,s,()=>{
    glow(g,0,0,96,'#f68832',.36);
    const p=gradient(g,0,-61,0,61,['#800f22','#ff5046','#ff9e41','#ed261e','#7d0c1b']);
    ell(g,0,0,68,55,p);
    for(const a of [-1,1])for(let i=0;i<3;i++){
      stroke(g,'M'+[a*22,-48]+'Q'+[a*i*37,0,a*22,48],'#ffdc7b81',2.5)
    }
    shine(g,0,-50,54,14,'#de9631','#743a1a');shine(g,0,50,52,13,'#f8ca4a','#713a13');
    gold(g,'M0 56V78',5);ball(g,0,70,10,'#ffb326','#961e0a');
    for(let i=-4;i<=4;i++)stroke(g,'M'+[i,76]+'Q'+[i*1.8+4,103,i*4-4,122],i%2?'#d92b27':'#ff9b20',3)
   })
 }

 const crownDefault={
  1:[646,27,275,269,-.12],2:[459,37,419,173,-.058],3:[237,34,365,268,.14],4:[611,31,365,229,-.099],
  5:[642,31,275,260,.04],6:[258,33,355,272,-.17],7:[583,28,314,257,.24],8:[306,30,406,261,-.06]
 };
 function crown(g,id,t=0,dynamic=false){
   const m=meta[id],k=m.key,[x,y,w,h,rot]=m.crown||crownDefault[k],q=lift(t),s=Math.sin(t*TAU*2)*q;
   const [c,d,b]=m.colors;
   const mark=(dx=0,dy=0,r=0,z=1)=>art(g,id,x+dx,y+dy,w*z,h*z,rot+r,false,5);
   if(k===1){
     const pipe='M4 166C22 69 135-5 256 71C381 151 430 184 656 158C749 144 895 55 826 43';
     tube(g,pipe,54,'#cd7324','#651511','#fff6bd');tube(g,pipe,43,'#c13d21','#781725','#ffca74');
     stroke(g,pipe,gradient(g,0,0,850,170,['#fcbb7275','#910617ac','#f1ac5ebe','#ce5521e8','#fff5c56b']),25);
     stroke(g,pipe,'#ffd69688',9);
     at(g,4,164,.5,1,()=>{ell(g,0,2,42,18,gradient(g,-36,0,37,0));ell(g,0,1,30,11,'#5a1615');stroke(g,'M-26 2Q1 15 28 2','#fed569',2.5)});
     for(let j=0;j<3;j++)ball(g,340+j*25,114+j*10,8,'#ffc748','#b53d1a');
     for(const [x0,y0,r0] of [[41,99,.75],[238,61,1.98],[446,160,1.65],[785,110,1.06]]){
       at(g,x0,y0,r0,1,()=>shine(g,0,0,62,19,'#faca61','#983411'))
     }
     mark(-226*q,10*si(t*.5)-3*q,-1.86*q,1-.072*q);
     gold(g,'M271 107Q507 239 799 143',6);glint(g,830,121,17);glint(g,176,49,9);
   }else if(k===2){
     spun(g,507,82,723,202,828,-19,963,75,46,1);
     for(const [u,v,r,z] of [[829,72,.79,.75],[741,104,.49,.73],[100,122,.75,.92],[27,147,.32,.61],[157,122,.52,.77],[928,128,.59,.56],[903,166,.29,.37]])softbank(g,u,v+s*4,r,0,z);
     puff(g,788,97,54,26,.32);puff(g,931,114,39,44,.4);
     mark(-17*q,-7*q,-.041*si(t),1);glint(g,216,58,15,'#ffe59a');glint(g,817,26,12);
   }else if(k===3){
     const hose='M22 546C26 477 26 271 51 198Q70 134 154 132C228 131 364 195 599 109';
     tube(g,hose,35,'#bd712c','#4c2816','#ffda7c');tube(g,hose,17,'#408989','#274353','#cff9de');
     for(const [a,l,R]of [[36,316,.05],[24,494,.08],[353,154,1.56],[486,144,1.38]])at(g,a,l,R,1,()=>shine(g,0,0,48,18,'#f9c666','#915023'));
     for(const [a,l,R] of [[54,90,32],[399,28,27],[468,73,44],[584,24,20],[692,91,33],[754,56,10],[826,72,50],[926,98,28]])bubble(g,a+s*4,l-q*26,R);
     at(g,598,108,-.33,1,()=>{ell(g,0,0,13,24,gradient(g,0,-24,0,24));ell(g,3,0,6,15,'#253347')});
     for(const [i,j,r] of [[602,104,7],[625,78,13],[652,49,7]])bubble(g,i,j-q*22,r);
     at(g,22,538,.032,1,()=>{shine(g,0,-3,54,20,'#d29b5d','#774520');ell(g,0,10,25,15,gradient(g,-26,8,24,11));ell(g,0,12,18,10,'#132e45');bubble(g,-3,15,10)});
     mark(19*si(t),15*q,.083*s,.95+.05*q);glint(g,497,46,14,'#ccffff');
   }else if(k===4){
     for(const [a,l,r] of [[87,124,.62],[180,97,.97],[301,131,.85]])billow(g,a,l+q*4,r,-.14,true);
     spun(g,9,127,203,46,493,38,788,155,46);
     spun(g,231,161,530,-30,748,69,953,149,38);
     puff(g,856,108,62,41,.29,true);puff(g,914,92,49,36,.4,true);
     mark(-7*q,4*si(2*t),.079*si(t),1+.016*s);glint(g,480,62,15,'#fff9bc');glint(g,929,193,11);
   }else if(k===5){
     const rail='M-4 177C32 159 103 74 199 73C290 78 333 176 457 176C568 176 730 128 789 67C857-4 946 29 943 177L936 575';
     tube(g,rail,38,d,'#140d3b','#b7c0ff');tube(g,rail,17,'#48a4fa','#7028ae','#e9fcff');
     g.save();g.translate(0,-20);stroke(g,rail,'#ffc657',3);g.restore();
     for(const [a,h,r] of [[79,129,12],[125,98,25],[182,54,34],[245,16,18],[279,74,10],[373,131,10],[815,92,21],[893,169,11]])glint(g,a,h,r*(1+.18*s),r>12?'#ffdf63':'#bcfbff',r*.05);
     at(g,1,171,-.67,1,()=>{ball(g,0,0,30,'#fcd663','#8e420f');ell(g,-8,0,11,22,gradient(g,-16,-24,2,16,['#8a370c','#f2a93e','#fff6ca','#a84c16']),0);glint(g,-3,-13,11)});
     collar(g,936,577);mark(-184*q,8*q+3*s,-1.56*q,.977-.055*s);gold(g,'M426 178C568 197 758 134 792 68',5)
   }else if(k===6){
     film(g,[166,40,487,238,568,-26,983,118],88);
     film(g,[31,589,12,256,-19,36,271,44],46);
     mark();
     if(true){
       // 外圈与出片连接保持静止，卷盘绕真实轴心在内部转动。
       const im=sprite(id),sz=Math.min(w/im.width,h/im.height),iw=im.width*sz,ih=im.height*sz;
       at(g,x,y,rot,1,()=>{
         g.translate(-.06*iw,-.006*ih);g.scale(.405*iw,.458*ih);g.beginPath();g.arc(0,0,1,0,TAU);g.clip();
         g.rotate(t*TAU*2);g.drawImage(im,-.44/.405,-.494/.458,1/.405,1/.458);
       })
     }
     glint(g,534,83,13);glint(g,907,66,16)
   }else if(k===7){
     const grass='M-10 168C93 58 254 113 381 129Q671 187 835 114Q982 64 940 255C909 384 978 468 936 574';
     tube(g,grass,18,'#74ac36','#27572f','#dbf48e');
     for(const stem of ['M307 118C266 36 384 15 374 70Q369 87 351 78Q339 68 354 62','M933 358C921 292 878 334 910 350','M836 114Q809 176 762 167Q724 158 749 140'])tube(g,stem,5,'#94ce55','#405f24','#d4f382');
     for(const [a,l,r] of [[55,116,-.81],[117,96,.27],[248,109,-.32],[342,124,1],[743,145,-.9],[867,91,.3],[945,252,1],[936,346,.93],[944,429,-.89],[936,500,.90]]){
       leaf(g,a,l,55,r+s*.15);leaf(g,a,l,36,r+1.02+s*.14)
     }
     for(const [a,l,r]of [[122,72,-.19],[273,92,.16],[818,69,.87]])root(g,a,l-8*q,1.52,r);
     mark(-19*q,14*lift(t*2)-12*q,.22*si(t),.87+.079*q);glint(g,427,79,16,'#ffe77a');glint(g,781,39,12)
   }else if(k===8){
     softbank(g,855,114,.99,1,.86);
     beadChain(g,[377,76,583,-74+51*s,650,173-61*s,844,101],66);
     for(const [u,v,r]of [[848,100,.88],[942,87,.6],[786,109,.44]])softbank(g,u,v+q*4,r,1,.95);
     gold(g,'M938 130C969 189 882 260 937 329',5);
     festiveLantern(g,937,342,.70,.035*s);
     mark(-22*q,14*s,.106*s,1+.013*q);
     at(g,77-16*q,61+42*s,0,1,()=>{ball(g,0,0,34,'#ffa327','#a7340d','#fffed1');glint(g,-14,-15,14)})
     stroke(g,'M47 115Q102 177 168 129','#f2b833',4);
     glint(g,526,28,15);glint(g,808,153,14)
   }
 }
 function flipper(g,left,r=0){
   const x=left?115:842,y=1121;
   at(g,x,y,(left?1:-1)*(.27-r),left?1:-1,()=>{
     const p='M-20-20Q-39 2-19 22Q-7 32 18 29L167 15Q191 0 167-15L18-29Q-7-31-20-20';
     g.save();g.translate(0,7);shape(g,p,'#401140');g.restore();
     shape(g,p,gradient(g,0,-29,0,29,['#fbffff','#84fbff','#2bbde3','#4b54c2','#3d1177']),'#ffda7a',4);
     stroke(g,'M32-13L149-6','#d9ffee',4);ball(g,0,1,15,'#ffb54b','#8b3d12')
   },1)
 }

 const extra=(()=>{
 const mint=['#0c595e','#30c1bf','#efffee','#8bf9da','#2bc6be','#12727a','#3cccbd'];
 const rose=['#800e1a','#fa6958','#ffd3a3','#f76350','#df2835','#770c20'];
 const brass=['#71220c','#e78b26','#fff8b5','#ffcf68','#bb551e','#74330e','#fcb967'];
 const milk=['#80432b','#deb780','#fffbee','#fff0c6','#d2a66f','#7e4726'];
 const blue=['#081f45','#2c4e69','#addcde','#6a88a0','#17416a','#081c36'];
 const snow=['#fffefa','#f4fffb','#b9e1ff','#7295c7','#395483'];
 const rainbow=['#fc5b4e','#ff9532','#ffd443','#35c8aa','#279ad5'];
 
 const box=(g,x,y,w,h,r,c)=>roundbox(g,x,y,w,h,r,c);
 function panel(g,x,y,w,h,r,colors,side=false){
   const paint=gradient(g,x,y,side?x+w:x,side?y:y+h,colors);
   box(g,x,y+5,w,h,r,'#3b111478');box(g,x,y,w,h,r,paint);
   if(h>25&&w>25){
     const line=new Path2D();line.roundRect(x+4,y+3,w-8,h-7,Math.max(4,r-3));
     stroke(g,line,'#fffac759',2)
   }
 }
 function gem(g,x,y,r,angle=0){
   at(g,x,y,angle,r/50,()=>{
    const pts=Array.from({length:10},(_,i)=>{const a=(i*.2-.5)*PI;const v=i%2?26:50;return [Math.cos(a)*v,Math.sin(a)*v]});
    const p='M'+pts.join('L')+'Z';
    g.save();g.translate(0,4);shape(g,p,'#973b09','#923408',8);g.restore();
    shape(g,p,gradient(g,0,-55,0,47,['#fff9d7','#ffe869','#ff9e24','#d55a08']),'#ffeca4',5);
    for(let i=0;i<10;i++)shape(g,'M0-2L'+pts[i]+'L'+pts[(i+1)%10]+'Z',i%2?'#ffffb761':'#c744051d');
    glint(g,-16,-11,10,'#fffcec')
   })
 }
 function stripes(g,x,y,w,h){
   rainbow.forEach((c,i)=>box(g,x+i*w*.2,y,w*.2+.2,h,0,c))
 }
 function joint(g,x,y,r,kind=0){
   ball(g,x,y,r,kind?'#bdd5ee':'#ffbd52',kind?'#234761':'#8b3908');
   stroke(g,'M'+[x-r*.49,y+r*.22]+'L'+[x+r*.46,y-r*.22],kind?'#243b5d':'#9f4319',Math.max(1,r*.2))
 }
 function specular(g,x,y,w,h,ang=0){
   at(g,x,y,ang,1,()=>ell(g,0,0,w,h,gradient(g,-w,0,w,0,['#fffffd00','#fffef5da','#fffdfd00'])))
 }
 function snowcap(g,x,y,s=1,r=0){
   at(g,x,y,r,s,()=>{
    const v='M-89 6C-99-11-67-17-45-16C-26-40 25-32 42-21C71-21 97-11 92 4C91 12 69 6 49 15C27 25 28-7 4 15C-25 35-23 4-57 9Q-80 15-89 6Z';
    shape(g,v,gradient(g,0,-28,0,24,snow),'#9bceef',1.7);stroke(g,'M-71-6Q-43-13-30-12Q-13-31 35-15','#fffcf6',4)
   })
 }
 function latch(g,x,y,s,rot=0){
   at(g,x,y,rot,s,()=>{panel(g,-58,-27,116,54,16,brass);panel(g,-43,-15,86,30,13,rose);for(const z of [-1,1])joint(g,z*45,0,5)})
 }
 // 抓娃娃机。主体为拱形灯箱、双侧机身、升降行车和接物口。
 function railCabinet(g,t){
   for(const s of [-1,1]){
     const x=s<0?-32:890;
     panel(g,x,6,99,826,43,mint,true);
     panel(g,x+21,76,56,725,23,rose,true);
     panel(g,x+40,134,17,567,8,['#772e1f','#ff9d6d','#fffccb','#fd9755','#da3d26'],true);
     for(const y of [188,437,697]){
       panel(g,x+1,y,97,38,12,brass);
       joint(g,x+48,y+17,9)
     }
     panel(g,x-6,758,112,87,20,mint);
     for(let i=0;i<3;i++)box(g,x+12,783+12*i,63,6,3,'#175555')
   }
   const d='M-25 137L-25 48C-22-38 40-58 154-57C289-57 355-106 475-105C607-107 654-67 783-63C901-62 980-40 980 42L981 136L920 141C883 57 808 59 709 58C597 57 541 19 479 20C411 19 340 57 227 58C130 58 58 59 35 140Z';
   g.save();g.translate(0,11);shape(g,d,'#0c5255','#16474c',9);g.restore();
   shape(g,d,gradient(g,0,-105,0,122,['#fcfff6','#79f1e2','#27aaa9','#58e8d4','#277c83']),'#2d646b',5);
   const arc1='M0 95C-2-37 104-2 242-17C400-33 398-59 478-59C561-58 571-31 718-18C888-5 954-35 961 90';
   tube(g,arc1,70,'#ff644f','#8e1c28','#ffb981');

   for(let i=0;i<=24;i++){
     const x=37+36.8*i,y=-14-42*Math.exp(-Math.pow((x-478)/184,2))+36*Math.pow(Math.abs((x-478)/441),12);
     const on=(i+Math.floor(t*16))%4<2;
     if(on)glow(g,x,y,24,'#ffe654',.75);
     ball(g,x,y,10,on?'#fffbd2':'#ffb348','#af511c')
   }
   panel(g,84,44,789,54,19,brass);panel(g,96,57,764,25,12,blue);
   panel(g,423,-91,112,111,40,mint);
   gem(g,479,-38,40);
   for(const [x,y] of [[326,6],[636,6],[75,56],[852,56]])joint(g,x,y,10);
   for(const s of [-1,1]){if(s===1)gem(g,475+s*178,126,31,s*.24);glint(g,476+s*235,111,14)}
 }
 function crane(g,id,pin,t){
   const to=ramp(t,.015,.31)-ramp(t,.54,.894),down=ramp(t,.16,.37)-ramp(t,.421,.59),shut=ramp(t,.299,.415)-ramp(t,.77,.94);
   const x=142+155*to,y=55+34*down-17*shut;
   tube(g,'M'+[x,13]+'L'+[x,Math.max(45,y-18)],13,'#cce9e7','#273847','#fffbbd');
   panel(g,x-56,13,112,62,21,rose);panel(g,x-28,22,56,31,14,brass);
   for(const f of [-1,1])joint(g,x+37*f,42,8);
   const carry=ramp(t,.345,.45)-ramp(t,.775,.91);
   const fade=1-ramp(t,.73,.86)+ramp(t,.894,.99);
   if(fade>.001){g.save();g.globalAlpha*=fade;const xx=t>.88?297:297+(x-297)*carry,yy=126+(y+57-126)*carry+35*pulse(t,.745,.891);gem(g,xx,yy,31+7*carry,-.24+.29*carry);glint(g,xx+12,yy-18,15*carry);g.restore()}
   art(g,id,x,y,201-35*shut,200,.046*si(t*2)*lift(t),false,4)
 }
 // 积雪高架桥。桥下有铆接横梁、镂空斜撑和覆雪石墩，动画从隧道驶出。
 function bridge(g,t){
   for(const s of [-1,1]){
     const x=s<0?12:941;
     panel(g,x-44,129,88,s<0?723:612,18,blue,true);
     for(let j=0;j<(s<0?8:7);j++){
       const y=175+j*86,h=85-3*(j%2),w=j%2?91:102,l=x-w/2;
       const a='M'+[l+3,y+6]+'l'+[w*.85,-4]+'l'+[w*.14,27]+'l'+[-6,h-30]+'l'+[-w*.75,5]+'L'+[l,y+h-21]+'Z';
       shape(g,a,gradient(g,l,y,l+w*.8,y+16,j%2?['#111f39','#41618a','#253250','#11233a']:['#293451','#627fa0','#304669','#152743']),'#172648',3);
       shape(g,'M'+[l+2,y+6]+'l'+[w*.72,7]+'l'+[w*.08,16]+'l'+[-w*.78,7]+'Z','#a8ceeb65');
       if((j+(s<0?1:0))%3!==2)snowcap(g,x,y+5,j%2?.56:.59,s*.07)
     }
     panel(g,x-47,234,96,48,11,brass);panel(g,x-50,460+s*40,99,66,14,blue);joint(g,x,489+s*40,14,true);
     for(let i=0;i<3;i++)shape(g,'M'+[x-37+i*22,266]+'l19 1-8 '+(45+22*i)+'Z',gradient(g,x,261,x,368,snow));
   }
   const deck='M-32 103L989 103L989 197Q470 164 -32 197Z';
   shape(g,deck,gradient(g,0,100,0,199,['#dafef9','#3e6984','#0d2849','#082142','#5997ab']),'#0d2747',6);
   for(let x=-26;x<920;x+=86){
     tube(g,'M'+[x,117]+'l43 53 43-53',11,'#eaac48','#703118','#fce8a5');
     joint(g,x+43,165,6)
   }
   tube(g,'M-28 121L986 121',19,'#e35639','#732b32','#ffc474');
   tube(g,'M-30 192Q469 166 985 192',11,'#6195b4','#162947','#ccf2ff');
   for(const x of [10,943]){panel(g,x-49,102,98,91,17,rose);joint(g,x,149,16);snowcap(g,x,105,.57)}
   for(let j=0;j<9;j++)snowcap(g,28+j*114,117+j%2*5,.72+.06*(j%3),j%2?.02:-.03);
   for(const s of [-1,1]){
      const x=s<0?20:932;panel(g,x-28,18,55,94,18,brass);
      box(g,x-16,36,32,57,14,'#d13927');ball(g,x,54,14,'#ff7043','#831b15');ball(g,x,81,10,'#86eeae','#106962');
      snowcap(g,x,21,.43)
   }
 }
 function snowFoot(g,f){
   const x=f<0?7:949,y=f<0?759:690;
   at(g,x,y,0,-f,()=>{
     const side=f<0?320:132;
     const ledge='M-37 1L38 19L63 77L36 137L51 '+(side-4)+'Q-28 '+(side+15)+' -34 '+(side-39)+'Z';
     shape(g,ledge,gradient(g,-26,0,54,0,['#172845','#596d9a','#294b75','#172d48']),'#11223f',3);
     if(f<0){
       shape(g,'M-34 89L10 123L43 222L77 307Q-34 353 -32 293Z',gradient(g,-30,59,81,209,blue));
       shape(g,'M-7 85L22 145L-26 217L-35 181Z','#627ca2');
       snowcap(g,12,165,.59,-.3);snowcap(g,28,287,.667,.19);
       snowcap(g,58,315,.88,.23);snowcap(g,-7,315,.4,.09);
       for(let i=0;i<5;i++)puff(g,60+i*12,315+i*6,38-i*4,22-i,.31)
     }else{
       shape(g,'M-33 72L48 69L70 102L119 131Q-41 168 -35 115Z',gradient(g,-9,50,91,139,blue));
       snowcap(g,38,106,.72,.16);snowcap(g,88,128,.59,.16);snowcap(g,-6,133,.4,-.16);snowcap(g,33,140,.42,-.14);
     }
     snowcap(g,12,54,.6,.1);snowcap(g,7,79,.512,-.13)
   },1)
 }
 function engine(g,id,t){ /* 云翼绒结候车铃 */
 const q=.5-.5*Math.cos(Math.PI*2*t),k=Math.sin(Math.PI*4*t)*q,x=478.5,y=12;
 art(g,id,x,y,396,211,k*.092,false,5);
 glow(g,x-45,y-20,62,"#fff7be",.38*q);glint(g,x-45,y-17,4+q*14,"#fffbd5",.11);
 for(const [u,v,r] of [[28,302,8],[929,443,10],[122,48,11],[252,12,9],[861,11,13]])glint(g,u,v+24*q,r*(.85+q*.15),"#e6fdff",.75+q*.6)
}
 function sleepers(g,q,w=33){
   for(let i=0;i<11;i++){
     const [x,y,r]=along(q,i/10);
     at(g,x,y,r,1,()=>panel(g,-8,-w*.84,16,w*1.76,4,['#805039','#ac6a37','#422630'],true))
   }
   for(const f of [-.5,.5]){
     g.save();g.translate(0,w*f);tube(g,line(q),w*.32,'#d1e4f6','#324766','#fff9e9');g.restore()
   }
 }
 // 拍立得。大相框向下穿过相机出片口，预览时取用户当前图像进行曝光。
 function curledCorner(g,f){
   at(g,f<0?0:957,0,0,-f,()=>{
     const p='M-10 1052L59 1055L59 1100Q61 1129 69 1133L64 1163H24Q-18 1163-18 1114Z';
     g.save();g.translate(0,3);shape(g,p,'#6a30152d');g.restore();
     shape(g,p,gradient(g,0,1082,-8,1161,['#fbefd1','#fbefcf','#ffefcf','#fceac4','#ffedc9']));
     const fold='M-18 1100Q-16 1145 25 1142Q55 1139 60 1105C56 1148 33 1165 7 1159Q-18 1154-18 1100Z';
     shape(g,fold,gradient(g,-16,1123,32,1175,['#d59c6a','#fffbe8','#edce9d','#9d5a2c']),'#c18a553a',2);
     stroke(g,'M-14 1116Q-12 1144 23 1143','#fffbea',3)
   },1)
 }
 function paper(g,t){

   for(const f of [-1,1]){
     const x=f<0?11:942;
     at(g,x,129,f<0?-.0205:.014,1,()=>{
       panel(g,-45,0,83,963,9,milk,true);
       box(g,-36,0,65,959,6,'#fbefd1');
       box(g,f<0?25:-37,8,6,917,3,'#a4753e62');
       specular(g,-9,389,186,5,PI/2);
       if(f<0)at(g,-19,162,.0,1,()=>{for(let i=0;i<6;i++)box(g,0,28*i,22,12,3,'#ebce9b')});
       else stripes(g,-19,89,35,180)
     })
   }
   for(const f of [-1,1])curledCorner(g,f);
   panel(g,-33,80,1025,121,26,milk);
   panel(g,30,97,896,91,25,['#5d3b29','#241c21','#594135','#180f17']);
   box(g,57,139,837,53,5,'#fff3d3');stripes(g,77,155,142,30);
   for(const f of [14,944])joint(g,f,133,11)
 }
 function camera(g,id,t){
   const pulse1=pulse(t,.015,.28);
   art(g,id,476,20+13*pulse1,830,255,-.014+.013*pulse1,false,7);
   box(g,299,109+13*pulse1,340,37+45*(ramp(t,.23,.48)-ramp(t,.79,.99)),4,'#fff2d4');
   const bright=pulse(t,.115,.26);
   if(bright>.003){
     g.save();g.globalAlpha=bright;glow(g,264,13,139,'#fffdd4');glint(g,264,13,87,'#fff8bc',.4+t);
     for(let i=0;i<9;i++)arc(g,264,13,83+12*(i%3),i*.694,i*.694+.19,'#fffcd5',5);g.restore()
   }
 }
 const lids=new WeakMap();
 function lidSource(id){
   if(lids.has(asset))return lids.get(asset);
   const a=sprite(id),d=Math.ceil(Math.hypot(a.width,a.height))+8;
   const z=cv(d,d),r=ctx(z);
   at(r,d/2,d/2,-.224,1,()=>r.drawImage(a,-a.width/2,-a.height/2));
   const p=r.getImageData(0,0,d,d).data;
   let x=d,y=d,w=0,h=0;for(let j=0;j<d;j++)for(let i=0;i<d;i++)if(p[(j*d+i)*4+3]>15){
     x=Math.min(x,i);y=Math.min(y,j);w=Math.max(w,i);h=Math.max(h,j)
   }
   const box=cv(w-x+3,h-y+3);ctx(box).drawImage(z,1-x,1-y);
   lids.set(asset,box);return box
 }
 function coverLid(g,id,t){
   const a=lidSource(id),z=Math.min(941/a.width,298/a.height),up=pulse(t,.1,.93)**2,d=1-.135*up;
   at(g,469+52*up,44-17*up,.208*up+.027*lift(t)*si(2*t),z*d,()=>{
     g.shadowColor='#46040ed4';g.shadowBlur=8;g.shadowOffsetY=7;g.drawImage(a,-a.width/2,-a.height/2)
   })
 }
 function ribbon(g,q,w,c=brass){
   const edges=(t,h)=>{const [x,y,a]=along(q,t);return [x-Math.sin(a)*w*h,y+Math.cos(a)*w*h]};
   const band=(a,b,paint)=>{
     let p=new Path2D();p.moveTo(...edges(0,a));for(let i=1;i<=24;i++)p.lineTo(...edges(i/24,a));
     for(let i=24;i>=0;i--)p.lineTo(...edges(i/24,b));p.closePath();g.fillStyle=paint;g.fill(p)
   };
   g.save();g.translate(0,6);band(-.5,.5,'#36050f63');g.restore();
   band(-.5,.5,gradient(g,...q.slice(0,2),...q.slice(6,8),c));band(-.48,-.42,'#fff3afca');band(.33,.43,'#57210170')
 }

 // 柔软的有厚度缎面，用同一条三次曲线放样。保留盒体的前后层次，盒口收进封蜡内圈。
 function fabric(g,p,w0,w1,paint){
   const points=[];
   for(let j=0;j<=56;j++){
     const u=j/56,[x,y,a]=along(p,u),w=(w0+(w1-w0)*ease(u))*.5;
     points.push([x,y,-Math.sin(a)*w,Math.cos(a)*w])
   }
   function band(a,b,col){
     const path=new Path2D();
     for(const [x,y,u,v]of points)path.lineTo(x+u*a,y+v*a);
     for(let j=points.length-1;j>=0;j--){const [x,y,u,v]=points[j];path.lineTo(x+u*b,y+v*b)}
     path.closePath();g.fillStyle=col;g.fill(path)
   }
   g.save();g.translate(1,4);band(-1,1,'#42101b54');g.restore();
   band(-1,1,paint);band(-.81,-.72,'#9955162d');band(.87,1,'#fff1bfa8');band(-.98,-.92,'#773405a2')
 }
 function packageWing(g,f,t){
   const l=f<0;
   at(g,l?0:957,0,-0,-f,()=>{
     const d=l?24:-31;
     const face=gradient(g,-40,8,61,0,['#67010a','#b30720','#f44437','#9c1119','#700317']);
     const goldEdge=gradient(g,0,5,0,946,['#ffdf91','#ef9f2e','#ffe5b6','#bf5f1b','#ffebac','#ec9735']);
     const core='M-27 '+(93+d)+' Q24 '+(89+d)+' 62 '+(178+d)+' C47 361 51 551 42 693 Q48 897 79 975 C100 1031 214 1087 424 1170 L476 1252 C253 1267 39 1172 5 1140 C7 988 8 951 -10 780 C-29 564 -12 322 -27 '+(93+d)+'Z';
     shape(g,core,face,'#8d181c',4);
     stroke(g,'M62 '+(178+d)+' C47 361 51 551 42 693 Q48 897 79 975 C100 1031 214 1087 424 1170',goldEdge,4);
     shape(g,'M-27 '+(88+d)+'L183 '+(145+d)+'Q125 '+(140+d)+' 61 '+(184+d)+'Z',goldEdge,'#8c1913',4);
     shape(g,'M-27 '+(90+d)+'Q-38 '+(56+d)+' -14 '+(-6+d)+'L183 '+(145+d)+'Q74 '+(87+d)+' -27 '+(90+d)+'Z',face,'#f1ad43',4);
     const p=l?18:32,drift=Math.sin(t*16+f)*tau(t)*12;
     const first=[160,146+d,48,149+d,-5,206+d,p,310];
     const next=[p,310,p+23,(310*2)-(206+d),-23+drift,l?514:456,l?2:15,l?611:562];
     const third=[next[6],next[7],next[6]*2-next[4],next[7]*2-next[5],l?1:4,830,29,915];
     const last=[29,915,54,1000,94,1058,164,1091];
     const turn=[164,1091,234,1124,302,1139,424,1209];
     const surf=gradient(g,0,134,0,1202,['#ffdb7a','#ffe3a4','#bc6521','#f8bf52','#fff1ad','#c87928','#ffdc7a','#c7621e','#fff3c2','#e49a35','#8a340d']);
     for(const [curve,w,z]of [[first,24,34],[next,34,40],[third,40,33],[last,33,51],[turn,51,65]])fabric(g,curve,w,z,surf);
     for(const [x,y] of [[p,306],[l?8:23,l?648:602],[24,906]])glint(g,x,y,14+drift*.24,'#fffed8');
     // 下层包装纸盖住折返段，金带沿着弧形盒口自然并入金钮。
     const rim='M6 938Q30 999 111 1024C176 1046 322 1113 468 1155L482 1283Q289 1276 106 1208Q-6 1166 6 938Z';
     shape(g,rim,gradient(g,46,1020,7,1190,['#ff7252','#d92328','#83020d','#67051a']),'#991620',3);
     stroke(g,'M6 938Q30 999 111 1024C176 1046 322 1113 468 1155',goldEdge,6);
     const mouth=[22,980,59,1051,208,1069,403,1177];
     fabric(g,mouth,3,58,gradient(g,15,988,347,1137,['#9f420c','#ffd17b','#ffebac','#da861e','#fff1b0','#cf6319']))
   },1)
 }
 function folds(g,t,lower=false){
   g.save();g.beginPath();g.rect(-48,lower?990:-114,1053,lower?288:1104);g.clip();
   for(const f of [-1,1])packageWing(g,f,t);
   g.restore()
 }
 function wax(g,x,y,r){
   at(g,x,y,0,r/51,()=>{
     for(let i=0;i<14;i++)beadArc(g,39,i*TAU/14,13+i%3,'#d12531','#630414');
     ball(g,0,0,44,'#f13c2d','#810817','#ffb57c');arc(g,0,0,36,0,TAU,'#ffc34f',4);gem(g,0,1,24,.18)
   })
 }
 function crown(g,id,t=0,dynamic=false){
   const m=meta[id],k=m.key;
   if(k===9){railCabinet(g,t);if(!dynamic)crane(g,id,m.pin,t)}
   if(k===10){bridge(g,t);snowFoot(g,-1);snowFoot(g,1);engine(g,id,t)}
   if(k===11){paper(g,t);camera(g,id,t)}
   if(k===12){folds(g,t);coverLid(g,id,t)}
 }

return {crown,more:(function secondEdition(){
 const chrome=['#233449','#829eac','#f5fffc','#bdcfd9','#536f81','#eef9fb','#506579'];
 const garnet=['#4c0712','#b71121','#fb482f','#ffbea0','#fa3321','#9b0f1e','#50091b'];
 const amber=['#85321c','#ff8a11','#fff5a4','#fcbc32','#f67c0a','#d14813'];
 const jade=['#073d44','#188974','#82dec8','#dcfff0','#48b699','#07675d','#073940'];
 const azure=['#084061','#16a4bb','#7af1ef','#ecfcf2','#53cddd','#057e96','#1b4c7a'];
 const blush=['#9d2030','#f66567','#ffa390','#ffcdac','#ff7666','#bd3448','#722030'];
 const copper=['#683314','#b4652a','#faac4b','#fff2af','#ce702b','#f6c86c','#6d3614'];
 const plum=['#1c173d','#693450','#bd5775','#773c6c','#36163b'];
 const white=['#40536a','#c8d7dd','#f9fffb','#d6dce8','#8798a7','#526176'];
 const forest=['#0a3631','#30856c','#6fc39b','#235a49','#102d31'];
 const navy=['#14253b','#274679','#425790','#182840','#0a192f'];
 function mirrors(g,fn){for(const f of [1,-1])at(g,f>0?0:957,0,0,f,()=>fn(f),1)}
 function isolate(g,p,fn){g.save();g.clip(typeof p==='string'?new Path2D(p):p);fn();g.restore()}
 function block(g,x,y,w,h,fn){const p=new Path2D();p.rect(x,y,w,h);isolate(g,p,fn)}
 function halo(g,x,y,r,col,size=9){
   g.save();g.shadowColor=col;g.shadowBlur=size;ell(g,x,y,r,r,col);g.restore();ell(g,x-r*.16,y-r*.21,r*.68,r*.49,'#ffffdeda')
 }
 function hardware(g,x,y,w,h,c=brass,bolt=true){
   panel(g,x-w/2,y-h/2,w,h,Math.min(w,h)*.32,c);
   if(bolt)for(const s of [-1,1])joint(g,x+w*.29*s,y,Math.min(8,w*.119,h*.2),c===chrome)
 }
 function bow(g,p,w,colors,strokeColor='#ffe8a6'){
   const grad=gradient(g,0,0,0,211,colors);
   g.save();g.translate(0,6);stroke(g,p,'#170a205f',w+3);g.restore();
   stroke(g,p,grad,w);g.save();g.translate(0,-w*.37);stroke(g,p,strokeColor,Math.max(2,w*.07));g.restore()
 }
 function rivets(g,p,n,r,metal=false){for(let i=0;i<n;i++){const [x,y]=cubic(p,i/(n-1));joint(g,x,y,r,metal)}}
 function vents(g,x,y,n,w=36,s=10,c='#252639'){for(let i=0;i<n;i++){box(g,x-w/2,y+s*i+2,w,5,2.5,'#fff5d57e');box(g,x-w/2,y+s*i,w,5,2.5,c)}}
 function jewel(g,x,y,r,c,d){
   ball(g,x,y,r+4,'#ffcc5c','#703e1a');ball(g,x,y,r,c,d,'#fffec2');glint(g,x-r*.58,y-r*.5,r*.6,'#fff9c8')
 }
 function wheel(g,x,y,r,n,colors=brass,a=0,depth=13){
   at(g,x,y,a,1,()=>{
     for(let j=0;j<n;j++)at(g,0,0,TAU*j/n,1,()=>panel(g,r-9,-PI*r*.45/n,depth+9,PI*r*.9/n,4,colors));
     arc(g,0,0,r-5,0,TAU,gradient(g,-r,-r,r,r,colors),19)
   })
 }
 function gleam(g,x,y,r,q,c='#fff6a3'){
   if(q<=0)return;g.save();g.globalAlpha*=q;glow(g,x,y,r*2,c,.69);glint(g,x,y,r,c,q*.23);g.restore()
 }
 function softRing(g,x,y,r,alpha,c='#ffed9b',sy=.35){
   if(alpha<.005||r<.5)return;
   at(g,x,y,0,1,()=>{g.globalAlpha*=alpha;arc(g,0,0,r,0,TAU,c,5);arc(g,0,0,r+9,-.69,.82,'#fffde2',2.6)},sy)
 }
 function silk(g,arr,w0,w1,colors){
   const c=gradient(g,arr[0][0],arr[0][1],arr.at(-1)[6],arr.at(-1)[7],colors);
   arr.forEach((q,i)=>fabric(g,q,w0+(w1-w0)*i/arr.length,w0+(w1-w0)*(i+1)/arr.length,c))
 }
 function switchLight(g,x,y,col,r=7){ell(g,x,y,r+5,r+5,'#0b2025');halo(g,x,y,r,col,r*.61)}
 function jewelLeaf(g,x,y,l,a,c=jade){
   at(g,x,y,a,l/75,()=>{
    const p='M0 0C-39-9-36-54 0-78C29-53 34-22 0 0Z';
    shape(g,p,gradient(g,-23,0,24,-7,c),'#18594e',1.5);stroke(g,'M0-6Q-4-31 1-67','#dfefa9',2)
   })
 }
 // 一鼓作气。翼角牌坊、红绸、鬃穗和响铃是四层独立结构。
 function mane(g,x,y,s,a=0){
   at(g,x,y,a,s,()=>{
     for(let i=0;i<6;i++){
       const p='M'+[-42+i*15,0]+'q-22 43 -4 '+(65+11*(i%2))+'q28-9 27-65Z';
       shape(g,p,gradient(g,-29+i*15,3,-10+i*15,84,['#ffc958','#f94425','#a70914','#6b151c']))
     }
     for(let i=0;i<5;i++)stroke(g,'M'+[-27+i*15,5]+'q-12 30 -3 50','#ffc1829a',2)
   })
 }
 function bell(g,x,y,a=0,s=1){
   at(g,x,y,a,s,()=>{
     ball(g,0,29,10,'#ffc941','#ac360b');
     shape(g,'M-34 20C-24 13-26-23-8-29Q0-39 8-29C25-22 24 13 34 20Q0 33-34 20Z',gradient(g,-35,0,35,0,brass),'#9f551e',2);
     ell(g,0,20,34,6,'#fee692');ell(g,0,24,28,5,'#914312');glint(g,-8,-4,9)
   })
 }
 function lion(g,id,t){
   const q=0.5-0.5*co(t),beat=Math.sin(TAU*3*t)*q;
   mirrors(g,f=>{
     const v=f===1?0:35;
     const eave='M-26 19Q45 96 224 57L487-15L487 105Q355 130 197 144L19 148Q-43 92-26 19Z';
     shape(g,eave,gradient(g,0,19,0,148,garnet),'#732012',6);
     isolate(g,eave,()=>{for(let i=0;i<13;i++)tube(g,'M'+[i*39-28,19]+'l18 108',15,'#eb4a26','#83121d','#f79c4f')});
     gold(g,'M-26 14Q49 94 226 53L490-19',12);bow(g,'M10 127 Q136 149 476 84',41,garnet);
     gold(g,'M13 147 Q138 166 478 102',8);for(let i=0;i<5;i++)ball(g,64+i*55,137-2*i*i,6,'#fed175','#933512');
     hardware(g,22,139,96,49);panel(g,-16,156,69,413,28,garnet,true);
     silk(g,[[103,142,29,162,7,189,12,269],[12,269,17,349,47-11*beat*f,443,18,524],[18,524,-11,605,-12,656,41,719-v]],49,26,['#e3291a','#ffd274','#f42b21','#950120','#ff4536','#a6021d']);
     hardware(g,18,246+v,85,33,brass);mane(g,18,264+v,.8,.08*beat);bell(g,19,355+v,.15*beat*f,.78);
     const trim='M-21 536C-15 511 1 495 24 508Q54 520 57 593C58 697 24 751 15 795Q-16 773-18 710Z';
     shape(g,trim,gradient(g,-31,558,64,618,garnet),'#efb24e',4);
     for(let i=0;i<4;i++)at(g,12,586+i*44,.12,1,()=>stroke(g,'M-21 0Q7 31 31 1','#febe578e',3));
     jewel(g,20,550,14,'#32ac8c','#164c50')
   });
   mane(g,305,111+beat*7,1.02,.33);mane(g,652,110-beat*7,1.03,-.33);
   art(g,id,478+57*Math.sin(2*TAU*t)*q,42+13*beat,573*(1-.052*q),282*(1-.052*q),-.035+.116*beat,false,6);
   for(let f of [-1,1])glint(g,CX+f*(287-21*q),54+beat*8,16+10*q,'#fffacd',t)
 }
 // 丰满汽水瓶。高光按玻璃内外两道折射面走，两侧水珠各自有反光面。
 function drop(g,x,y,r,alpha=.86){
   at(g,x,y,-.13,1,()=>{
    g.globalAlpha*=alpha;
    const col=gradient(g,-r,-r,r,r,['#fffce9ac','#91e0e525','#308d9d29','#2685a366','#ffffdee4']);
    ell(g,0,1,r,r*1.16,col);ell(g,-r*.33,-r*.52,r*.36,r*.18,'#fffdeb',-.42);
    arc(g,0,0,r*.82,.25,1.44,'#ffffefc0',1.8)
   })
 }
 function slice(g,x,y,r,a=0){
   at(g,x,y,a,r/55,()=>{
     ell(g,0,0,56,54,gradient(g,-33,-48,31,54,amber));ell(g,0,0,49,48,'#fff3ab');
     for(let i=0;i<9;i++)at(g,0,0,i*TAU/9,1,()=>{
       shape(g,'M3-5L4-40Q16-47 25-33L7-4Z',gradient(g,4,0,18,-42,['#ffb123','#ff7b13','#ffc842']));
       stroke(g,'M7-13L14-35','#fff3ab93',2)
     });glint(g,-29,-27,12)
   })
 }
 function soda(g,id,t){
   const a=ramp(t,.02,.23),b=ramp(t,.45,.92),q=0.5-0.5*co(t),lift=a-b;
   mirrors(g,f=>{
     const p='M462 63L270 63Q268 75 219 88C132 101 23 105 -6 199Q-40 300 -29 564C-27 698-23 894 10 1034Q25 1070 57 1038C24 861 24 741 38 526Q37 355 58 222Q64 157 257 125Q305 121 315 102L462 102Z';
     shape(g,p,gradient(g,-32,0,66,0,['#167a72bb','#f8ffffdf','#8ccab883','#5ba89447','#ffde7bae']),'#ffeaaea6',4);
     stroke(g,'M314 81C159 154 20 80 -8 275Q-33 573-6 872','#fffee5ae',9);
     stroke(g,'M275 89C188 134 34 99 22 273Q5 362 8 577','#a0f9e89c',6);
     specular(g,1,418,123,6,1.595);
     for(let j=0;j<10;j++){
       const yy=200+63*j+35*(f===1?Math.sin(j*2.67):Math.cos(j*1.7));
       const x=13+19*Math.sin(1.47*j+f*.65);
       drop(g,x,yy+q*(j%4)*4,6+((j*31)%10));drop(g,x+17,yy+14,4)
     }
     for(let j=0;j<5;j++)bubble(g,29+7*(j%3),737+j*54-86*q,9+4*(j%4));
     jewelLeaf(g,10,159,97,.87,forest);
   });
   panel(g,286,20,385,107,41,['#33555abb','#b4faffab','#ffffff9c','#428989b6','#96ead2c4']);
   for(const y of [38,71,99])panel(g,262,y,428,32,16,['#1d877e','#c9ffea','#ddfdf4','#79bbaf']);
   if(lift>.005)for(let i=0;i<21;i++){
     const r=(t*2.34+i*.71)%1,u=lift*tau(r);
     if(u>.01)bubble(g,474+u*268*Math.sin(i*1.74),88-r*138,Math.max(.1,(7+i%5*6)*u))
   }
   slice(g,111,103,73,-.55);jewelLeaf(g,141,68,81,.98,forest);slice(g,862,99,51,.12);
   art(g,id,481-135*lift,57-46*lift,465-67*lift,216-33*lift,-.052-.128*lift,false,5)
 }
 // 登月发射台。双层舱体、避震锁扣、可收回的机械支架。
 function hazard(g,x,y,w,h){
   const p=new Path2D();p.roundRect(x,y,w,h,5);shape(g,p,'#233145','#9bc3d8',2);
   isolate(g,p,()=>{for(let i=-h;i<w+h;i+=24)stroke(g,'M'+[x+i,y+h]+'l19 '+(-h),'#f2b435',11)})
 }
 function launchBay(g,id,t){
   const q=0.5-0.5*co(t),a=ramp(t,.09,.56),r=ramp(t,.56,.99),peak=pulse(t,.085,.66);
   mirrors(g,f=>{
     const p='M12 979 Q-43 918 -32 263Q-36 151 59 96L215 6L481 6L481 112L249 121L65 208L53 509L38 570L39 826L21 980Z';
     shape(g,p,gradient(g,-26,0,71,0,white),'#1c3a54',5);
     const trim='M25 599L32 267Q31 167 117 120L236 62L485 62';
     tube(g,trim,39,'#242c50','#111d3d','#b2cfd7');tube(g,trim,12,'#57d9ea','#3961ea','#c5f6ff');
     shape(g,'M37 152L219 14L448 12L447 55L231 67L65 176Z',gradient(g,252,3,249,152,white),'#172941',4);
     at(g,158,79,-.51,1,()=>hazard(g,-77,-18,154,35));
     for(const y of [168,438,710])hardware(g,17,y,92,65,chrome);
     for(let j=0;j<3;j++)switchLight(g,15,247+37*j,j<q*4?'#66fcff':'#326c87');
     at(g,9,554,PI/2,1,()=>hazard(g,-47,-13,94,26));
     panel(g,-29,738,78,150,17,white,true);vents(g,11,777,6,43,12);
     shape(g,'M-14 867L43 867L57 1008Q-21 981 -14 867Z',gradient(g,0,862,0,980,chrome),'#284970',2);joint(g,14,929,11,true);hardware(g,12,869,79,34,chrome,false)
   });
   const control=ramp(t,.01,.17)-ramp(t,.73,.94);
   for(let f of [-1,1]){
     const x=CX+f*(82+147*control);
     at(g,x,142,(-f)*.09,1,()=>{
       panel(g,-130,-27,260,63,12,white);panel(g,-109,-9,218,30,7,navy);
       for(let j=0;j<4;j++)switchLight(g,-58+j*37,5,j<4*control?'#7eecff':'#f79253',5)
     })
   }
   const f=a-r,x=448+230*f,y=60-69*f,z=.901-.29*f;
   if(peak>.001)at(g,x-107*z,y+83*z,-.74,(.115+.5*peak)*z,()=>{g.globalAlpha*=peak;
     glow(g,-76,0,167,'#5bceff',peak);
     shape(g,'M0-29Q-79-25 -246 0Q-78 40 0 27Z',gradient(g,-278,0,1,0,['#3b34fb00','#529effc4','#baffff','#fffeaf']));
     shape(g,'M0-12L-139 0L0 15Z','#fffaf3')
   });
   art(g,id,x,y,456*z,279*z,.007-.1*peak,false,5);
   for(let f of [-1,1])glint(g,CX+f*271,32,14+8*q,'#b1f7ff',q)
 }


 // 青玉洞门以细铜包边，水珠与浪脊越过门槛。
 function surf(g,x,y,s,a=0){
   at(g,x,y,a,s,()=>{
     const w='M-15 37C29 46 53-50 130-59Q175-64 180-28Q155-42 141-23Q159-20 168-3Q133-13 116 7C94 39 49 65-15 37Z';
     shape(g,w,gradient(g,49,-52,80,69,['#e5fff5','#65cedb','#05849b','#155375','#1f837c']),'#d9f6df',3);
     shape(g,'M9 42C54 28 63-64 144-57Q178-55 183-27Q169-40 139-28Q155-27 169-4Q153-13 135-7Q119-10 132-25Q103-8 108-35Q70-24 59 6Q42 30 9 42Z',gradient(g,68,-63,124,20,['#fffce0','#cbf7fc','#b3faff']));
     stroke(g,'M20 45C77 35 63-12 114-15M76 35Q104 7 121 7','#f7ffdcbd',3);
     for(const [xx,yy,r]of [[131,-78,10],[170,-69,6],[104,-65,4],[65,-37,6],[183,10,9]])drop(g,xx,yy,r);
   })
 }
 function lotus(g,x,y,s,a=0){
   at(g,x,y,a,s,()=>{
     ell(g,0,9,63,18,gradient(g,-43,0,53,-14,jade));
     for(const z of [-1.32,1.29,-.86,.79,-.39,.32,0])at(g,0,7,z,z?1:.77,()=>{
        shape(g,'M0 0C-33-14-12-48 0-63C16-49 28-16 0 0Z',gradient(g,0,-63,0,0,['#ed5364','#ffadb8','#ffeed0']),'#fff3b4',1.9)
     });jewel(g,0,-4,8,'#ffc557','#d77627')
   })
 }
 function jadeDoor(g,id,t){
   const q=0.5-0.5*co(t),a=ramp(t,.02,.46),b=ramp(t,.48,.98);
   mirrors(g,f=>{
     const p='M52 875 C-58 725 -36 268 21 177C128 59 333 1 483 2L482 104Q178 121 62 204C42 413 11 705 98 821Z';
     shape(g,p,gradient(g,-30,0,82,0,jade),'#c29145',6);
     const rim='M64 881C-27 693-18 330 28 191Q170 56 481 53';
     tube(g,rim,35,'#145d5e','#0c3742','#f4e6ab');
     const arcPath=[21,197,72,99,314,39,481,41];
     for(let i=0;i<10;i++){
       const [x,y,a]=along(arcPath,(i+.52)/10);
       at(g,x,y,a,1,()=>{
         shape(g,'M-15 1L1-17L15 1L1 18Z','#0f2f3f','#edca78',3);ell(g,0,0,5,8,'#339a8f')
       })
     }
     for(let i=0;i<6;i++){
       const x=9+10*Math.cos(i*.75),y=271+64*i;
       at(g,x,y,0,.87,()=>{shape(g,'M0-34L23 0L0 34L-23 0Z','#11454c','#dcb064',3);shape(g,'M0-17L11 0L0 17L-11 0Z','#56abc1')})
     }
     hardware(g,18,234,84,37,brass);hardware(g,7,613,94,32,brass);
     at(g,0,75,0,1,()=>surf(g,-21,57,.9+.08*q,-.19));
     surf(g,-14,836+29*(f>0),.6+.05*q,-.28);
     if(f>0)lotus(g,61,884,.79,.13);
   });
   const u=lift(t);
   const x=660-386*u,y=71-51*tau(u);
   const size=.824+.086*tau(u);
   art(g,id,x,y,525*size,279*size,.043-.201*si(2*t),false,4);
   for(const f of [-1,1])at(g,f<0?957:0,0,0,f,()=>{
     surf(g,69,145,.91,-.11);surf(g,191,169,.6,.06);
     for(let j=0;j<5;j++)drop(g,207+j*26,120-67*Math.sin(j*.89+t*13)*q-11*(j%3),7+3*(j%4))
   },1)
 }
 // 烤面包机。镀铬槽分成前后两层，吐司下压后从槽内弹出。
 function toast(g,id,t){
   const down=ramp(t,.005,.23),up=ramp(t,.29,.53),rest=ramp(t,.55,.93),lift=down-up;
   const q=0.5-0.5*co(t),snap=pulse(t,.31,.72);
   mirrors(g,f=>{
     const p='M23 933Q-33 927-31 575L-37 233Q-37 57 138 43H480V153H132Q59 152 59 222L44 635L44 880Q46 927 23 933Z';
     shape(g,p,gradient(g,-33,0,63,0,blush),'#7b2621',4);
     stroke(g,'M-12 534L-16 222Q-14 80 111 72H421','#fff4ce9f',7);
     specular(g,0,361,167,6,1.56);
     shape(g,'M15 167C22 54 117 22 207 20H480V120L142 139Q50 136 47 193Z',gradient(g,0,25,0,175,blush),'#ba3127',3);
     at(g,7,789,-.01,1,()=>{panel(g,-34,-56,71,113,30,chrome,true);vents(g,0,-28,5,36,13)});
     panel(g,-17,858,64,99,27,blush,true);joint(g,14,899,10,true);
     if(f>0){for(let j=0;j<4;j++)jewel(g,7,234+j*62,17,j===1?'#e95b39':'#ffda98','#783326')}
     else{
       panel(g,-34,203,81,474,37,chrome,true);box(g,-16,224,44,427,22,'#531522');panel(g,-3,239,16,394,8,chrome,true);
       const y=270+286*lift+24*snap;
       panel(g,-43,y-24,105,79,25,chrome);
       panel(g,-37,y-28,90,65,24,blush);specular(g,10,y-18,30,5)
     }
   });
   panel(g,49,47,859,121,56,chrome);box(g,74,66,809,75,36,'#241726');
   g.save();g.globalAlpha=q;
   for(let i=0;i<14;i++)halo(g,141+i*52,105,14,'#fb681f');g.restore();
   block(g,49,-114,859,251,()=>{
     art(g,id,411-77*snap,43+169*lift-25*snap+16*pulse(t,.64,.98),406,208,-.132-.08*snap+.11*pulse(t,.67,.95),false,4)
   });
   panel(g,73,122,803,62,27,chrome);panel(g,89,145,773,48,22,blush);
   for(const x of [100,174,676,743,796]){const y=57+17*Math.sin(x);spun(g,x,y,x-71,-16,x+65,-34,x+13,-88,12,1)}
   for(let i=0;i<5;i++){const x=682+36*i;ell(g,x,98+10*Math.cos(i),7+i%3,5,'#dfa240',i)}
   if(snap>.01)for(let j=0;j<8;j++)ell(g,190+j*74,121-119*snap*Math.sin(1+j*.3),7*snap,3*snap,'#ffd16c',t*21)
 }
 // 花房里的温室玻璃保留透光色。蝴蝶的两片翅膀以躯干为铰点分别扇动。
 function camellia(g,x,y,s,a=0,open=1){
   at(g,x,y,a,s,()=>{
     for(let layer=0;layer<3;layer++){
       const count=7-layer,scale=(1-.22*layer)*(.58+.42*open);
       for(let i=0;i<count;i++)at(g,0,0,i*TAU/count+layer*.63,scale,()=>{
         const p='M0 15C-42 8-57-39-22-59Q0-71 23-54C49-39 52 4 0 15Z';
         shape(g,p,gradient(g,1,-62,0,7,layer?['#fff1ca','#ffb6ae','#f47185','#a42a52']:['#ffcbac','#ff768a','#ae3657','#651b3f']),'#f89c767e',1);
         stroke(g,'M-13-53Q2-61 15-50','#fff7d678',2.4)
       })
     }
     for(let i=0;i<9;i++)beadArc(g,12,i*TAU/9,5,'#ffdb45','#ae5807');
     ball(g,0,0,10,'#fff5bd','#f49b2e')
   })
 }
 function twig(g,x,y,s,a){
   at(g,x,y,a,s,()=>{
     for(const k of [-1,1])for(let i=0;i<3;i++)jewelLeaf(g,k*i*8,13+i*16,75+i*7,k*(1.03+i*.71),i===2?forest:jade);
     camellia(g,0,0,.90,.22);
     camellia(g,37,44,.54,.35)
   })
 }
 function greenhouse(g,id,t){
   const q=0.5-0.5*co(t);
   mirrors(g,f=>{
     const p='M-28 724L-23 201Q-21 92 158 39Q301-12 483-33L483-4Q266 22 186 75Q77 148 36 217L37 613Q52 731 22 767Q-16 749-28 724Z';
     shape(g,p,gradient(g,-16,0,70,0,forest),'#b88638',5);
     const arch='M7 197C66 87 236 31 482-30L482 119Q229 121 45 190Z';
     shape(g,arch,gradient(g,27,126,250,3,['#9ae5b3a0','#368863ce','#b6e8c593','#457c6c66']),'#d7a356',7);
     for(let i=0;i<5;i++){
       const u=64+i*100;
       gold(g,'M'+[u,172-12*i]+'Q'+[u+25,116-14*i,408,0],4)
     }
     tube(g,'M5 705L9 213Q12 76 482-24',18,'#226055','#113633','#ffe9a9');
     gold(g,'M63 175Q221 126 479 123',9);
     for(let i=0;i<3;i++)hardware(g,12,194+i*197,84,23,brass,false);
     for(let i=0;i<5;i++)jewelLeaf(g,13,259+i*69,60,.46*(-1)**i+.1*q,i%2?jade:forest);
     twig(g,79,89,.77+(f>0?.09:0),-.48);twig(g,195,46,.55,.14);
     const base=f===1?700:795;
     tube(g,'M12 582C-14 740 81 766 12 890Q-10 947 91 1082',18,'#23644c','#10332d','#a9cf85');
     hardware(g,11,682,78,31,brass);jewelLeaf(g,16,763,73,.93,forest);jewelLeaf(g,23,779,59,-.73,forest);
     twig(g,24,base,.73,.2);camellia(g,44,base+90,.53,-.5);
     for(let i=0;i<5;i++)jewelLeaf(g,16,base+54+i*48,59-i*5,i%2?1.01:-.8,forest)
   });
   wing(g,id,485+102*si(t),48+13*si(2*t),.878+.038*co(2*t),.05+.124*si(t),.41+.59*lift(t*4+.5));
 }
 function wing(g,id,x,y,s,r,open){
   const m=sprite(id),scale=Math.min(498/m.width,289/m.height)*s;
   const w=m.width*scale,h=m.height*scale;
   if(w<1||h<1)return;
   at(g,x,y,r,1,()=>{
     for(let f of [-1,1]){
       const half=f<0?0:m.width*.5;
       const ww=w*.5*(.18+.82*open);
       g.save();g.transform(1,f*(open-1)*.37,0,1,0,0);
       g.drawImage(m,half,0,m.width/2,m.height,f<0?-ww:0,-h*.5,ww+.25,h);g.restore()
     }
   })
 }


 // 立体绘本。两摞纸页有独立的透视和纸张压痕，书签夹在纸页里。
 function pageStack(g,f){
   const cover='M-24 1075L-25 56Q161-5 321 39L477 90L479 186Q252 110 47 178L38 1101Z';
   shape(g,cover,gradient(g,-30,0,58,0,navy),'#bd8735',7);
   stroke(g,'M-17 882L-6 75Q177 16 432 97','#f5ce76',4);
   for(let i=0;i<6;i++){
     const a=-12+i*11,b=95+8*i;
     const p='M'+[a,1086]+' Q'+[a+29,567,a,b]+'Q229 '+(-29+i*8)+' 480 '+(128+i*11)+'L480 '+(146+i*10)+'Q247 '+(22+i*6)+' '+[a+14,b+27]+'Q'+[a+38,703,a+14,1112]+'Z';
     shape(g,p,gradient(g,a,77,a+39,78,['#b97748','#f3d796','#ffefd3','#fffbd6','#d79d59']),'#946036',1.5)
   }
   panel(g,-37,108,90,75,14,brass);jewel(g,7,147,16,'#cb3d64','#711638');
   if(f<0){
     shape(g,'M-2 166Q54 183 55 160L57 410L31 381L-3 413Z',gradient(g,-5,170,51,166,plum),'#cd9942',2);
     stroke(g,'M5 186V390L30 369L49 390V174','#ffd778',2);gem(g,26,318,18)
   }else{
     for(let j=0;j<3;j++)glint(g,23,262+j*46,9+4*(j%2),'#e29940',.6)
   }
   const corner='M-26 985Q15 1018 108 1034L112 1139Q-33 1149-29 1058Z';
   shape(g,corner,gradient(g,-28,1022,81,1133,['#6a3714','#fae89c','#bd742a','#f5c676','#713c15']),'#8b4e20',4);
   shape(g,'M-15 1014Q13 1039 96 1049L98 1123Q-11 1124-16 1097Z',gradient(g,-3,1036,88,1139,navy),'#fce4a7',3);
   gem(g,44,1082,22,.07)
 }
 function book(g,id,t){
   const a=ramp(t,.055,.303),b=ramp(t,.307,.736),depth=1-.57*(a-b);
   mirrors(g,f=>pageStack(g,f));
   // 让左右两摞纸页在书脊交汇。只加一线内折暗部与纸面返光，整幅开合都能见到连贯页纹。
   const gutter='M443 111Q466 121 478.5 126Q492 121 514 111L514 161Q497 167 478.5 170Q460 164 443 161Z';
   shape(g,gutter,gradient(g,443,0,514,0,['#ac622000','#f4b44c20','#8547228c','#f4b44c20','#ac622000']));
   stroke(g,'M478.5 125L478.5 169','#91502d',1.7);
   const radiance=(a-b)*.65;
   at(g,CX,120,0,1,()=>{glow(g,0,0,96,'#ffda83',radiance);glow(g,0,12,64,'#fff4b9',radiance)},.64);
   for(let f of [-1,1])for(let j=0;j<3;j++)glint(g,CX+f*(64+31*j),108-11*j-22*(a-b),radiance*(10+6*lift(t*2+.33*j)),'#fff2af',.26*j);
   isolate(g,'M0-114H957V148Q738 86 478.5 173Q219 86 0 148Z',()=>{
     art(g,id,CX+6*si(2*t),156-116*depth,631*(.52+.48*depth),286*depth,.018-.047*tau(t),false,6)
   });
   mirrors(g,f=>{
     const p='M3 138Q219 76 480 163L480 193Q268 117 5 178Z';
     shape(g,p,gradient(g,0,108,0,193,milk),'#b27944',3);
     stroke(g,'M17 160Q235 101 479 181','#955528',2);
     glint(g,77,52,21,'#ffef96',.2+t);glint(g,172,39,12,'#fffcd6',t);
     for(let j=0;j<3;j++)gem(g,226+j*47,98+j*8,-j+10,.4)
   });
   panel(g,462,148,33,49,9,brass);jewel(g,478,172,10,'#cf3646','#6d1631')
 }
 // 黄铜金库。锁舌独立于门轴，旋钮按顺时针、反向、再顺时针三步解锁。
 function vault(g,id,t){
   const a=ramp(t,.23,.39),b=ramp(t,.73,.95),q=a-b;
   mirrors(g,f=>{
     const p='M-21 945L-37 205Q-37 112 132 49Q264-10 480 14L480 104Q241 91 75 198L47 247L49 918Q17 990-21 945Z';
     shape(g,p,gradient(g,-38,0,68,0,copper),'#4d2310',5);
     const trim='M15 889V246Q16 185 96 148Q272 45 482 52';
     tube(g,trim,61,'#ae551b','#55220b','#ffdc81');tube(g,trim,34,'#ecb258','#7d3e1f','#fff2a9');
     const edge=[37,178,153,65,337,43,477,53];rivets(g,edge,10,9);
     for(let j=0;j<4;j++)at(g,4,311+j*122,PI/2,1,()=>{
       panel(g,-55,-37,110,83,22,copper);panel(g,-42,-20,84,60,12,['#6e3115','#503218','#2c1c17']);
       panel(g,-30,-61+68*q,61,87,12,brass,true);joint(g,0,-31+55*q,10);
     });
     for(let y of [217,763]){
       panel(g,-41,y-61,74,128,30,brass,true);
       for(const u of [y-51,y+44])hardware(g,7,u,96,29,copper)
     }
     hardware(g,18,867,80,44,brass);panel(g,-26,895,94,125,38,copper,true);jewel(g,21,954,29,'#ecba6f','#6a3813');joint(g,21,954,14)
   });
   const hinge='M98 144Q468-50 851 144Q838 198 805 193Q451 64 142 194Q111 194 98 144Z';
   shape(g,hinge,gradient(g,0,36,0,196,copper),'#8f4f21',4);
   const lift=pulse(t,.31,.89);
   for(let i=0;i<9;i++){
     const x=143+i*83,y=112+.00049*(x-474)**2;
     switchLight(g,x,y,q>.2?'#adffe2':'#ffc459',7)
   }
   art(g,id,CX,50-62*lift,493-47*lift,256-29*lift,.013+.078*lift,false,6);
   for(let f of [-1,1])glint(g,CX+f*244,44  +lift*31,14+17*lift,'#fff4bc',t*TAU)
 }
 const topScenes={13:lion,14:soda,15:launchBay,16:jadeDoor,17:toast,18:greenhouse,19:book,20:vault};
 function crown(g,id,t=0,dynamic=false){topScenes[meta[id].key](g,id,t)}

return {crown};
})()};})();

 return (g,t,s,k)=>{
    if(!s.toy||typeof Path2D==='undefined'||(typeof createCanvas!=='function'&&typeof OffscreenCanvas!=='function'&&typeof document==='undefined')){g.drawImage(s,0,0);return false}
    asset=s.toy;
    g.save();g.translate(48,114);
    if(k<=8)crown(g,k,t,false);else if(k<=12)extra.crown(g,k,t,false);else extra.more.crown(g,k,t,false);
    if(k===5){flipper(g,true,.69*bump(t,.745,.158));flipper(g,false,.735*bump(t,.29,.145))}
    g.restore();g.drawImage(s,0,1650,s.width,s.height-1650,0,1650,s.width,s.height-1650);
    asset=null;return true
 }
})();
function frame(k,fn){return (g,t,s)=>{const rich=framework(g,t,s,k);fn(g,t,s,rich);gliss(g,phase(t+.14),s,59,1650,949,90,'#fff8c9',0,.62)}}
function cubicPos(p,t){let v=1-t;return [0,1].map(i=>p[i]*v*v*v+3*p[i+2]*v*v*t+3*p[i+4]*v*t*t+p[i+6]*t*t*t)}
function skim(g,t,p,c=gold,w=8){let k=bell(t),u=clamp(t);if(k<.01)return;for(let i=0;i<15;i++){let [x,y]=cubicPos(p,clamp(u-i*.008));halo(g,x,y,w*(1.8-i*.070),c,(1-i/15)*k*.51)}let [x,y]=cubicPos(p,u);glint(g,x,y,w*2.1,c,k)}
function rims(g,t,c=gold,ratio=.178){let a=-.25+ratio*si(t);sweep(g,478,1257,166,a,.052,c,3.5,.85)}
function prop(g,x,y,r,t,k=1){at(g,x,y,.04,r*.69,r,()=>{for(let j=0;j<3;j++){let a=t*2+j/3;for(let p=1;p<5;p++)arc(g,0,0,.41+p*.119,a-.106,a+.013,white,.115,.099*k);at(g,0,0,tau*a,1,1,()=>{oval(g,.58,0,.435,.108,'#ffc97b',.76*k);oval(g,.58,-.018,.386,.048,white,.91*k)})}oval(g,0,0,.245,.222,'#ba5c1f');oval(g,0,-.03,.192,.19,gold);oval(g,-.067,-.099,.072,.056,white)})}
function candy(g,t,x,y,r){let k=lift(t);bubble(g,x,y,r,.52+.39*k,rose);star(g,x+co(t)*r*.74,y+si(t)*r*.73,r*.29,white,.34+.66*k);halo(g,x,y,r*1.15,gold,.34*k)}
function dust(g,t,x,y,k=1){for(let j=0;j<16;j++){let u=phase(t-j*.024)/.59;if(u>=1)continue;let a=j%2?-1:1,b=bell(u),r=4+j%6;let xx=x+a*k*(53+157*u*lift(j*.84)),yy=y-4*u*(1-u)*(52+lift(j*.73)*64);alpha(g,b**.58,()=>{oval(g,xx,yy,r,r*.8,'#69361d',1,u*8+j);oval(g,xx-r*.34,yy-r*.3,r*.43,r*.28,'#d69648',1,u*8+j)})}}


item('T01','扭蛋内的小金星先亮起来，一道圆润的金光沿实际滑道转过两道弯，沿接物槽上方的铆灯跑完半圈。','红色星星扭蛋贴着上方的弧形滑轨左右滚动，再回到初始位置。下沿接蛋槽里有一小点星光呼应。','透亮糖果红球壳、金属滑梯和磨砂金星；球壳的高光沿圆面移动。',
 (g,t)=>{candy(g,t,624,716,65);skim(g,t/.41,[647,724,578,724,365,803,562,844],gold,17);skim(g,(t-.31)/.56,[555,841,1001,918,600,975,338,1000],gold,17);rims(g,t);sparkle(g,t,[[716,1111,16,.81],[864,1105,27,.9]])},
 frame(1,(g,t,s,on)=>{if(!on)turn(g,s,694,140,119,-lift(t)*1.68);skim(g,t,[770,246,535,310,362,260,203,152],gold,11);candy(g,t,713,1687,31)}));
item('T02','让机鼻的螺旋桨围绕黄铜轴心连续转动，近处的云气从翼下柔和飘过，机身金属边缘带出细亮反光。','顶端的飞行眼镜随翼下气流向上浮起，晨光依次在两片蓝镜片上闪过。短翼稍侧，白云从羽尖散开，眼镜缓缓停在云端。','红色高光烤漆、哑光木桨、淡紫晨云和暖金色斜照。',
 (g,t,s)=>{let x=159,y=1006;clip(g,()=>g.ellipse(x,y,87,121,0,0,tau),()=>at(g,x,y,0,87,121,()=>{g.rotate(tau*t*2);g.drawImage(s,x-90,y-124,180,248,-90/87,-124/121,180/87,248/121)}));prop(g,x,y,117,t,.77);for(let j=0;j<5;j++){let u=phase(t+.17*j);halo(g,27+894*u,1150+36*si(u+.1*j),123,white,.29*bell(u),35)}sparkle(g,t,[[245,992,19,.17],[391,817,18,.49],[736,970,24,.81]])},
 frame(2,(g,t,s,on)=>{let u=lift(t);glint(g,438-14*u,149-10*u,16,gold,.3+.6*u);glint(g,551-14*u,138-11*u,13,white,.32+.62*u);for(let i=0;i<3;i++){let p=phase(t+i*.31);halo(g,666+271*p,194+14*si(p),49,white,.42*bell(p),17)}}));
item('T03','从舷窗左侧升起一串有大小和前后差别的氧气泡，弧形玻璃掠过一圈冷光，铜铆钉温柔闪亮。','小章鱼在铜管上轻轻起伏，柔软触腕左右摇摆。管口吐出一串透明气泡上浮。底边小气泡随之浮动。','海水焦散、微蓝玻璃反射与温暖的旧黄铜舷窗，气泡高光细小明亮。',
 (g,t)=>{for(let i=0;i<8;i++){let u=phase(t+i*.148),v=i%3;let x=250-206*u+23*si(u+i*.17),y=835-596*u;let r=(8+8*v)*(1+.56*u);bubble(g,x,y,r,bell(u)**.47)}dome(g,t,123,646,83);skim(g,t,[17,738,78,601,692,534,916,644],ice,12);rims(g,t,ice)},
 frame(3,(g,t,s,on)=>{for(let j=0;j<6;j++){let u=phase(t+j/6);bubble(g,651+191*u+11*si(2*u),221-162*u,6+19*u,bell(u),ice)}for(let j=0;j<4;j++){let u=phase(t+j/4);bubble(g,154+j*61,1723-55*u,9+8*u,bell(u))}if(!on)gliss(g,t,s,84,29,300,201,ice)}));
item('T04','旋转糖锅里的糖丝贴着椭圆锅沿绕行，几缕细糖丝螺旋上升，收束到心形棉花糖和小羊鼻尖之间。','糖丝沿上方的粉色缎带一缕缕漾开，绸结随下方糖锅的节奏轻轻左右摆，星星糖泛起微光，底部的糖带接住一道粉色反光。','通透的藕粉糖丝、柔软棉花糖绒面、珊瑚粉珐琅与暖白高光。',
 (g,t)=>{for(let j=0;j<10;j++){let u=t+j*.093;ring(g,502,1001,115+14*j,22+j*3,j%2?white:'#ff9aac',2.7,.93,u*2,u*2+.203)}for(let i=0;i<6;i++){let p=t+i*.14;stroke(g,i%2?white:'#ff89b9',1.86,.64,()=>{g.moveTo(476+72*co(p),1006+12*si(p));g.bezierCurveTo(193+65*si(p),970+39*co(p),644+54*co(p),924-31*si(p),509+24*si(p),884)})}skim(g,t,[503,879,518,890,614,826,657,839],'#ffb3d4',8);sparkle(g,t,[[457,820,16,.23],[541,791,19,.65],[488,981,14,.85]],rose)},
 frame(4,(g,t,s,on)=>{for(let i=0;i<4;i++){let u=phase(t+i*.09);skim(g,u,[111,237,278,89+37*si(u),486,160,750,233],'#ffb5cf',5)}if(!on)gliss(g,t,s,576,13,250,229,white);star(g,847,1681,16,rose,lift(t))}));
item('T05','弹簧末端先蓄起蓝光，光沿弯道撞向透明星星弹珠。球内金星旋转，撞击点蹦出短促的金色火花。','星星弹珠沿蓝紫轨道滚动，两侧拨片在各自转轴上依次弹起接球，侧轨亮点一路滑到发射端。','通透包星树脂弹珠、蓝紫霓虹轨道、镀铬套环及金铜挡头，反光干净。', 
 (g,t,s)=>{turn(g,s,375,912,61,tau*t,.999);candy(g,t,375,912,80);skim(g,t/.51,[900,978,712,1027,522,1068,417,943],ice,12);rays(g,376,909,t,111,11,gold,.28,.42);glint(g,899,978,38,ice,lift(2*t));rims(g,t,ice)},
 frame(5,(g,t,s,on)=>{if(!on){turn(g,s,692,145,113,tau*t);for(let d of [-1,1]){const x=d<0?163:890;g.clearRect(d<0?102:710,1193,255,121);at(g,x,1235,d*.66*bump(t,d<0?.745:.29,.145),1,1,()=>g.drawImage(s,d<0?102:710,1193,255,121,d<0?-61:-180,-42,255,121))}}skim(g,t,[984,182,994,316,984,517,984,694],ice,13);glint(g,238,1689,33,gold,lift(2*t))}));
item('T06','放映机大小卷盘围绕各自轴心反向转动，窄光束从镜头投向小羊鼻尖的星星，微尘在暖光里缓缓移动。','上方金色胶片盘持续转动，片孔边缘的反光连续向右移动，底边小胶卷同步过片。','旧黄铜齿轮、半透棕红胶片、暗蓝天鹅绒幕布与薄薄的琥珀色光束。',
 (g,t,s)=>{for(let [x,y,w,h,sp]of [[72,792,65,82,1],[54,952,51,62,-2]])clip(g,()=>g.ellipse(x,y,w,h,0,0,tau),()=>at(g,x,y,0,w,h,()=>{g.rotate(tau*sp*t);g.drawImage(s,x-w-2,y-h-2,2*w+4,2*h+4,-1-2/w,-1-2/h,2+4/w,2+4/h)}));let a=.25+.57*lift(t);let beam=g.createLinearGradient(434,927,717,869);beam.addColorStop(0,'#fff9d9');beam.addColorStop(1,'#ffb44200');alpha(g,a,()=>{g.fillStyle=beam;g.beginPath();g.moveTo(443,929);g.lineTo(719,787+16*si(t));g.lineTo(730,1008);g.closePath();g.fill()});for(let i=0;i<18;i++){let q=phase(t+i*.47);oval(g,457+183*q,929+q*71*si(i*.29+t*.0),2+i%3,2+i%3,white,bell(q)*a)}glint(g,691,863,45,gold,a)},
 frame(6,(g,t,s,on)=>{if(!on)turn(g,s,286,149,115,tau*t*2);skim(g,t,[379,213,589,279,693,59,1005,177],gold,14);skim(g,t,[78,685,60,431,36,175,196,156],gold,10)}));
item('T07','从大萝卜根部向两侧掀起两小簇泥粒，土块抛起又落下，叶脉上的晨露从叶尖滚向根部，周围小草抖动。','大萝卜从绿藤上轻轻蹦起，叶子向两侧摆动，旁边几只小萝卜随后短跳，底边小萝卜依次接力。','哑光红萝卜、湿润土壤和半透明嫩绿叶脉，晨光清新。',
 (g,t)=>{dust(g,t-.09,535,1043,1.14);skim(g,t,[566,735,516,782,532,868,515,926],pear,9);for(let j=0;j<11;j++){let x=66+j*82,y=1110+38*lift(j*.61);stroke(g,pear,3,bell(t)*.79,()=>{g.moveTo(x,y);g.quadraticCurveTo(x+3,y-25,x+19*si(t*2+j*.16),y-29)})}sparkle(g,t,[[399,822,15,.14],[736,855,16,.21],[577,966,15,.68]],pear)},
 frame(7,(g,t,s,on)=>{if(!on)gliss(g,t,s,521,12,223,241,pear);for(let [i,x]of [216,269,342].entries()){let u=bump(t,.13+.25*i,.19);spun(g,s,x,1694,49,81,-.12*u,0,-20*u)}glint(g,609,245,30,pear,bump(t,.67,.14))}));
item('T08','小羊捧着的龙珠先明后暗，金色暖光顺着龙灯的每道折纹点亮，龙睛闪动一次，远处灯笼交替泛光。','红金游龙随龙珠摇头追逐，龙身的折叠鳞片上下起伏，尾端藏回云中，右侧灯笼随风摆动。','有温度的半透灯纸、橘金珠光与细腻折纹，云气微暖。',
 (g,t)=>{let k=.2+.8*lift(t);glint(g,318,981,83,gold,k);rays(g,317,982,t,58,9,gold,.31,.44);skim(g,t,[568,575,452,497,411,643,351,590],gold,15);sparkle(g,t,[[274,602,18,.57],[202,619,11,.63],[363,568,13,.48]]);for(let [i,[x,y]]of [[72,683],[704,638],[829,615]].entries())halo(g,x,y,66,gold,.6*lift(t+i*.29))},
 frame(8,(g,t,s,on)=>{glint(g,on?125-16*lift(t):125,on?175+42*si(2*t)*lift(t):175,46,gold,.43+.57*lift(t));glint(g,984,454,58,gold,.21+.68*lift(t*2));skim(g,t,[190,1687,284,1706,375,1702,462,1682],gold,9);if(!on)gliss(g,t,s,161,15,662,250,gold)}));


function five(g,x,y,r,rot=0,c=gold){at(g,x,y,rot,r,r,()=>{g.beginPath();for(let i=0;i<10;i++){let a=i*.1-.25,z=i%2?.48:1;g[i?'lineTo':'moveTo'](co(a)*z,si(a)*z)}g.closePath();const q=g.createLinearGradient(0,-1,.42,1);q.addColorStop(0,white);q.addColorStop(.36,c);q.addColorStop(1,'#cc731f');g.fillStyle=q;g.fill();g.strokeStyle='#fff8cb';g.lineWidth=.057;g.stroke()})}
function foil(g,t,x,y,w,h,n=18){for(let j=0;j<n;j++){let u=phase(t-.075*(j%3))/.74;if(u>=1)continue;let X=x+w*(j/(n-1)*2-1)*u,Y=y-4*h*(.47+.53*lift(j*.23))*u*(1-u);alpha(g,Math.sqrt(bell(u)),()=>{if(j%4===0)five(g,X,Y,10+j%6,3*u+j);else at(g,X,Y,6*u+j,1,1,()=>{g.fillStyle=[rose,gold,white,'#efb451'][j%4];g.fillRect(-4,-7,7+3*si(j+2*u),10+4*si(u))})})}}
function snow(g,t,x,y,w,h,n=25){for(let i=0;i<n;i++){let u=phase(t+i*.6214),X=x+(i*.4113%1)*w+12*si(u+i*.12),Y=y+h*u;let r=2+(i%3)*1.33;halo(g,X,Y,r*2.2,white,.33*bell(u));oval(g,X,Y,r,r,white,.84*bell(u))}}
item('T09','红色操纵杆顶部泛亮，一列薄荷色灯沿底部机槽向左传递，左侧大星星的绒面鼓起一团金光，星角蹦出小星屑。','抓爪沿上方导轨横移、下探、合拢，夹住一枚金星送回左边，再松爪。灯箱跑灯和下方接物槽同步亮起。','薄荷青、珊瑚红金属烤漆，半透夹爪、软金星绒面和黄铜导轨。', 
 (g,t)=>{glint(g,835,951,58,rose,bump(t,.135,.112));skim(g,(t-.01)/.44,[853,1118,674,1115,305,1115,97,1118],ice,18);glint(g,169,947,109,gold,bump(t,.455,.209));rays(g,168,955,t,119,13,gold,.34,.37);rims(g,t,ice);sparkle(g,t,[[107,863,18,.46],[196,1111,28,.7],[769,1113,22,.87]])},
 frame(9,(g,t,s,on)=>{if(!on){gliss(g,t,s,27,53,975,118,white);let k=bump(t,.51,.28);alpha(g,k,()=>five(g,188,245-30*k,31,.15*si(t)))}dots(g,t,[[73,308],[76,566],[72,819],[985,819],[985,566],[981,308]],ice);glint(g,252,1693,43,gold,bump(t,.86,.128))}));
item('T10','一缕蒸汽从车头烟囱升起，飘向左后方，亮雪从车窗外掠过，车头灯沿轨道打出一束暖光。','车灯亮起的一刻，积雪站台中央的黄铜发车铃轻摆两次，铃口漾出金色反光，站台两端信号灯交替点亮。雪花从松枝前轻轻掠过。','暗红烤漆车身、黄铜车灯、细白积雪和冷蓝金属桥架，保留暖色车厢光。',
 (g,t)=>{steam(g,709,666,t,157,133,white,8);snow(g,t,51,97,873,529,38);glint(g,890,951,94,'#ffdf86',.24+.68*lift(t));for(let f of [-1,1]){let x=f<0?0:957;skim(g,phase(t+(f<0?.05:.55)),[x,1091,x-f*102,1137,x-f*197,1163,x-f*302,1189],ice,9)}},
 frame(10,(g,t,s,on)=>{snow(g,t,68,0,896,246,21);if(!on)glint(g,481,100,21,gold,lift(2*t));for(let d of [67,982]){halo(g,d,170,24,rose,lift(t));halo(g,d,196,24,pear,lift(t+.5))}}));
item('T11','上方暖光按一次快门的节奏向下散开，合影边缘先亮后恢复到原色。底部彩条从左到右显色，金属刻度留一道光。','奶油色拍立得轻轻下压，闪光碗柔闪一次，相纸从出片槽滑出一小截，停顿后收回，镜面出现一道圆弧反光。','奶油色搪胶、白相纸的柔和漫反射、琥珀色闪光灯和青蓝镀膜玻璃。', 
 (g,t)=>{let k=bump(t,.195,.157);halo(g,303,55,810,white,.52*k,865);alpha(g,k*.115,()=>{g.fillStyle='#fff5d3';g.fillRect(0,0,957,1278)});for(let [j,c]of [rose,'#ffad6f',gold,'#74dccb',ice].entries()){let x=84+j*26;halo(g,x,1157,29,c,bump(t,.315+j*.079,.15))}glint(g,707+88*lift(t),1151,32,gold,bump(t,.7,.23));rims(g,t)},
 frame(11,(g,t,s,on)=>{let a=bump(t,.186,.13);if(!on){glint(g,351,97,78,white,a);let k=ease((t-.185)/.28)-ease((t-.75)/.21);g.fillStyle='#fff1d2';g.fillRect(347,242,340,22+38*k)}sweep(g,527,122+15*a,51,t,.18,ice,3);dots(g,t,[[153,287],[181,287],[209,287],[235,287],[257,287]],gold)}));
item('T12','盒口缎带从中间沿两侧展开金色反光，彩纸从礼物内侧飘起，手掌上方的小星星亮起来，纸片轻轻落下。','带大蝴蝶结的礼盒盖向一侧斜掀，红金侧翼随动作轻摆，底缘封蜡照出一圈星光，盒盖缓缓归位。','酒红礼盒压纹、香槟金缎带和轻薄的烫金纸片，折角亮面柔和。',
 (g,t)=>{let k=lift(t);for(let f of [-1,1])skim(g,k,[478,1150,478+163*f,1070,478+346*f,1072,478+435*f,997],gold,14);foil(g,t-.14,503,1036,437,207,22);glint(g,878,552,68,gold,bump(t,.52,.32));sparkle(g,t,[[824,594,22,.23],[887,498,20,.61],[92,769,18,.68],[134,858,23,.78]])},
 frame(12,(g,t,s,on)=>{if(!on)gliss(g,t,s,187,12,678,281,white);for(let e of [-1,1]){let u=phase(t+(e>0?.02:.15)),x=526+e*(460+14*si(1.5*u)),y=1037-u*733;glint(g,x,y,31,gold,bell(u))}sweep(g,519,1691,29,t,.13,gold,3.5)}));


item('T13','鼓槌与鼓皮接触处敲出两次由内向外的椭圆震纹，皮面上弹起少许金屑，铆钉从中间向两边逐颗发亮。','牌楼上的红绒醒狮随鼓点左探、右探再回正，鬃毛和两边的铃铛短暂晃动，立柱上的暖光向下传递。','绒面狮鬃、亮面金漆鼓钉、绷紧的细纹鼓皮，红绸迎光处偏橙金。',
 (g,t)=>{for(let phase0 of [.134,.558]){let u=phase(t-phase0);ripple(g,t,551,969,199,36,phase0,.352,gold,5);ripple(g,t,551,970,133,26,phase0+.065,.293,white,3);glint(g,551,967,53,gold,bump(t,phase0+.066,.086));if(u<.338)for(let j=0;j<12;j++){let k=u/.338,r=(j*.318)%1;oval(g,550+(r-.5)*210*k,969-4*k*(1-k)*(22+52*lift(j*.13)),2+j%3,3+j%4,white,.86*bell(k),k*3+j)}}for(let d of [-1,1])for(let i=0;i<5;i++){let x=530+d*(39+65*i),y=1057-i*i*2.6;glint(g,x,y,21,gold,bump(2*t,.4+i*.092,.124))}sparkle(g,t,[[193,630,15,.49],[194,630,15,.89]])},
 frame(13,(g,t,s,on)=>{for(let f of [-1,1]){let u=phase(2*t+.67);glint(g,f<0?67:987,268+227*u,29,gold,bell(u));if(!on)gliss(g,t,s,302,8,452,281,white)}dots(g,2*t,[[583,1706],[654,1693],[739,1693],[821,1693],[855,1699]])}));
item('T14','从桨叶划过汽水的位置激起一小簇水珠，橘子船周围的气泡上浮，有几颗从小羊前方升起，在接近船舷时破裂。','橘子瓶盖轻旋、向斜上方弹起再扣回瓶口，两侧透明瓶壁的水珠徐徐上移，细泡从瓶口涌出。','新鲜橘瓣、橙味汽水的金色折射、青绿色厚玻璃和珐琅瓶盖，气泡边缘剔透。',
 (g,t)=>{for(let j=0;j<13;j++){let u=phase(t+j*.189);let x=j%3===0?365+42*si(u+j*.96):j%3===1?93+42*si(u+j*.98):874+35*si(u+j*.95),y=j%3===0?900-314*u:1112-458*u;let r=(5+4*(j%4))*(.77+.79*u);bubble(g,x,y,r,bell(u)**.49,'#fff2b8')}drops(g,t,484,1071,139,83,12,'#ffedaf',.11,.66,.08);ripple(g,t,471,1088,134,24,.14,.589,'#fff2bc');dome(g,t,640,1023,54,gold);sparkle(g,t,[[94,1104,17,.56],[851,1113,18,.14]])},
 frame(14,(g,t,s,on)=>{for(let f of [-1,1])for(let j=0;j<7;j++){let u=phase(t+j*.143);bubble(g,(f<0?59:994)+12*si(2*u+j*.2),1084-747*u,5+12*lift(j*.149+u*.14),.91*bell(u),ice)}if(!on){gliss(g,t,s,242,36,558,186,white);drops(g,t,527,153,256,102,13,ice,.14,.67)}}));
item('T15','控制杆顶端短促亮起，下方两排蓝色指示灯从内向外接力，头盔掠过弧形反光，几束星光从侧窗斜向后方飞过。','舱门左右的机械支架分开，珊瑚色火箭点火喷出冰蓝尾焰，向右上方加速升起再回到发射架。','冷银航空合金、蓝色耐热玻璃、珊瑚红涂层与冰蓝推进焰，保留暗部层次。',
 (g,t)=>{glint(g,555,990,54,rose,bump(t,.094,.123));for(let f of [-1,1])for(let j=0;j<6;j++){let u=phase(t+.07);let x=478+f*(237+j*34),y=1142-j*11;glint(g,x,y,23,ice,bump(u,.18+j*.07,.146))}dome(g,t,698,610,118,ice);for(let i=0;i<12;i++){let u=phase(t+i*.245),x=(i%2===0?288:915)-198*u,y=155+i*29+158*u;line(g,x,y,x+46*bell(u),y-34*bell(u),ice,2+(i%3),bell(u)*.67)}rims(g,t,ice)},
 frame(15,(g,t,s,on)=>{for(let d of [62,991])dots(g,t,[[d,361],[d,398],[d,435]],ice);if(!on){let k=bump(t,.42,.27);halo(g,434,253,98,ice,k,46);rays(g,429,246,t,49,9,ice,.22,.4)}dots(g,t,[[596,1695],[635,1695],[673,1695],[710,1695],[752,1695]],ice)}));
item('T16','指尖轻触荷叶旁的水面，池中亮起一小束水珠，两道浅金波纹沿透亮的池水荡开，莲花边缘映出青白水光。','红白锦鲤掠过青玉月洞门，弧线跃起、轻轻落下，翘尾处带出几滴晶莹水珠。门边白浪和下缘莲花随水势起伏。','红白鳞片与金边、细透的玉石门框、蓝绿水纹和薄透莲瓣。',
 (g,t)=>{glint(g,360,1048,33,gold,bump(t,.12,.13));drops(g,t,291,1077,93,78,12,white,.065,.42);ripple(g,t,294,1079,194,35,.054,.76,gold,5);ripple(g,t,294,1079,145,29,.197,.76,white,3);ripple(g,t,388,1094,103,23,.391,.568,ice,3);sparkle(g,t,[[209,1146,18,.66],[735,1146,20,.82],[664,1226,13,.91]],ice)},
 frame(16,(g,t,s,on)=>{for(let d of [-1,1]){drops(g,t,526+d*224,242,125,89,12,ice,d<0?.414:.037,.48,.2*d);if(!on)gliss(g,t,s,198,24,574,211,white)}glint(g,330,1700,24,rose,lift(t))}));


function petal(g,x,y,h,r,k){alpha(g,k,()=>at(g,x,y,r,h,h,()=>{let a=g.createLinearGradient(-.39,-.7,.39,.7);a.addColorStop(0,'#fff4d9');a.addColorStop(.42,'#ffa0ad');a.addColorStop(1,'#d95579');g.fillStyle=a;g.beginPath();g.moveTo(0,.78);g.bezierCurveTo(-.34,.36,-.81,-.44,-.37,-.7);g.quadraticCurveTo(-.13,-.79,0,-.51);g.bezierCurveTo(.59,-1.07,.84,-.26,0,.78);g.fill();line(g,0,.6,-.11,-.19,'#fff9ed',.075,.54)}))}
function baked(g,t,x,y){for(let i=0;i<4;i++){let p=phase(t+.25*i),x0=x+i*52;let v=g.createLinearGradient(0,y-143,0,y);v.addColorStop(0,'#fff7d700');v.addColorStop(.55,'#fff9e6cc');v.addColorStop(1,'#ffefdd00');stroke(g,v,4.2,.47*bell(p),()=>{g.moveTo(x0,y);g.bezierCurveTo(x0+33*si(p),y-59,x0-45*si(p+.2),y-74,x0-32*si(p),y-160)})}}
item('T17','吐司表面升起细细热气，黄油边缘沿抹刀方向拉出一条半透明亮痕。草莓籽轻轻泛光，烤箱温度表指针缓转。','烤面包机侧面的压杆下滑，吐司沉入镀铬槽。槽内橙光亮起，厚吐司带着几粒碎屑蹦出来，最后轻落复位。','焦糖色松软吐司、融化的黄油亮面、珊瑚粉烤漆和镀铬拉杆，蒸汽轻薄。',
 (g,t,s)=>{baked(g,t,498,967);let k=lift(t);turn(g,s,765,1160,29,1.37*k);oval(g,532-54*k,996,35+k*79,5+k*7,'#fff6b1',k*.55,.048);skim(g,t,[567,977,531,1012,483,1008,386,978],'#ffeca3',13);sparkle(g,t,[[558,964,18,.32],[299,885,13,.26],[286,907,12,.62],[754,1160,14,.49]]);rims(g,t,'#ffe4b1')},
 frame(17,(g,t,s,on)=>{if(!on){gliss(g,t,s,88,160,850,125,white);let k=lift(t);halo(g,989,420+228*k,54,rose,k)}baked(g,t,662,156);dots(g,t,[[604,1695],[635,1695],[669,1695],[699,1695],[733,1695],[761,1695],[795,1695]],gold)}));
item('T18','让一圈细小粉蕊从手捧山茶的花心舒展开，花粉顺着小羊鼻尖旁的空隙上浮。两侧花瓣缓慢翻转落下。','彩蝶以身体为轴对称扇动双翼，在温室拱顶轻轻绕飞。枝叶随风起伏，边角山茶花依次映亮。','半透明蓝紫蝶翼、金色翅脉、清润叶片与粉色山茶，日光从温室上方投下。',
 (g,t)=>{let k=lift(t);halo(g,524,800,58,gold,.58*k);for(let j=0;j<10;j++){let a=j*.1,u=phase(t+j*.107);let x=523+co(a)*(8+k*13),y=800+si(a)*(4+k*8);line(g,523,800,x,y,'#ffeb82',2,k*.77);oval(g,x,y,2.5,2.5,white,k);oval(g,522+29*si(j*.18+u*.43),793-91*u,2+j%3,2+j%3,white,.87*bell(u))}for(let j=0;j<6;j++){let u=phase(t+j*.224);let x=(j%2?828:106)+38*si(u+j*.13),y=345+543*u;petal(g,x,y,12+j*.88,5*u+j,bell(u)*.82)}for(let f of [-1,1])for(let j=0;j<3;j++)glint(g,478+f*(264+75*j),1152-23*j,22,rose,bump(t,.13+.134*j,.158))},
 frame(18,(g,t,s,on)=>{if(!on){gliss(g,t,s,213,20,622,267,'#c4abff');gliss(g,1-t,s,213,20,622,267,white)}sparkle(g,t,[[121,206,20,.1],[242,162,20,.22],[810,166,20,.62],[947,210,19,.74],[67,820,19,.38],[982,906,20,.93]],rose);glint(g,399,1697,25,gold,lift(2*t))}));
item('T19','从书脊上的小台阶起步，一道暖光卷过翻起的书页；纸鸟下方的星星随之亮起，一串细小星屑沿弧线升到鸟翼边缘。','立体纸城堡随书页合拢下沉，再逐层撑起。两边的烫金星灯、右侧书签和下方的小书口先后映亮。','厚象牙色卡纸、暖金压印、藏蓝皮革和折纸的细小反光，光源来自书心。',
 (g,t)=>{let k=lift(t);for(let j=0;j<5;j++){let y=1032-14*j;line(g,384+j*2,y,431-j*2,y-1,'#fff5bc',6,bump(t,.036*j,.15))}skim(g,(t-.065)/.66,[410,987,425,854,229,840,399,760],gold,16);glint(g,416,826,55,gold,bump(t,.54,.215));glint(g,384,738,44,ice,bump(t,.72,.193));for(let i=0;i<6;i++){let u=phase(t+i*.14);star(g,381+43*si(u+i*.06),898-191*u,4+7*lift(i*.21),gold,bell(u))}skim(g,t,[409,983,525,849,710,1019,792,827],white,13);halo(g,411,975,132,gold,.56*k)},
 frame(19,(g,t,s,on)=>{if(!on)gliss(g,t,s,135,14,752,294,white);sparkle(g,t,[[90,162,18,.17],[196,143,18,.28],[800,142,18,.68],[934,174,18,.83],[977,434,23,.58],[525,1691,22,.48]]);for(let f of [-1,1])skim(g,phase(t+.13),[524,285,524+f*143,241,524+f*244,231,524+f*418,258],gold,8)}));
item('T20','金库底部的黄铜齿轮成对反转，刻度上扫过一道细金光。主角捧着的元宝从内侧泛起金色反射，金币沿堆叠边缘逐层亮起。','金库左右门栓从两侧依次缩进，拱门指示灯变色，三只金元宝一起向上弹起，轻弹落座后门栓缓慢复位。','黄铜与琥珀色钢件做出拉丝高光，足金元宝带有乳白反射和细小金砂。',
 (g,t,s)=>{let q=ease(t/.42)-ease((t-.7)/.29);for(let f of [-1,1])for(let [i,[x,y,r]]of [[388,1120,43],[308,1104,30],[241,1132,38]].entries())turn(g,s,478+f*x,y,r,f*(i%2?-1:1)*1.91*q);sweep(g,478,1256,174,-.405+.29*q,.045,gold,4.8);glint(g,510,842,79,gold,bump(t,.54,.26));skim(g,(t-.376)/.47,[427,822,464,875,563,859,589,813],white,10);for(let i=0;i<4;i++)glint(g,615+17*i,958+23*i,21,gold,bump(t,.354+.092*i,.153))},
 frame(20,(g,t,s,on)=>{if(!on)gliss(g,t,s,238,31,600,215,white);for(let d of [-1,1]){for(let i=0;i<4;i++)glint(g,526+d*475,426+122*i,22,gold,bump(t,.19+.065*i,.1));star(g,524+d*(192+34*lift(t)),146-43*lift(t),26,gold,bump(t,.56,.23))}for(let x of [425,627])turn(g,s,x,1693,31,(x>500?1:-1)*t*tau)}));

})();
;
/* 在 AI.js 之后注册。沿用原主画的动作，仅更新换过物件的透明挂件。 */
(function(){
'use strict';
const M=window.WXMoves,T=2*Math.PI,edges={
  "B02": "上沿三条彩带向外轻弹，在卷纸拐弯处转动，零散金箔顺左边旋落。",
  "B07": "糖纸随拉糖的节奏左右扭动，右侧细小糖珠顺着琥珀弧线依次弹起。",
  "B08": "大印落下时，右上梅花印迹短促地舒开，右边缘依次弹出数片朱红花瓣。",
  "D01": "针织片以垂线处为轴摆动，棒针跟着轻点，左侧针脚沿毛线自下而上移动。",
  "D03": "隔热手套绕挂环轻晃，左边上浮的几缕热气逐渐变细，面包屑轻轻飞落。",
  "D04": "针毡雪花左右回转，细碎的白雪和绒粒沿侧边先后降落。",
  "E06": "八芒珐琅星轻旋，宝石掠过一线高光，星屑沿右边缘依次落向瓶身。",
  "E07": "如意云沿着炉烟轻轻舒展，几枚珍珠沿烟丝向左上缓升。",
  "F02": "松果随枝梢上下轻摆，覆在红果上的细雪松动后缓缓散落。",
  "F04": "半月饺在上升的热气里轻轻抬起，褶面温润，几缕蒸汽越升越淡。",
  "F07": "桃枝随竹风铃的节奏微摆，浅粉花瓣从左上角翻面飘入庭院。",
  "G04": "门楣雕花金光由内向外舒开，宝石亮起，反光沿门缝向下掠过。",
  "G05": "卷叶顺着砂粒流向轻颤，金砂沿左沿分两层缓慢落下，在金属边缘泛起点点反光。",
  "G07": "三角尺和铅笔沿网格挪动一小格，反光顺着斜边划向右下方，窗灯逐层呼应。",
  "G08": "金色葡萄轻轻垂摆，数颗透明果汁泡掠过叶尖，在右边缘绽成细小的圆环。",
  "H04": "游戏星币以弹簧连接点为轴小幅弹转，右侧小星币依次跃起，再落回机柜边缘。",
  "H06": "微缩雪屋随浮雪轻轻升降，窗格由暗转暖，几片雪花分开飘向下方的玻璃弧面。",
  "I06": "胶片随着爆米花的落点轻弹，几朵奶油玉米花从右边缘成弧翻起，再缓缓散落。"
},L=new Set(['B02','D01','D03','E07','F02','F07','G05']);
const sin=x=>Math.sin(T*x),cos=x=>Math.cos(T*x),phase=x=>x-Math.floor(x),env=x=>Math.sin(x*Math.PI),gold='#ffe4a5',ice='#d8f6ff';
function dot(g,x,y,r,c){g.beginPath();g.arc(x,y,r,0,T);g.fillStyle=c;g.fill()}
function bar(g,x,y,X,Y,w,c){g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.lineWidth=w;g.lineCap='round';g.strokeStyle=c;g.stroke()}
function local(g,x,y,r,a,fn){g.save();g.translate(x,y);g.rotate(r);g.globalAlpha*=Math.min(1,Math.max(0,a));fn();g.restore()}
function mote(g,x,y,r,c,a,w=1){if(a<.01)return;local(g,x,y,0,a,()=>{let z=g.createRadialGradient(0,0,0,0,0,r);z.addColorStop(0,c);z.addColorStop(.5,c+'68');z.addColorStop(1,c+'00');g.scale(1,w);dot(g,0,0,r,z)})}
function glint(g,x,y,r,c,a,ang=0){mote(g,x,y,r*2.2,c,a*.65);local(g,x,y,ang,a,()=>{for(let i=0;i<4;i++){g.rotate(T/4);g.beginPath();g.moveTo(-r*.2,0);g.lineTo(0,-r);g.lineTo(r*.2,0);g.fillStyle=c;g.fill()}dot(g,0,0,r*.23,'#ffffff')})}
function leaf(g,x,y,r,c,a,ang,w=1){local(g,x,y,ang,a,()=>{g.scale(w,1);g.beginPath();g.moveTo(0,r);g.bezierCurveTo(-r*1.09,-r*.06,-r*.61,-r*1.5,0,-r*.7);g.bezierCurveTo(r*.8,-r*1.39,r*.93,-r*.12,0,r);g.fillStyle=c;g.fill();bar(g,-r*.25,-r*.53,-r*.1,r*.33,r*.1,'#ffe9d0')})}
function cubic(v,p){const a=1-p;return[0,1].map(i=>v[i]*a*a*a+3*v[i+2]*a*a*p+3*v[i+4]*a*p*p+v[i+6]*p*p*p)}
function run(t,n,fn){for(let i=0;i<n;i++){const u=phase(t+i/n);fn(u,env(u),i)}}
function snow(g,x,y,r,q){for(let i=0;i<6;i++){const a=T*(q+i/6);bar(g,x,y,x+r*Math.cos(a),y+r*Math.sin(a),2.2,'#d7edff')}}
function top(g,s,t,id){const a=sin(t),b=cos(t),h=.5-.5*b,c=sin(t*2);let l=278,x=L.has(id)?162:888,y=139,dx=0,dy=0,r=0,u=1,v=1;
 switch(id){
 case 'B02':r=.103*a;dy=7*a-3*c;u=1+.079*a;v=1+.044*c;break;
 case 'B07':r=.18*a;dy=6*c;dx=-6*a;break;
 case 'B08':u=v=1+.09*(h**5)-.025*h;r=.061*a;dy=7*h;break;
 case 'D01':x=88;y=278;r=.083*a+.016*(b-1);v=1+.032*c;break;
 case 'D03':x=132;y=229;r=.147*a;dy=-3*c;break;
 case 'D04':r=.38*a;dy=6*sin(t+.13);break;
 case 'E06':r=.38*a;dy=3*c;break;
 case 'E07':dy=-10*a;dx=6*b;u=1-.057*a;v=1+.037*a;break;
 case 'F02':x=232;y=80;r=.1*a;dy=4*c;break;
 case 'F04':dy=8*a;r=-.098*a;dx=4*c;break;
 case 'F07':x=65;y=190;r=.082*a;dy=3*b;break;
 case 'G04':u=1+.031*h+.009*a;v=1+.016*h;break;
 case 'G05':x=88;y=216;r=.065*a;dy=4*c;break;
 case 'G07':dx=10*a;dy=5.2*a;break;
 case 'G08':x=907;y=58;r=.107*a;dy=4*c;break;
 case 'H04':l=282;x=955;y=l;r=.111*a;v=1+.047*c;break;
 case 'H06':dy=-7*a;dx=3*c;break;
 case 'I06':r=.104*a;v=1+.066*c;dy=7*absSin(t)-7*h;break
 }
 g.drawImage(s,0,l,1053,1746-l,0,l,1053,1746-l);
 g.save();g.translate(x+dx,y+dy);g.rotate(r);g.scale(u,v);g.translate(-x,-y);g.drawImage(s,0,0,1053,l,0,0,1053,l);
 if(id==='E06')glint(g,868+19*a,128,12,gold,h,.08);
 if(id==='G04')glint(g,883,144,20,'#fff3ac',h,.35);
 if(id==='H06'){for(let [x,y] of [[860,153],[914,153],[890,107]])mote(g,x,y,15,'#ffcb55',.23+.55*h,1.5)}
 if(id==='H04')glint(g,883+68*a,136-72*b,12,'#fffab5',.61-.35*b);
 if(id==='G07')glint(g,796+213*h,82+142*h,13,'#fffec4',Math.abs(a),.1);
 g.restore()
}
function absSin(t){return Math.abs(sin(t))}
function move(g,s,t,id){
 top(g,s,t,id);
 switch(id){
 case 'B02':run(t,5,(p,a,i)=>local(g,77+25*sin(p+i*.37),255+332*p,p*T+i,a,()=>{g.fillStyle=[gold,'#ff8052','#9bbde5'][i%3];g.fillRect(-7,-9,14,6+11*Math.abs(cos(p)))}));break;
 case 'B07':run(t,5,(p,a,i)=>{let x=983+16*sin(1.37*p+.15)+7*sin(p*3),y=892-683*p;local(g,x,y,0,a,()=>{dot(g,0,0,5+i%3,'#ffac48');dot(g,-1,-2,2,'#fff6d5')})});break;
 case 'B08':run(t,5,(p,a,i)=>leaf(g,980+23*sin(p*2+.4*i),946-p*682,13,i%2?'#ed5143':'#ffc27a',a,p*T+i,.3+.7*Math.abs(sin(p))));break;
 case 'D01':run(t,4,(p,a)=>{let u=1-p,k=u>.5?[77,719,67,826,6,1048,48,1100]:[88,278,83,414,86,559,77,719],v=u>.5?2*u-1:2*u;let [x,y]=cubic(k,v),[X,Y]=cubic(k,Math.min(1,v+.036));local(g,x,y,0,a,()=>bar(g,0,0,X-x,Y-y,5.1,'#ffe1ad'))});break;
 case 'D03':run(t,4,(p,a,i)=>{mote(g,77+22*sin(p+i*.27),658-p*418,14-8*p,'#fff1da',a*.66,1.92);local(g,58+19*sin(p*2+i),277+359*p,0,a,()=>dot(g,0,0,3.7,'#ffc380'))});break;
 case 'D04':case 'H06':run(t,8,(p,a,i)=>{let x=969+25*sin(2*p+.14*i),y=245+p*(id==='D04'?660:510);local(g,x,y,0,a,()=>{if(i%3===0)snow(g,0,0,10+3*a,p/2);else{dot(g,0,0,2.4+i%4,ice);mote(g,0,0,9,ice,.5)}})});break;
 case 'E06':run(t,4,(p,a,i)=>glint(g,964+22*sin(p+.38*i),212+p*257,10+3*a,gold,a,p));break;
 case 'E07':run(t,6,(p,a,i)=>{let x=76+22*sin(1.35*p+i*.13),y=931-696*p;local(g,x,y,0,a,()=>{mote(g,0,0,14,'#bb99ff',.53);dot(g,0,0,4+i%3,'#e1cfff');dot(g,-2,-2,1.8,'#ffffff')})});break;
 case 'F02':run(t,7,(p,a,i)=>local(g,70+30*sin(p+i*.32),214+411*p,0,a,()=>dot(g,0,0,2+i%4,'#fff9ea')));break;
 case 'F04':run(t,3,(p,a,i)=>{let x=974+19*sin(p+.17*i),y=692-445*p;mote(g,x,y,17-10*p,'#fff8dc',a*.57,2.2);local(g,x,y,0,a*.62,()=>{g.beginPath();g.moveTo(4,24);g.bezierCurveTo(15,4,-13,-1,-5,-28);g.lineWidth=2.4;g.strokeStyle='#ffeac9';g.stroke()})});break;
 case 'F07':run(t,4,(p,a,i)=>leaf(g,80+25*sin(1.74*p+i*.27),201+380*p,14,i%2?'#ffd8c3':'#ffada0',a,p*T+.44*i,.45+.55*Math.abs(cos(p))));break;
 case 'G04':run(t,2,(p,a)=>{let y=326+525*p;glint(g,976,y,10,gold,a);mote(g,976,y,9,gold,.62*a,5)});break;
 case 'G05':run(t,22,(p,a,i)=>{let x=82+(i%2?15:24)*sin(p+.19*i),y=201+542*p;local(g,x,y,0,a,()=>{bar(g,0,0,.3,i%2?2:8,i%2?2.4:3.7,'#ffe0a0');if(i%5===0)glint(g,0,0,8,gold,a)})});break;
 case 'G07':glint(g,978,367+319*phase(t),11,gold,env(phase(t)),.17);break;
 case 'G08':run(t,6,(p,a,i)=>local(g,973+17*sin(p*1.72+i*.37),775-548*p,0,a,()=>{let r=(5+i%5)*(1+.26*p);g.beginPath();g.arc(0,0,r,0,T);g.strokeStyle='#ffe7a9';g.lineWidth=2;g.stroke();dot(g,-.4*r,-.45*r,1.9,'#fffddf')}));break;
 case 'H04':run(t,3,(p,a,i)=>local(g,976+21*sin(2*p+i*.25),620-282*a+28*i,0,a,()=>{g.scale(.31+.69*Math.abs(cos(p)),1);dot(g,0,0,13,'#e8842f');dot(g,0,-1,10,'#ffce69');glint(g,0,-2,9,'#fff8cc',.98,p)}));break;
 case 'I06':run(t,4,(p,a,i)=>{let x=968+(i%2?1:-1)*24*a,y=715+38*i-362*a;local(g,x,y,p*T,a,()=>{for(let n=0;n<5;n++){dot(g,7*cos(n/5),7*sin(n/5),8,'#ffd69b');dot(g,6*cos(n/5),6*sin(n/5)-2,5,'#fff3db')}dot(g,0,0,4,'#df9137')})});break
 }
}
for(const id of Object.keys(edges)){
 const m=M[id];if(!m)continue;
 m.edge=edges[id];
 m.mark=function(g,t,src){if(src.width!==1053||src.height!==1746)throw Error(id+' 挂件尺寸不符');g.save();move(g,src,phase(t),id);g.setTransform(1,0,0,1,0,0);for(let box of [[126,322,801,396],[144,1326,765,324],[359,1206,335,331]])g.clearRect(...box);g.restore()}
}
})();
;
/* JR 局部挂件联动，主画接续 JR.js 原动作。 */
(function(){
'use strict';
const M=window.WXMoves,PI=Math.PI,T=PI*2,si=x=>Math.sin(x*T),co=x=>Math.cos(x*T),frac=x=>x-Math.floor(x),fade=x=>Math.sin(x*PI),honey='#ffce6e',pale='#fff6cb',coral='#fc8663',aqua='#aff4f7',pink='#ffb6c5';
function pose(g,x,y,a,f,s=1,sy=s){g.save();g.translate(x,y);g.rotate(a);g.scale(s,sy);f();g.restore()}
function dot(g,x,y,r,c,o=1,h=r){g.save();g.globalAlpha*=o;g.beginPath();g.ellipse(x,y,r,h,0,0,T);g.fillStyle=c;g.fill();g.restore()}
function pix(g,x,y,r,c,o=1,w=1,h=1){g.save();g.globalAlpha*=o;g.fillStyle=c;g.fillRect(Math.round(x/r)*r,Math.round(y/r)*r,r*w,r*h);g.restore()}
function piece(g,s,y0,y1,x=0,y=0,rot=0,dx=0,dy=0,z=1,sy=z){
 pose(g,x+dx,y+dy,rot,()=>g.drawImage(s,0,y0,s.width,y1-y0,-x,y0-y,s.width,y1-y0),z,sy)
}
function trace(g,u,x,y,r,c,kind){
 const k=Math.pow(Math.max(0,fade(u)),.55);
 if(kind==='pix'){pix(g,x,y,5,c,k,2,1);pix(g,x+4,y+5,4,pale,k);return}
 if(kind==='pearl'){dot(g,x,y,r,c,.27*k);dot(g,x,y,2,pale,k);return}
 if(kind==='rain'){dot(g,x,y,r*.82,c,.66*k,r*1.45);dot(g,x-r*.29,y-r*.38,r*.27,'#fff',k);return}
 if(kind==='grain'){dot(g,x,y,r,c,.84*k,r*(.17+.85*Math.abs(si(u*1.5))));dot(g,x+1,y-1,r*.42,pale,k);return}
 pose(g,x,y,6.3*u+.4*si(2*u),()=>{
   g.globalAlpha*=k;g.fillStyle=c;g.beginPath();g.moveTo(-r,0);g.bezierCurveTo(-r*.5,-r*.66,r*.99,-r,r,0);g.quadraticCurveTo(r*.87,r,-r,0);g.fill();
   g.strokeStyle='#fff7ddba';g.lineWidth=1.12;g.beginPath();g.moveTo(-r*.9,0);g.lineTo(.52*r,-.16*r);g.stroke()
 },1,.35+.62*Math.abs(co(u*2)))
}
function drift(g,t,n,route,r,colors,kind){
 for(let i=0;i<n;i++){const u=frac(t+i/n),[x,y]=route(u,i);trace(g,u,x,y,r*(.7+.31*co(i*.4)),colors[i%colors.length],kind)}
}
function side(g,t,n,L,reverse,r,colors,kind,span=549){
 drift(g,t,n,(u,i)=>[(L?84:970)+22*si(u*1.3+i*.39),194+span*(reverse?1-u:u)],r,colors,kind)
}
function life(g,t,x,y,colors,rad=11){
 for(let i=0;i<4;i++){
  let u=frac(t+i*.25),o=fade(u),a=si(i*.25),x1=x+a*(23+42*u),y1=y-53*u+co(i*.25)*39;
  dot(g,x1,y1,rad*o,colors[i%colors.length],o*.39);dot(g,x1,y1,rad*.43*o,pale,o)
 }
}
function ripple(g,t,x,y,w,c){
 for(let j=0;j<2;j++){const u=frac(t+j*.5);g.save();g.globalAlpha=fade(u)*.85;g.strokeStyle=c;g.lineWidth=3-1.5*u;
 g.beginPath();g.ellipse(x,y,w*(.23+u*.75),7+13*u,0,.1,PI*.98);g.stroke();g.restore()}
}
function wave(g,t,x,y,w,colors){
 for(let j=0;j<9;j++){
  let u=frac(t+j/9);pix(g,x+w*si(j*.618)+18*si(t+j/9),y+(j%4)*6,4,colors[j%colors.length],fade(u),1+Math.round(10*fade(u)))
 }
}
function change(id,edge,run){
 const m=M[id];if(!m)return;m.edge=edge;
 if(!run)return;
 m.mark=(g,t,s)=>{
  g.save();try{
   g.beginPath();g.rect(0,0,1053,1746);g.rect(126,322,801,396);
   g.moveTo(359,1206);g.lineTo(694,1206);g.lineTo(694,1326);g.lineTo(909,1326);g.lineTo(909,1650);g.lineTo(144,1650);g.lineTo(144,1326);g.lineTo(359,1326);g.closePath();g.clip('evenodd');
   g.imageSmoothingEnabled=id[0]!=='R';
   g.lineWidth=2;g.lineCap='round';g.lineJoin='round';run(g,frac(t),s)
  }finally{g.restore()}
 }
}
const flank=(g,s,t,a,b,dx=0,dy=0)=>{piece(g,s,0,301,a,b,.083*si(t),dx,dy);piece(g,s,301,1352);piece(g,s,1352,s.height,0,0,0,4*si(t+.22),2*co(t))};
change('J02','画外新柳从右上枝根轻摆，露珠离开叶尖，浅绿叶片沿右边缘飘下，底部疏叶随风错开。',(g,t,s)=>{
 flank(g,s,t,965,49);side(g,t+.26,4,false,false,15,['#b1c375','#dfe99b','#80ac88'],'leaf');
 drift(g,t,3,u=>[935+20*u,190+300*u*u],7,[aqua,pale],'rain');
});
change('J04','檐角静止，铜风铃在飞檐下左右摇曳，细雨依次滴落，底边有小圈水波和一片顺水而去的莲瓣。',(g,t,s)=>{
 // 铃与檐口分区，保留横梁和右边檐下雨珠。
 const x=799,y=139;
 g.save();g.beginPath();g.rect(0,0,s.width,s.height);g.rect(731,y,118,123);g.clip('evenodd');g.drawImage(s,0,0);g.restore();
 pose(g,x,y,.16*si(t),()=>g.drawImage(s,731,y,118,123,731-x,0,118,123));
 drift(g,t,5,u=>[963+13*si(u),181+512*u*u],6,[aqua,'#d1ebfa'],'rain');
 ripple(g,t,135,1680,101,'#ffdfa9');drift(g,t,2,u=>[47+164*u,1689+11*si(u)],14,[coral,pink],'petal')
});
change('M02','朱红鼓绸跟着两记鼓点先扬后落，绸边的金钉闪过暖光，金色声纹向外扩散，底角丝线接住余拍。',(g,t,s)=>{
 const q=Math.pow(Math.max(0,si(t*2)),2)*(1+.28*co(t));
 piece(g,s,0,302,806,165,.105*si(t*2),5*si(t),-11*q,1+.032*q,1-.07*q);
 piece(g,s,302,1350);piece(g,s,1350,s.height,0,0,0,4*si(t),6*co(2*t));
 side(g,t,8,false,false,6,[pale,honey],'grain');life(g,2*t,873,167,[pale,'#ffa343'],13);
 for(let j=0;j<2;j++){const u=frac(2*t+.5*j);g.save();g.strokeStyle=pale;g.lineWidth=4-2*u;g.globalAlpha=.83*fade(u);g.beginPath();g.ellipse(903,128,45+70*u,46+72*u,0,-.82,1.08);g.stroke();g.restore()}
});
change('M07','散开的红、蓝、金三根细翎随上升气流错开转向，金色笔锋顺着右侧弧线回到羽梗，余彩在下缘掠过。',(g,t,s)=>{
 piece(g,s,0,242,901,218,.15*si(t),3*si(t),-4*co(t));piece(g,s,242,1360);piece(g,s,1360,s.height,0,0,0,6*si(t),2*si(t*2));
 drift(g,t,9,u=>[976+18*si(u)-64*u*u,620-411*u],6,[honey,pale,'#78eee4'],'grain');
 drift(g,t+.24,4,u=>[905+54*co(u),216-157*u],13,[coral,pale,aqua],'leaf')
});
change('N01','红色封蜡的信封随飞行尾流缓缓倾斜，乳白色虚线掠过信角，星点沿右侧上扬，下边缘的心形航线随之亮起。',(g,t,s)=>{
 flank(g,s,t,828,144,12*si(t),-14*si(t+.27));
 drift(g,t,10,u=>[968-11*si(1.6*u)-98*u**6,726-537*u],5,[pale,'#ffddd2'],'pearl');
 drift(g,t,7,u=>[61+275*u,1683+19*si(u*2)],6,[pale,'#ffc0ac'],'pearl');life(g,t+.3,831,143,[pale,coral],8)
});
change('N02','画内喷泉沿右上方溅出三道水花，弧梢依次扬起小水滴，泡沫沿右边落下，底部泛起一道短浪。',(g,t,s)=>{
 piece(g,s,0,267,969,249,.053*si(t),0,-3*co(t),1+.035*si(t),1+.071*si(t-.15));
 piece(g,s,267,1320);piece(g,s,1320,s.height,0,0,0,6*si(t),4*co(t));
 drift(g,t,7,(u,i)=>[963-(167+9*i)*u,207-149*fade(u)+6*i],9,[aqua,pale,'#acdaff'],'rain');
 side(g,t,7,false,false,9,[aqua,'#f4ffff'],'rain');ripple(g,t,208,1684,118,aqua)
});
change('N04','带一线暖金的白羽在暮色里缓缓翻面，羽梢擦过几颗亮着的尘粒，右边缘飘下细白羽绒，封缄信笺在底边轻晃。',(g,t,s)=>{
 piece(g,s,0,309,861,136,.25*si(t),10*si(t-.13),11*co(t),.92+.08*co(t),1);
 piece(g,s,309,1350);piece(g,s,1350,s.height,161,1691,.006*si(t),2*si(t),0);
 side(g,t,4,false,false,14,['#fff4d8','#fcf3f9'],'leaf');life(g,t,825,226,[pale,pink],7)
});
change('O01','朱砂与石绿披帛托起宝相花，花瓣顺左缘飘下，金蕊渐亮，边角丝带轻轻回荡。',(g,t,s)=>{flank(g,s,t,184,120,4*si(t),7*co(t));side(g,t,5,true,false,16,[pale,coral,pink],'leaf');life(g,t,183,117,[honey,pale])});
change('O02','鹿角形青枝轻轻点头，九色珠映出微光，细叶沿右缘旋落，花心依次泛金。',(g,t,s)=>{piece(g,s,0,325,780,240,.07*si(t));piece(g,s,325,s.height);side(g,t,5,false,false,12,[honey,pale,aqua],'leaf');life(g,t,879,86,[pale,honey])});
change('P04','如意玉云头绕穗线微微摇摆，金珠沿左缘向上亮起，红绳与玉珠相映。',(g,t,s)=>{piece(g,s,0,258,137,258,.1*si(t));piece(g,s,258,s.height);drift(g,t,8,u=>[106+22*Math.cos(6*u),823-577*u],5,[pale,honey],'pearl');life(g,t,134,138,[pale,honey],7)});
change('P08','蓝紫螺钿鱼尾顺水线轻摆，珍珠光从尾根滑向两瓣尾尖。',(g,t,s)=>{piece(g,s,0,272,956,271,.12*si(t));piece(g,s,272,s.height);drift(g,t,7,(u,i)=>[952-u*(i%2?140:40),223-167*u],6,[pale,aqua,pink],'pearl')});
change('R04','右上花枝逐格轻颤，落花飘向河面，右侧莲灯随水浮动，阶梯倒影在下沿闪动。',(g,t,s)=>{piece(g,s,0,232,1008,46,.04*si(t));piece(g,s,232,1029);piece(g,s,1029,1190,0,0,0,0,3*Math.round(2*co(t)));piece(g,s,1190,s.height);side(g,t,6,false,false,6,[pink,coral],'pix',756);wave(g,t,910,1127,85,[pink,pale,coral]);wave(g,t,867,1682,68,[pink,pale,coral])});
change('R07','一盏远处天灯在右上方逐格起伏，余烬向上飞，水边花影逐格泛光。',(g,t,s)=>{piece(g,s,0,201,0,0,0,4*Math.round(2*si(t)),4*Math.round(3*co(t)));piece(g,s,201,s.height);side(g,t,8,false,true,7,[pale,honey],'pix',537);wave(g,t,867,1677,65,[pink,pale,coral])});
if(M.L04)M.L04.action=M.L04.action.replace('青瓷盏','白瓷盏');
})();
;
(function(){
'use strict';
const M=window.WXMoves;
const turn=2*Math.PI,frac=t=>t-Math.floor(t),sin=t=>Math.sin(turn*t),up=t=>.5-.5*Math.cos(turn*t);
const red=['#9b0717','#ef2824','#ff713b','#e1221e','#930821','#f2531a'],gold=['#854115','#ffd278','#fff7bf','#ecae49','#b8641b','#ffe988'],pearl=['#fdfbee','#fff6bf','#ffc151','#eb6714','#942309','#ffb02f'];
function grad(g,x,y,x1,y1,a){const c=g.createLinearGradient(x,y,x1,y1);a.forEach((v,i)=>c.addColorStop(i/(a.length-1),v));return c}
function rad(g,x,y,r,a){const c=g.createRadialGradient(x,y,0,x,y,r);a.forEach((v,i)=>c.addColorStop(i/(a.length-1),v));return c}
function near(g,x,y,theta,k,fn){g.save();g.translate(x,y);if(theta)g.rotate(theta);g.scale(k,k);fn();g.restore()}
function ball(g,x,y,r,c,line,w=1,h=r){g.beginPath();g.ellipse(x,y,r,h,0,0,turn);if(c){g.fillStyle=c;g.fill()}if(line){g.lineWidth=w;g.strokeStyle=line;g.stroke()}}
function path(g,p,c,edge,w=1){const k=new Path2D(p);if(c){g.fillStyle=c;g.fill(k)}if(edge){g.lineCap=g.lineJoin='round';g.strokeStyle=edge;g.lineWidth=w;g.stroke(k)}}
function glimmer(g,x,y,r,k=1){if(r<=.1||k<=.002)return;g.save();g.globalAlpha*=k;ball(g,x,y,r*2.3,rad(g,x,y,r*2.3,['#fffac598','#ffc84400']));near(g,x,y,0,r,()=>path(g,'M0 -1Q.09 -.09 .84 0Q.08 .08 0 1Q-.09 .1 -.84 0Q-.08 -.08 0 -1Z','#fff9dd'));g.restore()}
function gild(g,p,w,x,y,X,Y,c=gold){path(g,p,null,'#782b14',w+3);path(g,p,null,grad(g,x,y,X,Y,c),w)}
function sheen(g,x,y,r,colors=pearl){ball(g,x,y,r,rad(g,x-r*.33,y-r*.39,r*1.33,colors),'#8c3213',.035*r);near(g,x-r*.32,y-r*.52,-.53,1,()=>ball(g,0,0,r*.21,'#fffef3be',null,0,r*.09))}
function glint(g,x,y,w,h,k,shade='#ffcf53'){if(k<.001)return;g.save();g.globalAlpha*=k;g.translate(x,y);g.scale(w,h);ball(g,0,0,1,rad(g,0,0,1,[shade,shade+'80',shade+'00']));g.restore()}
function clearRules(g){for(const p of [[126,322,801,396],[359,1206,335,331],[144,1326,765,324]])g.clearRect(...p)}
function shinePath(g,p,c,w=1.3){path(g,p,null,c,w)}


function pearlHead(g,t=0){
 const k=up(t),w=sin(t),e=sin(2*t),l=up(2*t);
 function cloud(x,y,s,angle){
   near(g,x,y,angle,s,()=>{
     const cp='M-106 13Q-63 13 -53 -11Q-43 -31 -16 -24C-1 -82 62 -45 63 -13Q101 -28 117 13Q144 29 179 15Q155 44 106 39H-60Q-97 37 -106 13Z';
     path(g,cp,grad(g,0,-51,0,41,['#fff9c6','#ffe7ae','#f6bb73','#da854a']),'#ffdc8b',2);
     path(g,'M-82 20Q-51 19 -40 1C-34 -13 -11 -6 -12 7Q-18 21 -28 11M-4 -12C18 -48 55 -21 42 0Q31 13 23 1M56 7Q77 -11 93 8Q108 23 145 25',null,'#fffacd',3.6);
   })
 }
 function lamp(x,y,a,s){
   near(g,x,y,a,s,()=>{
    gild(g,'M0 -145Q-3 -60 0 -48',3,0,-110,0,-52);
    path(g,'M-6 41Q-9 104 -23 122Q0 137 19 122L7 39Z',grad(g,-17,119,13,125,red),'#ffab49',2);
    for(let j=-2;j<=2;j++)path(g,'M'+[j*3,42]+'Q'+[j*1.9,91,j*7,120],null,'#ffc768',1.75);
    for(const q of [-1,1])path(g,'M-24 '+(44*q-7)+'H24Q29 '+(44*q)+' 24 '+(44*q+7)+'H-24Z',grad(g,-24,0,25,0,gold),'#7d1d09',2);
    ball(g,0,0,49,rad(g,-8,-3,57,['#fffca6','#ff9a22','#f52708','#7d0820']),'#f8b550',2,41);
    for(let q of [-1,1])for(let i=0;i<2;i++)path(g,'M'+[q*(5+10*i),-39]+'Q'+[q*(21+39*i),0,q*(5+10*i),39],null,'#ffce6c',2.15);
    sheen(g,0,59,8);glimmer(g,-16,-20,8,.72)
   })
 }
 // 画内金珠照亮龙灯，画外是一颗飞焰龙珠，两侧的长绸随风舒卷。
 near(g,0,0,0,1,()=>{
   cloud(788,130+3*l,.94,-.11);
   const scarf='M108 151C177 62 212 222 391 124C593 -20 756 242 982 81Q988 109 955 121L1010 138C806 295 602 65 425 163C274 255 184 105 144 198Z';
   path(g,scarf,grad(g,183,93,872,238,['#bc1118','#ff692e','#f0251a','#ac0f21','#e4231a','#ff762d','#e6150c']),'#ffcf6c',4);
   path(g,'M111 153C176 81 232 221 396 130C606 -2 756 248 970 101M414 160C623 39 759 284 971 154',null,'#ffe395',3.8);
   path(g,'M412 162C619 30 786 271 965 133C788 306 612 26 436 177Z','#9e1420');
   path(g,'M391 106C578 -53 755 227 940 76',null,'#ffca56',3.4);
   lamp(978+4*w,344+6*e,-.062*sin(t),.89);
   cloud(903,220+5*e,.76,.065);
   cloud(121,163+5*w,.9,-.11);
   cloud(593,181-6*e,.66,-.05);
   for(let [x,y,n] of [[138,52,10],[213,89,18],[717,148,10],[543,54,17],[633,214,14],[838,192,9],[1003,94,11]]){
    glimmer(g,x,y,n,.52+.47*up(t+y*.05))
   }
 });
 near(g,342+53*k,160-14*w,.04+.12*e,1,()=>{
   for(const p of [
    'M-93 -2C-111 -34 -53 -94 -70 -122Q-29 -105 -37 -63C-1 -162 91 -112 112 -122Q98 -95 61 -74Q130 -96 174 -69Q125 -65 94 -24L54 27L-52 52Z',
    'M26 72C117 85 142 13 200 29C173 11 156 11 129 21Q147 -9 200 -22Q145 -50 85 -1Z']){
    path(g,p,grad(g,-63,27,118,-104,['#fff7b5','#ffbb12','#ec4406','#ff8926','#ffd365']),'#ffbe45',3.5)
   }
   ball(g,0,6,99,grad(g,-25,-91,53,81,gold),'#ffeba7',3.5);
   ball(g,0,5,91,rad(g,-24,-22,131,['#fffecc','#ffee76','#ffbd25','#f5820a','#cc3710','#771223']),'#a8500b',2);
   ball(g,-8,-4,76,rad(g,-27,-33,106,['#fff9c777','#fff1a59a','#ffaf2c33','#ce6c0b51']),'#fff0a1aa',1.5);
   for(let i=0;i<3;i++)near(g,0,5,i*turn/3+.08*w,1,()=>{
     const sweep='M-68 19C-79 -19 -53 -60 -17 -68Q-48 -49 -35 -21C-30 -13 -22 -13 -18 -22Q-16 -8 -24 -4C-43 9 -63 -19 -48 -39Q-63 -31 -68 19Z';
     path(g,sweep,grad(g,-41,-68,-32,13,['#fff9d4','#ffd76a','#fd9515','#fff3ab']),'#ffefb8',1.4);
     path(g,'M-63 18Q-61 -2 -58 -6C-54 10 -21 12 -16 -8',null,'#ffe2af',2.1)
   });
   ball(g,0,4,17,rad(g,-6,-4,22,['#fff','#fff9d4','#ffe562','#ffbd42']),'#fff7b6',2);
   glimmer(g,-6,-3,8,.74);
   path(g,'M-79 31C-49 99 49 98 79 34Q54 97 4 94Q-58 93 -79 31Z','#fff8ae');
   ball(g,-28,-53,24,'#fffef789',null,0,9);glimmer(g,-51,-55,19+5*l);glimmer(g,70,50,11+7*k)
 })
}


function beam(g,t,pin=[66,705],press=false){
 const peak=up(t),u=.16+.84*peak,dx=pin[0]-66,dy=pin[1]-705;
 g.save();g.translate(dx,dy);if(press)g.globalAlpha*=peak;
 // 原稿里设备被人肩遮挡。用软椭圆尘光衔接已有的体积光，让片盘背后自然收暗。
 for(let i=0;i<16;i++){
  const v=i/15,z=Math.sin(Math.PI*v);
  glint(g,475+232*v,930-59*v+sin(t)*v*5,44+12*v,24+90*v,u*z*.139,'#ffe2a0')
 }
 for(let j=0;j<24;j++){
   const q=frac(t+j*.43),h=Math.sin(Math.PI*q)**2,x=460+202*q,y=930-52*q+(26+51*q)*sin(j*.279+.074*sin(t));
   glint(g,x,y,6,6,h*.32*u,'#ffd37e');ball(g,x,y,1+j%3,'rgba(255,254,212,'+(h*u*.85)+')')
 }
 glint(g,692,862,46,46,.66*u,'#ffe892');glimmer(g,692,862,13+9*u,u);
 g.restore()
}
function bookmark(g,t=0){
 const w=sin(t),z=up(t);
 near(g,958,1244,.016+.023*w,1,()=>{g.scale(.87,1);
  const c='M-25 -7L24 -6C20 64 31 152 26 230Q20 313 32 442L3 403L-22 440Q-32 316 -26 206Q-20 109 -25 -7Z';
  path(g,c,grad(g,-27,90,28,90,['#7d1226','#cc2542','#f74f68','#b91936','#621034']),'#b37138',2.2);
  path(g,c,grad(g,0,0,0,440,['#2a001963','#ffcc8c1a','#4714273b','#fff1d630','#570d2713','#ffbf860e']));
  path(g,'M-19 0C-10 145 -32 229 -17 421L3 393L24 422Q13 314 20 225C25 138 14 68 18 0',null,'#ffd48c',2.4);
  path(g,'M-9 369L2 349L13 369L2 388Z',grad(g,-6,355,10,375,gold),'#ffe49b',1.7);
  for(let i=0;i<3;i++)ball(g,1,334-10*i,1.9+i*.27,'#ffd997');
  for(let i=0;i<3;i++)path(g,'M-27 '+(-7+5*i)+'Q-5 '+(-6+5*i)+' 28 '+(-8+5*i),null,i===1?'#fff6b1':'#a86720',4);
  glimmer(g,2,367,9,.18+.7*z)
 })
}
function moveTag(g,t,s){
  g.save();
  g.beginPath();g.rect(909,1254,144,492);g.clip();
  g.translate(958,1254);g.rotate(.025*sin(t));
  g.drawImage(s,909,1254,144,492,-49,0,144,492);
  glimmer(g,0,358,9,.29+.7*up(t));g.restore()
}


M.S03.action='两边的灯笼逐一映亮，暖光掠过两顶醒狮帽的眼眶，沿红绸传到弧形鼓钉，鼓面弹起两拍短短金穗。';
M.S03.edge='上方一颗红金绣球轻盈地弹起两次，缎带随球体回旋，针脚和花钉掠过金光。下方铆钉跟着节奏明暗交替。';
M.S03.material='红绒狮帽、金线缎瓣、绿松石花钉和柔光纸灯，铜铆钉透出暖亮反光。';
M.S03.mark=(g,t,s)=>{
 t=frac(t);let z=up(2*t),k=up(t);
 g.save();g.drawImage(s,0,316,1053,1430,0,316,1053,1430);
 g.translate(802-53*k,129-21*z+13*k);g.rotate(.17*sin(t));g.drawImage(s,0,0,1053,316,-802,-129,1053,316);
 glimmer(g,-29,-38,17,z);g.restore();
 g.save();for(let i=0;i<6;i++)glimmer(g,105+i*28,1693-(i===2?9:3),12,up(2*t-i*.146));clearRules(g);g.restore()
};
const candyMain=M.T04.main;
M.T04.main=(g,t,s,H)=>{t=frac(t);candyMain(g,t,s,H);g.save();glimmer(g,401+20*up(t),805+9*sin(t),7,.68*up(t));g.restore()};
M.T04.action='绕着纸棒的糖丝微微一亮，糖锅上方的细丝贴着椭圆锅沿盘旋，顺着糖心柔柔牵到小羊的鼻尖。';
M.T06.action='放映机双盘绕各自的轴反向转动。沿已有的暖光缓缓亮起柔和的光雾，光尘向小羊鼻尖的金星飘去，光束靠近主角的一侧自然隐去。';
M.T06.main=(g,t,s)=>{
 t=frac(t);g.save();
 for(let [x,y,w,h,rate] of [[72,792,65,82,1],[54,952,51,62,-2]]){
   g.save();g.beginPath();g.ellipse(x,y,w,h,0,0,turn);g.clip();g.translate(x,y);g.scale(w,h);g.rotate(turn*rate*t);
   g.drawImage(s,x-w-2,y-h-2,2*w+4,2*h+4,-1-2/w,-1-2/h,2+4/w,2+4/h);g.restore()
 }
 beam(g,t);g.restore()
};
M.T08.edge='上沿的鎏金龙珠在火焰和红绸间划出小弧线，珠身缓转，右边灯笼随风轻摆。下方金弧与小羊手中的光球一起发亮。';
M.T08.material='温润的半透金珠、朱红灯纸、细金色折纹和有明暗起伏的软缎。';
M.T08.mark=(g,t,s)=>{
 t=frac(t);g.save();pearlHead(g,t);g.drawImage(s,0,1650,1053,96,0,1650,1053,96);
 glimmer(g,310,1689,16,.85*up(t));clearRules(g);g.restore()
};
M.T10.action='近处的火车烟囱冒出一缕蒸汽，顺着原画的白汽向右上方散开。细雪从车窗外掠过，车头灯亮起，暖色反光沿轨道滑动。';
M.T19.action='一道暖光从书缝里的小台阶亮起，卷过翻起的书页。纸鸟下方的金星泛光，星屑沿弧线升向鸟翼。';
M.T19.edge='城堡随着拱顶书页合拢缓缓下沉，再从折痕中撑起。烫金星灯依次亮起，右下方的窄缎书签从皮质包角垂落，随翻页轻摆。';
const bookMark=M.T19.mark;
M.T19.mark=(g,t,s,H)=>{
 t=frac(t);g.save();bookMark(g,t,s,H);
 g.clearRect(300,1650,468,96);
 g.clearRect(909,1254,144,492);g.drawImage(s,914,1233,85,21,914,1233,85,21);moveTag(g,t,s);clearRules(g);g.restore()
};

})();

;
(function(reg){
const tau=Math.PI*2, wave=t=>.5-.5*Math.cos(tau*t), roll=t=>Math.sin(tau*t);
function rad(g,x,y,r,tint,alpha,aspect=1,tilt=0){
 if(alpha<=0)return;g.save();g.translate(x,y);g.rotate(tilt);g.scale(1,aspect);
 let r1=g.createRadialGradient(0,0,0,0,0,r);r1.addColorStop(0,tint);r1.addColorStop(1,tint+'00');
 g.globalAlpha*=alpha;g.globalCompositeOperation='screen';g.fillStyle=r1;g.fillRect(-r,-r,2*r,2*r);g.restore()
}
function cross(g,x,y,r,w){
 if(w<=0)return;
 rad(g,x,y,r*1.9,'#ffe490',w*.53);g.save();g.translate(x,y);g.scale(w,w);g.rotate(.18);
 g.beginPath();g.moveTo(0,-r);for(let j=0;j<4;j++){g.quadraticCurveTo(0,0,r,0);g.rotate(Math.PI*.5)}g.closePath();
 g.fillStyle='#fff8da';g.fill();g.restore()
}
function tilt(g,t,src,x,y,w,v){
 g.save();g.translate(x,y-wave(t)*v);g.rotate(roll(t)*w);g.drawImage(src,-x,-y);g.restore()
}
reg.D02={
 material:'奶油色无帽圆领连体睡衣与羊毛毡小羊贴在同一片晨光里，格纹软被有松软绒边，右侧床头只有一只双铃闹钟。',
 action:'两位一直脸贴着脸闭眼熟睡。清晨的暖光从左侧窗棂顺着枕边缓缓擦过绒毛，经过枕边铺开的发丝，照亮小羊的卷毛，在被子上停一瞬，再渐渐暗下来。闹钟与金色提环保持静止，闹钟上方保持整片干净的酒红底。',
 edge:'左上角戴睡帽的月牙睡在软云上，随一口绵长的呼吸轻轻浮起、侧倾，再安静落回。旁边的小星星按远近缓慢变亮再变暗。',
 main(g,t,s){let a=wave(t);rad(g,36+121*a,272+156*a,357,'#ff9843',.22*a,.57,.36);rad(g,122+221*a,554+47*a,347,'#ffc571',.27*a,.47,-.18);rad(g,495,818,174,'#ffd298',.104*wave(t-.11),.71,.24);rad(g,215+357*a,1044,254,'#ffae5e',.173*a,.28,-.05)},
 mark(g,t,s){tilt(g,t,s,204,194,.052,8);rad(g,317,145,34,'#ffca6a',.52*wave(t));rad(g,340,104,27,'#ffef84',.6*wave(t-.16));rad(g,134,245,26,'#ffb54d',.39*wave(t+.09))}
};
if(reg.Q08)reg.Q08={
 material:'一座深红木钟摆在桌面中央，黄铜齿轮和发条钥匙有透亮的金属高光与细小的珐琅镶嵌。',
 action:'镜头固定，光点从人物手里的发条钥匙移到齿轮，经过中央铜摆，再落在小羊捧着的齿轮上。摆锤投下的暖光在桌面画出一段浅弧并缓缓折返。手指和捧着齿轮的前蹄始终贴合。',
 edge:'右上沿的短柄双耳发条钥匙从宝石轴处轻拧再回位，一线暖光依次掠过两侧金边，和桌面小齿轮的反光接力。',
 main(g,t,s){for(let [x,y,d]of [[294,889,0],[348,925,.16],[493,939,.36],[691,989,.58]])cross(g,x,y,16,wave(t-d+.5)**6);rad(g,495+34*roll(t),948,77,'#ffd05e',.34*wave(t-.03));rad(g,497+111*roll(t),1175-13*wave(2*t),174,'#ffd769',.18+.25*wave(2*t),.126);},
 mark(g,t,s){tilt(g,t,s,902,131,-.209,2);cross(g,847+9*roll(t),91+9*roll(t),14,wave(t+.13)**3);cross(g,936-6*roll(t),135-9*roll(t),14,wave(t-.25)**3)}
};
})(window.WXMoves);
;

;window.hbReady122.add("effects");
