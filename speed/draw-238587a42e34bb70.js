'use strict';
function wxLiningQS(g,id){
  const key=({70:'Q02',71:'Q03',72:'Q04',81:'S01',82:'S02',83:'S03',84:'S04',85:'S05',86:'S06'})[id]||String(id);
  if(!/^(Q0[234]|S0[1-6])$/.test(key))return false;
  const pi=Math.PI,tau=2*pi,sin=Math.sin,cos=Math.cos;
  function grad(o,list){list.forEach((c,i)=>o.addColorStop(i/(list.length-1),c));return o}
  const L=(x,y,u,v,...cols)=>grad(g.createLinearGradient(x,y,u,v),cols);
  const R=(x,y,r,...cols)=>grad(g.createRadialGradient(x,y,0,x,y,r),cols);
  function finish(fill,stroke,w=1){
    if(fill){g.fillStyle=fill;g.fill()}
    if(stroke){g.strokeStyle=stroke;g.lineWidth=w;g.stroke()}
  }
  function oval(x,y,rx,ry,c,a=0,s,w){g.beginPath();g.ellipse(x,y,rx,ry,a,0,tau);finish(c,s,w)}
  function dot(x,y,r,c,s,w){oval(x,y,r,r,c,0,s,w)}
  function arc(x,y,r,lo,hi,s,w){g.beginPath();g.arc(x,y,r,lo,hi);finish(null,s,w)}
  function poly(points,f,s,w,closed=true){
    g.beginPath();for(let i=0;i<points.length;i+=2)(i?g.lineTo(points[i],points[i+1]):g.moveTo(points[i],points[i+1]));
    if(closed)g.closePath();finish(f,s,w)
  }
  function stroke(a,c,w){poly(a,null,c,w,false)}
  function at(x,y,a,fn){g.save();g.translate(x,y);g.rotate(a);fn();g.restore()}
  function repeat(n,x,y,a,fn){for(let i=0;i<n;i++)at(x,y,a+i*tau/n,()=>fn(i))}
  function shine(x,y,r,c='#fff8ce'){
    at(x,y,.19,()=>{poly([0,-r,1.8,-2,.72*r,0,1.8,2,0,r,-1.8,2,-.72*r,0,-1.8,-2],c);dot(0,0,1.9,'#fff')})
  }
  const metal=(x,y,u,v)=>L(x,y,u,v,'#7e3712','#f7b65a','#fff9d6','#e8a448','#9b501b','#ffdc85','#fff8db');
  const brass=(x,y,r)=>{dot(x,y,r,R(x-r*.34,y-r*.37,r*1.4,'#ffffe7','#ffd76f','#b4661b','#722908'));dot(x-r*.29,y-r*.39,r*.2,'#fffbe6')};
  const inset=(body,wall,trim)=>{
    g.fillStyle=body;g.fillRect(-152,-152,304,304);
    dot(0,0,147.6,null,wall,5);dot(0,0,143.6,null,trim,2.1);
    arc(0,0,141.4,-2.6,-1.59,'rgba(255,255,255,.55)',1.6)
  };
  g.save();
  try{
    g.globalAlpha=1;g.globalCompositeOperation='source-over';g.shadowColor='transparent';
    g.lineWidth=1;g.lineJoin='round';g.lineCap='round';
    g.beginPath();g.arc(0,0,150,0,tau);g.clip();
    const gold=metal(-135,-123,127,27),ivory='#fff7cc';
    if(key==='Q02'){
      // 金黄的向日葵花盘，种籽沿双向螺旋从花心向外渐大。
      inset(R(-29,-73,176,'#ffe88b','#eda535','#b75917','#6a260c'),'#7f3711',gold);
      repeat(54,0,0,.015,()=>{oval(0,-128,6.5,14,'#ffcb53',.17,'#a95512',1.4);oval(-1,-134,2.8,6,'#ffed9b',.3)});
      dot(0,0,116,R(-16,-71,149,'#ffd95a','#bf5d12','#712309'),'#ffe29b',2.5);
      for(let i=0;i<184;i++){
        const a=i*2.3999632297,r=8.19*Math.sqrt(i),x=r*cos(a),y=r*sin(a);if(y>41)continue;
        const w=5.2+.01*r,l=6.45+.011*r;
        oval(x+.7,y+1.8,w+.6,l+.8,'#8e380d',a+.46);
        oval(x,y,w,l,R(x-2,y-3,10,i%3?'#fff5b0':'#ffe180','#ef9e2b','#96380a'),a+.46);
        oval(x-1.6,y-2.5,1.2,2.1,'#fff3bd',a+.46)
      }
      shine(-75,-89,10);shine(58,-58,8);
    }else if(key==='Q03'){
      inset(R(-18,-61,173,'#40bfee','#267dd1','#2247a8','#172971'),'#173d79',L(-90,-120,78,5,'#a8ebff','#fff','#79c8fb'));
      repeat(30,0,0,.018,i=>{stroke([0,-128,0,-138],i%3?'#5ebdea':'#ebfbff',i%3?1.7:3.4)});
      const y=-54;
      for(const [w,c] of [[13,'#174ca8'],[9,'#86e3ff'],[4.3,'#fff']]){
        repeat(6,0,y,0,()=>{
          stroke([0,0,0,-66],c,w);
          stroke([-14,-54,0,-40,14,-54],c,w*.87);
          stroke([-12,-33,0,-24,12,-33],c,w*.78)
        })
      }
      repeat(6,0,y,0,()=>{poly([0,-17,14,-8,0,1,-14,-8],'#c3ffff','#f6ffff',1.4);poly([0,-15,11,-8,0,-3],'#69bdff')});
      dot(0,y,7,'#fff');shine(-89,-35,11,'#d3faff');shine(81,-62,8,'#fff');dot(-72,-88,3,ivory);dot(106,-23,2.5,ivory);
    }else if(key==='Q04'){
      inset(R(-43,-94,178,'#fff1c0','#ffca78','#d96842','#95354a'),'#6b2941',gold);
      for(let r=118;r<139;r+=4.8)dot(0,0,r,null,'#b75d46',1.4);
      dot(0,0,113,null,'#fff5ce',2.6);
      for(let x=-1;x<=1;x+=2){for(let j=0;j<3;j++)arc(0,-50,62+10*j,x>0?-.6:pi-.6,x>0?.44:pi+.44,'#ae4641',2.9)}
      at(0,-53,-.1,()=>{
        // 唱片中央的小幅珐琅音符。
        const ink=L(-35,-49,32,28,'#553258','#191935','#782443');
        poly([-25,16,-25,-32,35,-46,35,7,27,8,27,-24,-17,-14,-17,17],ink,'#fff1b8',2);
        oval(-33,19,17,11.8,ink,-.46,'#ffecab',1.6);oval(19,7,17,11.8,ink,-.46,'#ffecab',1.6);
        stroke([-20,-28,28,-39],'#f9bc83',2.8);oval(-37,14,7,2.3,'#ffaf98',-.42)
      });
      dot(0,0,13,gold,'#943f2d',2);dot(0,0,7,'#231b3c');shine(65,-93,9)
    }else if(key==='S01'){
      // 祖母绿礼宾台的金色按铃，顶帽在伸来的指尖正下方。
      inset(R(-13,-38,153,'#307f70','#154c46','#06282a','#30130f'),'#4a2513',gold);
      repeat(36,0,0,0,i=>{stroke([0,-132,0,i%3?-123:-113],i%3?'#c79648':'#ffe9aa',i%3?1.4:3.1)});
      for(const s of [-1,1])for(let i=0;i<3;i++)stroke([s*(73+11*i),-67-i*14,s*(84+13*i),-72-i*15],'#f6cc77',3);
      stroke([0,-115,0,-87],'#7d3b15',16);stroke([0,-114,0,-87],gold,12);
      oval(0,-111,23,8,metal(-19,-114,21,-112),0,'#4e210a',2.4);
      g.beginPath();g.moveTo(-70,-33);g.bezierCurveTo(-61,-39,-65,-91,-4,-96);g.bezierCurveTo(61,-98,59,-42,70,-33);g.closePath();
      finish(L(-67,-83,67,-51,'#9b521c','#ffd275','#fffce1','#eeb05b','#ae5c19','#ffdb8d'),'#fff1be',2);
      arc(-1,-34,55,-2.77,-1.87,'#fffdf0',3);
      stroke([-80,-29,80,-29],'#542d14',15);stroke([-78,-31,78,-31],metal(-75,-31,75,-31),10);
      stroke([-85,-16,85,-16],'#d78c35',7);stroke([-83,-18,82,-18],ivory,2);shine(-35,-85,9)
    }else if(key==='S02'){
      // 老火车的黄铜车灯，琥珀菲涅耳透镜和弧形反光。
      inset(R(-30,-62,177,'#fcad4e','#9a3e1c','#511b15'),'#4e2218',gold);
      repeat(24,0,0,.025,i=>{stroke([0,-116,0,-137],i%2?'#97492b':'#be703d',4);if(i%3===0)brass(0,-129,4.4)});
      const y=-23;dot(0,y,113,metal(-96,-113,105,37),'#5f230e',4);
      dot(0,y,103,R(-22,-50,115,'#fffef3','#fff2ab','#ffbe50','#da550f','#853211'),'#803509',4);
      for(const r of [47,58,69,80,91,99]){
        dot(0,y,r,null,'#a1370a77',2.6);arc(0,y,r-2.5,-pi,.2,'#fffccecb',2.2)
      }
      for(let j=-5;j<=5;j++){let x=j*15,h=Math.sqrt(94*94-x*x);stroke([x,y-h,x,y+h],'#fff8cc57',2.3)}
      dot(0,y-12,55,R(-7,y-18,56,'#fff','#fff5b4','#ffce7000'));
      arc(0,y,85,-2.83,-2.01,'#ffffef',6.5);shine(54,-89,9)
    }else if(key==='S03'){
      inset(R(-25,-81,179,'#f45720','#c2141d','#780716','#4a0a16'),'#86140a',gold);
      dot(0,0,131,null,'#ffd579',1.9);
      repeat(24,0,0,.02,()=>{oval(0,-126,3.7,8,'#ffb745',.31,'#faf2bc',.8)});
      const cy=-42;
      repeat(8,0,cy,0,i=>{
        g.beginPath();g.moveTo(0,1);g.bezierCurveTo(-33,-23,-40,-69,-2,-79);g.bezierCurveTo(31,-76,33,-29,0,1);
        finish(L(-28,-60,32,-32,i%2?'#f88424':'#ec3412','#b50d1d','#fb5524','#930813'),'#ffce68',3.2);
        g.beginPath();g.moveTo(-12,-27);g.quadraticCurveTo(-34,-57,-4,-70);finish(null,'#ffdeb0',2.4);
        poly([1,-43,-5,-56,1,-66,7,-56],'#ffd567')
      });
      repeat(8,0,cy,pi/8,()=>{oval(0,-26,9.3,20,'#fc9e1f',.08,'#ffe7a1',2.3)});
      dot(0,cy,24,gold,'#822209',2.3);dot(0,cy,16,R(-5,cy-5,22,'#a7fff2','#149685','#045040'),'#fff8d2',2.6);
      dot(-5,cy-6,4,'#fff');shine(-66,-81,9);shine(71,-27,8)
    }else if(key==='S04'){
      inset(R(-23,-70,155,'#2c98a8','#0b5365','#06263e','#061626'),'#502b14',gold);
      repeat(48,0,0,0,i=>stroke([0,-135,0,i%4?-126:-116],i%4?'#c09856':'#fff4c9',i%4?1.8:3.8));
      const y=-38;
      dot(0,y,77,'#082e4190',gold,2.2);dot(0,y,69,null,'#5aafb7',1);
      repeat(8,0,y,pi/16,i=>{
        const l=i%2?55:84;
        poly([0,-l,-14,-11,0,0,14,-11],i===0?'#ff7556':'#fff0ac','#edc87a',1.5);
        poly([0,-l,0,0,14,-11],i===0?'#bb2427':'#ae6a24')
      });
      for(const x of [-1,1]){brass(x*106,-46,5);brass(x*90,-74,3)}
      brass(0,y,15);shine(-70,-84,9)
    }else if(key==='S05'){
      inset(R(-38,-93,168,'#ff8063','#e62632','#a4061e','#650d1c'),'#7c210f',gold);
      repeat(24,0,0,.01,i=>{oval(0,-128,3.6,7.5,i%3?'#ffb9a1':'#fff8d4')});
      dot(0,-28,99,R(-12,-85,115,'#fa7655','#b5091e','#710813'),gold,6);
      dot(0,-28,86,null,'#fb7958',2.5);
      at(0,-46,-.31,()=>{
        const grip=metal(-21,-31,0,32);
        stroke([-57,6,58,6],'#580b15',55);stroke([-57,1,58,1],grip,52);
        stroke([-55,-1,56,-1],L(0,-21,0,19,'#f6ac58','#fff9d8','#ffeca5','#b76a26'),36);
        stroke([-54,-11,54,-11],'#fffdec',4);
        for(let i=-2;i<=2;i++)stroke([i*13,-5,i*13,9],'#a34e1d',3.6);
        brass(-59,-2,7);brass(59,-2,7)
      });
      poly([-10,-99,0,-111,10,-99],ivory,'#ae4b24',1.7);arc(0,-28,92,-2.96,-2.3,'#fff9d1',3);shine(75,-72,8)
    }else{
      // 老相机镜头，玻璃下方保留六片光圈叶，镜内有两重镀膜。
      inset(R(-50,-72,156,'#4e6281','#18243d','#0a1325','#050914'),'#090b18',gold);
      const y=-30;
      dot(0,y,111,L(-100,-105,92,32,'#39213e','#4ba5b4','#091e48','#a36a98','#263557'),'#edd199',1.8);
      repeat(7,0,y,.14,i=>{
        g.beginPath();g.arc(0,0,108,-pi/2,-pi/2+tau/7);
        g.lineTo(54,7);g.lineTo(-8,-48);g.closePath();
        finish(L(-11,-115,61,-23,i%2?'#487b98':'#745483','#173651','#101727'),'#9fcbd484',1.6)
      });
      dot(0,y,70,R(-18,-49,84,'#4e78ac','#151f46','#0e152c','#050716'),'#5eacbf',2.4);
      dot(0,y,54,R(-14,y-23,69,'#163455','#03081b','#150d23'),'#201b36',3);
      oval(-31,y-34,31,12,L(-64,y-45,-12,y-23,'#ffd5dc','#a9ffff','#8ebffc42'),-.5);
      oval(35,y+20,24,9,'#b982e088',-.7);
      arc(0,y,90,-2.91,-1.95,'#abfaff99',3.8);dot(9,y-21,6.2,'#88f5ff');dot(17,y-28,2.8,'#fff');shine(-45,-71,9,'#fff')
    }
  }finally{g.restore()}
  return true
}


function wxLiningFirst(g,id){
  // 主图中心向下的圆扣。所有坐标相对 (478.5,1257)，不依赖 DOM 或素材。
  'use strict';
  if(!/^T(?:0[1-9]|1[0-2])$/.test(id))return false;
  const n=+id.slice(1),PI=Math.PI,tau=PI*2,cream='#fff1c6',honey='#fbc468',ivory='#fff7de',wine='#5a1820',brown='#6e310e';
  const face=[
    ['#ec9742','#c93d21','#922012','#4d0d13'],
    ['#ffb995','#dc6570','#993249','#572033'],
    ['#48ccd5','#168d9c','#045569','#032a43'],
    ['#ffdcad','#f88b99','#cd3b61','#7d173d'],
    ['#6058ce','#392a99','#231864','#120e36'],
    ['#b3553d','#852447','#40153d','#230d29'],
    ['#a8cb3c','#629b38','#20603b','#0d3026'],
    ['#ff9c2a','#cc3a16','#91141c','#4e0b1b'],
    ['#7cdbce','#249e9d','#086779','#033549'],
    ['#62b7e1','#25628a','#153459','#091833'],
    ['#fffce1','#ffe8b4','#edba6b','#9c592e'],
    ['#e95944','#bb1827','#850c22','#460515']
  ][n-1];
  function ramp(q,colors){colors.forEach((c,i)=>q.addColorStop(i/(colors.length-1),c));return q}
  const lin=(x,y,u,v,...a)=>ramp(g.createLinearGradient(x,y,u,v),a);
  const rd=(x,y,r,...a)=>ramp(g.createRadialGradient(x,y,0,x,y,r),a);
  const gilt=(x,r)=>lin(x-r,-r*.34,x+r,r*.24,'#b05719','#fbb859','#fff3a5','#ce751d','#fff5b3','#df8a26','#93410e');
  const brass=(y,h)=>lin(0,y,0,y+h,'#fffece','#ffdf79','#d58024','#ffbf50','#a84412');
  function nest(x,y,a,fn,s=1,h=s){
    g.save();try{g.translate(x,y);if(a)g.rotate(a);if(s!==1||h!==1)g.scale(s,h);fn()}finally{g.restore()}
  }
  function ink(fill,edge,width){
    if(fill){g.fillStyle=fill;g.fill()}
    if(edge){g.strokeStyle=edge;g.lineWidth=width||1;g.stroke()}
  }
  function oval(x,y,r,h,fill,edge,width,angle=0){g.beginPath();g.ellipse(x,y,r,h,angle,0,tau);ink(fill,edge,width)}
  const ball=(x,y,r,fill,edge,w)=>oval(x,y,r,r,fill,edge,w);
  function curve(x,y,r,a,b,color,w){g.beginPath();g.arc(x,y,r,a,b);ink(null,color,w)}
  function path(d,f,e,w){
    const p=d.match(/[MLQCZ]|-?(?:\d*\.?\d+)/g);g.beginPath();
    for(let i=0;i<p.length;){
      const k=p[i++];
      if(k==='M')g.moveTo(+p[i++],+p[i++]);
      else if(k==='L')g.lineTo(+p[i++],+p[i++]);
      else if(k==='Q')g.quadraticCurveTo(+p[i++],+p[i++],+p[i++],+p[i++]);
      else if(k==='C')g.bezierCurveTo(+p[i++],+p[i++],+p[i++],+p[i++],+p[i++],+p[i++]);
      else if(k==='Z')g.closePath();
    }
    ink(f,e,w)
  }
  const line=(d,c,w)=>path(d,null,c,w);
  function bead(x,y,r){ball(x,y,r,rd(x-r*.29,y-r*.4,r*1.48,ivory,'#ffda72','#bd651d','#74320b'),'#713014',.85);oval(x-r*.25,y-r*.48,r*.32,r*.17,'#fff9d5')}
  function glint(x,y,r,c=ivory,a=.12){
    nest(x,y,a,()=>{ball(0,0,r*1.6,rd(0,0,r*1.6,'#ffe89c99','#ffcc5100'));
      path('M0 -13 Q1 -1 10 0 Q1 1 0 13 Q-1 1 -10 0 Q-1 -1 0 -13Z',c)},r/13)
  }
  function shadow(x,y,w,h){nest(x,y,0,()=>ball(0,0,1,rd(0,0,1,'#21031995','#2c040a48','#28050b00')),w,h)}
  function star(x,y,r,angle=0){
    nest(x,y,angle,()=>{
      const d='M-8 -42 Q0 -58 8 -42 L18 -20 L41 -17 Q57 -14 46 -3 L28 15 L32 39 Q35 54 20 46 L0 35 L-20 46 Q-35 54 -32 39 L-28 15 L-46 -3 Q-57 -14 -41 -17 L-18 -20Z';
      nest(0,4,0,()=>path(d,'#95451b','#78311a',3));
      path(d,rd(-17,-26,79,'#ffffc6','#ffe676','#ffc32c','#db7219'),'#ffefa0',3);
      line('M-42 -9 L-18 -13 Q-13 -14 -10 -21 L-2 -41',ivory,4);
      line('M27 22 L29 39 Q30 45 22 41 L2 31','#ef8d26',3.7);
      oval(-10,-11,8,4.5,'#ffffe6ab',null,1,-.55)
    },r/50)
  }
  function jewel(x,y,r,colors){
    ball(x,y,r+3.8,gilt(x,r+4),'#7a3412',1.5);
    ball(x,y,r,rd(x-r*.31,y-r*.46,r*1.57,...colors),'#ffec9b',1.2);
    curve(x,y,r*.84,3.55,4.55,'#ffffffa9',2.7);
    oval(x-r*.26,y-r*.51,r*.23,r*.085,'#ffffffc9',null,1,-.4)
  }
  function cloud(x,y,s,fill,edge){
    nest(x,y,0,()=>{path('M-50 4 C-55 -7 -44 -15 -32 -15 C-30 -36 0 -39 9 -19 C21 -26 32 -20 34 -6 C59 -8 58 8 43 10 L-39 10 Q-48 10 -50 4Z',fill,edge,1.7);
      line('M-46 -6 Q-42 -12 -32 -12 M-27 -18 Q-23 -27 -13 -28','#fff8da99',2.3)
    },s)
  }
  function halo(){
    // 先铺不透底的釉色。周围用内阴与两道金丝和原半圆框咬合。
    g.beginPath();g.arc(0,0,150,0,tau);g.clip();
    g.fillStyle=face[3];g.fillRect(-151,-151,302,302);
    ball(0,0,151,rd(-15,-82,179,...face));
    ball(0,0,150,rd(0,0,150,'#10020c00','#10020c00','#220b1200','#26050700','#24040b08','#1707133c','#1a031398'));
    curve(0,0,147.7,0,tau,gilt(0,149),4.8);
    curve(0,0,143.1,0,tau,'#491c1580',3.2);
    curve(0,0,139.8,0,tau,lin(-124,-109,104,-20,'#fffbcbcf','#f5a43867','#ffec9ebd'),1.6);
    curve(0,0,135.5,3.48,4.86,'#fff4c74a',3.5);
    curve(0,0,135.5,5.16,5.91,'#eaab553f',1.4)
  }
  const previousFill=g.fillStyle,previousStroke=g.strokeStyle;
  g.save();
  try{
    g.globalAlpha=1;g.globalCompositeOperation='source-over';g.shadowBlur=0;g.shadowColor='transparent';
    g.lineCap='round';g.lineJoin='round';if(g.setLineDash)g.setLineDash([]);
    halo();
    switch(n){
      case 1: { // 发亮的双层扭蛋
        line('M-145 -30 C-80 23 89 -15 133 -79','#7e1d1780',15);
        line('M-145 -33 C-80 20 89 -18 133 -82',gilt(0,120),7);
        line('M-141 -35 C-83 17 86 -20 131 -84','#fff3b7',1.7);
        shadow(3,-17,76,16);
        nest(0,-66,-.19,()=>{
          ball(0,0,55,'#56121a88',gilt(0,58),4.5);
          ball(0,0,52,rd(-17,-27,80,'#ffdc86','#bd3924','#6b0e23'));
          star(0,-8,34,.1);
          path('M-53 5 C-51 68 51 66 53 5 Q0 24 -53 5Z',lin(0,11,0,57,'#ff6150','#d71122','#780718'),'#6d1014',1.5);
          line('M-52 4 Q0 20 52 4',gilt(0,54),6);line('M-49 1 Q0 16 49 1',cream,1.8);
          line('M-41 19 Q-36 34 -18 40','#ffae898f',4);
          curve(0,0,47,3.35,4.47,'#fffcd5df',4);
          oval(-19,-38,11,4,'#fffefa99',null,0,-.4);
          bead(0,13,5)
        });
        glint(72,-79,12);glint(-84,-53,8);bead(-65,-90,3.6);bead(90,-39,3.3);
        break
      }
      case 2: { // 双翼螺旋桨与云海
        cloud(-88,-20,1.12,lin(0,-56,0,-13,'#ffe2ad','#f8a59d'),'#f5bf94');
        cloud(92,-30,.95,lin(0,-63,0,-22,'#fff5de','#fac5ae'),'#ffe1b8');
        shadow(0,-28,98,22);
        for(const dir of [-1,1])nest(0,-62,0,()=>{
          const d='M20 -12 L85 -25 Q98 -28 92 -15 Q90 -8 75 -5 Q81 8 57 12 Q54 24 24 26Z';
          path(d,lin(0,-23,0,26,'#ffffe9','#ffde93','#bd5d25'),gilt(60,42),3.4);
          line('M34 -2 L78 -8 M35 10 L60 7','#bd7028',2.7);
          line('M31 -10 L83 -21',ivory,2.4)
        },dir,1);
        jewel(0,-60,35,['#fc7450','#dc1f2c','#951128','#560c26']);
        nest(0,-60,.48,()=>{for(const dir of [0,PI])nest(0,0,dir,()=>{
          path('M-6 -4 Q-17 -38 -5 -49 Q1 -54 7 -46 Q15 -32 4 -6Z',gilt(0,15),cream,1.9);
          line('M-7 -39 Q-2 -36 8 -38','#c54729',5)
        });bead(0,0,12)});
        glint(79,-81,8);glint(-60,-94,6);break
      }
      case 3: { // 水波、金边贝壳和珍珠
        for(let i=0;i<3;i++)nest(0,i*12,0,()=>line('M-140 -46 C-75 -80 -45 -12 9 -42 Q86 -74 139 -40',i===1?'#a1f8ea80':'#6ee5e074',i===1?2:4));
        shadow(1,-20,75,18);
        nest(0,-59,0,()=>{
          for(let i=-3;i<=3;i++)nest(0,20,i*.31,()=>{
            path('M0 8 C-7 -12 -23 -54 -13 -69 Q0 -86 13 -69 C23 -54 7 -12 0 8Z',lin(-14,0,15,0,'#cf8558','#fffac8','#f6c996','#c47156'),gilt(0,16),2);
            line('M-3 -10 Q-15 -57 -4 -70','#ffffd0a6',2)
          });
          path('M-35 28 Q0 22 35 28 Q10 51 0 41 Q-13 53 -35 28Z',gilt(0,36),cream,1.7);
          ball(0,10,21,rd(-8,0,33,'#fffefa','#fffdeb','#ffe6c6','#ad77a4','#5f4570'),'#ffd375',2.5);
          oval(-7,1,6,4,'#fff',null,1,-.5)
        });
        for(const [x,y,r] of [[74,-66,10],[64,-91,5],[-81,-36,6],[-69,-84,6]]){ball(x,y,r,'#95fff326','#b0f5daae',1.7);ball(x-r*.3,y-r*.43,r*.22,'#f6fffa')}
        glint(19,-61,8);break
      }
      case 4: { // 旋糖爱心和绞糖纸棒
        for(const d of [-1,1])nest(0,0,0,()=>{
          line('M39 -65 Q84 -27 134 -55 M38 -57 Q98 -18 138 -49 M39 -48 Q79 -16 123 -34','#ffcfd67f',2.5)
        },d,1);
        shadow(1,-21,63,18);nest(0,-72,-.15,()=>{
          line('M0 19 L0 59',brown,10);line('M0 19 L0 59',ivory,7);
          line('M-3 40 L3 36 M-3 51 L3 47','#f96376',3);
          const heart='M0 -24 C-28 -64 -79 -30 -54 8 Q-41 29 0 51 Q42 29 54 8 C78 -30 28 -64 0 -24Z';
          nest(0,4,0,()=>path(heart,'#a63942','#8e2b39',4));
          path(heart,rd(-19,-31,94,'#fff3e7','#ffb5bd','#ff748d','#db244d'),gilt(0,53),4);
          line('M-48 -11 C-38 -37 -7 -32 4 2 Q11 22 35 12 M-43 5 C-28 -13 -15 -3 -13 10 Q-8 30 10 32 M5 -13 Q31 -41 46 -17','#fff5e5a1',4);
          oval(-33,-25,14,6,'#fffff2c9',null,1,-.36);ball(-50,-10,3.8,'#fff6dd')
        });glint(65,-78,10);glint(-83,-50,7);bead(87,-35,3.5);break
      }

      case 5: { // 玻璃星球和倾斜星轨
        for(const [x,y,r] of [[-84,-42,2],[63,-95,2.5],[-116,-20,3],[96,-63,2],[-57,-100,1.7],[89,-12,1.9]])ball(x,y,r,ivory);
        shadow(3,-18,65,14);
        oval(0,-61,105,22,null,'#81aeff77',10,-.31);
        oval(0,-61,105,22,null,'#b7f7ff',2.6,-.31);
        ball(0,-64,54,rd(-15,-95,87,'#f4c1ff','#6c56bc','#452070','#fca755'),gilt(0,55),4);
        star(0,-66,39,-.07);
        curve(0,-64,47,3.34,4.48,'#fffce1af',4.6);
        glint(43,-88,9);
        nest(0,-61,-.31,()=>{
          g.beginPath();g.ellipse(0,0,105,22,0,0,PI);
          ink(null,'#45205d',8);ink(null,lin(-97,3,102,5,'#ffac34','#fff5bc','#fd9e44','#ffe893'),5);
          bead(81,14,8)
        });
        glint(-74,-68,9,'#c6faff');glint(72,-30,8);break
      }
      case 6: { // 胶片盘与蜿蜒片带
        line('M-141 -45 C-46 18 59 -87 142 -38','#d38130',30);
        line('M-141 -45 C-46 18 59 -87 142 -38','#31142e',25);
        for(const y of [-10,10])nest(0,y,0,()=>{g.setLineDash([4.5,5]);line('M-141 -45 C-46 18 59 -87 142 -38',cream,3)});
        shadow(0,-11,72,17);
        ball(0,-60,55,'#532024',gilt(0,56),3);
        ball(0,-66,55,brass(-115,98),'#ffe196',2);
        ball(0,-66,48,gilt(0,52),'#894015',2);
        for(let i=0;i<5;i++)nest(0,-66,i*tau/5+.23,()=>{
          ball(0,-30,13.8,'#fff3a3');
          ball(0,-32,13.5,lin(0,-47,0,-20,'#291229','#561735','#a04c3a'),'#a7541d',2.5);
          curve(0,-32,10.7,.8,2.6,'#dc793b',1.8)
        });
        jewel(0,-66,9,['#ffce71','#d24c22','#5a1531']);glint(45,-97,10);bead(-84,-71,3.6);glint(-91,-40,7);break
      }
      case 7: { // 珐琅圆萝卜
        for(const s of [-1,1])nest(0,0,0,()=>{
          line('M33 -22 Q76 -8 125 -39','#dfb452',3);
          for(let i=0;i<4;i++)nest(50+i*17,-20-i*3,-.86-i*.075,()=>{
            path('M0 0 Q-8 -15 3 -30 Q18 -12 0 0Z',lin(-8,-15,12,-15,'#6fbb33','#dbec74','#7abe22'),'#fcc252',1.2)
          },.70,.70)
        },s,1);
        shadow(1,-13,64,16);
        nest(0,-54,.18,()=>{
          for(const side of [-1,1,0])nest(0,-25,side*.79,()=>{
            path('M0 6 Q-12 -1 -15 -17 Q-23 -29 -13 -35 Q-18 -51 0 -50 Q19 -49 14 -32 Q24 -23 14 -16 Q13 -3 0 6Z',lin(-15,0,14,0,'#4e8c18','#beec59','#66991c'),gilt(0,17),2);
            line('M0 1 Q3 -18 -1 -39','#edf999',2)
          });
          const shape='M0 -27 C-49 -44 -61 13 -30 29 Q-11 36 -4 42 Q8 52 4 57 Q16 49 13 38 C62 24 48 -36 0 -27Z';
          path(shape,lin(0,-30,0,48,'#ff8065','#d9242f','#ee3650','#ffe6ad','#fff4c4'),gilt(0,46),3.8);
          oval(-18,-15,13,6,'#fff6d3b8',null,0,-.45);
          line('M19 -9 L35 -12 M25 2 L36 0 M-32 13 L-15 11','#92172299',2)
        });glint(65,-77,10);glint(-80,-56,6);break
      }
      case 8: { // 火云捧珠
        const flare='M-6 40 C-54 35 -66 4 -42 -28 Q-42 -12 -29 -10 C-46 -39 -2 -48 -11 -68 Q21 -57 17 -28 Q30 -32 32 -43 C68 -10 42 15 38 21 Q26 42 -6 40Z';
        nest(0,-57,.1,()=>{
          path(flare,lin(0,-65,0,41,'#fffbb5','#ffd455','#fc7332','#b0111b'),gilt(0,51),3);
          line('M-35 -3 Q-29 2 -16 -9 Q-28 -29 -3 -44 Q-9 -25 8 -14 Q22 -1 31 -15','#fff3ad',5);
          jewel(0,9,31,['#fffef0','#ffdc79','#e8822b','#bf3216']);glint(-11,0,11)
        });
        for(const s of [-1,1])nest(0,-33,0,()=>{
          const d='M17 21 Q36 21 52 6 C66 -8 74 -1 77 2 Q101 19 122 1 Q105 4 95 -8 C122 -9 114 -38 94 -36 Q77 -36 73 -19 Q44 -26 38 -6 Q34 9 17 21Z';
          path(d,lin(0,-31,0,21,'#53ac96','#156672','#1a3540'),gilt(79,43),3.6);
          line('M38 8 C61 -24 77 9 93 -12 Q102 -25 90 -26 Q82 -25 85 -16',cream,2.2)
        },s,1);
        glint(-69,-75,7);glint(64,-83,10);break
      }
      case 9: { // 夹爪与小星星
        shadow(0,-15,64,14);
        for(const d of [-1,1])nest(0,-30,0,()=>{
          line('M78 -29 L126 -29 M82 -15 L129 -15','#104655',8);
          line('M78 -31 L126 -31 M82 -17 L129 -17','#97f7e4',3);
          bead(101,-23,5)
        },d,1);
        nest(0,-110,0,()=>{
          path('M-10 -20 L10 -20 L10 2 L-10 2Z',gilt(0,11),cream,1.3);
          for(const d of [-1,1])nest(0,0,0,()=>{
            const arm='M9 8 L43 8 Q62 9 66 25 L72 57 Q74 69 52 79 L43 79 Q41 76 50 69 L57 58 L53 33 Q52 23 40 23 L9 23Z';
            path(arm,lin(0,9,0,80,'#fffce2','#dfa953','#86d8d6','#f9ffc1','#af5d24'),gilt(0,68),3);
            line('M18 13 L42 13 Q58 13 60 30',ivory,2.3);
            jewel(53,19,6,['#ff8a4f','#d11628','#7e2026']);
            line('M65 58 Q64 66 51 74','#d7392e',6)
          },d,1);
          path('M-23 7 Q-21 -3 -11 -3 L11 -3 Q23 -3 23 7 L23 24 Q22 31 15 31 L-15 31 Q-23 30 -23 23Z',lin(0,-3,0,32,'#ff9867','#db2224','#780917'),gilt(0,24),3);
          line('M-14 5 L13 5','#ffca90',2.5);bead(0,18,6);
        });
        star(0,-44,38,-.05);glint(82,-74,9);glint(-86,-83,6);break
      }
      case 10: { // 雪晶与铜轴
        for(const [x,y,r] of [[-107,-42,4],[-85,-68,2.8],[74,-84,3.6],[90,-65,2.4],[112,-22,3.2],[52,-38,2.8],[-61,-26,2]])ball(x,y,r,'#d6f8ff');
        shadow(1,-18,67,16);
        for(const side of [-1,1])nest(0,-15,0,()=>{
          line('M25 -2 Q83 -12 126 -49',gilt(76,48),5.4);
          line('M52 -13 Q90 -23 122 -57','#f7fdffba',2.8);
        },side,1);
        for(let i=0;i<6;i++)nest(0,-66,i*PI/3,()=>{
          const d='M0 1 L0 -51 M-17 -45 L0 -29 L17 -45 M-13 -27 L0 -14 L13 -27';
          line(d,'#123553',10);line(d,brass(-58,58),8.2);line(d,'#d9fbff',5);
          path('M0 -61 L6 -54 L0 -47 L-6 -54Z',lin(-6,0,6,0,'#fff','#8ee3ff','#fff'),cream,1.5);
          ball(0,-27,3.2,ivory)
        });
        jewel(0,-66,13,['#ff9286','#e63822','#801229']);glint(53,-91,10);glint(-72,-61,6);break
      }
      case 11: { // 彩条与相机光圈
        ['#d44627','#ee7b1e','#e7b629','#429d86','#0e78ab'].forEach((c,i)=>{
          g.fillStyle=c;g.fillRect(-128,-58+i*7,256,7)
        });
        shadow(2,-12,74,16);nest(0,-64,0,()=>{
          ball(0,0,59,'#753b27',gilt(0,62),5);
          ball(0,0,54,'#241020',brass(-52,105),4.2);
          ball(0,0,47,rd(-22,-27,74,'#70b1b7','#15425c','#071c35','#100d25'),'#87bbc2',1.8);
          for(let i=0;i<8;i++)nest(0,0,i*PI/4,()=>{
            path('M-28 -35 Q-15 -46 5 -45 L29 -16 L11 -13Z',lin(-13,-39,12,-10,'#52a2a7ad','#19426788'),'#79cece88',1.1)
          });
          ball(0,0,23,rd(-7,-9,34,'#36698b','#0b2742','#030720'),'#cdb37c',2);
          curve(0,0,38,.55,2.06,'#94f2f0ba',2.4);
          oval(-13,-17,17,8,'#fffad3be',null,1,-.62);ball(6,-22,3,'#fcfff6');
          oval(13,16,9,4,'#a070ff90',null,1,-.62);glint(-16,-20,7)
        });break
      }
      case 12: { // 黄铜缎带礼盒
        for(const side of [-1,1])nest(0,-25,0,()=>{
          line('M29 8 Q69 0 111 -42',gilt(90,29),12);
          line('M33 1 Q72 -7 109 -48','#fff4aa',1.8);
          path('M56 -24 L75 -46 L86 -44 L82 -35 L93 -30 Q78 -18 56 -24Z',brass(-44,29),honey,1.8)
        },side,1);
        shadow(0,-8,65,15);
        nest(0,-47,-.045,()=>{
          path('M-49 -19 L49 -19 L47 29 Q47 35 40 35 L-39 35 Q-47 35 -47 29Z',lin(-45,-20,32,42,'#f96646','#b21124','#7b0917'),gilt(0,53),3);
          line('M-42 25 L-42 -7','#ff9d7f80',2.2);
          path('M-9 -12 L9 -12 L9 35 L-9 35Z',gilt(0,10),'#ffe6a1',1.4);
          path('M-54 -30 Q-54 -35 -49 -35 L49 -35 Q54 -35 54 -30 L54 -13 L-54 -13Z',lin(0,-35,0,-12,'#ff8665','#ea2338','#9e0e25'),gilt(0,51),3);
          line('M-49 -30 L49 -30','#ffc6a1',1.8);
          path('M-11 -34 L11 -34 L11 -13 L-11 -13Z',gilt(0,11),cream,1.3);
          for(const side of [-1,1])nest(0,-34,0,()=>{
            path('M2 0 Q23 -54 46 -28 Q69 2 2 0Z',brass(-38,42),cream,2);
            path('M13 -6 Q31 -27 38 -19 Q46 -8 13 -6Z',lin(0,-19,0,-5,'#793219','#d2812b'));
            line('M7 -6 Q25 -39 38 -29','#fffcd9',2.8)
          },side,1);
          jewel(0,-35,9,['#fb9e82','#de2139','#84162a'])
        });glint(67,-79,11);glint(-81,-69,7);break
      }
    }
    // 釉面转折保留柔和反光，底缘接住红弧。
    curve(0,0,144.8,3.96,4.39,'#fff9d3d9',1.6);
    curve(0,0,144.8,5.46,5.85,'#ffdda087',1.5);
    path('M-148 4 Q0 20 148 4 L148 26 L-148 26Z',lin(0,6,0,25,'#24061938','#26040980'));
    line('M-148 4 Q0 20 148 4',gilt(0,139),3);
    line('M-141 7 Q0 22 141 7','#fff4ba8f',1);
  }finally{g.restore();if(g.fillStyle!==previousFill)g.fillStyle=previousFill;if(g.strokeStyle!==previousStroke)g.strokeStyle=previousStroke}
  return true;
}


function wxLiningLast(g,id){
  const palette={
    T13:['#e84936','#9f0918','#510516','#ffc56e'],
    T14:['#ffbd35','#ef6310','#9e290e','#fff3b9'],
    T15:['#264f97','#102952','#081226','#97e9ff'],
    T16:['#0fa2a6','#02666f','#043044','#a6ffe9'],
    T17:['#fa8870','#b72c43','#611734','#f6e6cf'],
    T18:['#157963','#084c46','#072b35','#fdd18c'],
    T19:['#423672','#201a46','#0a1130','#f9da8d'],
    T20:['#ecaa51','#98421e','#4c1410','#fedd91']
  }[id];
  if(!palette)return;
  const pi=Math.PI,tau=2*pi,grad=(v,c)=>{c.forEach((k,i)=>v.addColorStop(i/(c.length-1),k));return v},
  line=(x,y,x1,y1,...c)=>grad(g.createLinearGradient(x,y,x1,y1),c),
  rad=(x,y,r,...c)=>grad(g.createRadialGradient(x,y,0,x,y,r),c),
  metal=(x,y,x1,y1)=>line(x,y,x1,y1,'#9c4721','#fff9c5','#efaa49','#fff2ad','#bc5c22','#f6b65c'),
  draw=(p,c,edge,w=1.5)=>{if(typeof p==='string')p=new Path2D(p);if(c){g.fillStyle=c;g.fill(p)}if(edge&&w>0){g.lineWidth=w;g.strokeStyle=edge;g.stroke(p)}return p},
  stroke=(p,c,w)=>draw(p,null,c,w),
  oval=(x,y,a,b,c,s,w,angle=0)=>{let p=new Path2D();p.ellipse(x,y,a,b,angle,0,tau);return draw(p,c,s,w)},
  dot=(x,y,r,c,s,w)=>oval(x,y,r,r,c,s,w),
  pearl=(x,y,r)=>dot(x,y,r,rad(x-r*.28,y-r*.47,1.4*r,'#fffde6','#ffdc74','#cb762c','#89360e'),'#753611',.8),
  shine=(x,y,r,col='#fff7c8')=>{g.save();g.translate(x,y);g.scale(r,r);draw('M0 -1Q.12 -.1 .81 0Q.12 .08 0 1Q-.12 .08 -.81 0Q-.12 -.1 0 -1Z',col);g.restore()},
  mirror=(fn)=>{for(const side of [1,-1]){g.save();g.scale(side,1);fn(side);g.restore()}},
  shade=(x,y,a,b)=>oval(x,y,a,b,'rgba(35,6,9,.3)'),
  glow=(x,y,r,c)=>dot(x,y,r,rad(x,y,r,c,'rgba(255,184,65,0)')),
  scene=(x,y,k,angle,fn)=>{g.save();g.translate(x,y);g.rotate(angle);g.scale(k,k);fn();g.restore()};
  g.save();
  try{
    g.globalAlpha=1;g.globalCompositeOperation='source-over';g.lineCap='round';g.lineJoin='round';
    const [bright,mid,deep,trim]=palette;
    // 画布由外层限制在扣内。整片不透明底色一直延伸到主画下沿。
    g.fillStyle=rad(-18,-80,160,bright,mid,deep);g.fillRect(-152,-152,304,304);
    const rim=id==='T15'?line(-140,-86,140,-103,'#4a8ee1','#dbffff','#5dc3fa','#fcffff','#5199d5'):id==='T17'?line(-135,-90,135,-86,'#9ba0b7','#fff8df','#c3d3ec','#fffbea','#a4a4c5'):metal(-140,-75,140,-105);
    dot(0,0,147,null,'rgba(24,3,10,.38)',6);
    dot(0,0,143,null,rim,3.2);
    dot(0,0,138.5,null,'rgba(255,255,255,.27)',1.3);
    if(id!=='T14'&&id!=='T15'&&id!=='T20'){
      for(let i=-15;i<=15;i++){
        const a=i*pi/31;
        g.save();g.translate(Math.sin(a)*133,-Math.cos(a)*133);g.rotate(a);
        stroke('M0 0V'+(i%3===0?6:2.2),i%3===0?trim:'rgba(255,223,157,.55)',i%3===0?1.9:1.2);g.restore()
      }
    }
    if(id==='T13'){
      // 暖金鼓皮、漆红鼓腔与左右短槌。
      glow(0,-64,91,'#ffbf4e94');shade(0,-9,79,13);
      mirror(()=>{
        stroke('M-36 -61L-75 -95','#68211a',10);
        stroke('M-36 -62L-75 -96','#ffc060',6);
        stroke('M-38 -65L-76 -99','#fff0a9',1.6);pearl(-76,-96,11);
        shine(-107,-44,9);dot(-96,-29,2.5,trim)
      });
      draw('M-69 -70Q-74 -42 -62 -21C-30 -3 30 -3 62 -21Q74 -42 69 -70Z',line(-70,0,70,0,'#621220','#ef3329','#ff7652','#bb131b','#68081f'),'#ffe099',3);
      stroke('M-63 -25C-28 -10 28 -10 63 -25',metal(-58,0,60,0),4);
      stroke('M-66 -32C-29 -16 29 -16 66 -32','#ffaa49',1.5);
      for(let i=-4;i<=4;i++){let x=i*15.2;pearl(x,-37-.0029*x*x,3.4)}
      oval(0,-70,70,22,line(0,-89,0,-49,'#ffbf73','#fff1c0','#ec9e53'),'#6d1418',4);
      oval(0,-71,69,21,null,metal(-58,-88,49,-48),4);
      oval(0,-71,55,15,null,'#c27239',1.2);
      scene(0,-73,1,0,()=>{stroke('M-16 -22L-24 -34M0 -25V-41M16 -22L24 -34','#ffec9e',4)});
      shine(42,-88,8)
    }else if(id==='T14'){
      // 一整片透光的橙子，白瓤隔开九瓣果肉。
      for(let i=0;i<2;i++)mirror(()=>{let x=-110+i*8,y=-31-i*22;dot(x,y,7-i*2,'#ffc2604d','#ffe6ac',1.4);dot(x-2,y-3,1.6,'#fffbe3')});
      scene(0,-58,1,0,()=>{
        shade(0,7,75,73);dot(0,0,72,line(-51,-62,34,69,'#fff384','#ffb125','#dd4c0e','#f9961b'),metal(-56,-45,59,63),3);
        dot(0,0,64,'#fff2c5','#ffde78',2);
        for(let i=0;i<9;i++)scene(0,0,1,tau*i/9,()=>{
          draw('M-2 -7Q0 -4 2 -7L18 -52Q19 -57 14 -58Q0 -62 -14 -58Q-19 -57 -18 -52Z',line(-12,-59,14,-6,i%2?'#fa6807':'#f97905','#ffb72e','#ffdf6c'));
          for(let j=-1;j<=1;j++)oval(j*8,-42+(i+j)%4,1.35,7-j,'#fff2ae9c',null,0,j*.19);
          stroke('M-13 -53L-5 -22','#fff6be8a',1.5)
        });
        dot(0,0,7,'#fff7cd');shine(-42,-38,9)
      });
      draw('M31 -115Q50 -144 86 -111Q69 -81 31 -115Z',line(50,-125,58,-97,'#195640','#29aa72','#154638'),'#ffdc8e',2);
      stroke('M32 -115Q57 -107 76 -112','#d2eb9f',1.5)
    }else if(id==='T15'){
      // 深蓝舷窗中的火箭，尾焰接住椭圆轨迹。
      oval(0,-54,116,28,null,'#58dcff9c',2,-.22);oval(0,-54,107,33,null,'#b8daff74',1,-.35);
      for(const [x,y,r] of [[-78,-78,6],[-43,-105,4],[77,-45,8],[97,-32,3],[-105,-15,4],[14,-113,3],[40,-17,4]])shine(x,y,r,'#f0fdff');
      dot(-79,-45,10,rad(-82,-49,14,'#ffffdc','#fda73a','#de5b2a'));oval(-79,-45,17,4,null,'#b5d9ff',1.6,-.27);
      scene(2,-60,1,.56,()=>{
        glow(0,45,38,'#ff882978');
        draw('M-12 27Q-16 42 0 66Q16 40 12 27Z',line(0,28,0,66,'#ffef6f','#ff9d15','#f44c28'));
        draw('M-6 32Q-7 43 0 54Q7 43 6 32Z','#fffad8');
        mirror(()=>draw('M-22 0Q-46 9 -43 39Q-32 28 -19 27Z',line(-44,18,-15,9,'#9a1032','#ff4849','#ffaf70'),'#92cfff',2));
        draw('M-18 20L-15 33Q0 38 15 33L18 20Z',line(-16,0,16,0,'#15447a','#9ceedc','#285091'),'#83c9fd',2);
        draw('M0 -67Q-36 -36 -22 21Q0 31 22 21Q36 -36 0 -67Z',line(-26,0,27,0,'#5475ac','#edffff','#ccedff','#7cadde'),'#d6fcff',2.4);
        draw('M0 -67Q-14 -54 -20 -34Q0 -27 20 -34Q14 -54 0 -67Z',line(-18,-50,16,-48,'#fb5436','#ffc37e','#d72c30'));
        dot(0,-9,15,'#143854','#a5caef',2);dot(0,-9,11,rad(-4,-16,17,'#beffff','#1abeee','#0d3c8d'));shine(-4,-14,5,'#fff');
        stroke('M-22 15Q0 23 22 15','#3b6796',2.5)
      })
    }else if(id==='T16'){
      for(let i=0;i<3;i++)oval(0,-13+i*6,50+i*31,8+i*2,null,i?'#7ff2da80':'#d5ffed',1.8);
      for(const [x,y,r] of [[-98,-54,6],[-83,-73,3],[43,-95,4],[69,-80,7]]){dot(x,y,r,'#67e7d634','#c8fff2',1.4);dot(x-1,y-r*.5,1.7,'#fff')}
      scene(0,-58,1,.27,()=>{
        const fin=line(28,-25,75,27,'#fff7bd','#ff9e45','#ea3831','#8a2228');
        draw('M30 -9Q57 -32 83 -24Q66 -14 64 0Q73 21 85 28Q51 31 34 9Z',fin,'#ffdf92',2.2);
        stroke('M42 0Q60 -16 72 -20M42 3Q57 17 73 23','#ffe3b4',1.6);
        draw('M-39 -25Q-19 -54 11 -45L22 -20Z',fin,'#ffe4aa',2);
        const body=draw('M-81 2C-73 -38 -14 -53 36 -11Q48 -1 36 11C-5 41 -63 42 -81 2Z',line(0,-32,0,35,'#f8ad4b','#fff8ca','#ffebbe','#db8039'),'#ffecad',2.6);
        g.save();g.clip(body);
        draw('M-88 0Q-77 -42 -49 -34Q-24 -30 -39 -15Q-51 -5 -58 -8Q-71 -9 -88 0ZM-25 -45C-48 -8 -15 -22 -12 3C-4 21 9 12 9 -1C14 -19 25 -19 28 -40ZM19 4Q31 -13 55 -9L49 16Q27 20 19 4Z',line(0,-28,0,16,'#e42326','#ff6434','#ec3826'));
        g.restore();
        draw('M-23 12Q-24 40 10 46Q8 26 -7 15Z',fin,'#ffd887',1.6);
        stroke('M-38 -8Q-31 6 -44 19','#cc7245',1.7);
        dot(-57,1,6.3,'#1f1e30','#fff6c9',1.8);dot(-59,-1,2,'#fff');
        stroke('M-77 5Q-72 11 -66 8','#9a4234',1.5);
        for(let i=0;i<3;i++)stroke('M'+(i*8-10)+' -8q8 6 0 12','#e4a155',1.2)
      });shine(-52,-88,7)
    }else if(id==='T17'){
      // 搪瓷烤箱上的焦糖面包片，顶面一块融化的黄油。
      scene(0,-55,.98,-.11,()=>{
        const loaf='M-53 -14C-84 -44 -37 -65 0 -62C37 -65 84 -44 53 -14L50 40Q49 50 36 50H-36Q-49 50 -50 40Z';
        scene(0,7,1,0,()=>draw(loaf,'#672021','#ffbc6d',2));
        draw(loaf,line(-22,-62,9,51,'#ffc350','#d46921','#983615'),'#ffe2a8',3);
        scene(0,-1,.85,0,()=>draw(loaf,rad(-12,-18,75,'#ffedb9','#ffce73','#e99541'),'#ffebaa',2));
        for(const [x,y,r] of [[-38,-29,3],[6,-39,2.5],[29,-29,3],[-26,11,2],[-30,21,3],[29,20,3],[36,7,1.8],[-12,30,1.7]])dot(x,y,r,'#b9562278');
        draw('M-31 -7Q-36 -24 -15 -24Q4 -35 23 -18Q40 -14 27 2Q19 8 20 18C19 36 6 30 6 19Q6 11 -9 9Q-35 9 -31 -7Z','#e8992285');
        scene(0,-6,1,-.17,()=>{
          draw('M-24 -7L-1 -19L23 -11L23 2Q22 5 17 7L-4 15L-24 6Z',line(-21,0,21,0,'#efa11d','#ffe258','#c96e08'),'#c26a15',1.4);
          draw('M-24 -7L-1 -20L23 -11L-3 1Z','#fff696','#fffacf',2);
          shine(16,-11,6,'#fff')
        })
      });mirror(()=>{stroke('M-85 -31Q-94 -40 -85 -50T-85 -70','#ffd49a',2.4);shine(-103,-37,5)})
    }else if(id==='T18'){
      for(const [x,y,r] of [[-106,-41,6],[104,-26,7],[74,-90,4],[-44,-102,4],[31,-110,5]])shine(x,y,r);
      scene(0,-52,.95,0,()=>{
        mirror(()=>{
          draw('M-5 0C-41 -17 -81 -5 -58 30C-40 63 -12 32 -5 0Z',line(-40,1,-60,48,'#fff3b0','#f78283','#9b3666'),metal(-60,-2,-13,46),3.2);
          draw('M-4 1C-16 -54 -77 -72 -84 -47C-92 -5 -44 12 -4 1Z',rad(-24,-12,70,'#fff8c9','#ff9f90','#ec5376','#982758'),metal(-77,-54,-7,7),3.8);
          stroke('M-6 0Q-41 -13 -78 -45M-27 -11Q-38 -26 -43 -46M-43 -21Q-57 -12 -70 -17M-6 1Q-34 15 -42 37M-26 15Q-43 13 -52 22','#fff0bf',1.7);
          oval(-62,-36,10,6,'#fff7c5bd','#fff6d5',1,.48);
          dot(-43,23,6,'#126358','#ffe4a3',2);dot(-44,21,2.3,'#f1fff8');
          stroke('M-2 -17Q-7 -40 -21 -40','#ffda8f',2);pearl(-21,-40,2.9)
        });
        oval(0,0,6,28,metal(-6,1,6,1),'#744520',1.5);
        pearl(0,-21,7);shine(-68,-44,7)
      })
    }else if(id==='T19'){
      for(const [x,y,r] of [[-55,-84,4],[-31,-77,7],[-103,-33,4],[60,-90,6],[28,-89,5],[96,-36,6]])shine(x,y,r);
      glow(0,-72,56,'#ffb439a8');shade(0,-9,85,9);
      draw('M-91 -44Q-33 -30 0 -23Q33 -30 91 -44L91 -29Q41 -25 12 -8Q0 -3 -12 -8Q-41 -25 -91 -29Z',line(-66,0,62,0,'#381e64','#7a5795','#31195e'),metal(-80,-34,83,-11),3);
      mirror(()=>{
        draw('M0 -54Q-27 -72 -73 -65L-86 -34Q-44 -34 0 -12Z',line(-38,-68,-39,-12,'#ffe6a6','#f5b757','#e28440'),'#ffde95',2);
        for(let i=0;i<3;i++)stroke('M-83 '+(-39-i*4)+'Q-39 '+(-38-i*4)+' 0 '+(-14-i*3),'#ffeab2',1.3);
        draw('M0 -59Q-20 -88 -65 -72L-80 -43Q-33 -43 0 -20Z',line(-60,-58,-2,-47,'#fff6d9','#ffe6a1','#f3b457','#fffadc'),'#ffe299',2.2);
        stroke('M-65 -51Q-42 -57 -15 -42M-60 -60Q-39 -66 -16 -50','#c28450',1.4)
      });
      stroke('M0 -26Q-11 -57 0 -82','#fff8bd',2.1);
      const star=new Path2D();for(let i=0;i<10;i++){const a=i*pi/5-pi/2,r=i%2?9:20;star.lineTo(r*Math.cos(a),r*Math.sin(a)-94)}star.closePath();draw(star,metal(-14,-110,16,-82),'#fff9bc',1.4);shine(-9,-100,5)
    }else{
      // 黄铜保险柜的锁芯，深色凹口用反向高光收边。
      for(let i=-18;i<=18;i++)scene(0,0,1,pi*i/36,()=>stroke('M0 -134V'+(i%3===0?-121:-129),i%3===0?'#ffe8a5':'#c77b38',i%3===0?3:1.8));
      mirror(()=>{pearl(-103,-32,8);stroke('M-107 -29L-99 -35','#70341b',2);stroke('M-92 -32H-65M-91 -40H-68M-88 -48H-70','#f9c87d',1.7)});
      scene(0,-56,1,0,()=>{
        shade(0,6,64,63);dot(0,0,61,metal(-58,-49,47,53),'#642710',2.2);
        dot(0,0,55,rad(-18,-34,90,'#fff1b4','#eca341','#ad4e19'),'#8c4817',2);
        dot(0,0,49,null,'#ffe3a0',2);
        for(let x of [-37,37]){dot(x,0,4.7,'#b7581b','#ffe7a9',1.5);stroke('M'+(x-2)+' 2l4 -4','#64210a',1.5)}
        const hole='M-10 3C-31 -12 -18 -35 0 -35C18 -35 31 -12 10 3L18 30Q0 36 -18 30Z';
        scene(0,3,1,0,()=>draw(hole,'#fff3ab','#fff3ab',4));
        draw(hole,line(0,-32,0,30,'#160f1d','#34151a','#691e13'),'#853e11',3.5);
        stroke('M-15 -16Q-14 -30 0 -31','#ab5427',2);shine(-39,-43,9)
      })
    }
    // 边缘压暗，顶端保留极细的镜面反光。
    const vign=g.createRadialGradient(0,0,122,0,0,151);
    vign.addColorStop(0,'rgba(38,6,12,0)');vign.addColorStop(1,'rgba(38,6,12,.27)');g.fillStyle=vign;g.fillRect(-152,-152,304,304);
    stroke('M-108 -93A143 143 0 0 1 -37 -138','#fff9debf',2.3);
  }finally{g.restore()}
}


const STORIES={
'01':{name:'喜鹊衔梅',focus:55.8,pts:{plum:['手中的花枝',421,752]},tip:'花瓣从喜鹊嘴边落向花枝。'},
'02':{name:'红伞吊篮',focus:51.55,pts:{left:['左吊环',278,843],right:['右吊环',679,843]},tip:'两根金绳分开系在吊篮两侧。'},
'04':{name:'平安结与铃',focus:57.8,pts:{rope:['红绳出画处',0,831],reel:['线轴',522,1000]},tip:'左边牵平安结，右边从线轴放出金铃。'},
'06':{name:'牵线放风筝',focus:54.5,pts:{hand:['牵线的手',389,759],spool:['手中线轴',303,851]},tip:'线从指尖穿过去，另一头连着风筝。'},
'07':{name:'星河纸鹤',focus:53.4,pts:{star:['指尖的星星',577,690]},tip:'星光从指尖升起，折成上沿的金纸鹤。'},
'08':{name:'金橘入袋',focus:60.7,pts:{fruit:['袋口右侧',898,645],knot:['袋口绳结',165,1092]},tip:'金橘滚进福袋，金铃垂在袋绳末端。'}
};
function initialStory(id){const s=STORIES[id];return s?Object.fromEntries(Object.entries(s.pts).map(([k,v])=>[k,v.slice(1)])):{}}
function bindAnchor(anchor,im,v){
 if(!v.story)return {};
 const initial=v.basis||rectFor(im,957,1278,v);
 const [x,y,w,h]=rectFor(im,957,1278,v);
 return Object.fromEntries(Object.entries(anchor).map(([k,pt])=>[k,[x+(pt[0]-initial[0])*w/initial[2],y+(pt[1]-initial[1])*h/initial[3]]]))
}
function setupStory(o){
 const v=o.v[0],id=v.story;if(!id)return o;
 if(!Object.hasOwn(STORIES,id))throw Error('找不到这套联动图案。');
 const a=initialStory(id);
 for(const [k,pt] of Object.entries(o.seed.anchor||{})){
 if(!Object.hasOwn(a,k)||!Array.isArray(pt)||pt.length!==2||!pt.every(Number.isFinite)||pt[0]<0||pt[0]>957||pt[1]<0||pt[1]>1278)throw Error('请检查接点坐标 '+k);
 a[k]=pt.slice();
 }
 v.anchor=a;v.basis=rectFor(o.im,957,1278,v);
 if(o.seed.focus==null)o.v[1].cy=STORIES[id].focus;
 return o
}

Object.assign(STORIES,{"15":{"name":"锦鲤与水泡","focus":56.3,"pts":{"foam":["鱼头前方",842,849]},"tip":"一串气泡将水面锦鲤和背上的小乘客连起来。"},"16":{"name":"爱心与金币","focus":49.1,"pts":{"coin":["高举手心",555,595]},"tip":"跳起的角色接住一串金币，正好点亮上面的像素爱心。"},"18":{"name":"冰晶与雪橇","focus":58.3,"pts":{"snow":["右缘飞雪",955,808]},"tip":"雪橇溅起的雪粉在右上角结成一片冰晶。"},"19":{"name":"抓爪与星币","focus":59.3,"pts":{"claw":["抓爪或弹簧线出口",956,554]},"tip":"主图里的机械臂呼应画面外夹着星币的小抓爪。"},"20":{"name":"彩虹与云浪","focus":58.8,"pts":{"cloud":["左缘云浪",45,917]},"tip":"彩虹从绵羊卷卷的云朵中冒出来。"},"21":{"name":"草莓与奶油","focus":63.2,"pts":{"cream":["右侧裱花",875,791]},"tip":"上沿滚落的草莓与下方奶油裱花呼应。"},"23":{"name":"镜面球与唱盘","focus":64.3,"pts":{"beat":["右侧唱盘或音箱",898,784]},"tip":"镜面灯球的色块与下方唱盘、音箱呼应。"},"24":{"name":"手持焰火与礼花","focus":65.6,"pts":{"fire":["手中烟花尖端",872,731]},"tip":"一支小小的仙女棒在画外开成两簇礼花。"},"25":{"name":"方格旗与轮胎","focus":60.4,"pts":{"race":["车身速度线",112,977]},"tip":"黑白终点旗和赛车后方卷起的速度线呼应。"}});


const PHI=1.618033989;
const GDX='#ffe39a',GD='#eda73c',SH='#7c1719';
function tonal(g,x,y,u,v,arr){let d=g.createLinearGradient(x,y,u,v);arr.forEach((k,i)=>d.addColorStop(i/(arr.length-1),k));return d}
const goldInk=(g,x,y,w,h)=>tonal(g,x,y,x+w,y+h,['#b86115','#ffe595','#f1ab32','#fff1a4','#af5415','#ffda7e']);
function S(g,p,s,c='none',w=1,cap='round'){
 g.save();const path=typeof p==='string'?new Path2D(p):p;g.lineJoin='round';g.lineCap=cap;
 if(s&&s!=='none'){g.fillStyle=s;g.fill(path)}
 if(c&&c!=='none'&&w>0){g.strokeStyle=c;g.lineWidth=w;g.stroke(path)}
 g.restore()
}
const curve=(g,p,c,w)=>S(g,p,null,c,w);
function local(g,x,y,sz,rot,callback){
 g.save();g.translate(x,y);g.rotate(rot);g.scale(sz,sz);callback();g.restore()
}
function star(g,x,y,r,angle=0,c='#ffde79',light=0){
 local(g,x,y,r,angle,()=>{
 if(light){let grad=g.createRadialGradient(0,0,0,0,0,2.4);grad.addColorStop(0,'#ffe695aa');grad.addColorStop(.32,'#ffb6325f');grad.addColorStop(1,'#ff8f0200');circle(g,0,0,2.4,grad)}
 S(g,'M-.85 0Q-.1 -.05 0 -1Q.07 -.09 .85 0Q.06 .07 0 1Q-.08 .06 -.85 0Z',c);circle(g,0,0,.14,'#fff5d0')
 })
}
function stemPetal(g,x,y,r,rot,style=0){
 local(g,x,y,r,rot,()=>{
 let p='M-1 0 Q-.2 -1 .56 -.65 Q.91 -.49 .76 -.16 Q1.21 .14 .56 .49 Q-.07 .73 -1 0Z';
 let col=style===0?['#cf341c','#ff8063','#ffd997']:style===1?['#ffca73','#ffeeb0','#ffae4f']:['#ffd78b','#fff1c6','#fed0ac'];
 S(g,p,tonal(g,-1,-.3,.8,.5,col),'#ffce86',.045);curve(g,'M-.9 0Q-.35 .03 .36 -.17','#cb522745',.052)
 })
}
function leaf(g,x,y,r,rot,kind=0){
 local(g,x,y,r,rot,()=>{
 let p='M-1 0Q-.23 -.75 1 0 Q-.38 .67 -1 0Z';
 let a=kind===0?['#efa327','#fff5a0','#cd7323']:kind===1?['#b22b1e','#fb7748','#e69832']:['#0b4636','#709341','#253f2b'];
 S(g,p,tonal(g,-1,-.3,1,.4,a),'#ffcf72',.03);curve(g,'M-.99 0Q-.36 .01 .79 0','#ffdc86',.036)
 })
}
function tinyPack(g,x,y,s,r=0){
 local(g,x,y,s,r,()=>{
 let foil=goldInk(g,-14,-26,25,57);
 roundbox(g,-16,-23,32,46,3,tonal(g,-14,-23,13,22,['#ff8958','#de291e','#ae1317']),foil,1.3);
 S(g,'M-15 -15Q0 0 15 -15 L15 -20Q15 -22 13 -22L-13 -22Q-15 -22 -15 -20Z','#fc5037','#ffbb54',.8);
 circle(g,0,-8,5.8,foil);circle(g,-1.2,-10,1.9,'#ffeda6');star(g,0,10,5,.05,'#ffbd50')
 })
}
function bead(g,x,y,r=11,shade=0){
 let q=g.createRadialGradient(x-r*.4,y-r*.53,0,x,y,r);
 let colors=shade===0?['#fffee5','#ffe58c','#eda12c','#ae5716','#ffd579']:shade===1?['#fff0dc','#fd7d54','#d2231e','#952212','#ffcc6a']:['#fffdf8','#fff6d5','#f1d89c','#c59462','#ffe091'];
 colors.forEach((col,i)=>q.addColorStop(i/4,col));circle(g,x,y,r,q)
}
function littleBell(g,x,y,s=1,r=0){
 local(g,x,y,s,r,()=>{
 const q=goldInk(g,-18,-13,41,27);
 curve(g,'M-6 -16Q-8 -31 0 -31Q8 -31 6 -16','#b35c17',6);curve(g,'M-6 -16Q-8 -31 0 -31Q8 -31 6 -16',GDX,3);
 bead(g,0,0,22);curve(g,'M-21 1Q0 -4 21 1','#a35011',4);curve(g,'M-21 0Q0 -5 21 0',q,2.6);circle(g,0,9,3.7,'#67291a');curve(g,'M0 9V21','#6e3417',2.7)
 })
}
function citrus(g,x,y,s=1,r=0){
 local(g,x,y,s,r,()=>{
 let c=g.createRadialGradient(-11,-10,2,1,3,34);
 ['#ffe286','#ffba30','#ff8413','#e34513','#932117'].forEach((a,i)=>c.addColorStop(i/4,a));
 S(g,'M0 -22C22 -29 33 -9 26 11C17 38 -25 31 -28 6C-30 -16 -14 -27 0 -22Z',c,'#ffd372',1.25);
 for(let i=0;i<37;i++){let r=22*Math.sqrt(i/37),a=2.399*i;circle(g,Math.sin(a)*r,Math.cos(a)*r+1,.7,'#ae52153d')}
 curve(g,'M0 -20 Q0 -28 3 -32','#5c491f',3);leaf(g,14,-30,16,-.32,2);leaf(g,-5,-28,10,.67,2);
 curve(g,'M-21 -6Q-20 -11 -15 -13','#fff3bd',2.7)
 })
}
function cord(g,p,w=8,red=true){
 const q=typeof p==='string'?new Path2D(p):p;
 curve(g,q,red?'#6a0f10':'#8f361a',w+2.5);curve(g,q,red?'#ffbc52':'#e08421',w+.8);curve(g,q,red?'#ba2019':'#ffc961',w-1);curve(g,q,red?'#f2492c':'#ffdf88',w*.56);
 if(typeof p==='string'&&red){
  const d=document.createElementNS('http://www.w3.org/2000/svg','path');d.setAttribute('d',p);const len=d.getTotalLength();
  for(let s=3;s<len-3;s+=w*1.63){let a=d.getPointAtLength(s-3),b=d.getPointAtLength(s+3),m=d.getPointAtLength(s),r=Math.atan2(b.y-a.y,b.x-a.x);
  local(g,m.x,m.y,w/8,r,()=>{curve(g,'M-4.9 -3.6Q-3.3 .2 3.6 3.6','#9a1b0a',1.22);curve(g,'M-3.3 -3.6Q-1.7 .2 4.8 3.6','#ffcb5f',1.3)})}
 }
}
function silk(g,d,col=0){
 const colors=[['#c7251b','#ff6941','#d6281d','#ffbf64','#e83b20'],['#ce6623','#f2b230','#fff4ae','#f5a333','#eb702b'],['#1a6266','#76af9a','#99cec8','#34675d','#1f4d56']][col];
 const p=typeof d==='string'?new Path2D(d):d;let q=g.createLinearGradient(0,0,0,350);colors.forEach((c,i)=>q.addColorStop(i/4,c));
 S(g,p,q,'#ffd278',1.6)
}
function goldenWisp(g,p,w=1.6){
 curve(g,p,'#80221166',w+2.2);curve(g,p,'#ffd676',w)
}
const mix=(a,b,t)=>a+(b-a)*t;
function B3(p,t){let u=1-t;return [0,1].map(k=>u**3*p[k]+3*u*u*t*p[k+2]+3*u*t*t*p[k+4]+t**3*p[k+6])}
const Bpath=p=>'M'+p.slice(0,2).join(' ')+'C'+p.slice(2).join(' ');
const pearl=['#eea738','#f7cd94','#cbd7d1','#f79665','#fcd99f','#b9c1d2','#a6dcd4','#df7767'];
function mosaic(g,p,n,w,mode=0){
 let A=[],B=[],q=goldInk(g,p[0],p[1],p[6]-p[0],p[7]-p[1]);
 for(let i=0;i<=n;i++){
  let t=i/n,[x,y]=B3(p,t),[ax,ay]=B3(p,t-.0001),[bx,by]=B3(p,t+.0001),r=Math.atan2(by-ay,bx-ax)+Math.PI*.5;
  let ex=(mode===0?.31+.69*Math.pow(Math.sin(Math.PI*t),.82):1)*w;
  A.push([x+Math.cos(r)*ex,y+Math.sin(r)*ex]);B.push([x-Math.cos(r)*ex,y-Math.sin(r)*ex])
 }
 for(let i=0;i<n;i++){
  let c=[A[i],A[i+1],B[i+1],B[i]],t=c[0].map((_,s)=>c.reduce((r,pt)=>r+pt[s],0)/4);
  for(let j=0;j<4;j++){let poly='M'+c[j]+'L'+c[(j+1)%4]+'L'+t+'Z';S(g,poly,pearl[(j*3+i*5)%pearl.length],'#9d4d30',.55)}
 }
 for(let h of [A,B])curve(g,'M'+h.join(' L'),q,1.5)
}

const ARTBOARDS={"C1":{"06":[662,55,571,570],"01":[35,25,563,590],"08":[622,765,626,351],"07":[12,674,591,540]},"C2":{"02":[8,66,1070,299],"basket":[420,476,635,412],"04":[8,480,412,840],"boat":[400,1060,652,206]},"D1":{"06":[653,46,574,560],"08":[630,738,609,431],"01":[31,29,563,575],"07":[20,652,587,565]},"D2":{"02":[10,37,1066,307],"basket":[381,555,681,351],"04":[11,500,384,853],"boat":[375,1013,686,270]},"E1":{"06":[678,50,556,566],"08":[644,740,599,424],"01":[35,26,582,603],"07":[14,659,601,569]},"E2":{"02":[8,46,1068,302],"basket":[402,514,659,349],"04":[21,438,380,889],"boat":[388,993,688,254]},"F1":{"06":[697,46,535,566],"01":[13,13,600,605],"08":[615,729,628,393],"07":[15,670,586,568]},"F2":{"02":[6,73,1070,251],"basket":[351,559,728,331],"04":[7,506,374,837],"boat":[356,1022,715,243]},"G1":{"06":[688,74,531,533],"08":[628,758,615,375],"01":[17,32,583,571],"07":[32,692,573,517]},"G2":{"02":[16,62,1053,252],"basket":[433,572,609,285],"04":[16,517,397,873],"boat":[395,1003,669,233]},"H1":{"07":[8,676,622,519],"06":[734,9,415,612],"08":[638,633,605,555],"01":[21,93,594,481]},"J1":{"01":[1,1,625,625],"06":[628,1,625,625],"07":[1,628,625,625],"08":[628,628,625,625]},"J2":{"01":[1,1,625,625],"06":[628,1,625,625],"07":[1,628,625,625],"08":[628,628,625,625]},"J3":{"01":[1,1,625,625],"06":[628,1,625,625],"07":[1,628,625,625],"08":[628,628,625,625]}};
function materialFor(o,id){
 const k=o.v[0].material||o.seed?.legacySeries;
 if(STORIES[id]&&Number(id)>=15)return {story:id,special:true,img:allDecos.H1};
 if(!k||!ARTBOARDS[k+'1']||!ARTBOARDS[k+'2'])return allDecos[id];
 const sheet=['02','04'].includes(id)?k+'2':k+'1';
 const rect=ARTBOARDS[sheet][id],img=allDecos[sheet],foot=ARTBOARDS[k+'2'][id==='02'?'basket':'boat'];
 if(!rect)return allDecos[id];
 const [x,y,maxW,maxH,cx,cy,mw,mh]={
 '01':[-23,-100,268,263,587,48,109,89],
 '02':[14,-102,929,259,605,27,185,50],
 '04':[5,-105,174,351,647,48,58,92],
 '06':[683,-102,304,288,607,46.5,94,86],
 '07':[699,-102,289,274,621,48,117,89],
 '08':[681,-96,313,236,584,48,165,88]
 }[id];
 const fit=(w,h,src=rect)=>{const s=Math.min(w/src[2],h/src[3]);return [Math.round(src[2]*s),Math.round(src[3]*s)]};
 const [sw,sh]=fit(maxW,maxH),[cw,ch]=fit(mw,mh);
 const pos=[x+Math.round((maxW-sw)*.5),y,sw,sh],mini=[cx-Math.round(cw/2),cy-Math.round(ch/2),cw,ch];
 const hole={C:[.435,.922],D:[.46,.947],E:[.409,.941],F:[.351,.954],G:[.486,.946]}[k];
 const cord={C:[.022,.929,.978,.929],D:[.025,.922,.977,.922],E:[.024,.913,.976,.914],F:[.022,.915,.976,.915],G:[.017,.926,.982,.926]}[k];
 const mark={'01':[.904,.8],'02':cord,'04':[.50,.618],'06':hole,'07':[.44,.69],'08':[.43,.7]}[id];
 const pin=(u,v)=>{const t=id==='02'&&u>1000?2:0;return [pos[0]+mark[t]*sw,pos[1]+mark[t+1]*sh]};
 const footSize=fit(id==='02'?176:205,66,foot);
 const under=g=>g.drawImage(allDecos[k+'2'],...foot,(id==='02'?428:420)-footSize[0]/2,313,...footSize);
 return {k,img,rect,pos,mini,pin,under};
}
function drawObject(g,ob,id){
 let p=(g.canvas.height===384)?ob.mini:ob.pos;
 g.save();let r=ob.rect;
 if(id==='04'){
 g.translate(p[0],p[1]);g.scale(p[2]/r[2],p[3]/r[3]);
 g.beginPath();g.moveTo(0,0);g.lineTo(.86*r[2],0);g.lineTo(.86*r[2],.225*r[3]);g.lineTo(1*r[2],.30*r[3]);g.lineTo(1*r[2],.54*r[3]);g.lineTo(.875*r[2],.595*r[3]);g.lineTo(.875*r[2],.75*r[3]);g.lineTo(1*r[2],.82*r[3]);g.lineTo(r[2],r[3]);g.lineTo(0,r[3]);g.closePath();g.clip();g.drawImage(ob.img,...r,0,0,r[2],r[3]);
 }else g.drawImage(ob.img,...r,...p);
 g.restore()
}

const srcRect={'01':[53,21,1244,1036],'02':[66,148,2035,470],'04':[127,11,765,1498],'06':[93,65,1146,1125],'07':[27,19,1460,1004],'08':[82,52,1646,765]};
const objPos={'01':[-18,-104,278],'02':[18,-106,921],'04':[1,-102,195],'06':[650,-98,332],'07':[690,-102,302],'08':[713,-98,277]};
function spot(g,im,id,x,y,w){
 if(im?.rect){drawObject(g,im,id);return im.pin}
 let [x0,y0,sw,sh]=srcRect[id],s=w/sw,pad=7;
 g.drawImage(im,x0-pad,y0-pad,sw+2*pad,sh+2*pad,x-s*pad,y-s*pad,(sw+pad*2)*s,(sh+pad*2)*s);
 return (ix,iy)=>[x+(ix-x0)*s,y+(iy-y0)*s]
}
function tinyDots(g,p,n,shift,color='#fbd778',scale=1){
 for(let i=0;i<n;i++){let t=(i+.5)/n,a=5.721*i,b=3.79*i,off=shift*(Math.sin(i*1.273)*.71+.29);let [x,y]=B3(p,t);
 circle(g,x+off*Math.cos(a),y+off*Math.sin(a),(.95+1.4*(1+Math.sin(b)))*scale,color)}
}
function petals(g,ar){for(let a of ar)stemPetal(g,...a)}
function fold(g,x,y,s,r=0){
 local(g,x,y,s,r,()=>{
  S(g,'M0 0Q-32 -30 -32 -10Q-33 2 -27 14Q-6 13 0 0M0 0Q29 -21 31 -8Q33 3 24 16Q5 13 0 0Z',tonal(g,-32,-5,32,4,['#d92f1e','#fd7447','#9f1914','#ed5830','#f9a244']),'#ffd989',1.1);
  curve(g,'M-27 -2L-2 0 26 3','#ffbc67',1.3);bead(g,0,0,5.2)
 })
}
function air(g,x,y,s,angle=0){
 local(g,x,y,s,angle,()=>{
 const grad=tonal(g,30,-3,38,42,['#fff7be','#f8d475','#ea8f39']);
 S(g,'M-12 30C-48 19 -21 -20 9 -6C17 -50 77 -52 94 -19C122 -37 161 -20 158 5C191 17 186 46 159 43C136 42 134 38 115 38Q90 39 66 37C41 39 19 18 -12 30Z',grad,'#e8a44d',1.7);
 curve(g,'M-10 20C-16 -4 20 -6 16 11C12 29 -9 14 4 8 M19 5C14 -28 81 -47 88 -8Q103 22 84 24C69 25 64 11 75 8 M95 -5C128 -31 150 4 137 12C120 24 105 -4 124 1 M121 19Q150 22 169 34','#c87336',1.65)
 })
}
function water(g,x,y,s){
 local(g,x,y,s,0,()=>{
 const wave='M-127 10C-74 10 -46 -39 10 -28C31 -23 29 -4 11 -5C9 -14 0 -16 -8 -8C-35 22 -64 35 -127 10Z';
 S(g,wave,tonal(g,-80,0,30,12,['#a0261d','#e35e2c','#fcc653','#ffefa0']),'#ffdb7b',2.3);
 curve(g,'M-112 11Q-66 28 -23 -7 M-107 10C-65 18 -20 -37 4 -22','#ffdb7b',2.3);
 S(g,'M-60 21C-12 20 2 -5 31 -4Q58 -4 78 14Q56 6 40 13C27 18 14 32 -60 21Z','#ef9a39','#ffe297',2);
 curve(g,'M-34 21Q20 4 36 6','#ffdc91',2)
 })
}
function bodyUnit(b,h,im,id,anchor){
 if(im?.special)return panorama(b,h,im,id,anchor);if(im?.k==='G'||im?.k==='F')return classic(b,h,im,id,anchor);const [ox,oy,ow]=objPos[id];
 const [sx,sy,sw,sh]=srcRect[id],s=ow/sw,at=im?.pin||((x,y)=>[ox+(x-sx)*s,oy+(y-sy)*s]),a=(key,x,y)=>anchor?.[key]||[x,y];
 h.save();h.translate(48,114);
 if(id==='01'){
  const tip=at(1171,793),plum=a('plum',421,752);
  const flight=[tip[0],tip[1],71,252,-20,411,147,535],sway=[147,535,259,589,plum[0]-116,plum[1]-170,...plum];
  tinyDots(b,flight,32,37,'#ffc573aa',.82);tinyDots(b,sway,29,37,'#ffe084b0',.9);
  petals(b,[[214,132,10,.53,1],[137,198,13,-.77],[81,260,9,.5,2],[49,362,13,1.2],[70,433,11,-.72,1],[142,507,16,.5],[225,568,10,-.5,2],...[.63,.78,.89].map((f,i)=>[...B3(sway,f),14-i*2,1.3-i*.84,i===2?1:0])]);
  flower(b,92,471,15,.75,'#e4482b');star(b,295,601,9,.12);star(b,173,181,8,.14);
  curve(h,'M-28 168Q-6 76 62 82Q90 87 103 80','#93421d',8);curve(h,'M-28 168Q-6 76 62 82Q90 87 103 80',goldInk(h,-28,168,155,-118),5);
  flower(h,0,112,19,-.3,'#e34223');leaf(h,-8,149,23,1.78,1);
  flower(h,911,1151,46,.1,'#c42a1f');flower(h,966,1109,26,.2,'#e54124');leaf(h,952,1178,29,-2.15,1);
  petals(h,[[894,1214,14,1.6,1],[975,1260,17,-.9],[955,1341,14,.6,2],[918,1420,11,2.13,1],[928,1518,14,.5],[895,1577,11,.48,2],[818,1588,15,-.43,0],[762,1613,8,.81,1]]);
  flower(h,863,1584,22,.73,'#e2492c');star(h,949,1460,10);star(h,784,1587,7);
 }else if(id==='02'){
  const [p,q]=[at(86,542),at(2084,542)],left=a('left',278,843),right=a('right',679,843);
  function cable(start,end,side){
   const midx=start[0]+side*14;
   let str='M'+start+' C'+midx+' 246 '+(end[0]-side*130)+' 595 '+end;
   cord(b,str,5.4,false);let pt=B3([...start,midx,246,end[0]-side*130,595,...end],.19);
   bead(b,pt[0],pt[1],8.4,1);bead(b,pt[0]+side*2,pt[1]+13,5.6);
   let [xe,ye]=end;cord(b,'M'+(xe-3*side)+' '+(ye-8)+'Q'+(xe+1)+' '+(ye+11)+' '+(xe+6*side)+' '+(ye-4),5.7,false)
  }
  cable(p,left,1);cable(q,right,-1);
  for(const [x,y,r] of [[87,382,9],[117,434,4],[764,691,8],[828,517,13],[864,492,5]])star(b,x,y,r,.26);
  air(h,881,1039,.64,.12);air(h,-3,746,.79,-.24);
  tinyPack(h,3,573,1.26,-.43);star(h,34,529,11,.3);
  tinyPack(h,58,1316,1.65,.51);tinyPack(h,13,1426,.98,-.49);
  tinyPack(h,916,1515,1.96,-.29);tinyPack(h,844,1588,1.29,.52);
  air(h,23,1582,.92,-.05);star(h,949,1446,12,.24);star(h,90,1501,11,.23);star(h,785,1597,9,.4)
 }else if(id==='04'){
  const end=a('rope',0,831);
  let t=at(186,619);let rope='M'+t+'C-63 188 99 230 45 335 C-15 441 26 493 68 524 C122 568 93 628 49 611 C-5 590 13 511 63 533 C106 553 55 658 12 714 Q-57 776 '+end;
  cord(h,rope,7.2,true);
  bead(h,44,335,9,0);bead(h,38,349,6,2);bead(h,30,364,9,1);
  for(let [x,y,size,r] of [[19,452,10,.37],[84,639,9,.26],[66,678,4,.14],[28,701,6,.26],[11,234,6,.53],[74,282,8,.78]])star(h,x,y,size,r);
  let wind='M'+a('reel',522,1000)+' C573 1018 565 1118 728 1115 C870 1114 988 1111 938 1247 C885 1392 988 1391 921 1536';
  cord(h,wind,6.9,true);bead(h,917,1543,11,2);bead(h,912,1558,8);littleBell(h,903,1591,1.27,.28);
  leaf(h,963,1178,22,1.93,1)
 }else if(id==='06'){
  let pin=at(512,973),pt=a('hand',389,759),spool=a('spool',303,851);
  let p='M'+pt+' C560 672 833 609 863 398 Q881 272 '+pin;
  curve(b,p,'#862519',5);curve(b,p,'#f9c04e',2.8);curve(b,p,'#ffecac',1.25);
  goldenWisp(b,'M'+spool+' Q365 844 '+(pt[0]-3)+' '+(pt[1]+7),1.9);
  let cr=[...pt,560,672,833,609,863,398];for(let [j,f]of [.68,.86].entries()){let p=B3(cr,f);fold(b,...p,.7+.16*j,j?-.72:-.5)}
  goldenWisp(b,'M'+pin+' C679 108 808 107 834 -15',2.1);fold(b,pin[0],pin[1],.71,-.51);
  local(h,pin[0]+4,pin[1]+(im.k?8:12),im.k ? .79 : 1,0,()=>{
   silk(h,'M0 0C39 88 195 46 208 186C211 231 203 246 210 272C154 226 202 201 156 150C102 95 37 140 0 0Z',0);
   silk(h,'M3 7C3 105 161 133 161 229C165 269 149 299 174 347C112 310 160 244 106 202C46 151 8 140 3 7Z',1)
  });
  for(const [x,y,sz] of [[923,522,12],[895,575,10],[972,486,9],[646,147,10],[623,165,5],[845,753,8]])star(h,x,y,sz,.24);
  for(let [x,y,s,r] of [[77,395,19,2.35],[23,451,31,-.1],[945,721,23,.9],[842,647,27,-.37],[734,736,18,.5]])leaf(b,x,y,s,r);
  curve(h,'M956 763Q1001 1017 934 1093Q875 1167 955 1300',GD,2.2);
  for(let [x,y,s,r]of [[966,867,36,1.25],[946,934,44,2.53],[959,1029,35,1.94],[951,1088,44,-.9],[900,1110,35,-.5],[938,1223,42,1],[972,1325,26,-1],[886,1585,32,.4],[824,1610,24,-.3]])leaf(h,x,y,s,r);
  petals(h,[[934,1412,17,1.2,0],[929,1512,20,.6,1],[770,1599,10,1.45,0]])
 }else if(id==='07'){
  let finger=a('star',577,690),tail=at(484,802);
  const r1=[...finger,633,607,1000,579,916,360],r2=[916,360,854,210,737,258,...tail];
  for(let [i,r]of [r1,r2].entries()){
   mosaic(b,r,20,i===0?10.8:14.4);tinyDots(b,r,i?52:67,i?49:56,'#ffda8cbd',.8);
   for(let j=0;j<8;j++){let [x,y]=B3(r,(j+.12)/8);star(b,x+Math.cos(j*4.6)*27,y+Math.sin(j*4.6)*33,4+((j*3)%7)*1.9,.2,GDX,j%3===1)}
  }
  mosaic(b,[...tail,793,20,854,37,865,-8],9,7.3);
  star(h,628,30,12,.15,'#ffe081',1);star(h,975,97,15,.25);star(h,674,-23,6,.6);
  water(h,88,1066,1.02);water(h,916,1099,.94);
  mosaic(h,[944,826,1014,878,924,961,897,983],12,10);star(h,956,971,11,.34);
  water(h,178,1581,.97);water(h,57,1564,.67);
  for(let a of [[26,1432,6],[15,1492,11],[80,1528,7],[279,1588,11],[962,1043,13]])star(h,...a,.32);
 }else if(id==='08'){
  const fruit=a('fruit',898,645),r=[...(im.pin?im.pin():[845,73]),1060,292,fruit[0]-125,fruit[1]-182,...fruit];tinyDots(b,r,52,47,'#ffce7399',.88);
  for(let [x,y,size,u] of [[937,183,10,.73],[920,341,10,.4],[845,540,16,.6],[882,581,7,.7],[974,230,8,.3]])star(h,x,y,size,u);
  citrus(h,959,265,.92,.38);bead(h,895,403,11,1);bead(h,871,431,6,1);
  leaf(h,873,500,19,.92,2);leaf(h,979,234,19,.5);citrus(h,fruit[0]+50,fruit[1],1.62,-.41);bead(h,888,612,9,1);
  petals(h,[[828,105,13,.8,2],[879,194,8,.8,1],[931,211,9,-.4,2],[880,346,13,-.89,2],[898,546,12,.3,2]]);
  let q='M'+a('knot',165,1092)+'C-71 1107 47 1383 42 1498Q43 1559 81 1576';cord(h,q,9,false);
  bead(h,95,1576,15,1);bead(h,119,1574,9,2);bead(h,136,1579,7);littleBell(h,161,1599,1.06,-.79);
  citrus(h,916,1536,1.35,.35);citrus(h,840,1589,.92,-.32);leaf(h,775,1596,22,-.4,2);bead(h,804,1609,7,1);
  for(let [x,y,r] of [[933,1425,13],[961,1467,7],[767,1580,5],[775,1605,5],[33,1485,10]])star(h,x,y,r,.58)
 }
 if(!['02','04'].includes(id))b.drawImage(h.canvas,-48,-114);
 spot(h,im,id,ox,oy,ow);h.restore();
 if(['02','04'].includes(id))b.drawImage(h.canvas,-48,-114)
}

function artFlower(g,x,y,r,a,gilt){
 local(g,x,y,r/25,a,()=>{
 for(let i=0;i<5;i++){g.rotate(Math.PI*.4);
 S(g,'M0 2 C-16 -8 -14 -25 -5 -24 Q-2 -23 0 -21 Q4 -26 9 -22 Q18 -14 0 2Z',gilt?'#801829':'#c1271d',gilt?'#f7dca4':'#e88a56',1.65);
 curve(g,'M0 0L-2 -11 M0 0L4 -13','#ecc478',1.1)}
 circle(g,0,0,4,'#ffdb89')
 })
}
function diamond(g,x,y,r,c='#eed197'){
 local(g,x,y,r,0,()=>S(g,'M0 -1 Q.09 -.16 .81 0 Q.09 .12 0 1 Q-.09 .16 -.81 0 Q-.1 -.16 0 -1',c))
}
function ring4(g,x,y,r,c,w=2){g.save();g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.stroke();g.restore()}
function leaf4(g,x,y,r,q,col){
 local(g,x,y,r,q,()=>S(g,'M0 0 Q.6 -1.1 1 -1 Q1 -.37 0 0Z',col))
}
function classic(b,h,o,id,a){
 const biz=o.k==='G',ink=biz?'#f6dbac':'#512724',light=biz?'#ffe6a7':'#e2b677',dark=biz?'#642538':'#a11e1a',red=biz?'#8b2429':'#bd361f';
 const line=(g,d,w=3.5,inner=ink)=>{curve(g,d,biz?'#652433':'#953f27',w+2.2);curve(g,d,inner,w)};
 const sp=(g,x,y,s)=>{if(biz)diamond(g,x,y,s,light);else {leaf4(g,x,y,s*.85,.75,'#bb362bd9');circle(g,x-5,y+6,1.6,'#c79954')}};
 const points=(g,r,n,sz=12)=>{for(let i=1;i<n;i++){let [x,y]=B3(r,i/n),k=sz*(.62+.37*Math.sin(i*3.5));sp(g,x,y,k);if(i%2===0)circle(g,x+19*Math.cos(i),y-11,2.3,light)}};
 const sine=(g,x,y,flip=1)=>{g.save();g.translate(x,y);g.scale(flip,1);for(let i=0;i<3;i++)curve(g,'M0 '+(i*8)+'Q82 '+(-64+i*6)+' 160 '+(-12+i*5)+'T295 '+(-20+i*6),i===0?light:biz?'#b77d55':'#754733',i===0?3.1:1.4);g.restore()};
 h.save();h.translate(48,114);
 if(id==='01'){
  const pt=o.pin(0),r=[...pt,46,267,-25,414,119,529],t=[119,529,218,608,a.plum[0]-90,a.plum[1]-130,...a.plum];
  points(b,r,9,15);points(b,t,6,14);
  if(biz){curve(b,'M'+pt+' C46 267 -25 414 119 529 C218 608 '+[a.plum[0]-90,a.plum[1]-130]+' '+a.plum,'#d1a26285',1.5)}
  artFlower(b,121,530,13,.46,biz);
  curve(h,'M969 1184 Q888 1233 946 1387T848 1590',light,2.7);
  for(let [x,y,r] of [[925,1260,23],[959,1210,12],[938,1390,19],[916,1527,12],[862,1584,26],[807,1591,11]])artFlower(h,x,y,r,x,biz);
  leaf4(h,880,1575,26,-.2,light);leaf4(h,839,1584,28,4.17,biz?light:ink)
 }else if(id==='02'){
  for(let [s,end,sign] of [[o.pin(20),a.left,1],[o.pin(1500),a.right,-1]]){
   const q=[...s,s[0]+sign*16,321,end[0]-sign*129,end[1]-260,...end];
   line(b,'M'+s+' C'+q.slice(2),3.1,light);
   const [x,y]=B3(q,.17);circle(b,x,y,7.3,biz?dark:'#db7128');ring4(b,x,y,7.7,light,2.4);circle(b,x,y-14,3.7,light);ring4(b,...end,6.8,light,2)
  }
  for(let [x,y,r] of [[41,613,10],[86,540,5],[889,527,12],[948,682,14],[16,986,7],[929,1034,9]])sp(h,x,y,r);
  sine(h,-33,1579);sine(h,987,1588,-1);for(let [x,y,s]of [[59,1556,12],[107,1596,9],[826,1536,10],[944,1590,7]])diamond(h,x,y,s,light)
 }else if(id==='04'){
  const p=o.pin(0);line(h,'M'+p+' C-48 239 33 360 6 486 C-8 594 118 584 74 509 C18 453 -4 638 41 710 Q74 765 '+a.rope,7.5,light);
  const r='M'+a.reel+' C610 1086 662 1114 792 1105 Q992 1089 945 1332 Q917 1427 951 1488 T881 1570';
  line(h,r,5.6,light);for(let [x,y,size]of [[22,367,6],[26,514,5],[925,1543,8],[938,1529,4]])diamond(h,x,y,size,light);
  littleBell(h,869,1589,.91,.52);ring4(h,888,1566,6,light,2.8)
 }else if(id==='06'){
  let pin=o.pin(0),pt=a.hand;
  line(b,'M'+a.spool+' Q'+[pt[0]-67,pt[1]+32]+' '+pt+' C584 '+(pt[1]-54)+' 859 605 863 408 Q891 249 '+pin,2.25,biz?ink:'#f1ce89');
  for(const [f,s] of [[.73,13],[.92,8]]){let v=B3([...pt,584,pt[1]-54,859,605,863,408],f);diamond(b,...v,s,light)}
  const r=[...pin,pin[0]+101,pin[1]+108,961,181,967,386];
  const ribbon='M'+pin+' C'+r.slice(2);curve(h,ribbon,dark,9);curve(h,ribbon,light,3);points(h,r,6,9);diamond(h,967,389,12);
  let wave=[931,1018,1019,1228,984,1482,812,1582];curve(h,'M931 1018 C1019 1228 984 1482 812 1582',light,2.4);points(h,wave,11,15);diamond(h,805,1588,17,light)
 }else if(id==='07'){
  let r=[...a.star,681,586,1008,624,907,358],s=[907,358,851,195,709,216,...o.pin(0)];
  for(let f of [r,s]){
   curve(b,'M'+f.slice(0,2)+' C'+f.slice(2),biz?'#edd192ae':'#c08849bc',1.8);
   for(let j=1;j<13;j++){let [x,y]=B3(f,j/13);diamond(b,x,y,3+(j*7)%13,j%2?light:'#ffe4b2');circle(b,x+29*Math.sin(j*2),y-20,2,light)}
  }
  sine(h,-28,1567);sine(h,988,1588,-1);diamond(h,109,1531,18,light);diamond(h,132,1521,7,light);diamond(h,912,1064,12,light);
  diamond(h,667,46,12,light);diamond(h,642,27,7,light)
 }else if(id==='08'){
  const f=[...o.pin(0),1016,264,836,a.fruit[1]-141,...a.fruit];
  if(biz){  points(b,f,12,12);for(let [j,r] of [[.27,11],[.59,19],[.87,13]]){let [x,y]=B3(f,j);circle(b,x,y,r,biz?dark:'#de6a21');ring4(b,x,y,r,light,2.2);leaf4(b,x,y-r,r*.93,.45,biz?light:'#475532')}
  }else{
   // 没骨朱橘与墨叶，用两笔错位色块、飞白和点苔呈现果皮。
   const [fx,fy]=a.fruit;
   const drop=[...o.pin(0),1009,206,830,fy-47,fx+3,fy+284];
   function orange(g,u,v,s,t){
    local(g,u,v,s,t,()=>{
      S(g,'M-2 -16 C-13 -19 -24 -9 -22 1 C-21 14 -11 20 1 18 Q20 20 22 4 C26 -10 11 -20 -2 -16Z',tonal(g,-16,-19,7,20,['#ffc56e','#ed8527','#d34913','#9b2213']));
      S(g,'M-16 -11 Q-28 3 -9 15L-15 8Q-22 -4 -5 -15Z','#f3a437c9');
      curve(g,'M-17 11 Q-8 21 8 17 M15 12 Q22 6 21 1','#701808a1',1.1);
      curve(g,'M-7-13L-1-16Q-5-22 3-26 M-1-16L6-14','#422919',2.1);
      S(g,'M0-22 Q16-36 32-17 Q20-20 19-17 Q7-16 0-22Z','#273930');
      S(g,'M3-22 Q11-27 23-20 Q10-22 3-22Z','#788261');
      for(let j=0;j<8;j++)circle(g,-12+Math.sin(3*j)*4,-7+Math.cos(5*j)*5,.45+(j%3)*.35,'#ffedba9a')
    })
   }
   for(const [t,s,r] of [[.21,.95,.32],[.54,1.23,-.38],[.93,1.42,.29]])orange(b,...B3(drop,t),s,r);
   for(let j=1;j<22;j++){
     const [u,v]=B3(drop,j/23);if(j%3===1)leaf4(b,u-18,v,9+j%8,j,'#535535cc');
     circle(b,u+27*Math.cos(j*5),v+5,1.1+j%4,j%2?'#f6c06fae':'#863410b0')
   }
   for(let j=0;j<5;j++)circle(b,fx-35+j*8,fy+265+6*Math.cos(j),1.7+j%3,'#993313a1');
  }
  line(h,'M'+a.knot+' C13 1114 -15 1309 28 1441 Q51 1515 112 1569',5,light);littleBell(h,132,1588,1,-.6);
  h.save();h.translate(833,1504);h.rotate(.39);h.drawImage(o.img,...o.rect,0,0,154,88);h.restore();
  diamond(h,812,1570,12,light);diamond(h,934,1422,7,light)
 }
 if(!['02','04'].includes(id))b.drawImage(h.canvas,-48,-114);
 drawObject(h,o,id);h.restore();if(['02','04'].includes(id))b.drawImage(h.canvas,-48,-114)
}
function classicMini(g,o,id){
 const biz=o.k==='G',gold=biz?'#e3bb78':'#b28350',ink=biz?'#7c2331':'#464031';
 if(id==='01'){artFlower(g,489,337,19,-.5,biz);artFlower(g,565,348,10,.61,biz);artFlower(g,523,351,11,.02,biz);leaf4(g,517,325,13,-.2,ink);leaf4(g,538,354,12,.53,gold)}
 if(id==='02'){o.under(g);for(let x of [515,696])curve(g,'M'+x+' 45 L607 89',gold,2);tinyPack(g,607,80,.82,.15);diamond(g,334,339,10,gold);diamond(g,543,351,8,gold)}
 if(id==='04'){curve(g,'M660 312 C624 359 542 318 466 350',ink,5);curve(g,'M660 312 C624 359 542 318 466 350',gold,2);littleBell(g,449,355,.68,1.31);diamond(g,578,347,7,gold)}
 if(id==='06'){for(let i=0;i<2;i++){curve(g,'M607 83 Q523 '+(35+i*22)+' 453 77',i?gold:ink,i?2:4);curve(g,'M670 312 Q624 '+(368+i*19)+' 450 357',i?gold:ink,i?2:4)}diamond(g,443,356,7,gold)}
 if(id==='07'){o.under(g);for(let [x,y] of [[342,321],[296,356],[510,336],[558,354],[527,46],[692,51],[491,62]])diamond(g,x,y,8,gold)}
 if(id==='08'){g.drawImage(o.img,...o.rect,388,312,106,62);diamond(g,529,344,10,gold);diamond(g,380,339,7,ink);leaf4(g,553,345,13,.34,ink)}
}

function cameo(g,o,id,cx,y,w,h,rot=0){
 const rec=ARTBOARDS.H1['08'],s=Math.min(w/rec[2],h/rec[3]);
 const a=rec[2]*s,b=rec[3]*s;g.save();g.translate(cx,y+b/2);g.rotate(rot);g.drawImage(o.img,...rec,-a/2,-b/2,a,b);g.restore()
}
function ripple(g,x,y,r,blue){
 for(let [k,z] of [[1,0],[.69,-.4],[.43,-.7]]){g.save();g.translate(x,y);g.beginPath();g.ellipse(0,0,r*k,r*.206*k,-.105,z+.13,z+5.48);g.lineWidth=r*.023;g.strokeStyle=blue?'#79e0e8':'#859f8c';g.stroke();g.restore()}
}
function confetti(g,x,y,r,a,col){local(g,x,y,r,a,()=>{S(g,'M-1 -.5 Q-.1 -.95 .95 -.2 L1 .6 Q0 -.05 -1 .4Z',col);S(g,'M-1 -.5 L-.32 -.69 L-.69 .36 L-1 .4Z','#fff9d783')})}
function bubble4(g,x,y,r){
 let light=g.createRadialGradient(x-r*.1,y-r*.1,r*.24,x,y,r);
 [['#a7ffff05',0],['#a1f5ff16',.56],['#3f9bc68f',.88],['#b9fff8e3',1]].forEach(([a,b])=>light.addColorStop(b,a));
 circle(g,x,y,r,light);
 g.save();g.lineCap='round';g.strokeStyle='#fdfbf1df';g.lineWidth=r*.135+.32;g.beginPath();g.arc(x,y,r*.77,3.7,4.69);g.stroke();g.restore();
 circle(g,x+r*.42,y+r*.41,r*.145,'#defff8db')
}
function sprites(g,x,y,unit,pattern,colors){
 x=Math.round(x-pattern[0].length*unit*.5);y=Math.round(y-pattern.length*unit*.5);
 for(let [i,s] of pattern.entries())for(let j=0;j<s.length;j++){let f=colors[s[j]];if(f){g.fillStyle=f;g.fillRect(x+j*unit,y+i*unit,unit,unit)}}
}
function hpHeart(g,x,y,s){
 sprites(g,x,y,s,['.333...333.','35553.35553','35255355553','35255555553','35555555543','.355555543.','..3555543..','...35543...','....343....','.....3.....'],{3:'#331843',5:'#ff3857',2:'#fff0aa',4:'#b51355'})
}
function hpCoin(g,x,y,s){
 sprites(g,x,y,s,['..ooo..','.oaaaao','oalbdao','oalbdao','oalbdao','oalbdao','oabddao','.odddo.','..ooo..'],{o:'#5a2742',l:'#fff9cb',a:'#ffdf52',d:'#ec8212',b:'#ffb919'})
}
function hpSpark(g,x,y,s,c){g.fillStyle=c;g.fillRect(x-2*s,y,5*s,s);g.fillRect(x,y-2*s,s,5*s);g.fillStyle='#fff2ba';g.fillRect(x,y,s,s)}
function hpBlock(g,x,y,u){
 sprites(g,x,y,u,['..ppppppp..','.pwwwwwwwp.','pwwwwwwwwwp','pcccccccccp','prrrrrrrrrp','prpdrrrpdrp','prddddddddp','.ppppppppp.'],{p:'#352044',w:'#ffef9d',c:'#fca34e',r:'#ef404f',d:'#a31c69'})
}

function panorama(b,h,o,id,a){
 if(SONG[id])return inkScene6(b,h,id,a);
 if(Number(id)>16)return newFront(b,h,o,id,a);
 h.save();h.translate(48,114);
 const brass='#efc984',aqua='#98e6e8';
 if(id==='15'){
  const [x,y]=a.foam,t=[x,y,1003,y-147,899,250,776,101];
  for(let i=1;i<=17;i++){let [cx,cy]=B3(t,i/17);bubble4(b,cx+Math.sin(i*3.73)*23,cy,5+(i*11)%19);if(i%2)bubble4(b,cx-32,cy+6,5)}
  for(let [x,y,w] of [[29,796,18],[-1,826,8],[21,1130,12],[37,1209,27],[-3,1298,11],[21,1377,24],[65,1430,15],[49,1542,36],[110,1592,19],[150,1570,12],[191,1590,9],[261,1598,7],[957,524,20],[977,827,21],[919,1334,13],[951,1429,17],[939,1499,11],[897,1586,16]])bubble4(h,x,y,w);
  cameo(h,o,id,842,-102,304,282,.01);ripple(h,179,1591,110,true)
 }else if(id==='16'){
  const [x,y]=a.coin;
  const p=[x,y,866,y-144,952,349,856,121];
  for(let f of [.155,.30,.45,.60,.753,.905]){const [u,v]=B3(p,f);hpCoin(b,u,v,5)}
  for(let [x,y,i]of [[50,166,4],[92,222,3],[191,113,3],[928,359,4],[789,229,3],[844,441,4],[732,516,3]])hpSpark(b,x,y,i,'#ffae3d');
  for(let x of [610,743,876])hpHeart(h,x,-16,10);
  hpSpark(h,518,-34,5,'#ffda74');hpSpark(h,956,41,6,'#fada66');
  for(let x of [52,119,186,253])hpBlock(h,x,1589,6);
  hpCoin(h,43,1487,7);hpCoin(h,14,1352,6);hpSpark(h,72,1420,6,'#ffeb81');hpSpark(h,991,790,4,'#ffeb81');hpSpark(h,966,1203,5,'#ffd45f');hpCoin(h,934,1506,7);hpHeart(h,867,1586,5)
 }
 h.restore()
}
function panoramaMini(g,h,hg,b,o,id){
 if(SONG[id])inkMini6(g,id);else if(Number(id)>16)newMini(g,id);
 if(id==='15'){
  cameo(g,o,id,621,1,160,93);for(let [x,y,r]of [[514,58,17],[460,45,12],[426,73,9],[689,56,8],[335,343,7],[390,357,18],[422,334,9],[531,348,24],[571,326,9],[623,343,12]])bubble4(g,x,y,r);ripple(g,458,348,91,true)
 }else if(id==='16'){
  for(let x of [530,592,654])hpHeart(g,x,47,5);hpSpark(g,450,57,4,'#ffd557');
  for(let x of [391,445,499,553,607])hpBlock(g,x,342,5);hpCoin(g,310,346,5);hpSpark(g,659,335,4,'#ffe074')
 }
 hg.drawImage(g.canvas,228,0,480,96,0,0,480,96);hg.drawImage(g.canvas,228,312,480,72,0,312,480,72);removeDust(h);hg.clearRect(0,96,480,216);return [b,h]
}
const charms={
 18:[1,1,847,-104,263,254],19:[1,2,875,-108,202,283],
 20:[1,3,142,-99,320,247],21:[2,0,845,-103,272,259],22:[2,1,852,-105,268,268],23:[2,2,836,-108,253,264],24:[2,3,816,-105,322,291],25:[3,0,123,-99,298,244],27:[3,2],28:[3,3]
};
function charm(g,id,x,y,w,h,rad=0){
 const [k,n,cx,py,width,height]=charms[id],im=allDecos['J'+k],r=ARTBOARDS['J'+k][['01','06','07','08'][n]];
 w=w||width;h=h||height;x=x??cx;y=y??py;
 let s=Math.min(w/r[2],h/r[3]),rw=r[2]*s,rh=r[3]*s;
 g.save();g.translate(x,y+rh/2);g.rotate(rad);g.drawImage(im,...r,-rw/2,-rh/2,rw,rh);g.restore()
}
function trinket(g,x,y,r,t='gold'){
 const rgb={gold:['#fffeda','#ffcf5a','#a55713'],violet:['#fff9ef','#c6b2ff','#6753aa'],pink:['#fffde5','#ff98b5','#bd414a'],ice:['#f9ffff','#bcf8ff','#4b8fb9'],white:['#fffef9','#ffeee0','#bc8269']}[t];
 let gl=g.createRadialGradient(x-r*.43,y-r*.51,0,x,y,r);[0,.48,1].forEach((k,i)=>gl.addColorStop(k,rgb[i]));
 circle(g,x,y,r,gl);circle(g,x-r*.3,y-r*.33,r*.24,'#ffffffcc')
}
function trail(g,p,n,color='#fae1a2',amp=16,r=4){
 for(let i=0;i<n;i++){let [x,y]=B3(p,(i+.3)/n),a=i*6.922;
  let size=(.28+.62*Math.abs(Math.cos(a*2.4)))*r;
  circle(g,x+Math.sin(a*4)*amp,y+Math.cos(a*7)*amp*.5,size,color)
 }
}
function sparkle(g,x,y,r,c){
 const gl=g.createRadialGradient(x,y,r*.12,x,y,r*2.4);
 gl.addColorStop(0,c+'9f');gl.addColorStop(1,c+'00');circle(g,x,y,r*2.4,gl);diamond(g,x,y,r,'#fff6db')
}
function snowStar(g,x,y,r){
 local(g,x,y,r/24,.32,()=>{
  for(let n=0;n<6;n++){g.rotate(Math.PI/3);curve(g,'M0 0V-23 M-7 -18 L0 -11 7 -18','#68acd6',3.5);curve(g,'M0 0V-23 M-7 -18 L0 -11 7 -18','#efffff',1.95)}
 })
}
function charmCoin(g,x,y,r){circle(g,x,y,r,'#bd6b22');circle(g,x,y-1,r*.96,tonal(g,x-r,y-r,x+r,y+r,['#fff9b3','#fcb737','#ffcb37','#fff8c5']));ring4(g,x,y,r*.81,'#dd7926',1.2);
 local(g,x,y,r*.086,.23,()=>S(g,'M0 -8 2 -3 8 -2 4 2 5 8 0 5 -5 8 -4 2 -8 -2 -2 -3 Z','#fff4a5','#e99d2e',1.01))}
function soundchip(g,x,y,s,r){
 local(g,x,y,s,r,()=>{
  let tone=['#faf565','#fd4d79','#bf74ff','#c7fc56'];
  for(let j=0;j<7;j++){let a=[2,4,3,6,4,2,3][j];for(let i=0;i<a;i++){let xx=j*13,yy=-i*8;g.fillStyle='#271343';g.fillRect(xx,yy,13,9);g.fillStyle=tone[(j+i*2)%4];g.fillRect(xx+1.2,yy+1.2,10.6,6.6)}}
 })
}
function nib(g,x,y,s,col){local(g,x,y,s,.31,()=>S(g,'M-3 -1 L4 -17 2 -4 10 -8 -1 14 1 0Z',col,'#1b1537',1.15))}
function shooting(g,d,c,w=2){curve(g,d,c,w+2);curve(g,d,'#fff4d4',w*.65)}
function burst(g,x,y,r){
 for(let k=0;k<21;k++){let a=k*2.399,t=r*(.42+.56*Math.abs(Math.sin(k*5.3)));const u=x+t*Math.cos(a),v=y+t*Math.sin(a);
 curve(g,'M'+[x+t*.3*Math.cos(a),y+t*.3*Math.sin(a)]+' Q'+[(u+x)*.5,(v+y)*.5-4]+' '+[u,v],k%2?'#ffe880':'#ffc9b4',1.75);
 circle(g,u,v,k%2?2.4:1.6,'#fffbd3')}
 sparkle(g,x,y,.16*r,'#ffbf60')
}
function checkRibbon(g,x,y,s,r){
 local(g,x,y,s,r,()=>{for(let j=0;j<9;j++)for(let i=0;i<2;i++){
  let f=t=>Math.sin(t*.59)*7+i*12,l=j*12;
  S(g,'M'+[l,f(j)]+' L'+[l+12,f(j+1)]+' '+[l+12,f(j+1)+12]+' '+[l,f(j)+12]+'Z',(i+j)%2?'#20232a':'#fff2d7',(i+j)%2?'#20232a':'#fff2d7',.8)
 }})
}
function dustLine(g,p,co,t){
 let [x,y]=p;curve(g,'M'+[x,y]+' C'+p.slice(2),co+'8b',1.4);
 trail(g,p,49,co+'b3',22,3.3);
 for(let f of [.04,.25,.47,.68,.88]){let [u,v]=B3(p,f);if(t==='snow')snowStar(g,u,v,5+f*12);else sparkle(g,u,v,5+f*10,co)}
}
function newMini(g,id){
 let cx=615;
 if(id==='18'){
  for(let [x,y,s]of [[515,48,14],[452,72,7],[534,336,14],[463,359,11],[427,337,8],[631,351,8]])snowStar(g,x,y,s);
  shooting(g,'M632 316 Q511 351 356 343','#6cbed9',2.6)
 }else if(id==='19'){
  for(let [x,y,r]of [[520,47,12],[461,61,7],[586,349,15],[500,353,18],[412,337,11]])charmCoin(g,x,y,r);
  curve(g,'M387 323q52 26 92 6 t101 6','#f09aad',3.3)
 }else if(id==='20'){
  charm(g,20,458,311,158,81);for(let i=0;i<3;i++)curve(g,'M487 '+(47+6*i)+'q51 -26 102 5',['#ec8393','#eab962','#9ed8d7'][i],5)
 }else if(id==='21'){
  charm(g,27,463,310,186,82);trinket(g,564,355,9,'white');trinket(g,603,339,6,'gold');trinket(g,521,53,10,'pink')
 }else if(id==='22'){
  for(let [x,y,r] of [[522,38,10],[489,67,7],[533,337,17],[420,343,16],[487,361,10],[392,327,6],[586,339,10]])trinket(g,x,y,r,'gold')
 }else if(id==='23'){
  soundchip(g,396,359,1.18,-.12);soundchip(g,509,347,1.08,.13);nib(g,514,57,1.47,'#eeff69')
 }else if(id==='24'){burst(g,428,343,31);burst(g,518,349,28);burst(g,502,44,23);burst(g,581,359,14)}
 else if(id==='25'){
  checkRibbon(g,421,326,1.32,.024);charm(g,28,560,313,74,66);
  for(let i=0;i<3;i++)curve(g,'M'+[398+i*19,40+i*9]+'h127',['#dc2533','#d48714','#243932'][i],4)
 }
 charm(g,id,cx,2,139,88)
}
function newFront(b,h,o,id,a){
 h.save();h.translate(48,114);
 const [x,y]=Object.values(a)[0],pink='#ffb1ce',gold='#ffcf63',ice='#a2f4ff',aqua='#5aede9',violet='#d5a2ff';
 if(id==='18'){

   /* HI-bridge 1 */
   // 右侧雪浪上抛，入冰晶前掠过一弯极光。
   const snow=[847,99,1056,325,738,391,x-23,y-91];
   const path='M847 99 C'+snow.slice(2);
   curve(b,path,tonal(b,0,90,0,y,['#d6faff38','#98dcfb88','#71e5ffbb','#eefaff18']),3.7);
   trail(b,snow,82,'#dff7ffc1',38,4.55);
   for(let t of [.09,.26,.51,.72,.9]){const [u,v]=B3(snow,t);snowStar(b,u,v,9+8*(1-t));sparkle(b,u+18,v-17,6,'#b5ebff')}
   const arc='M'+[x-80,y+31]+' Q'+[x-66,y-124,x+13,y-157]+' Q'+[x-29,y-105,x-31,y-28]+'Z';
   S(b,arc,tonal(b,x-82,y,x,y-150,['#ddffff02','#a9f1ff75','#fcfeffca']));
   for(let j=0;j<3;j++){
     const p='M'+[864+16*j,1033+27*j]+' C'+[1022+j*11,1199,981+j*10,1480,837+j*42,1596];
     curve(h,p,tonal(h,0,1060,0,1600,['#e9fffb20','#c4f6ff','#7dc1e9','#ebf7ff66']),6-j*1.4);
   }
   for(let [u,v,r]of [[26,1318,11],[46,1470,14],[901,1493,16],[956,1520,19],[780,1590,9],[861,1581,12],[44,1573,21],[182,1601,9]])snowStar(h,u,v,r);
   charm(h,18,119,1537,88,84,.11);
 }else if(id==='19'){
   const path=[884,0,969,45,987,227,x,y];
   let wave='M884 0';for(let i=0;i<192;i++){let [u,v]=B3(path,i/191);wave+=' L'+[u+Math.sin(i*.6)*13,v+Math.cos(i*.6)*8]}
   curve(h,wave,'#ae487f',6.1);curve(h,wave,'#ffb3d5',3.5);
   for(let [u,v,r] of [[722,115,22],[680,44,10],[930,265,14],[950,750,18],[24,1220,12],[32,1361,25],[49,1469,14],[104,1573,34],[159,1598,15],[217,1578,21]])charmCoin(h,u,v,r);
   for(let [u,v,r]of [[723,78,9],[961,684,16],[18,1420,12],[943,1495,10]])diamond(h,u,v,r,'#fff5c2')
 }else if(id==='20'){

   // 云尾在左侧卷成小涡，再沿外缘从右下角飞出。
   const shades=['#ff9ea1','#ffdf8e','#adede4'];
   for(let j=0;j<3;j++){
     const d='M'+[123+15*j,42]+' C'+[-14+12*j,197,-7+16*j,340,48+6*j,421]+' C'+[109,497-4*j,130,394,65,430+j*4]+' Q'+[13+j*13,463,10+9*j,581];
     curve(b,d,tonal(b,0,50,0,581,[shades[j]+'5d',shades[j],shades[j]+'eb','#ffc19600']),5.4);
     const e='M'+[873+15*j,1065]+' C'+[1096+10*j,1241,780+19*j,1435,924+10*j,1553];
     curve(h,e,tonal(h,0,1065,0,1560,['#ffd09900',shades[j],shades[j]]),6.3-j);
   }
   trail(b,[144,74,4,181,14,338,64,434],43,'#ffe2b1cc',43,3.4);
   for(let [u,v,r]of [[68,182,11],[98,257,6],[59,332,18],[18,376,7],[109,447,10],[x,y,11]])sparkle(b,u,v,r,gold);
   charm(h,20,905,1520,139,103);charm(h,20,776,1553,88,69,.12);
   for(let [u,v,r]of [[942,1282,9],[899,1414,11],[759,1549,10],[821,1577,8]])sparkle(h,u,v,r,gold);
 }else if(id==='21'){

   // 以奶油花下缘为起点，用连续收尖的裱花褶连接主图真实花瓣。
   const p=[834,119,1035,253,778,546,x+43,y+6];
   for(let j=28;j>=0;j--){
     const t=j/28,[u,v]=B3(p,t),[u1,v1]=B3(p,t+.012);
     const sc=(.65+.42*Math.pow(2*t-1,2)+.20*t);
     local(b,u+Math.sin(j*.9)*4,v,sc,Math.atan2(v1-v,u1-u)-1.28,()=>{
       S(b,'M-4 -21 C-21 -10 -23 6 -12 17 Q-3 26 8 19 C26 10 17 -7 3 -21Z',tonal(b,-17,0,17,0,['#bd763f','#ffe18d','#fff5dd','#ffdca9','#c37440']));
       S(b,'M-4 -21Q-24 -3 -10 14Q-13 2 1 -10Q8 -16 -4 -21Z','#fff8e9');
       curve(b,'M10 -11Q-16 3 -2 14','#fff7df',4)
     })
   }
   for(let i=1;i<17;i++){
     const [u,v]=B3(p,i/17),r=4+Math.abs(Math.cos(i*7.2))*6;
     trinket(b,u+(i%2?-1:1)*(19+r),v,r,i%3===1?'gold':i%3===2?'white':'pink')
   }
   for(let [u,v,r] of [[10,1179,10],[29,1277,8],[13,1409,11],[94,1542,10],[177,1590,8],[910,1460,14],[954,1358,8],[952,1203,11]])trinket(h,u,v,r,u%2?'gold':'white');
   charm(h,27,101,1526,174,106,-.08);charm(h,27,855,1537,135,95,.04);
 }else if(id==='22'){
   const path=[858,97,1017,210,773,502,x,y];
   for(let j=1;j<24;j++){let [u,v]=B3(path,j/24),r=4+(j*17)%11;u+=Math.cos(j*4)*47;if(j%3)bubble4(b,u,v,r);else trinket(b,u,v,r,'gold')}
   for(let [u,v,r]of [[-9,973,11],[14,1197,16],[5,1305,17],[42,1375,10],[40,1474,23],[169,1588,13],[226,1595,22],[288,1579,7],[936,1297,28],[943,1494,13],[981,1430,9]])bubble4(h,u,v,r);
   charm(h,22,55,1496,111,112,-.13)
 }else if(id==='23'){
   for(let [u,v,r]of [[678,58,2.3],[729,119,1.4],[932,259,2.4],[913,475,1.32],[932,529,1.9],[918,635,2.31],[x,y-105,1.35]])nib(b,u,v,r,u%2?'#ff6077':'#e6ff45');
   for(let j=0;j<13;j++){let yy=193+j*31;confetti(b,899+37*Math.cos(j*2.7),yy,7,j*.7,[pink,'#bafd3c','#4ef8f7'][j%3])}
   soundchip(h,17,1582,1.25,.13);soundchip(h,786,1600,1.30,-.09);nib(h,39,1335,2.17,'#eeff3b');nib(h,921,1372,2.1,'#fff86a');nib(h,976,1215,1.65,'#ff4cad');nib(h,247,1589,2.43,'#ecff2c')
 }else if(id==='24'){
   const path=[816,178,1002,305,848,526,x,y];shooting(b,'M816 178 C1002 305 848 526 '+[x,y],'#de9070',1.4);
   trail(b,path,66,'#ffe991d9',44,3.4);for(let j of [.05,.32,.84,.98]){let [u,v]=B3(path,j);sparkle(b,u,v,j*13+5,'#ffd885')}
   burst(h,25,1377,58);burst(h,52,1518,38);burst(h,191,1587,38);burst(h,921,1413,46);burst(h,918,1558,47);
   for(let [u,v,r]of [[24,1231,11],[18,1451,10],[63,1495,5],[811,1587,14],[77,1583,7],[250,1578,10]])sparkle(h,u,v,r,gold)
 }else if(id==='25'){

   // 车尾的金属反光沿左边收束到旗杆，信号灯呼应气泡祝福。
   for(let j=0;j<3;j++){
     const s=['#ea5c27','#ffd46b','#fff6cb'][j];
     const p='M'+[30+10*j,63]+' C'+[14+10*j,493,15-15*j,y-132,37+10*j,y-64]+' Q'+[61+12*j,y-13,x+7*j,y+8*j];
     curve(b,p,tonal(b,0,75,0,y,[s+'ce',s+'6a',s+'cd',s+'00']),2+1.7*j)
   }
   local(b,34,331,1,0,()=>{
     S(b,'M-22-42A22 22 0 0 1 22-42V42A22 22 0 0 1-22 42Z','#181d20',goldInk(b,-20,-63,37,129),3);
     for(const [j,c] of ['#973e2e','#966228','#4aff99'].entries()){
       const v=(j-1)*39;
       if(j===2){let gl=b.createRadialGradient(0,v,6,0,v,47);gl.addColorStop(0,'#65ff96b8');gl.addColorStop(1,'#52ff8600');circle(b,0,v,47,gl)}
       circle(b,0,v,14,c);ring4(b,0,v,15,'#ffd89899',1);circle(b,-4,v-5,4,j===2?'#f2ffdf':'#ffdbae88')
     }
   });
   for(let [u,v,r]of [[67,568,5],[46,788,7],[105,943,10]])sparkle(b,u,v,r,'#ffbe62');
   checkRibbon(h,49,1544,1.48,.2);
   for(let j=0;j<3;j++){
     const p='M'+[860+22*j,1077]+' C'+[1057+8*j,1275,991,1504+16*j,838+23*j,1577+8*j];
     curve(h,p,tonal(h,0,1088,0,1584,['#ffa44f00',['#741d16','#ffc67a','#fff6dd'][j],'#ffedb1']),j===1?8:3.4)
   }
   checkRibbon(h,840,1563,.99,-.42);
 }
 charm(h,id);h.restore()
}


const SONG={"28":{"name":"燕子捎春","focus":64,"pts":{"pin":["飞燕衔着的嫩柳枝",711,746]},"tip":"嫩柳从燕子嘴边斜垂，柳叶沿风落在气泡底边。","group":"K","mark":[457,21,409,404]},"29":{"name":"桥头等你","focus":58,"pts":{"pin":["桥栏间的手提纸灯",506,815]},"tip":"金粉从灯穗散开，落入墨蓝水纹。","group":"K","mark":[988,18,221,414]},"30":{"name":"归舟载月","focus":68.5,"pts":{"pin":["莲灯烛火",557,1041]},"tip":"一点烛光沿岸漂下，朱红花瓣浮在水波上。","group":"K","mark":[21,536,397,294]},"32":{"name":"雪落廊檐","focus":60,"pts":{"pin":["羊鼻前的覆雪红梅",642,734]},"tip":"落雪和梅瓣从画面边角飘到下方，保留几颗朱红花蕊。","group":"K","mark":[898,479,393,350]},"34":{"name":"溪山听瀑","focus":65,"pts":{"pin":["掌心接住的瀑布水花",575,854]},"tip":"让翠鸟从右上方朝瀑布的方向俯冲。鸟喙下方溅出的水珠由疏到密，汇入瀑布顶端，气泡下沿留下三笔水纹。","group":"L","mark":[476,19,347,395]},"35":{"name":"云梯摘星","focus":61,"pts":{"pin":["指尖递出的金星",532,791]},"tip":"星光沿台阶上升，化作金色小星落在气泡下缘。","group":"L","mark":[895,53,403,342]},"37":{"name":"碧潭探锦","focus":67.5,"pts":{"pin":["探出水面的锦鲤嘴尖",465,990]},"tip":"鱼尾散出青金水珠，底部画出一弯金色水波。","group":"L","mark":[480,455,347,395]},"39":{"name":"海棠簪喜","focus":69,"pts":{"pin":["羊耳畔海棠花心",382,870]},"tip":"三两片海棠从画外飘向羊的耳边。","group":"M","mark":[56,59,352,349]},"40":{"name":"蝶落牡丹","focus":67,"pts":{"pin":["羊鼻尖的浅黄色蝴蝶",547,843]},"tip":"让羊鼻尖的小黄蝶沿淡金色花粉与飘散的牡丹瓣向右上飞，画外只留一只沾光的黄蝶和两片淡粉花瓣。","group":"M","mark":[444,58,420,364]},"42":{"name":"桂香入盏","focus":68,"pts":{"pin":["白瓷盏上方的金桂",495,881]},"tip":"四瓣桂花与细小金蕊向下飘落，在底边聚成一簇。","group":"M","mark":[29,490,364,352]},"43":{"name":"柿柿相拥","focus":68,"pts":{"pin":["怀中熟柿的果梗",519,919]},"tip":"弧形小果梗和墨叶之间落下两枚圆润的小柿子。","group":"M","mark":[458,476,387,327]},"44":{"name":"玉兰听春","focus":66,"pts":{"pin":["玉兰枝上长尾鸟的喙",665,786]},"tip":"细长的尾羽引出几片暖白色玉兰花瓣。","group":"M","mark":[915,479,376,368]},"45":{"name":"妙笔生花","focus":62,"pts":{"pin":["梅花花心",285,817]},"tip":"墨滴在枝头停顿，收笔处开出一朵朱梅。","group":"N","mark":[24,17,382,399]},"46":{"name":"鼓动新春","focus":63,"pts":{"pin":["鼓槌触点",471,945]},"tip":"小鼓边的红缎与画中鼓槌呼应，金色声浪溅出边界。","group":"N","mark":[459,43,403,366]},"47":{"name":"一扇生风","focus":55.8,"pts":{"pin":["相牵的前蹄",538,737]},"tip":"金色扇骨随风打开，墨竹叶在风里打着旋落下。","group":"N","mark":[895,47,415,368]},"48":{"name":"福禄入怀","focus":60,"pts":{"pin":["葫芦口",627,577]},"tip":"葫芦旁的藤须放出一线流金，碎金沿着红绳向下飘。","group":"N","mark":[35,455,354,410]},"49":{"name":"鱼灯照夜","focus":60,"pts":{"pin":["鱼灯穗尾",604,811]},"tip":"一尾发光的鱼摇动尾穗，金色鳞片贴着红穗落在底角。","group":"N","mark":[471,444,382,420]},"50":{"name":"金雨迎新","focus":67,"pts":{"pin":["袋口金雨",497,925]},"tip":"延长画面右侧扬起的金雨，在右上缘散成开屏般的半束流金。碎金沿斜线落回打开的红纸里，气泡下方以短促的金弧收尾。","group":"N","mark":[908,445,363,408]},"51":{"name":"云上来信","focus":63,"pts":{"pin":["纸飞机",748,674]},"tip":"纸飞机拖一条弯弯的虚线，从云头折回一颗红心。","group":"P","mark":[31,114,384,238]},"52":{"name":"蓝鲸假期","focus":62,"pts":{"pin":["鲸背喷泉",645,855]},"tip":"微型蓝鲸吐出蓝绿色水珠，白色浪花托住气泡下沿。","group":"P","mark":[473,36,383,321]},"53":{"name":"柠檬小径","focus":63,"pts":{"pin":["柠檬枝",739,684]},"tip":"两片绿叶和一朵白色雏菊飘向下方的小柠檬。","group":"P","mark":[912,46,362,344]},"54":{"name":"晚风邮局","focus":65,"pts":{"pin":["信封",640,882]},"tip":"信鸽落下几根白羽，底边接住一封红心封缄的信。","group":"P","mark":[54,470,365,361]},"55":{"name":"蘑菇夜灯","focus":67,"pts":{"pin":["手心灯光",407,932]},"tip":"提灯里的金色萤火绕着红蘑菇逐渐飞远。","group":"P","mark":[468,486,355,345]},"56":{"name":"初雪列车","focus":64,"pts":{"pin":["掌心雪花",568,839]},"tip":"把落到掌心的一颗雪花由小到大向右上排列，越靠近画外冰晶的层次越清晰，气泡下边保留积雪的短短一段铁轨。","group":"P","mark":[898,462,376,373]},"57":{"name":"飞天散花","focus":55,"pts":{"pin":["羊鼻尖上的胭脂色花瓣",679,752]},"tip":"宝相花瓣从篮口一路飘向主图，石绿与朱红细带在底角交错。","group":"Q","mark":[16,37,420,370]},"59":{"name":"九色鹿鸣","focus":61,"pts":{"pin":["白鹿正轻嗅的掌中嫩芽",578,856]},"tip":"蹄下飘出几朵青金流云，云尾点上金砂。","group":"Q","mark":[883,32,416,391]},"60":{"name":"丝路驼铃","focus":51,"pts":{"pin":["骆驼颈前的大铜铃",750,932]},"tip":"用编织的红金铃绳把右上方的铜铃一路接到骆驼颈间。细穗和沙粒顺着驼队前进的方向向后飘，线条使用同样的壁画设色。","group":"Q","mark":[83,453,290,412]},"61":{"name":"莲台拾光","focus":54,"pts":{"pin":["主角与羊之间的宝珠",473,748]},"tip":"珠光顺着莲瓣落下，底角留下两三片青金瓣叶。","group":"Q","mark":[446,464,419,377]},"62":{"name":"月牙泉畔","focus":62,"pts":{"pin":["贴近碧泉飞过的燕子",785,814]},"tip":"羽毛层叠，流沙线在底角汇成一弯碧泉。","group":"Q","mark":[885,450,418,407]},"63":{"name":"金山入怀","focus":64.3,"pts":{"pin":["掌心金山的主峰",494,800]},"tip":"从掌中山峰的轮廓延伸低伏的金色山脊，借右边的云海抬升到上方山形。用香槟金、赭金两层远近峰线，山脚碎金向下收细。","group":"R","mark":[36,43,383,354]},"64":{"name":"聚宝生辉","focus":60.2,"pts":{"pin":["两枚元宝中间跃起的方孔金钱",522,793]},"tip":"让几枚方孔金钱从聚宝盆逐枚飞起，绕过小羊头顶的空处，沿右边缘汇入画外的金元宝。用盆边的漆金纹收束气泡底部。","group":"R","mark":[466,92,389,278]},"65":{"name":"玉叶添金","focus":63.4,"pts":{"pin":["一起托起的金色银杏叶",523,852]},"tip":"沿右侧银杏树枝自然抽出两根金色细枝，枝端长出两片扇形金叶。落叶由大到小，落向两人中间那枚银杏叶。","group":"R","mark":[901,36,371,374]},"66":{"name":"如意连绵","focus":64.3,"pts":{"pin":["白玉如意云头的金牡丹",657,886]},"tip":"把玉如意柄上的红流苏转成左侧的垂绳，云头与绛红丝结间交替穿上金珠和半透白玉珠。下沿以两道同向小云纹收尾。","group":"R","mark":[36,474,368,365]},"67":{"name":"金穗满仓","focus":62,"pts":{"pin":["小羊鼻尖前的金色稻穗",564,804]},"tip":"从角色手里的一束稻穗向左上方接出描金穗梗，让散开的稻粒落回原来那一捧稻谷，画外露出带红结的金穗。","group":"R","mark":[460,464,391,379]},"68":{"name":"锦上生辉","focus":63.8,"pts":{"pin":["凤喙与指尖相遇处",466,759]},"tip":"顺着凤凰的右翼延伸两道细金线，碎金沿翼尖逐渐凝成一根有赤金羽眼的翎羽。气泡上沿露金羽，下沿只留羽尖和少量金屑。","group":"R","mark":[897,448,386,400]},"69":{"name":"一钓就中","focus":65,"pts":{"pin":["鱼线落点",478,1106]},"tip":"用鱼竿将开字扣钓起来，掠起水花，外侧锦鲤翻身跃起。","group":"S","mark":[65,33,300,394],"endcap":[12,196,417,170]},"70":{"name":"一浇就开","focus":65,"pts":{"pin":["花朵中心上沿",478,1106]},"tip":"细水落在金扣上，扣子成了大花的花心，外侧蜜蜂飞过来采蜜。","group":"S","mark":[480,53,360,348],"endcap":[440,186,425,180]},"71":{"name":"雪坡冲刺","focus":65,"pts":{"pin":["雪道终点",478,1106]},"tip":"角色与小羊顺着红包弧线从两侧滑向金扣，奖牌弹起，外侧雪板跟着转身。","group":"S","mark":[935,37,280,380],"endcap":[884,190,423,168]},"72":{"name":"唱片开场","focus":65,"pts":{"pin":["唱片边缘",478,1106]},"tip":"金扣成为黑胶唱片的标签，唱针落下转动，外侧音符跳起来。","group":"S","mark":[57,480,318,318],"endcap":[11,518,413,149]},"75":{"name":"灯门初见","focus":66,"pts":{"pin":["发光的小羊纸灯",500,932]},"tip":"从灯门的屋脊接出一条像素灯绳，羊灯的灯穗与画内手提灯上下呼应，暖光轮廓只用方形像素。","group":"T","mark":[67,26,325,409]},"76":{"name":"糖画小摊","focus":64,"pts":{"pin":["琥珀糖画与羊鼻相触处",579,839]},"tip":"在右上用与街景相同的方形像素画一把微倾的小铜勺，琥珀糖浆沿右边缘滴回铜锅，几点糖光从锅边跳到小羊鼻尖的糖画上。气泡也用铜勺和金色糖滴。","group":"T","mark":[489,61,337,357]},"78":{"name":"星河放灯","focus":71,"pts":{"pin":["粉莲河灯烛火",554,1046]},"tip":"从画中刚放开的莲灯引出阶梯状水面涟漪，一条像素水波延出画框，托起第二盏小莲灯。","group":"T","mark":[40,524,378,273]},"80":{"name":"满城花火","focus":65.4,"pts":{"pin":["小羊灯笼顶部的挂扣",822,992]},"tip":"把夜空中最亮的焰火沿升空轨迹续到上沿，使用蓝紫、洋红、橙黄三色像素星点交错绽放。","group":"T","mark":[898,475,382,335]},"81":{"name":"东方饭店","focus":62,"pts":{"pin":["食指与铃顶",483,1106]},"tip":"黄扣作为服务铃，红弧变成扇形金边的礼宾台。按铃时两侧金线依次亮起，画外黄铜钥匙来回轻摆。","group":"U","mark":[58,45,300,375]},"82":{"name":"春日专列","focus":60.5,"pts":{"pin":["黄铜车灯上沿",479,1052]},"tip":"以金扣为车头灯，红弧铺成双轨；按下时车灯亮起来，挂件里的小火车沿弯轨跑过。","group":"U","mark":[460,27,376,374]},"83":{"name":"醒狮争彩","focus":63,"pts":{"pin":["绣球与双狮",479,941]},"tip":"金扣包在彩绣球里，两边红绸连到弧形鼓面。绣球一弹，鼓钉依次发亮，画外狮头点头接彩。","group":"U","mark":[909,49,369,361]},"84":{"name":"扬帆掌舵","focus":64,"pts":{"pin":["船舷与舵轮",479,996]},"tip":"以金扣为舵轮中轴，白浪沿红弧向前涌。舵轮转动，画外的红帆船跟着转舵。","group":"U","mark":[41,470,356,361]},"85":{"name":"扭出福气","focus":64,"pts":{"pin":["扭蛋滑道",478,1040]},"tip":"用黄扣当扭蛋旋钮、红弧当滚珠滑道，扭动旋钮，一颗小羊扭蛋从滑道跳出，画外扭蛋一起翻滚。","group":"U","mark":[477,483,337,343]},"86":{"name":"新年合照","focus":63.5,"pts":{"pin":["相机闪光灯",794,861]},"tip":"金扣与相机镜头重合，红弧上铺一条有齿孔的彩色胶卷。按快门，光圈收拢，画外相机闪一下，底部胶片向前过片。","group":"U","mark":[890,518,398,263]},"198":{"group":"新稿","publicId":"Q08","sr":"Q","kind":"clock","name":"拨动秒针","tip":"钟摆金属吊杆与刻度沿右边伸出，金色开钮和钟摆同步摆动，红弧形成钟摆的运动轨迹。","sign":1,"shift":114,"focus":64.9,"pts":{"pin":["钟摆摆动的弧线和按钮外圈",498,957]}},"207":{"group":"新稿","publicId":"R07","sr":"R","kind":"pixel","name":"追一盏星","tip":"孔明灯的火芯留下一路橙色像素火星，顺着灯的升势掠过右侧屋檐，在上沿升起。","sign":1,"shift":91,"focus":64,"pts":{"pin":["手边孔明灯升起的火星",684,626]}},"208":{"group":"新稿","publicId":"R08","sr":"R","kind":"pixel","name":"夜市收摊","tip":"糖衣上的碎金光从最上面一颗山楂往左上方跳动，顺势串起一支带高光的像素糖葫芦。","sign":-1,"shift":75,"focus":64,"pts":{"pin":["最上方糖葫芦的糖光",393,795]}},"301":{"group":"新稿","publicId":"B01","sr":"B","kind":"heart","name":"抱个满怀","tip":"让两颗小绒心从靠垫的红色绒边向右上方浮起，最后一颗系上细红结。","sign":1,"shift":82,"focus":64,"mark":[47,63,360,319],"sheet":"nxB","pts":{"pin":["脸颊与爱心靠枕",452,970]}},"302":{"group":"新稿","publicId":"B02","sr":"B","kind":"ribbon","name":"开出惊喜","tip":"把礼花筒爆出的弯纸带接过左边缘，红金小纸屑顺着旋转方向飞出。","sign":-1,"shift":24,"focus":61,"mark":[499,33,337,378],"sheet":"nxB","pts":{"pin":["礼花筒出口",247,669]}},"304":{"group":"新稿","publicId":"B04","sr":"B","kind":"bloom","name":"藏在头顶","tip":"拾起羊嘴边飞出的茶花花瓣，沿着一阵小风在右上重新合成一朵红山茶。","sign":1,"shift":0,"focus":63,"mark":[1360,54,377,316],"sheet":"nxB","pts":{"pin":["羊嘴里的山茶花瓣",633,654]}},"305":{"group":"新稿","publicId":"B05","sr":"B","kind":"rope","name":"躲猫猫","tip":"借用右侧幕绳的垂直方向，把同色金穗蝴蝶结挂上帘头，末端留下轻晃的金珠。","sign":1,"shift":130,"focus":65,"mark":[32,486,381,350],"sheet":"nxB","pts":{"pin":["左侧幕布上的帷绳",897,173]}},"306":{"group":"新稿","publicId":"B06","sr":"B","kind":"bubble","name":"吹个心愿","tip":"让小羊蹄尖的小圈泡泡越飘越大，在上方叠成两颗能映出红光的透明气泡。","sign":-1,"shift":86,"focus":64,"mark":[476,498,361,332],"sheet":"nxB","pts":{"pin":["小羊蹄尖的透明泡泡",246,479]}},"307":{"group":"新稿","publicId":"B07","sr":"B","kind":"candy","name":"甜蜜对碰","tip":"奶糖右侧的糖丝画出两道细弧，拧成糖纸的旋纹，末端停一枚红白旋糖。","sign":1,"shift":152,"focus":63.6,"mark":[908,513,404,294],"sheet":"nxB","pts":{"pin":["轻轻拉开的奶糖",796,1010]}},"308":{"group":"新稿","publicId":"B08","sr":"B","kind":"seal","name":"朱印落福","tip":"将印面上的梅花沿右侧一朵朵拓出，最上方露出压下去的小狮钮朱印。","sign":1,"shift":140,"focus":67.1,"mark":[1396,470,330,373],"sheet":"nxB","pts":{"pin":["朱色印章下显出的梅花金纹",771,1084]}},"311":{"group":"新稿","publicId":"C01","sr":"C","kind":"bead","name":"龙珠引春","tip":"在纸龙前方留一颗青花焰珠，让三圈镂空火纹顺着龙口的朝向逐级抬升。","sign":-1,"shift":14,"focus":64,"mark":[37,69,408,395],"sheet":"nxC","pts":{"pin":["龙嘴前方",109,649]}},"312":{"group":"新稿","publicId":"C02","sr":"C","kind":"cut","name":"剪出一串福","tip":"纸羊尾巴勾住边缘的红色折纸带。折痕一明一暗，上沿再展开三只连纸羊。","sign":1,"shift":12,"focus":62,"mark":[516,183,486,205],"sheet":"nxC","pts":{"pin":["右侧连折纸羊的末端",871,939]}},"313":{"group":"新稿","publicId":"C03","sr":"C","kind":"theatre","name":"帘上小戏","tip":"从戏台右檐牵出金色提线，线上端落一匹剪影马。下沿只露出两齿镂空戏台纹。","sign":1,"shift":2,"focus":64,"mark":[1046,74,486,391],"sheet":"nxC","pts":{"pin":["影幕上的马头",885,453]}},"314":{"group":"新稿","publicId":"C04","sr":"C","kind":"ruby","name":"榴花有喜","tip":"让石榴籽顺着果瓣弹起，朱红色籽粒沿左边缘由小变大，聚成一枝花果。","sign":-1,"shift":93,"focus":63.4,"mark":[12,544,486,414],"sheet":"nxC","pts":{"pin":["石榴裂口弹起的籽",101,653]}},"315":{"group":"新稿","publicId":"C05","sr":"C","kind":"horse","name":"走马看春","tip":"接住灯座上跑出来的马纹，沿透光窗棂留下几枚短短的金色足印，纸马从上沿跃起。","sign":1,"shift":0,"focus":57,"mark":[519,553,494,403],"sheet":"nxC","pts":{"pin":["走马灯右上方的弧光",875,611]}},"316":{"group":"新稿","publicId":"C06","sr":"C","kind":"wing","name":"纸上人间","tip":"用书页折过的暖白纸角接出一道纸燕飞行线，尾羽的镂空花纹与飞檐相扣。","sign":-1,"shift":0,"focus":62,"mark":[1039,537,466,368],"sheet":"nxC","pts":{"pin":["从书页飞出的燕子",158,814]}},"317":{"group":"新稿","publicId":"C07","sr":"C","kind":"bloom","name":"花馍点红","tip":"从花馍的红色花心接出一簇朱红小花，像逐层蒸开的花瓣向上展开。","sign":1,"shift":9,"focus":60,"mark":[35,49,369,342],"sheet":"nxX1","pts":{"pin":["最高一层牡丹花馍的花蕊",551,739]}},"321":{"group":"新稿","publicId":"D01","sr":"D","kind":"yarn","name":"毛线快跑","tip":"让地上的珊瑚红毛线从左侧继续绕圈，缠回画框上方的针插线团，细绒毛沿线受光。","sign":-1,"shift":63,"focus":56,"mark":[89,44,373,435],"sheet":"nxD","pts":{"pin":["从地面滚出的毛线",0,986]}},"322":{"group":"新稿","publicId":"D02","sr":"D","kind":"stitch","name":"再睡五分钟","tip":"左上角的月牙睡在云上，右边枕旁只留一只小闹钟，提环上方留空。","sign":1,"shift":89,"focus":63,"mark":[592,71,345,393],"sheet":"nxD","pts":{"pin":["拼布被角的缝线",895,699]}},"323":{"group":"新稿","publicId":"D03","sr":"D","kind":"steam","name":"面包好了","tip":"暖白色的毡绒蒸汽从羊角包尖端盘起，在左上露出金黄色的羊角形。","sign":-1,"shift":85,"focus":57,"mark":[1057,98,417,336],"sheet":"nxD","pts":{"pin":["烤盘左侧升起的白汽",252,1058]}},"324":{"group":"新稿","publicId":"D04","sr":"D","kind":"snow","name":"鼻尖下雪","tip":"小羊鼻尖抖起几团毛毡雪，飞雪把胡萝卜送到右上角，留一点翠绿叶。","sign":1,"shift":62,"focus":64,"mark":[104,556,362,413],"sheet":"nxD","pts":{"pin":["羊鼻尖前的胡萝卜",705,838]}},"325":{"group":"新稿","publicId":"D05","sr":"D","kind":"star","name":"月牙摇篮","tip":"把右侧月牙尖上已有的绳继续向上拉，让金色布星垂在同一条缝线上。","sign":1,"shift":67,"focus":60,"mark":[577,551,376,394],"sheet":"nxD","pts":{"pin":["月牙吊床的尖角",882,512]}},"327":{"group":"新稿","publicId":"D07","sr":"D","kind":"stitch","name":"一针一心","tip":"缝纫机线轴上抽出的细线绕过羊角上方，沿右边轻轻拉紧，针脚越缝越密，最后缝成一颗布贴爱心。","sign":1,"shift":0,"focus":62,"mark":[921,59,377,329],"sheet":"nxX1","pts":{"pin":["缝纫机旁的爱心布贴",548,681]}},"332":{"group":"新稿","publicId":"E02","sr":"E","kind":"orbit","name":"观星有约","tip":"从望远镜镜口带出两条青蓝金边的轨道，转入右上角黄铜浑天仪。","sign":1,"shift":18,"focus":63,"mark":[547,21,432,455],"sheet":"nxE","pts":{"pin":["望远镜的大物镜",692,646]}},"336":{"group":"新稿","publicId":"E06","sr":"E","kind":"sky","name":"星河倾落","tip":"青釉水瓶的金色壶口向画内倾斜，星砂在右边缘汇入画中的一整道星瀑。","sign":1,"shift":13,"focus":61,"mark":[1057,557,451,407],"sheet":"nxE","pts":{"pin":["星砂瓶口流出的金砂",888,368]}},"337":{"group":"新稿","publicId":"E07","sr":"E","kind":"cloud","name":"云中坐","tip":"画中的如意云沿左侧翻卷，掐丝金线一直通到画外香炉的镂空炉盖。","sign":-1,"shift":89,"focus":62,"mark":[40,467,364,392],"sheet":"nxX1","pts":{"pin":["香炉口飘出的细烟",62,925]}},"338":{"group":"新稿","publicId":"E08","sr":"E","kind":"vine","name":"芳庭秋千","tip":"秋千上的金链与花蔓延伸到上边缘，落下一只衔枝的红釉鸾鸟。","sign":1,"shift":78,"focus":63,"mark":[465,467,393,390],"sheet":"nxX1","pts":{"pin":["秋千上的花蔓",853,266]}},"341":{"group":"新稿","publicId":"F01","sr":"F","kind":"steam","name":"围炉烤栗","tip":"从红泥炉口牵起一缕暖白水汽，带着星点火色，在左上落一小簇开口栗子。","sign":-1,"shift":158,"focus":68,"mark":[15,15,463,448],"sheet":"nxF","pts":{"pin":["炉口白汽与栗壳",207,1172]}},"342":{"group":"新稿","publicId":"F02","sr":"F","kind":"paw","name":"踏雪寻踪","tip":"把雪坡的足迹向左侧山坡接续，在红色山果梢头露出一只捧着松果的松鼠。","sign":-1,"shift":36,"focus":59,"mark":[525,35,442,437],"sheet":"nxF","pts":{"pin":["雪地足印和小松鼠",108,618]}},"344":{"group":"新稿","publicId":"F04","sr":"F","kind":"steam","name":"春饺出锅","tip":"饺子蒸汽从竹笼的边沿向右上方自然挥散，透过蒸汽露出小竹屉和半月饺子。","sign":1,"shift":69,"focus":62,"mark":[11,555,447,424],"sheet":"nxF","pts":{"pin":["蒸笼右侧的白汽",894,681]}},"346":{"group":"新稿","publicId":"F06","sr":"F","kind":"wing","name":"鼓楼醒春","tip":"古钟上沿回荡出两道轻薄赭金声纹，白鹭循声飞出左上角。","sign":-1,"shift":0,"focus":61,"mark":[1034,515,468,448],"sheet":"nxF","pts":{"pin":["铜钟上沿飞起的远鸟",77,600]}},"347":{"group":"新稿","publicId":"F07","sr":"F","kind":"bell","name":"清风秋千","tip":"檐角的铜铃绳向上接到画外瓷铃，红签飘动的角度与院中的风一致。","sign":-1,"shift":142,"focus":64.1,"mark":[1011,452,196,411],"sheet":"nxX1","pts":{"pin":["檐下的竹风铃",194,420]}},"351":{"group":"新稿","publicId":"G01","sr":"G","kind":"steps","name":"更上一阶","tip":"沿阶梯上方的光带接出逐级升起的窄金箔折线，最上一级刚好探出画外。","sign":1,"shift":176,"focus":64,"mark":[42,85,365,308],"sheet":"nxG","pts":{"pin":["最高一级的金色楼梯",924,726]}},"354":{"group":"新稿","publicId":"G04","sr":"G","kind":"rays","name":"金钥启程","tip":"从锁孔和门缝借一道直边高光，沿右侧露出精雕金钥匙的齿纹。","sign":1,"shift":146,"focus":68,"mark":[1342,127,412,186],"sheet":"nxG","pts":{"pin":["金锁孔边射出的光",916,796]}},"355":{"group":"新稿","publicId":"G05","sr":"G","kind":"grain","name":"惜时如金","tip":"沙漏上端飞出疏密变化的金砂，向边缘收拢成腰细而透亮的小沙漏。","sign":-1,"shift":193,"focus":71,"mark":[96,464,254,391],"sheet":"nxG","pts":{"pin":["玻璃腰部落下的金砂",113,756]}},"357":{"group":"新稿","publicId":"G07","sr":"G","kind":"grid","name":"共筑新城","tip":"从图纸边缘延展三根制图细线和一段圆规的圆弧，在右上落下金色圆规针脚。","sign":1,"shift":61,"focus":57,"mark":[942,456,320,399],"sheet":"nxG","pts":{"pin":["建筑设计桌的金线",816,786]}},"358":{"group":"新稿","publicId":"G08","sr":"G","kind":"bubble","name":"举杯同庆","tip":"从两只杯子轻碰处带出细碎金泡，在右上露出一高一低两只碰杯的剪影。","sign":1,"shift":171,"focus":65,"mark":[1346,483,406,344],"sheet":"nxG","pts":{"pin":["杯沿碰出的果汁水珠",510,943]}},"366":{"group":"新稿","publicId":"H06","sr":"H","kind":"snow","name":"水晶漫游","tip":"玻璃球面的一弧冷色高光沿右边缘升起，球内的飞雪随着弧度向外散开。","sign":1,"shift":0,"focus":58,"mark":[85,46,373,429],"sheet":"nxX2","pts":{"pin":["水晶球左上方的弧线",801,625]}},"367":{"group":"新稿","publicId":"H07","sr":"H","kind":"drop","name":"巨叶滑梯","tip":"叶尖的水珠大小错落地飞出边缘，最大的一粒和瓢虫同落在上沿的新叶上。","sign":1,"shift":66,"focus":56,"mark":[537,103,430,339],"sheet":"nxX2","pts":{"pin":["右侧芋叶上的露珠",888,568]}},"376":{"group":"新稿","publicId":"I06","sr":"I","kind":"pop","name":"爆米花雪","tip":"让刚炸开的爆米花沿一条抛物线落回右上方的小桶，纸桶红白条纹与画内一致。","sign":1,"shift":0,"focus":68,"mark":[74,535,390,439],"sheet":"nxX2","pts":{"pin":["刚爆开的一粒爆米花",730,792]}},"378":{"group":"新稿","publicId":"I08","sr":"I","kind":"jelly","name":"太空果冻","tip":"粉色果冻把星星软糖弹起，几颗透明糖珠沿上升方向逐渐缩小。","sign":1,"shift":0,"focus":60,"mark":[1053,565,444,404],"sheet":"nxX2","pts":{"pin":["果冻跳起的星形软糖",837,838]}},"388":{"group":"新稿","publicId":"J08","sr":"J","kind":"vine","name":"枇杷黄了","tip":"让那一枝压弯了的枇杷向左上方自然分杈，挂着两三颗清亮的熟果。","sign":-1,"shift":0,"focus":64,"mark":[450,21,430,412],"sheet":"nxX3","pts":{"pin":["树梢的熟枇杷",2,686]}},"397":{"group":"新稿","publicId":"K07","sr":"K","kind":"rope","name":"云上索桥","tip":"把右侧桥头的编绳接到云雾外的桥桩，金色捻纹呼应画中的藤索。","sign":1,"shift":0,"focus":65,"mark":[897,59,425,351],"sheet":"nxX3","pts":{"pin":["悬桥最外侧的藤索",931,781]}},"398":{"group":"新稿","publicId":"K08","sr":"K","kind":"notes","name":"松间抚琴","tip":"琴尾的弦波化为三道轻透的青金曲线，山雀擦着松针飞过上沿。","sign":-1,"shift":0,"focus":65,"mark":[1350,28,408,385],"sheet":"nxX3","pts":{"pin":["山雀飞离的琴尾",0,938]}},"408":{"group":"新稿","publicId":"L08","sr":"L","kind":"vine","name":"藤下听蜂","tip":"让藤花的卷须绕着一只小蜜蜂盘过边缘，上方露出一串带水光的紫藤花。","sign":-1,"shift":50,"focus":62,"mark":[463,452,373,403],"sheet":"nxX3","pts":{"pin":["指尖和藤花之间的小蜜蜂",87,207]}},"417":{"group":"新稿","publicId":"M07","sr":"M","kind":"plume","name":"抛起彩毽","tip":"彩毽的红翎扫出一截泼彩弧线，几丝翎毛沿右侧飞向最高点。","sign":1,"shift":0,"focus":61,"mark":[915,461,389,386],"sheet":"nxX3","pts":{"pin":["腾起的彩毽尾羽",682,608]}},"418":{"group":"新稿","publicId":"M08","sr":"M","kind":"pinwheel","name":"醒春风车","tip":"把手持风车带出的色弧接到左上角，让画外小风车和画中大风车向同一方向转。","sign":-1,"shift":18,"focus":65,"mark":[1384,467,328,392],"sheet":"nxX3","pts":{"pin":["风车彩叶带起的飞彩",154,250]}},"436":{"group":"新稿","publicId":"O06","sr":"O","kind":"rosette","name":"藻井映星","tip":"接续藻井的泥金莲瓣边线，铜镜反射的暖光沿莲瓣移至画外八瓣花心。","sign":1,"shift":37,"focus":62,"mark":[904,20,407,395],"sheet":"nxX4","pts":{"pin":["莲花藻井边上的金色光斑",694,515]}},"437":{"group":"新稿","publicId":"O07","sr":"O","kind":"ribbon","name":"胡旋踏锦","tip":"从左侧翻向上方的石绿与朱红飘带接出第二个回转，在画外打成舒展的描金绸结。","sign":-1,"shift":208,"focus":67.3,"mark":[1358,42,410,370],"sheet":"nxX4","pts":{"pin":["左侧转出的彩绸",123,447]}},"438":{"group":"新稿","publicId":"O08","sr":"O","kind":"wing","name":"壁上新彩","tip":"让正在上色的青鸟沿右侧飞离墙面，喙中的金枝带出几片薄薄金叶。","sign":1,"shift":106,"focus":64.5,"mark":[12,462,408,393],"sheet":"nxX4","pts":{"pin":["笔下展翅的青鸟",850,440]}},"447":{"group":"新稿","publicId":"P07","sr":"P","kind":"osmanthus","name":"金桂留香","tip":"细细的金桂枝从右上探出，金桂在画中的花枝上积成小簇，再洒落进手边的朱漆盒。","sign":1,"shift":129,"focus":63,"mark":[473,485,379,354],"sheet":"nxX4","pts":{"pin":["右侧树枝的金桂",681,527]}},"448":{"group":"新稿","publicId":"P08","sr":"P","kind":"wave","name":"螺钿献瑞","tip":"折屏上的鱼尾沿镶金浪线游到边框，螺钿虹光一层层从贝片转到鱼鳞。","sign":1,"shift":40,"focus":64.1,"mark":[927,463,364,392],"sheet":"nxX4","pts":{"pin":["折屏右端跃起的鲤鱼",780,471]}}},LIVE={"69":{"fig":"static/79481f5c0115d733955e2bb89d6ef368.webp","frame":[[57,4,637,765],[793,116,676,632]]},"70":{"fig":"static/06b2443922930c241fb1ed01786ef3be.webp","frame":[[101,0,606,770],[938,49,452,701]]},"71":{"fig":"static/47a4de772109697270b75c38c956b71b.webp","frame":[[36,0,676,763],[873,62,626,672]]},"72":{"fig":"static/e05841057086970a966820c59f6e95bc.webp","frame":[[60,0,592,769],[876,110,596,642]]},"81":{"arc":true},"82":{"arc":true},"83":{"arc":true},"84":{"arc":true},"85":{"arc":true},"86":{"arc":true},"198":{"arc":true,"stage":true}};
Object.assign(STORIES,SONG);
const TBox27=(function createT(meta){
 const TAU=Math.PI*2,PI=Math.PI,CX=478.5,CY=1257;
 const tau=x=>Math.sin(PI*unit(x)),unit=x=>Math.max(0,Math.min(1,x)),ease=x=>(x=unit(x),x*x*(3-2*x));
 const ramp=(t,a,b)=>ease((t-a)/(b-a)),pulse=(t,a,b)=>tau((t-a)/(b-a));
 const tone=['#653011','#d38324','#fff4ac','#ffc45c','#d47819','#743115','#f9bb4c'];
 const ivory=['#dfe7ff','#fffffa','#fff5e2','#d3cbe2','#94b4d9'];
 const has=id=>Object.hasOwn(meta,id);
 for(const [id,m] of Object.entries(meta)){
   SONG[id]=STORIES[id]=m;LIVE[id]={arc:true,toy:true};
 }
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
 const crops=new Map();
 function sprite(id){
   if(crops.has(id))return crops.get(id);
   const im=allDecos['Toy'+id],w=im.naturalWidth||im.width,h=im.naturalHeight||im.height;
   const c=cv(w,h),g=ctx(c);g.drawImage(im,0,0);const a=g.getImageData(0,0,w,h).data;
   let l=w,r=0,b=0,t=h;
   for(let y=0;y<h;y++)for(let x=0,p=(y*w)*4+3;x<w;x++,p+=4)if(a[p]>24){l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y)}
   c.width=0;if(l>=r||t>=b)throw Error('挂件没有可见区域 '+id);
   const k=Math.min(1,720/Math.max(r-l+1,b-t+1)),box=cv(Math.ceil((r-l+1)*k),Math.ceil((b-t+1)*k));
   ctx(box).drawImage(im,l,t,r-l+1,b-t+1,0,0,box.width,box.height);crops.set(id,box);return box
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
   if(meta[id].key>=9)return extra.crown(g,id,t,dynamic);

   const m=meta[id],k=m.key,[x,y,w,h,rot]=m.crown||crownDefault[k],q=tau(t),s=Math.sin(t*TAU*2)*q;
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
     if(!dynamic)mark(0,-5*s,.14*s);
     gold(g,'M271 107Q507 239 799 143',6);glint(g,830,121,17);glint(g,176,49,9);
   }else if(k===2){
     spun(g,507,82,723,202,828,-19,963,75,46,1);
     for(const [u,v,r,z] of [[829,72,.79,.75],[741,104,.49,.73],[100,122,.75,.92],[27,147,.32,.61],[157,122,.52,.77],[928,128,.59,.56],[903,166,.29,.37]])softbank(g,u,v+s*4,r,0,z);
     puff(g,788,97,54,26,.32);puff(g,931,114,39,44,.4);
     if(!dynamic)mark(0,0);glint(g,216,58,15,'#ffe59a');glint(g,817,26,12);
   }else if(k===3){
     const hose='M22 546C26 477 26 271 51 198Q70 134 154 132C228 131 364 195 599 109';
     tube(g,hose,35,'#bd712c','#4c2816','#ffda7c');tube(g,hose,17,'#408989','#274353','#cff9de');
     for(const [a,l,R]of [[36,316,.05],[24,494,.08],[353,154,1.56],[486,144,1.38]])at(g,a,l,R,1,()=>shine(g,0,0,48,18,'#f9c666','#915023'));
     for(const [a,l,R] of [[54,90,32],[399,28,27],[468,73,44],[584,24,20],[692,91,33],[754,56,10],[826,72,50],[926,98,28]])bubble(g,a+s*4,l-q*26,R);
     at(g,598,108,-.33,1,()=>{ell(g,0,0,13,24,gradient(g,0,-24,0,24));ell(g,3,0,6,15,'#253347')});
     for(const [i,j,r] of [[602,104,7],[625,78,13],[652,49,7]])bubble(g,i,j-q*22,r);
     at(g,22,538,.032,1,()=>{shine(g,0,-3,54,20,'#d29b5d','#774520');ell(g,0,10,25,15,gradient(g,-26,8,24,11));ell(g,0,12,18,10,'#132e45');bubble(g,-3,15,10)});
     if(!dynamic)mark(0,0);glint(g,497,46,14,'#ccffff');
   }else if(k===4){
     for(const [a,l,r] of [[87,124,.62],[180,97,.97],[301,131,.85]])billow(g,a,l+q*4,r,-.14,true);
     spun(g,9,127,203,46,493,38,788,155,46);
     spun(g,231,161,530,-30,748,69,953,149,38);
     puff(g,856,108,62,41,.29,true);puff(g,914,92,49,36,.4,true);
     if(!dynamic)mark(0,0);glint(g,480,62,15,'#fff9bc');glint(g,929,193,11);
   }else if(k===5){
     const rail='M-4 177C32 159 103 74 199 73C290 78 333 176 457 176C568 176 730 128 789 67C857-4 946 29 943 177L936 575';
     tube(g,rail,38,d,'#140d3b','#b7c0ff');tube(g,rail,17,'#48a4fa','#7028ae','#e9fcff');
     g.save();g.translate(0,-20);stroke(g,rail,'#ffc657',3);g.restore();
     for(const [a,h,r] of [[79,129,12],[125,98,25],[182,54,34],[245,16,18],[279,74,10],[373,131,10],[815,92,21],[893,169,11]])glint(g,a,h,r*(1+.18*s),r>12?'#ffdf63':'#bcfbff',r*.05);
     at(g,1,171,-.67,1,()=>{ball(g,0,0,30,'#fcd663','#8e420f');ell(g,-8,0,11,22,gradient(g,-16,-24,2,16,['#8a370c','#f2a93e','#fff6ca','#a84c16']),0);glint(g,-3,-13,11)});
     collar(g,936,577);if(!dynamic)mark(0,0);gold(g,'M426 178C568 197 758 134 792 68',5)
   }else if(k===6){
     film(g,[166,40,487,238,568,-26,983,118],88);
     film(g,[31,589,12,256,-19,36,271,44],46);
     mark();
     if(dynamic&&t>.02&&t<.95){
       // 外圈与出片连接保持静止，卷盘绕真实轴心在内部转动。
       const im=sprite(id),sz=Math.min(w/im.width,h/im.height),iw=im.width*sz,ih=im.height*sz;
       at(g,x,y,rot,1,()=>{
         g.translate(-.06*iw,-.006*ih);g.scale(.405*iw,.458*ih);g.beginPath();g.arc(0,0,1,0,TAU);g.clip();
         g.rotate(ramp(t,.02,.95)*TAU*2);g.drawImage(im,-.44/.405,-.494/.458,1/.405,1/.458);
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
     if(!dynamic)mark();glint(g,427,79,16,'#ffe77a');glint(g,781,39,12)
   }else if(k===8){
     softbank(g,855,114,.99,1,.86);
     beadChain(g,[377,76,583,-74+51*s,650,173-61*s,844,101],66);
     for(const [u,v,r]of [[848,100,.88],[942,87,.6],[786,109,.44]])softbank(g,u,v+q*4,r,1,.95);
     gold(g,'M938 130C969 189 882 260 937 329',5);
     festiveLantern(g,937,342,.70,.035*s);
     mark(-14*q,8*s,.11*s,1+.08*q);
     if(!dynamic){ball(g,77,61,34,'#ffa327','#a7340d','#fffed1');glint(g,58,44,14)}
     stroke(g,'M47 115Q102 177 168 129','#f2b833',4);
     glint(g,526,28,15);glint(g,808,153,14)
   }
 }
 function tailQ(m,pin){
   const s=m.side,x=s>0?936:30;
   if(m.key===4)return [927,531,894,646,630,560,...pin];
   if(m.key===7)return [936,566,920,704,pin[0]+15,pin[1]-410,...pin];
   if(m.key===2)return [926,560,950,653,939,730,...pin];
   if(m.key===5)return [936,551,936,708,967,pin[1]-99,...pin];
   if(m.key===6)return [31,583,35,638,pin[0]-5,pin[1]-64,...pin];
   if(m.key===8)return [926,553,826,454,pin[0]+129,pin[1]-70,...pin];
   return [x,566,x+(s>0?-9:6),Math.max(635,pin[1]-133),clamp(pin[0]+s*90,18,940),pin[1]-45,...pin]
 }
 function link(g,m,pin){
   if(m.key>=9)return extra.link(g,m,pin);

   const q=tailQ(m,pin),p=line(q),k=m.key;
   if(k===1){
     glint(g,pin[0]+18,pin[1]-27,13,'#fff2c6');return
   }else if(k===2){
     spun(g,pin[0]+7,pin[1],913,668,898,663,757,621,25,1);
     softbank(g,908,638,.42,0,.28)
   }else if(k===3){
     for(const [i,r]of [[.06,14],[.22,23],[.28,7],[.53,10],[.64,25],[.81,16],[.94,7]]){
       const [x,y]=cubic(q,i);bubble(g,x+Math.sin(i*20)*12,y,r)
     }
   }else if(k===4){
     spun(g,...pin,pin[0]+111,pin[1]-169,981,673,922,447,43);
     spun(g,pin[0]-12,pin[1]+23,663,610,895,759,944,434,36);
     puff(g,936,516,55,77,.35,true);puff(g,899,563,43,32,.21,true)
   }else if(k===5){
     g.save();g.translate(-5,9);stroke(g,p,'#18072390',49);g.restore();
     tube(g,p,38,'#461149','#140d3b','#b7c0ff');tube(g,p,17,'#48a4fa','#7028ae','#e9fcff');
     const [u,v,a]=along(q,.88);collar(g,u,v,a-PI/2);
     
     for(let i=1;i<4;i++){const [x,y]=cubic(q,i/5);glint(g,x,y,8,'#bcfaff')}
   }else if(k===6){
     film(g,q,46)
   }else if(k===7){
     tube(g,'M936 562C914 641 831 592 825 658Q834 680 851 663Q859 644 839 655',7,'#7ea731','#45612c','#def68b');
     for(const [x,y,h,a] of [[932,583,40,.96],[917,597,34,-.73],[899,607,28,.67],[876,611,29,-.36],[851,615,20,-.72],[832,639,17,-1.1]])leaf(g,x,y,h,a);
     return
   }else if(k===8){
     softbank(g,882,534,.82,1,.86);softbank(g,750,505,.55,1,.9);
     for(const [u,v,r] of [[pin[0]+35,pin[1]-19,.38],[pin[0]+96,pin[1]-22,.43]])softbank(g,u,v,r,1,.69);
     glow(g,940,458,44,'#ffb747',.27);return
   }
   glint(g,pin[0],pin[1],k===7?6:12,k===3?'#bbfcfe':'#fff4c4')
 }
 function mini(id){
   if(meta[id].key>=9)return extra.mini(id);

   const k=meta[id].key,[c,d,b]=meta[id].colors;
   const panel=cv(480,384),g=ctx(panel);
   const x=[0,316,203,125,342,298,123,286,167][k];
   if(k===1){
     tube(g,'M32 75Q105 20 190 65T365 65Q419 38 449 59',20,'#e6aa37','#862325','#ffeabd');
     tube(g,'M32 74Q105 19 190 64T365 64Q419 37 449 58',13,'#e64521','#8c1125','#ffee97');
     for(const [u,v]of [[104,53],[197,68],[384,57]])at(g,u,v,.2,1,()=>shine(g,0,0,11,24,'#e4a040','#88440c'));
   }else if(k===2){
     vaporTrail(g,[236,58,330,112,361,10,456,66],7,11,28);billow(g,375,68,.49);billow(g,58,67,.34)
   }else if(k===3){
     for(const [u,v,r]of [[42,60,13],[226,59,23],[280,31,15],[306,54,7],[355,36,11],[429,67,26]])bubble(g,u,v,r)
   }else if(k===4){
     for(let i=0;i<5;i++)stroke(g,'M44 '+(66+i*3)+'Q182 '+(-15+i*11)+' 326 80Q411 93 456 42',i%2?'#fff4d9':'#ed74a2',2.3);
     billow(g,109,69,.52,-.13,true)
   }else if(k===5){
     tube(g,'M27 80Q83 25 172 61T344 63Q429 13 463 53',10,'#a8f8ff','#453198','#fefedc');for(const i of [90,151,204,410])glint(g,i,32+i%5,12,'#ffdc68',.2*i);
   }else if(k===6)film(g,[18,72,201,27,307,92,462,38],38);
   else if(k===7){
     tube(g,'M24 74C122 36 203 88 311 77T465 55',10,'#6fb52e','#2c741f','#defc9d');
     for(const u of [49,105,175,380,410])leaf(g,u,66,23+u%10,u%2?1:-1)
   }else beadChain(g,[209,59,283,19,361,103,454,36],25);
   art(g,id,x,47,k===2?191:134,89,k===8?-.07:-.15,false,2);
   if(k===1||k===5){
     shine(g,251,350,179,22,c,d);art(g,id,247,343,63,59,.15);
     for(const j of [-1,1])glint(g,246+j*100,347,11,b)
   }else if(k===2){
     billow(g,200,361,.54,-.04);billow(g,280,355,.38);glint(g,336,336,9)
   }else if(k===3){
     for(const [u,v,r]of [[155,349,14],[204,343,20],[234,362,9],[283,348,25],[330,339,9]])bubble(g,u,v,r)
   }else if(k===4){
     for(let j=0;j<5;j++)stroke(g,'M93 '+(331+j*3)+'Q274 '+(391-7*j)+' 376 335',j%2?'#fcdfb6':'#ff91b5',2);
     art(g,id,253,347,60,59,.45)
   }else if(k===6)film(g,[83,332,228,372,242,305,383,358],28);
   else if(k===7){
     for(const [u,r]of [[205,-.42],[254,.3],[300,.68]])root(g,u,355,.78,r)
   }else{
     tube(g,'M121 340Q241 376 361 340',6,'#e43022','#a04212','#ffeb84');ball(g,241,355,17,'#ffb035','#aa200e');glint(g,234,346,7)
   }
   g.clearRect(0,96,480,216);removeDust(panel);return panel
 }


 // 固定的物理装置仅在主画的下缘，真正的开钮及转动只在网页预览出现。
 const seam='M0 1146C5 1170 58 1194 96 1209C187 1239 300 1274 478.5 1274C657 1274 770 1239 861 1209C899 1194 952 1170 957 1146';
 function ring(g,m){
   const [c,d,b]=m.colors,k=m.key;
   g.save();g.translate(CX,CY);
   const arcs=(r,start,end,color,w)=>arc(g,0,0,r,PI*start,PI*end,color,w);
   if(k===7){
     for(let f of [-1,1]){
       for(let i=0;i<4;i++)leaf(g,f*(175+i*19),-53-i*6,45+i*9,f*(.55+i*.29));
       for(let i=0;i<10;i++)ell(g,f*(150+i*19),-38+i*2,20+i%3*5,17,gradient(g,0,-66,0,-13,['#e4a242','#9c551b','#622805']));
     }
     arcs(163,.92,2.08,gradient(g,0,-170,0,-90,['#ffdb76','#df913a','#7b3518']),18);
     for(let j=0;j<13;j++){
       const a=PI*(1.09+j*.068);beadArc(g,173,a,5+j%4,'#faad55','#90480d')
     }
     g.restore();return
   }
   if(k===8){
     for(const f of [-1,1])at(g,0,0,0,f,()=>{
       gold(g,'M141-36C189-77 232-41 253-90C294-174 162-183 193-119Q214-88 229-133',12);
       tube(g,'M174-65C255-46 277-115 318-89Q343-66 307-57',11,'#ff513b','#8a121b','#ffcd41')
     },1)
   }
   const outer=k===3?200:k===4?188:k===5?180:191;
   g.save();g.translate(0,6);arcs(outer-8,1,2,'#3f101a87',27);g.restore();
   arcs(outer-8,1,2,gradient(g,-outer,-40,outer,-160),19);
   arcs((outer+149)/2-8,1,2,gradient(g,-113,-162,105,34,[c,d,c,d]),outer-163);
   arcs(155,1,2,gradient(g,-188,0,178,-122,['#fff8ad','#813d0e','#fabb48','#fffad0','#fe8c33']),9);
   arcs(149,1,2,'#55351b',4);
   const count=[0,21,15,8,19,11,11,0,18][k],nr=153+(outer-161)*.38;
   for(let j=0;j<count;j++){
     const a=PI*(1.06+.88*j/(count-1));
     if(k===3||k===6){
       const v=k===3?11:7;
       beadArc(g,nr,a,v+2,'#ae622b','#492411');beadArc(g,nr,a,v,'#ffc052','#7f4112');
       if(k===3)at(g,nr*Math.cos(a),nr*Math.sin(a),a,.9,()=>stroke(g,'M-7 0H7','#86511e',2.5))
     }else if(k===5||k===1){
       beadArc(g,nr,a,7,j%2?'#fff987':b,j%2?'#c25b0a':d,'#ffffea')
     }else{
       at(g,nr*Math.cos(a),nr*Math.sin(a),a,1,()=>stroke(g,'M-4 0H4',j%2?b:'#ffe6ac',k===4?6:4))
     }
   }
   if(k!==3&&k!==6){
    shape(g,'M-14 '+(-outer-3)+'h28l-14 19Z','#fff0a6','#8d431a',2)
   }
   g.restore()
 }
 function mount(g,m){
   if(m.key>=9)return extra.mount(g,m);

   const [c,d,b]=m.colors;
   g.save();g.translate(0,-3);
   if(m.key!==7){
     tube(g,seam,m.key===3?22:15,c,d,b);
     g.translate(0,-9);gold(g,seam,5);g.translate(0,9)
   }else{
     tube(g,seam,9,'#9fdc49','#47791e','#faffad');
     for(let f of [-1,1])for(let j=0;j<5;j++)leaf(g,CX+f*(294+j*35),1228-j*12,29+j*5,f*(.3+j*.15))
   }
   if(m.key===6){film(g,[0,1111,161,1114,142,1212,318,1197],46);film(g,[651,1196,826,1215,832,1134,958,1100],46)}
   if(m.key===2){billow(g,102,1165,.89,.21);billow(g,821,1178,.68,-.19)}
   if(m.key===4){
     g.save();g.globalAlpha=.6;
     for(let i=0;i<7;i++){
       const pen=gradient(g,258,0,735,0,['#fc7c9200','#fff9ecb9','#ffcbd4e5','#fffafadb','#fa7ca000']);
       stroke(g,'M269 '+(1047+i*8)+' C373 '+(1150-i*6)+' 618 '+(1110+i*8)+' 712 '+(1039+i*6),pen,1.8);
     }
     g.restore()
   }
   g.restore();ring(g,m)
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
 function lip(g,id){
   if(meta[id].key>=9)return extra.lip(g,id);

   const k=meta[id].key;
   at(g,0,1578,0,1,()=>{
    if(k===1){
      shine(g,688,11,243,30,'#ffc049','#be4d15');shine(g,688,3,177,14,'#ba2722','#4c1735');
      for(const x of [588,787])ball(g,x,8,9,'#ffd65e','#a35a19');
      art(g,id,666,-4,72,72,.57);glint(g,733,-9,10)
    }else if(k===2){
      billow(g,248,12,.79);billow(g,363,13,.48);
      stroke(g,'M323 0 Q425 37 512-7','#ffead4',4);glint(g,455,7,11)
    }else if(k===3){
      for(const [x,y,r]of [[101,-4,31],[168,12,17],[205,-11,22],[248,3,9],[304,11,13]])bubble(g,x,y,r)
    }else if(k===4){
      for(let j=0;j<7;j++)stroke(g,'M591 '+(5+j*2)+'Q673 '+(-31+j*5)+' 763 '+(-2+j*3)+'T917 1',j%2?'#ffd385':'#ffcee0',2.5);
      art(g,id,792,0,82,76,.46)
    }else if(k===5){
      tube(g,'M102-3Q180 43 303-8',12,'#9fe3ff','#592790','#fff');
      art(g,id,194,-8,62,62,.08);glint(g,248,4,12)
    }else if(k===6)film(g,[463,0,594,-33,725,43,893,-3],46);
    else if(k===7){for(const [a,r]of [[169,-.55],[222,.28],[298,.4]])root(g,a,11,.94,r)}
    else{gold(g,'M113 0Q292 42 408-6',8);ball(g,262,0,31,'#ff9a20','#9f260e');glint(g,248,-12,11)}
   })
 }
 function pendant(id,m){
   const h=cv(1053,1746),hg=ctx(h);
   hg.save();hg.translate(48,114);crown(hg,id);lip(hg,id);
   if(m.key===5){flipper(hg,true);flipper(hg,false)}
   hg.restore();
   for(const rect of [[126,322,801,396],[144,1326,765,324],[359,1206,335,331]])hg.clearRect(...rect);
   removeDust(h);return h
 }
 function pack(o){
   const v=o.v,id=v[0].story,m=meta[id],pic=mainLayer(o.im,v[0]),g=ctx(pic);
   const pos=bindAnchor(v[0].anchor||initialStory(id),o.im,v[0]),pin=pos.pin||m.pin;
   const matched=v[3].style==='match';
   if(m.shift){
     const dy=m.shift,src=cv(957,1278);ctx(src).drawImage(pic,0,0);
     g.save();g.translate(0,dy);g.scale(1,-1);g.drawImage(src,0,0,957,Math.min(dy,m.key===4?8:64),0,0,957,dy);g.restore();
     g.drawImage(src,0,dy);src.width=0;
   }
   if(m.key===3||m.key===4){
      g.save();g.translate(m.key===3?668:338,421);g.scale(1,.43);
      const v=g.createRadialGradient(0,0,84,0,0,315);
      const fog=m.key===3?'#00273b':'#310320';g.globalAlpha=m.key===3?.45:.23;
      v.addColorStop(0,fog+'d6');v.addColorStop(.46,fog+'af');v.addColorStop(1,fog+'00');
      ell(g,0,0,315,315,v);g.restore()
   }
   const cleanChat=m.key>=9?chatLayer(pic,v[1]):null;
   if(matched){link(g,m,pin);mount(g,m)}
   const large=matched?pendant(id,m):pendantLayer(3,v[3]);
   const short=v[2].style==='match'?mini(id):pendantLayer(2,v[2]);
   const layers=[pic,cleanChat||chatLayer(pic,v[1]),short,large];
   layers.story=id;layers.sky=o.im;layers.skyV=v[0];layers.tPin=pin;layers.tMatch=matched;
   return layers
 }


 function projectile(g,id,pin,t){
   if(meta[id].key>=9)return extra.projectile(g,id,pin,t,arguments[4]);

  const m=meta[id],k=m.key,[x,y,w,h,r]=m.crown||crownDefault[k],p=unit(t),q=tau(p),v=Math.sin(TAU*p)*q;
  const draw=(u,l,z,rot=0)=>art(g,id,u,l,w*z,h*z,r+rot,false,5);
  if(k===1){
   const a=ramp(p,.02,.348),b=ramp(p,.348,.51),c=unit((p-.51)/.43),d=ramp(p,.87,1);
   const pt=a<1?(a<.72?cubic([x,y,870,-63,965,135,920,545],a/.72):cubic([920,545,922,628,774,651,...pin],(a-.72)/.28)):b<1?cubic([...pin,244,847,1172,876,535,994],b):(c<.55?cubic([535,994,49,1001,145,1255,312,1561],c/.55):c<.88?cubic([312,1561,442,1271,554,1341,611,1567],(c-.55)/.33):cubic([611,1567,624,1473,655,1491,666,1574],(c-.88)/.12));
   const z=1-.53*a-.17*c;draw(...pt,z*(1-d),TAU*(b-a+c));
   if(d>0)draw(x+110*(1-d),y-22*(1-d),d,.66*(1-d));
   if(c>.68)for(let i=0;i<7;i++)glint(g,675+(i-3)*26,1577-pulse(p,.84,1)*(42+31*(i%3)),13*pulse(p,.84,1))
  }else if(k===2){
   const f=unit(t),q2=.5-.5*Math.cos(f*TAU);
draw(x-q2*18,y-6*q2,1,.062*v);glint(g,x-60-17*q2,y-4,15*q2,"#f9feff");glint(g,x+42-17*q2,y-6,19*q2,"#fbffff");
for(let j=0;j<3;j++)billow(g,713+75*j+38*q2,97+13*Math.sin(f*TAU+j),q2*.31,-.12);
if(q>.01)for(let j=0;j<3;j++){g.save();g.globalAlpha=.7*q;arc(g,158,1006,79+j*10,TAU*(p*4+j/3),TAU*(p*4+j/3)+1.2,'#fff3c1',10-j*2);g.restore()}
  }else if(k===3){
   const phase=pulse(t,.04,.96),u=ease(phase),[a,b]=cubic([x,y,22,76,39,456,pin[0]-55,pin[1]-88],u);
   draw(a,b,1-.47*u,.22*Math.sin(p*22)*q);
   for(let i=0;i<9;i++){
    const f=(p*1.3+i*.108)%1;bubble(g,a+67*Math.cos(i*1.5+f),b+108-268*f,Math.max(.04,(13+i%5*4)*tau(f)*q))
   }
  }else if(k===4){
   draw(x-q*8,y+4*v,1+.02*q,.08*v);glint(g,x-16*q,y,17*q,"#ffdbb2");
   for(let i=0;i<8;i++){
    const u=p*16+i*.47,ww=110+i*12;g.save();g.globalAlpha=.77*q;
    stroke(g,'M'+[527+Math.cos(u)*ww,969+Math.sin(u)*27]+'Q'+[448+128*Math.sin(u),911+32*Math.sin(u)]+ ' '+pin,['#ffb7d5','#fff6c4','#fff2f6'][i%3],2.1);g.restore()
   }
   if(q>.01){for(let j=0;j<5;j++){const w=(p+j*.2)%1;let h=cubic([...pin,950,670,968,126,x,y],w);glint(g,h[0],h[1],12*q,"#ffedda")}}
  }else if(k===5){
   const frames=[[0,x,y,1],[.11,909,97,.67],[.22,944,711,.38],[.28,...pin,.37],[.37,782,1064,.4],[.51,382,982,.46],[.59,70,992,.39],[.65,195,1087,.4],[.76,653,1046,.41],[.81,931,952,.41],[.92,917,167,.6],[1,x,y,1]];
   let i=0;while(i<frames.length-2&&p>frames[i+1][0])i++;
   const a=frames[i],b=frames[i+1],u=unit((p-a[0])/(b[0]-a[0])),xx=a[1]+(b[1]-a[1])*u,yy=a[2]+(b[2]-a[2])*u-(i>2&&i<9?76:22)*tau(u);
   const f1=pulse(p,.59,.74),f2=pulse(p,.31,.46);flipper(g,true,.7*f1);flipper(g,false,.75*f2);
   g.save();g.globalAlpha=.85*q;
   stroke(g,'M'+[xx-(b[1]-a[1])*.15,yy-(b[2]-a[2])*.15]+'L'+[xx,yy],'#90ecf9b5',12);
   for(let i=0;i<7;i++)glint(g,xx+60*Math.cos(i*TAU/7),yy+60*Math.sin(i*TAU/7),9+.6*i,'#fff0c4');g.restore();
   draw(xx,yy,a[3]+(b[3]-a[3])*u,TAU*3*p)
  }else if(k===6){
    const xx=pin[0]+380,yy=pin[1]+211,dir=xx>600?-1:1;g.save();
    g.globalAlpha=.9*q*(.85+.15*Math.cos(49*p));
    const beam=gradient(g,xx,yy,xx+455*dir,yy-31,['#fffae2','#ffce7099','#ffe7a300']);
    shape(g,'M'+[xx,yy]+'L'+[xx+481*dir,yy-294+25*v]+'L'+[xx+473*dir,yy+215+38*v]+'Z',beam);
    glow(g,xx,yy,99,'#ffd577');glint(g,xx,yy,36,'#fffde7',p*4);glint(g,xx+247,yy-52,35+16*Math.sin(p*15),'#fff9bb',.4+p*3);g.restore()
  }else if(k===7){
   const hide=ramp(p,.02,.24),show=ramp(p,.23,.4),u=ramp(p,.29,.9);
   if(hide<1)draw(x,y+33*hide,1-hide,-.25*hide);
   if(show){
     const [xx,yy]=cubic([...pin,pin[0]+127,560,921,43,x,y],u);
     draw(xx,yy-(p>.77?18*pulse(p,.77,1):0),(.62+.38*u)*show,.33*q*Math.cos(9*p))
   }
   const s=unit((p-.22)/.53);if(s>0&&s<1)for(let i=0;i<14;i++){
    const dx=(i%2?-1:1)*(62+14*i)*s,dy=(88+i*7)*4*s*(1-s);
    ball(g,pin[0]+dx,pin[1]-dy,Math.max(.1,(5+i%6)*tau(s)),'#d2853f','#733617','#efc181')
   }
   for(const v of [-1,1])leaf(g,pin[0]+20*v,pin[1],.01+63*pulse(p,.26,.99),.72*v)
  }else{
    const u=ramp(p,.07,.94),dx=95*Math.sin(p*TAU)*q;
    const xx=77+dx*.31-7*q,yy=61+49*q*Math.sin(u*TAU*2);
    ball(g,xx,yy,34+7*q,'#ffa327','#a7340d','#fffed1');glint(g,xx-16,yy-18,13);
    const [a,b]=cubic([CX,1095,58,899,35,337,xx,yy],u);if(q>.03){glow(g,a,b,83*q,'#ffb92e',.83);ball(g,a,b,30*q,'#ffc13c','#c20c0a');glint(g,a-9,b-11,11*q)}
  }
 }
 function dial(g,id,t){
   if(meta[id].key>=9)return extra.dial(g,id,t);

   const m=meta[id],k=m.key,q=tau(t),u=ramp(t,.02,.84),spin=TAU*u,s=Math.sin(TAU*t)*q;
   const rotation=[0,spin,spin*2,.85*q,spin,0,spin*2,.29*Math.sin(t*34)*q,spin][k];
   const dx=k===7?8*Math.sin(32*t)*q:k===8?86*s:0;
   const dy=k===5?36*pulse(t,0,.19)-76*pulse(t,.18,.34):k===7?-33*pulse(t,.25,.61):k===8?-27*q:0;
   if(k===5&&q>.004){
     g.save();g.globalAlpha*=Math.min(1,q*1.8);
     const base=1518,y0=CY+dy+104;
     for(let j=0;j<8;j++){
       const yy=y0+(base-y0)*j/8;
       tube(g,'M427 '+yy+'L530 '+(yy+12),13,'#a890c2','#472061','#fff9f5')
     }
     shine(g,CX,base,156,31,'#c8225c','#381d60');g.restore()
   }
   at(g,CX+dx,CY+dy,rotation,1-.08*pulse(t,.01,.19)+.037*q,()=>{
     if(q>.025){
       g.save();g.globalAlpha=q;
       if(k===2){
        for(let j=0;j<3;j++)at(g,0,0,j*TAU/3,1,()=>{
          shape(g,'M76-23Q201-61 288-31Q324-10 301 16Q249 53 82 26Z',gradient(g,0,-41,0,29,['#98412d','#ffc770','#fff3c2','#af591b']),'#64320f',3);
          stroke(g,'M263-34Q278-1 265 30','#c83525',14)
        })
       }else if(k===3||k===6){
        for(let j=0;j<6;j++)at(g,0,0,j*TAU/6,1,()=>{
          shine(g,155,0,112,25,'#fbbc4e','#744318');ball(g,185,0,18,'#fdd071','#7e451d')
        });
        arc(g,0,0,185,0,TAU,'#ffc852',13)
       }else if(k===4){
        for(let i=0;i<8;i++)arc(g,0,0,177+i*6,i,i+PI*1.4,i%2?'#ffccdf':'#fff9ed',3);
       }else if(k===1||k===8){for(let j=0;j<4;j++)beadArc(g,165,j*PI*.5,17,'#ffc542','#91200d')}
       g.restore()
     }
     
   })
 }
 function launch(layer,id,name,wish,pend=true){
   const m=meta[id],native=pend&&layer.tMatch!==false,base=openCanvas(layer,name,wish,native?false:pend,false);
   const pin=layer.tPin||layer.skyV?.anchor?.pin||m.pts.pin.slice(1);
   return (g,t)=>{
     g.save();g.drawImage(base,0,0);
     if(t<=0||t>=1){
       if(native)g.drawImage(layer[3],0,0);
       g.translate(48,114);coin(g);g.restore();return
     }
     g.translate(48,114);
     if(native){
 const r=window.WXCorrections||{};
 if(+id===508&&r.T08?.open)r.T08.open(g,t,layer[3]);
 else if(+id===519&&r.T19?.bookmark){crown(g,id,t,true);r.T19.bookmark(g,t);projectile(g,id,pin,t,layer)}
 else if(+id===506&&r.T06?.beam){crown(g,id,t,true);lip(g,id);r.T06.beam(g,t,pin,true)}
 else{crown(g,id,t,true);lip(g,id);projectile(g,id,pin,t,layer)}
}
     dial(g,id,t);
     coin(g);g.restore()
   }
 }
 function step(canvas,layer,name,wish,pend,to,paint,finish,receiptLayers=layer){
   const conventional=peel(layer,name,wish,pend,receiptLayers),opening=to==='small';
   if(!opening)return tween(canvas,520,t=>paint(g=>conventional(g,1-t)),finish);
   const motion27=launch(layer,layer.story,name,wish,pend);
   return tween(canvas,2000,t=>paint(g=>t<.75?motion27(g,t/.75):conventional(g,(t-.75)*4)),finish);
 }
 const extra=(function plus(){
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
     const on=(i+Math.floor(t*18))%4<2;
     if(on)glow(g,x,y,24,'#ffe654',.75);
     ball(g,x,y,10,on?'#fffbd2':'#ffb348','#af511c')
   }
   panel(g,84,44,789,54,19,brass);panel(g,96,57,764,25,12,blue);
   panel(g,423,-91,112,111,40,mint);
   gem(g,479,-38,40);
   for(const [x,y] of [[326,6],[636,6],[75,56],[852,56]])joint(g,x,y,10);
   for(const s of [-1,1]){gem(g,475+s*178,126,31,s*.24);glint(g,476+s*235,111,14)}
 }
 function crane(g,id,pin,t){
   const down=ramp(t,.035,.34),up=ramp(t,.41,.75),eff=down-up,u=ramp(t,.49,.67)-ramp(t,.77,1);
   const x=142+(clamp(pin[0],82,280)-142)*eff+73*u,y=72+(pin[1]-156)*eff-8*pulse(t,.34,.42);
   const clawW=225-29*pulse(t,.29,.69);
   const hook='M'+[x,32]+'L'+[x,Math.max(50,y-94)];
   tube(g,hook,13,'#cce9e7','#273847','#fffbbd');
   if(y>150){for(let i=94;i<y-97;i+=14)stroke(g,'M'+[x-7,i+7]+'l14-6','#566e72',3)}
   panel(g,x-56,13,112,62,21,rose);
   panel(g,x-28,22,56,31,14,brass);
   for(const f of [-1,1])joint(g,x+37*f,42,8);
   const grab=ramp(t,.315,.397),drop=ramp(t,.589,.89);
   if(grab>0&&drop<1){
     const xx=x+(206-x)*drop,yy=y+83+(1544-y-83)*drop;
     gem(g,xx,yy-35*tau(drop),60*grab*(1-.54*drop),drop*TAU);glint(g,xx+26,yy-37,18*tau(drop))
   }
   art(g,id,x,y,clawW,237,.08*Math.sin(t*23)*tau(t),false,4)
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
   box(g,299,109+13*pulse1,340,37,4,'#fff2d4');
   const bright=pulse(t,.115,.26);
   if(bright>.003){
     g.save();g.globalAlpha=bright;glow(g,264,13,273,'#fffdd4');glint(g,264,13,151,'#fff8bc',.4+t);
     for(let i=0;i<9;i++)arc(g,264,13,83+12*(i%3),i*.694,i*.694+.19,'#fffcd5',5);g.restore()
   }
 }
 function print(g,id,t,layer){
   const flash=pulse(t,.12,.27),a=ramp(t,.14,.45),b=ramp(t,.52,.95);
   if(flash>.02){g.save();g.globalAlpha=.66*flash;box(g,0,0,957,1095,38,'#fffaff');g.restore()}
   if(a<.005||b>.998)return;
   const src=layer?.[0];if(!src)return;
   const y=104-353+359*a+506*b,x=480+129*b+8*Math.sin(t*20);
   g.save();g.beginPath();g.rect(-45,105,1040,1120);g.clip();
   at(g,x,y+176,-.04*a-.19*b,.74+.18*a-.73*b*b,()=>{
      g.globalAlpha=1-b*b;
      panel(g,-223,-174,446,350,7,milk);box(g,-219,-174,438,346,6,'#fff8dd');
      box(g,-204,-158,408,284,4,'#fffef8');
      g.save();g.globalAlpha*=ramp(t,.23,.54);
      g.drawImage(src,32,450,896,618,-204,-158,408,284);g.restore();
      stripes(g,-197,136,83,18);specular(g,92,141,64,3,-.1)
   });
   g.restore()
 }

 // 掀起礼盒。根据素材实际透明轮廓旋转，再保留足够空间给飞出的金色蝴蝶结。
 const lids=new Map();
 function lidSource(id){
   if(lids.has(id))return lids.get(id);
   const a=sprite(id),d=Math.ceil(Math.hypot(a.width,a.height))+8;
   const z=cv(d,d),r=ctx(z);
   at(r,d/2,d/2,-.224,1,()=>r.drawImage(a,-a.width/2,-a.height/2));
   const p=r.getImageData(0,0,d,d).data;
   let x=d,y=d,w=0,h=0;for(let j=0;j<d;j++)for(let i=0;i<d;i++)if(p[(j*d+i)*4+3]>15){
     x=Math.min(x,i);y=Math.min(y,j);w=Math.max(w,i);h=Math.max(h,j)
   }
   const box=cv(w-x+3,h-y+3);ctx(box).drawImage(z,1-x,1-y);z.width=0;
   lids.set(id,box);return box
 }
 function coverLid(g,id,t){
   const a=lidSource(id),z=Math.min(941/a.width,305/a.height),up=pulse(t,.1,.93),d=1-.08*up;
   at(g,469+89*up,43-155*up,-.27*up+.05*tau(t)*Math.sin(t*21),z*d,()=>{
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
   if(meta[id].key>=13)return encore.crown(g,id,t,dynamic);
   const m=meta[id],k=m.key;
   if(k===9){railCabinet(g,t);if(!dynamic)crane(g,id,m.pin,0)}
   if(k===10){bridge(g,t);snowFoot(g,-1);snowFoot(g,1);engine(g,id,t)}
   if(k===11){paper(g,t);camera(g,id,t)}
   if(k===12){folds(g,t);coverLid(g,id,t)}
 }
 function mini(id){
   if(meta[id].key>=13)return encore.mini(id);
   const k=meta[id].key,m=cv(480,384),g=ctx(m);
   if(k===9){
     panel(g,11,24,458,47,21,mint);panel(g,23,32,434,25,13,rose);
     for(let x=44;x<447;x+=26)ball(g,x,43,6,'#ffd365','#9a3923');
     for(const x of [41,439])gem(g,x,58,23,x*.008);
     art(g,id,161,47,131,92,.06,false,2);
     panel(g,110,321,251,53,22,mint);panel(g,131,331,203,30,11,blue);
     for(const [x,r] of [[213,.18],[263,-.24]])gem(g,x,341,23,r)
   }else if(k===10){
     panel(g,12,67,456,24,10,blue);
     for(let i=0;i<7;i++)snowcap(g,42+i*66,71,.45);
     billow(g,111,52,.5);billow(g,179,31,.38);
     art(g,id,299,39,229,102,-.027,false,2);
     sleepers(g,[73,333,191,375,261,306,410,343],23);snowcap(g,316,346,.51,.08)
   }else if(k===11){
     panel(g,13,24,454,64,16,milk);
     panel(g,44,36,385,46,15,blue);
     stripes(g,37,49,72,39);
     art(g,id,256,43,295,86,.013,false,2);glint(g,381,41,19,'#fffef8');
     at(g,236,348,-.06,1,()=>{panel(g,-137,-19,277,43,7,milk);stripes(g,-121,-14,68,29);for(let i=0;i<4;i++)box(g,69+i*13,-6,7,19,3,'#a96637')})
   }else{
     ribbon(g,[41,82,148,11,241,34,429,73],22);
     art(g,id,230,47,325,90,-.10,false,3);
     for(let u of [47,429])glint(g,u,44,18,'#ffdc94');
     ribbon(g,[82,334,185,372,305,319,416,347],23,rose);wax(g,244,343,30)
   }
   g.clearRect(0,96,480,216);removeDust(m);return m
 }
 function lip(g,id){
   if(meta[id].key>=13)return encore.lip(g,id);
   const k=meta[id].key;
   at(g,0,1577,0,1,()=>{
    if(k===9){
      panel(g,53,-32,321,69,24,mint);panel(g,68,-21,289,47,17,rose);panel(g,81,-17,263,29,11,blue);
      gem(g,207,-1,34,.15);
      for(const x of [99,324])joint(g,x,0,7)
    }else if(k===10){
      sleepers(g,[444,0,535,25,642,-24,882,5],37);snowcap(g,742,6,.62,-.06)
    }else if(k===11){
      panel(g,211,-26,538,60,19,milk);box(g,231,-14,498,36,6,'#fff6d6');stripes(g,290,-15,135,36);
      specular(g,563,-4,120,4);glint(g,652,2,19)
    }else{
      ribbon(g,[237,6,358,-24,542,15,691,0],42,rose);ribbon(g,[261,3,394,18,556,-18,694,14],18,brass);wax(g,474,0,37)
    }
   })
 }
 function link(g,m,pin){
   if(m.key>=13)return encore.link(g,m,pin);
   const k=m.key;
   if(k===9){
     for(const f of [-1,1]){
       const x=f<0?-17:905;
       panel(g,x,791,69,415,19,mint,true);panel(g,x+19,834,31,250,13,rose,true);
       panel(g,x-11,1017,91,101,19,brass);joint(g,x+34,1051,12)
     }
   }else if(k===10){
     for(const f of [-1,1]){
       const x=f<0?12:941,y=f<0?813:729;
       for(let i=0;i<3;i++){const s=.57+.24*i;snowcap(g,x+f*(i*-8),y+22*i,s,-f*.13)}
     }
   }else if(k===11){
     for(const f of [-1,1]){
       const x=f<0?27:929;
       at(g,x,910,-.021,1,()=>{panel(g,-45,0,83,271,7,milk,true);box(g,-36,0,65,272,6,'#fbefd1')})
     }
     box(g,0,1133,957,149,0,'#fff2d4');specular(g,499,1167,465,9);
     stripes(g,49,1139,129,37);specular(g,512,1133,274,5);
     for(let i=0;i<8;i++)box(g,749+i*17,1144,9,20,3,i%2?'#edc493':'#cfa274')
   }else{
     folds(g,0,true)
   }
 }
 function mount(g,m){
   if(m.key>=13)return encore.mount(g,m);
   const k=m.key,[c,d,b]=m.colors;
   if(k===9){
     panel(g,64,1098,833,80,38,mint);panel(g,90,1110,785,50,22,rose);
     panel(g,131,1118,692,30,14,blue);for(let x of [106,850])joint(g,x,1134,10);
     for(const x of [183,767])gem(g,x,1117,37,x>490?.16:-.16);
     tube(g,seam,23,c,d,b)
   }else if(k===10){
     sleepers(g,[4,1104,191,1162,205,1205,344,1208],38);
     sleepers(g,[613,1208,798,1176,813,1164,953,1104],38);
     for(const [x,y,s,r] of [[36,1110,.54,.21],[133,1147,.52,.22],[876,1126,.7,-.29]])snowcap(g,x,y,s,r);
     tube(g,seam,18,'#d6edfe','#264057','#fff4d3')
   }else if(k===11){
     tube(g,seam,26,'#f2d19d','#703315','#fffaed')
   }else{
     tube(g,seam,18,c,d,b);
   }
   g.save();g.translate(CX,CY);
   const radius=k===10?185:k===9?201:183;
   if(k===12)for(let i=0;i<15;i++)beadArc(g,172,PI+i*PI/14,28+i%3*4,'#cd2226','#77060a');
   for(const [r,colors,w] of [[radius-9,k===11?milk:brass,21],[(radius+134)/2,[c,d,c,d],radius-163],[150,brass,8]]){
     arc(g,0,0,r,PI,TAU,gradient(g,-184,8,171,-185,colors),w)
   }
   for(let j=0;j<(k===10?9:13);j++){
     const a=PI*(1.06+.88*j/(k===10?8:12));
     const r=k===9?169:159;
     if(k===10)joint(g,Math.cos(a)*r,Math.sin(a)*r,7,true);
     else if(k===9)beadArc(g,r,a,10,j%2?'#f9ffd0':'#fc614a','#883015');
     else if(k===11)at(g,0,0,a,1,()=>stroke(g,'M155 0h10',rainbow[j%5],6));
     else beadArc(g,r,a,6,'#ffd577','#901116')
   }
   g.restore()
 }
 function projectile(g,id,pin,t,layer){
   if(meta[id].key>=13)return encore.projectile(g,id,pin,t,layer);
   const k=meta[id].key;
   if(k===9)return crane(g,id,pin,t);
   if(k===10){
     const s=tau(t);glow(g,pin[0],pin[1],158,'#ffda82',.94*s);glint(g,pin[0],pin[1],63*s,'#fffbd8',t);
     for(let i=0;i<13;i++){
       const u=(i*.2+t)%1,x=i%2?894:8;
       snowcap(g,x+63*Math.sin(i)*u,695+(i%5)*73+136*u,.32*tau(u)*s+.001,i)
     }
   }else if(k===11)return print(g,id,t,layer);
   else if(k===12){
    const u=unit((t-.13)/.84);if(t<=.13||u>=1)return;
    g.save();g.globalAlpha=tau(u);
    for(let j=0;j<24;j++){
      const f=j%2?1:-1,x=478+f*(210+(j*7)%193)*u+Math.cos(j*24+t*10)*105;
      const y=pin[1]-(563+41*(j%12))*4*u*(1-u)+130*u;
      at(g,x,y,t*11+j,1,()=>{
        const w=3+Math.abs(Math.sin(t*24+j))*17;
        if(j%5===0)gem(g,0,0,w*1.4);else panel(g,-w*.5,-15,w,30,3,j%3?brass:rose)
      })
    }
    g.restore()
   }
 }
 function dial(g,id,t){
   if(meta[id].key>=13)return encore.dial(g,id,t);
   const k=meta[id].key,q=tau(t),s=TAU*ramp(t,.02,.94),hit=pulse(t,.01,.24);
   let dx=0,dy=0,r=0,z=1-.13*hit;
   if(k===9){
     dy=38*hit;r=-.08*pulse(t,.02,.25);
     g.save();g.globalAlpha=q;
     arc(g,CX,CY+6,182,-.65,s-.65,'#ffffd0',12);
     for(let i=0;i<4;i++)glint(g,CX+188*Math.cos(s+i*.16),CY+187*Math.sin(s+i*.16),21-i*4);g.restore()
   }else if(k===10){
     r=s*2;
     g.save();g.globalAlpha=q;g.translate(CX,CY);
     arc(g,0,0,179,0,TAU,'#3c2029',27);arc(g,0,0,179,0,TAU,'#cce7ed',14);
     for(let j=0;j<10;j++)at(g,0,0,r+j*TAU/10,1,()=>panel(g,135,-9,43,19,5,rose));
     const x=121*Math.cos(r),y=121*Math.sin(r);
     for(const f of [-1,1]){const px=f*359+Math.cos(r)*48;const py=-62+Math.sin(r)*48;
       ball(g,px,py,38,'#df3d2b','#44111e');tube(g,'M'+[px,py]+'L'+[x,y],26,'#f5e2c2','#30405a','#ebf8ff');joint(g,px,py,15,true)}
     g.restore()
   }else if(k===11){
     dy=34*hit;r=-.19*hit;
     g.save();g.globalAlpha=q;g.translate(CX,CY);
     for(let j=0;j<6;j++)at(g,0,0,j*TAU/6+s,1,()=>shape(g,'M141 14L192-19Q211 67 96 149L88 111Z',gradient(g,150,0,142,94,blue),'#ffe59a',3));g.restore()
   }else{
     dy=-126*pulse(t,.042,.72);r=-.37*q;dx=75*Math.sin(7*t)*q;z+=.07*q;
     g.save();g.globalAlpha=q;
     for(const f of [-1,1])ribbon(g,[CX+dx,CY+dy,CX+f*209,1195,CX+f*178,1511,CX+f*316,1514],53,brass);
     g.restore()
   }
   at(g,CX+dx,CY+dy,r,z,()=>{
     if(k===12){g.save();g.globalAlpha=q;wax(g,0,0,189);g.restore()}
     
   });
   if(k===10){g.save();g.globalAlpha=q;g.translate(CX,CY);
     const x=121*Math.cos(r),y=121*Math.sin(r),px=359+Math.cos(r)*48,py=-62+Math.sin(r)*48;
     tube(g,'M'+[px,py]+'L'+[x,y],24,'#c2d2df','#364557','#fff9da');joint(g,x,y,17,true);joint(g,px,py,14,true);g.restore()
   }
 }
 const encore=(function secondEdition(){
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
   const q=tau(t),beat=Math.sin(TAU*3*t)*q;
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
   art(g,id,478+57*Math.sin(2*TAU*t)*q,44+28*beat,593*(1+.06*q),301*(1+.06*q),-.035+.15*beat,false,6);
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
   const a=ramp(t,.02,.23),b=ramp(t,.45,.92),q=tau(t),lift=a-b;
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
     if(u>.01)bubble(g,474+u*311*Math.sin(i*1.74),79-r*179,Math.max(.1,(7+i%5*6)*u))
   }
   slice(g,111,103,73,-.55);jewelLeaf(g,141,68,81,.98,forest);slice(g,862,99,51,.12);
   art(g,id,481-79*lift,13-171*lift,485,237,-.052-.61*lift,false,5)
 }
 // 登月发射台。双层舱体、避震锁扣、可收回的机械支架。
 function hazard(g,x,y,w,h){
   const p=new Path2D();p.roundRect(x,y,w,h,5);shape(g,p,'#233145','#9bc3d8',2);
   isolate(g,p,()=>{for(let i=-h;i<w+h;i+=24)stroke(g,'M'+[x+i,y+h]+'l19 '+(-h),'#f2b435',11)})
 }
 function launchBay(g,id,t){
   const q=tau(t),a=ramp(t,.09,.56),r=ramp(t,.56,.99),peak=pulse(t,.085,.66);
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
   const x=t<=.56?528+432*a+304*a*a:444+84*r,y=t<=.56?39-459*a:131-92*r,z=t<=.56?1-.13*q:r;
   if(peak>.001)at(g,x-89,y+85,-.79,1,()=>{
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
   const q=tau(t),a=ramp(t,.02,.46),b=ramp(t,.48,.98);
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
   const u=a<.999?a:b;
   const x=t<.46?472-399*a:871-399*b,y=32+(t<.46?108*a:108*(1-b))-94*tau(u);
   const size=(1-.16*q)*(t<.46?1-ramp(t,.25,.46):ramp(t,.48,.66));
   art(g,id,x,y,525*size,279*size,.07-.63*Math.sin(t*TAU)*q,false,4);
   for(const f of [-1,1])at(g,f<0?957:0,0,0,f,()=>{
     surf(g,69,145,.91,-.11);surf(g,191,169,.6,.06);
     for(let j=0;j<5;j++)drop(g,207+j*26,120-67*Math.sin(j*.89+t*13)*q-11*(j%3),7+3*(j%4))
   },1)
 }
 // 烤面包机。镀铬槽分成前后两层，吐司下压后从槽内弹出。
 function toast(g,id,t){
   const down=ramp(t,.005,.23),up=ramp(t,.29,.53),rest=ramp(t,.55,.93),lift=down-up;
   const q=tau(t),snap=pulse(t,.31,.72);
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
     art(g,id,411-88*snap,16+176*lift-101*snap+18*pulse(t,.64,.98),440,244,-.132-.32*snap+.11*pulse(t,.67,.95),false,4)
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
   const q=tau(t);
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
   if(t===0)wing(g,id,485,45,1,.05,1);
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
   const a=ramp(t,.06,.26),b=ramp(t,.28,.74),depth=1-.91*(a-b);
   mirrors(g,f=>pageStack(g,f));
   panel(g,403,55,151,125,21,plum);
   block(g,52,-114,853,301,()=>{
     art(g,id,CX+6*Math.sin(t*13),156-116*depth,631*depth,286*depth,.018-.09*tau(t),false,6)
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
   art(g,id,CX,34-133*lift,497,268,.013+.21*lift,false,6);
   for(let f of [-1,1])glint(g,CX+f*244,44  +lift*31,14+17*lift,'#fff4bc',t)
 }
 const topScenes={13:lion,14:soda,15:launchBay,16:jadeDoor,17:toast,18:greenhouse,19:book,20:vault};
 function crown(g,id,t=0,dynamic=false){topScenes[meta[id].key](g,id,t)}
 // 画心内的接续只使用物体的起伏、反射和自然遮挡，留好人脸与手部的空间。
 function link(g,m,pin){
   const k=m.key,[x,y]=pin;
   if(k===13){glint(g,x+20,y-9,9,'#fff1cb');return}
   if(k===14){
     for(const [a,b,r] of [[8,14,9],[48,-59,10],[81,-68,6]])bubble(g,x+a,y+b,r);
     return
   }
   if(k===15){glow(g,x,y,26,'#8ff0ff',.38);return}
   if(k===16){softRing(g,x,y,68,.39,'#e9fff6',.22);return}
   if(k===17){glint(g,x+6,y-4,11,'#fff9da');return}
   if(k===18){glow(g,x,y,36,'#ffcc81',.16);return}
   if(k===19){mirrors(g,f=>{panel(g,0,994,52,173,13,navy,true);gold(g,'M38 1001Q16 1136 105 1151',5)});return}
   if(k===20)glint(g,x+21,y-19,14,'#fffce1')
 }
 function foot(g,k){
   mirrors(g,f=>{
    if(k===13){
      const p='M-8 1046Q263 1164 485 1142L484 1284Q184 1284-9 1178Z';
      shape(g,p,gradient(g,221,1092,209,1254,garnet),'#761320',4);
      const q=[1,1055,151,1111,303,1148,482,1146];
      tube(g,line(q),30,'#cd9044','#6c2508','#ffe38d');
      for(let i=0;i<6;i++){const [x,y]=cubic(q,.04+i*.117);ball(g,x,y+39,12,'#f3b850','#672812')}
      gold(g,'M0 1124Q141 1193 321 1212',6)
    }else if(k===14){
      const wave='M-10 1033C63 1133 151 1043 272 1105Q385 1192 484 1146L489 1287L-18 1206Z';
      shape(g,wave,gradient(g,0,1033,0,1214,['#fffbceac','#ffca2fb9','#f98d23ee','#a62509']),'#fff6a9',7);
      slice(g,77,1112,59,f*.52);jewelLeaf(g,113,1116,66,1.34,forest);
      for(const [x,y,r] of [[14,1008,13],[128,1047,18],[208,1116,11],[241,1131,23],[277,1094,6]])bubble(g,x,y,r)
    }else if(k===15){
      shape(g,'M-1 924L16 924L73 1048L324 1112L387 1242L-8 1170Z',gradient(g,126,979,98,1197,white),'#2d3a55',6);
      at(g,154,1113,.34,1,()=>{panel(g,-130,-30,260,74,23,blue);for(let i=0;i<6;i++)switchLight(g,-89+36*i,1,'#66f3ff',9)});
      joint(g,20,1070,13,true)
    }else if(k===16){
      shape(g,'M-3 997Q156 1138 349 1124L466 1259H-13Z',gradient(g,0,1007,0,1210,azure),'#eaffdc',4);
      surf(g,-4,1080,.94,.24);surf(g,117,1136,.71,.06);lotus(g,213,1146,.67,-.12)
    }else if(k===17){
      shape(g,'M-15 893Q41 907 63 1092C93 1154 230 1120 480 1138L480 1281L-20 1190Z',gradient(g,0,1050,0,1240,blush),'#862333',4);
      at(g,160,1144,.26,1,()=>{
        if(f===1){
          for(let j=0;j<4;j++){
            box(g,-98,14*j-14,190-j*10,8,4,'#fff8e5');box(g,-98,14*j-17,190-j*10,8,4,'#852237')
          }
          switchLight(g,-117,-5,'#ffce5a',13)
        }else{
          arc(g,35,8,44,0,TAU,gradient(g,-14,-22,57,47,chrome),10);ell(g,35,8,40,40,gradient(g,13,-22,57,35,['#fff6cc','#ffeaba','#b77951']));
          arc(g,35,8,28,-PI*.9,.12,'#923b2b',4);stroke(g,'M35 8L50-9','#c9462f',5);ball(g,35,8,7,'#ebb03e','#973412');
          for(let j=0;j<3;j++)box(g,-89,22*j-23,46,13,6,'#fff7d4')
        }
      })
    }else if(k===18){
      for(let j=0;j<5;j++)jewelLeaf(g,25+j*51,1110+j*18,101-j*9,.86-j*.2,forest);
      twig(g,50,1098,.99,-.33);twig(g,204,1148,.64,.12);camellia(g,116,1122,.63)
    }else if(k===19){
      const cover='M-7 1025Q238 1049 489 1153L482 1280Q164 1276 -22 1137Z';
      shape(g,cover,gradient(g,0,1067,0,1276,navy),'#d7a046',4);
      for(let j=0;j<6;j++){
        const p='M13 '+(1042+13*j)+'Q220 '+(1041+14*j)+' 454 '+(1142+13*j);
        tube(g,p,17,'#f8dfa7','#a86230','#fff5d1')
      }
      gold(g,'M15 1140Q209 1222 403 1243',6)
    }else if(k===20){
      shape(g,'M-7 912L34 912L76 1037L382 1105L409 1249L-3 1218Z',gradient(g,175,1018,132,1197,copper),'#804217',6);
      panel(g,34,1074,265,100,24,brass);panel(g,44,1086,243,72,22,['#3a1721','#682917','#321614']);
      for(const [x,y,r] of [[93,1118,43],[173,1103,28],[238,1130,33]]){
        wheel(g,x,y,r,11,brass,0,8);joint(g,x,y,14)
      }
    }
   })
 }
 function mount(g,m){
   const [c,d,b]=m.colors,k=m.key;
   foot(g,k);
   tube(g,seam,k===15?23:16,c,d,b);
   if(k===19||k===20||k===13)gold(g,seam,8);
   g.save();g.translate(CX,CY);
   if(k===20)wheel(g,0,0,183,31,copper,.15,13);
   const rim=({13:brass,14:amber,15:chrome,16:jade,17:chrome,18:brass,19:brass,20:brass})[k];
   for(const [r,w,v]of [[188,14,rim],[170,24,[d,c,d,c,d]],[153,10,rim]])arc(g,0,0,r,PI,TAU,gradient(g,-163,22,137,-167,v),w);
   for(let i=0;i<15;i++){
     const a=PI*(1.05+i*.9/14),x=171*Math.cos(a),y=171*Math.sin(a);
     if(k===13)beadArc(g,171,a,10,'#ffd571','#8c3c0e');
     else if(k===14)at(g,x,y,a,1,()=>panel(g,-11,-7,25,14,5,brass));
     else if(k===15)at(g,x,y,a,1,()=>panel(g,-11,-6,20,12,4,i%3?azure:amber));
     else if(k===16)beadArc(g,171,a,7,'#b9f3e7','#225047');
     else if(k===17)at(g,x,y,a,1,()=>stroke(g,'M-10 0H7','#fff8e8',4));
     else if(k===18){if(i%2===0)camellia(g,x,y,.26)}
     else if(k===19){if(i%3===1)gem(g,x,y,10,a)}
     else at(g,x,y,a,1,()=>{for(let j=-1;j<=1;j++)stroke(g,'M'+[-8+j*j*5,j*10]+'L'+[7,j*10],j?'#ffdb83':'#fff7d6',2.5)})
   }
   if(k===16)for(let f of [-1,1])lotus(g,f*196,-24,.48,f*.16);
   if(k===19){panel(g,-53,-218,106,80,25,brass);jewel(g,0,-188,23,'#97344b','#410b1c')}
   g.restore()
 }


 // 预览动作。动件在镜头内作功，上传的透明件不带金钮，也不持有任何固定角色。
 function hammer(g,x,y,f,v){
   const px=CX-167*f,py=1164;
   const targetX=x-50-68*f,targetY=y+23;
   const r=Math.hypot(targetX-px,targetY-py);
   const end=Math.atan2(targetY-py,targetX-px);
   const a=end-f*(1-v)*.79;
   at(g,px,py,a,1,()=>{
     tube(g,'M0 0H'+r,18,'#bb6d23','#6e260e','#ffed9c');
     hardware(g,r-39,0,36,28,brass,false);
     ball(g,r,0,25,'#f34f27','#8a1322');arc(g,r,0,23,-2.04,-.15,'#ffbd70',4)
   });
   ball(g,px,py,24,'#ffbe46','#7f2f13');
   joint(g,px,py,15,true);gleam(g,targetX,targetY,39,ramp(v,.76,1));
 }
 function ingot(g,x,y,r,a){
   at(g,x,y,a,r/53,()=>{
     ell(g,0,-7,54,18,gradient(g,0,-21,0,15,copper));
     ball(g,0,-9,23,'#ffbd3d','#bc5915','#ffffc5');
     shape(g,'M-53-7Q0 23 53-7L32 25Q0 39-32 25Z',gradient(g,-56,0,53,0,brass),'#c5741a',2);
     stroke(g,'M-52-7Q0 23 53-7','#fff6b7',3);glint(g,-15,-21,9)
   })
 }
 function projectile(g,id,pin,t,layer){
   const k=meta[id].key,[x,y]=pin,q=tau(t),wind=Math.sin(t*TAU);
   if(k===13){
     const p1=pulse(t,.04,.33)+pulse(t,.56,.84),p2=pulse(t,.27,.57)+pulse(t,.75,.99);
     g.save();g.globalAlpha=ramp(t,.01,.11)-ramp(t,.89,.995);
     for(let f of [1,-1]){
       const u=f===1?p1:p2;
       hammer(g,x,y,f,u)
     }
     for(let j=0;j<4;j++){
       const p=unit((t-.161-.23*j)*4.1);softRing(g,x-50+(j%2===0?-68:68),y+23,19+160*p,tau(p))
     }
     g.restore()
   }else if(k===14){
     for(let i=0;i<21;i++){
       const u=(t*.97+i*.553)%1;
       const px=x+(76+71*u)*Math.sin(i*3.49+4*u),py=y+132-475*u;
       if(px>54&&px<899&&py>517)bubble(g,px,py,.12+(9+9*(i%4))*q*tau(u))
     }
     const f=pulse(t,.25,.89);
     if(f>.01)for(let i of [1,-1])at(g,i>0?4:953,1053,0,i,()=>{
       const wave='M-6 47Q57 '+(-76*f)+' 89 '+(-123*f)+'Q151 '+(-211*f)+' 204 '+(-68*f)+'Q163 '+(-94*f)+' 130 0Q33 86-6 47Z';
       g.globalAlpha=f;shape(g,wave,gradient(g,80,-148,82,90,['#fffbc1','#ffc03c','#ff8119ca','#ff6a0600']));
       for(let j=0;j<5;j++)bubble(g,54+46*j,-f*189*Math.sin(j*.77),3+12*f)
     },1)
   }else if(k===15){
     const u=pulse(t,.04,.56);gleam(g,x,y,48,u,'#d2fcff');
     for(let j=0;j<3;j++){
       const h=unit((t-.032-j*.063)*2.1);softRing(g,x,y,10+h*103,tau(h),'#8adeff',.52)
     }
     if(q>.01)for(let j=0;j<7;j++){
       const c=(j*73+t*262)%243;
       glint(g,67+139*j,139+c*.21,5+10*q,'#adfcff',t*2)
     }
   }else if(k===16){
     for(let j=0;j<4;j++){
       const u=unit((t-.01-j*.103)*1.75);
       softRing(g,x,y,42+u*(205-16*j),tau(u)*.87,'#ffefa6',.19)
     }
     if(q>.01)for(let i=0;i<10;i++){
       const u=unit((t-i*.009-.05)/.68),tall=78+(i%4)*21;
       if(u>0&&u<1)drop(g,x+(i-5)*26*u,y-4*u*(1-u)*tall,(4+i%3*3)*tau(u))
     }
   }else if(k===17){
     const warmth=pulse(t,.02,.62);
     glow(g,x,y,105,'#fcad48',warmth*.58);gleam(g,x-24,y-16,31,pulse(t,.29,.74));
     for(let j=0;j<3;j++){
       const u=unit((t-j*.07)*1.36);
       g.save();g.globalAlpha*=tau(u)*.87;
       stroke(g,'M'+[x-42+j*44,y-6-u*31]+'q-38 -42 1 -74t5-74','#fffae798',3.2);
       g.restore()
     }
   }else if(k===18){
     const toFlower=ramp(t,0,.45),back=ramp(t,.58,.99),u=toFlower-back;
     const p=back===0?cubic([485,45,972,157,966,625,x+19,y-30],u):cubic([485,45,17,82,93,548,x+19,y-30],u);
     const open=1-.78*(.5-.5*Math.cos(17*TAU*t))*q;
     const ang=.05+Math.sin(t*TAU*2)*q*.35;
     const bloom=pulse(t,.23,.92);
     if(bloom>.02)camellia(g,x,y,.96*bloom,-.31*bloom,.37+.63*bloom);
     wing(g,id,p[0],p[1],1-.58*u,ang,open);
     if(bloom>.01)for(let i=0;i<8;i++){
       const tm=(i/8+.37*t)*TAU;
       glint(g,x+112*Math.cos(tm),y+65*Math.sin(tm),11*bloom,'#ffdc92',tm)
     }
   }else if(k===19){
     const r=ramp(t,.03,.68),f=tau(r),px=x+309*(1-2*r);
     if(f>.001){
       g.save();g.globalAlpha*=Math.min(1,f*3);
       const page='M'+[x,y]+'Q'+[x+117*(1-2*r),y-12-93*f,px,y-49-182*f]+'L'+[px+11,y+46-65*f]+'Q'+[x+189*(1-2*r),y+33,x,y+79]+'Z';
       shape(g,page,gradient(g,x,y,px+1,y-128,['#9e693c','#f6cf7d','#fff8e7','#edd8b5']),'#b6843d',2);g.restore()
     }
     for(let j=0;j<13;j++){
       const h=unit((t-.16-j*.03)*2.15);const [xx,yy]=cubic([x,y,x+83,y-172,198,622,342,173],h);
       glint(g,xx+37*Math.sin(t*8+j),yy,19*tau(h),'#fff7bc',j+t*3)
     }
   }else if(k===20){
     const a=pulse(t,.25,.98);glow(g,x,y,202,'#fff5a1',a*.66);
     if(a>.005){
       for(let j=0;j<3;j++){
         const u=unit((t-.25-j*.038)*1.66),s=tau(u);
         if(s>.005)ingot(g,CX+(j-1)*184*u,1137-4*(j===1?264:192)*u*(1-u),58*s,(j-1)*.21+wind)
       }
       for(let j=0;j<9;j++)glint(g,x+100*a*Math.cos(j*.683+t),y+63*a*Math.sin(j*.683+t),19*a,'#fff6a0',j+t)
     }
   }
 }
 function dial(g,id,t){
   const k=meta[id].key,q=tau(t),wind=Math.sin(TAU*t)*q,full=ramp(t,.02,.94),press=pulse(t,.01,.26);
   let dx=0,dy=0,a=0,z=1-.093*press;
   g.save();g.globalAlpha=q;
   if(k===13){
     const beat=Math.sin(t*TAU*4)*q;dy=beat*18;z+=beat*.053;
     arc(g,CX,CY,176+31*beat,0,TAU,'#ffde8e',12)
   }else if(k===14){
     a=TAU*full;dy=-39*pulse(t,.16,.59);wheel(g,CX,CY+dy,168,21,amber,a,12);
     for(let j=0;j<9;j++){const u=(t+j*.71)%1;bubble(g,CX+207*Math.cos(j*1.55+u),CY+104-380*u,Math.max(.1,29*tau(u)))}
   }else if(k===15){
     dy=34*press;z-=.08*press;
     for(let j=0;j<12;j++){
       const p=TAU*j/12;arc(g,CX,CY,172,p,p+.41,j<full*12?'#61f1ff':'#264951',16)
     }
   }else if(k===16){
     dy=-29*q;a=.11*wind;
     for(let j=0;j<4;j++){
       const u=(t+j*.25)%1;softRing(g,CX,CY,157+121*u,tau(u)*.92,'#affffa',.81)
     }
   }else if(k===17){
     dy=72*pulse(t,0,.34)-62*pulse(t,.29,.67);a=-.37*wind;
     panel(g,CX-35,CY-205,70,447,29,chrome,true);box(g,CX-14,CY-176,28,386,14,'#4a233a')
   }else if(k===18){
     a=.13*wind;z+=.013*q;
     for(let j=0;j<12;j++){
       const p=j*TAU/12;
       at(g,CX,CY,p+q*.46,1,()=>{
         ell(g,157+37*q,0,42,21,gradient(g,146,-20,185,16,['#9b315c','#ff9aab','#ffefda']))
       })
     }
   }else if(k===19){
     dy=19*press-44*pulse(t,.18,.72);a=-.46*wind;
     at(g,CX,CY,-1.3*pulse(t,.09,.89),1,()=>{panel(g,-45,-224,90,123,20,brass);jewel(g,0,-186,17,'#bc325f','#591332')})
   }else{
     a=PI*(1.36*ramp(t,.01,.23)-2.21*ramp(t,.23,.43)+.85*ramp(t,.43,.63));
     wheel(g,CX,CY,179,29,brass,a,15);
     for(let f of [-1,1]){
       const u=ramp(t,.24,.45)-ramp(t,.73,.94);
       panel(g,(f>0?613:128)+f*u*139,1196,213,77,23,copper)
     }
   }
   g.restore()
 }


 // 聊天气泡和封面下沿借用同一组实物小件，尺寸按各自安全范围单独缩放。
 function token(g,k,x,y,s){
   at(g,x,y,0,s,()=>{
     if(k===13){
       panel(g,-151,-20,302,45,18,garnet);
       for(let i=-4;i<=4;i++)ball(g,29*i,2,6,'#ffc644','#731e13');
       for(let d of [-1,1])bell(g,d*125,2,d*.22,.87)
     }else if(k===14){
       for(const [a,l,r]of [[-109,7,14],[-75,-7,9],[88,3,12],[132,-12,8]])bubble(g,a,l,r);
       jewelLeaf(g,29,14,45,1.3,forest);slice(g,0,0,33,.17)
     }else if(k===15){
       panel(g,-136,-23,272,46,12,white);panel(g,-95,-17,190,34,12,navy);
       for(let j=-2;j<=2;j++)switchLight(g,j*34,0,j===0?'#ff9554':'#65e9ff',8);
       for(let d of [-1,1])joint(g,115*d,0,10,true)
     }else if(k===16){
       for(let d of [-1,1])at(g,d*36,0,0,d,()=>surf(g,-7,0,.5,0),1);
       lotus(g,0,18,.73)
     }else if(k===17){
       panel(g,-143,-24,286,51,24,chrome);box(g,-126,-17,252,34,17,'#591f2c');
       for(let j=0;j<7;j++)switchLight(g,-90+30*j,0,j<4?'#ffca4c':'#9f3033',8)
     }else if(k===18){
       for(let d of [-1,1])for(let j=0;j<3;j++)jewelLeaf(g,d*(31+j*17),12-j*7,43,d*(1.82-j*.46),forest);
       camellia(g,0,0,.56)
     }else if(k===19){
       for(let d of [-1,1])at(g,0,0,0,d,()=>{
         shape(g,'M1-5Q59-37 141-18V18Q54 10 1 24Z',gradient(g,0,-22,0,29,milk),'#af7136',3);
         stroke(g,'M4 20Q79 9 138 19','#1b2b57',7);stroke(g,'M7 11Q61-5 119 6','#cb782c',2)
       },1);
       gem(g,0,0,22)
     }else if(k===20){
       panel(g,-129,-20,258,39,12,brass);ingot(g,0,-1,46,0);
       for(let d of [-1,1]){wheel(g,d*93,0,24,12,copper,0,8);joint(g,d*93,0,11)}
     }
   })
 }
 function lip(g,id){
   const k=meta[id].key;token(g,k,[672,306,623,282,656,357,479,479][k-13],1581,k===16?.915:1.1)
 }
 function mini(id){
   const actual=meta[id],k=actual.key,artwork=cv(480,384),g=ctx(artwork);
   if(k===13){
     const re='M12 21Q24 67 121 25Q240-9 362 25Q463 68 468 21L442 80L33 80Z';
     shape(g,re,gradient(g,0,19,0,79,garnet),'#ffbd5c',3);
     for(const f of [-1,1])bell(g,240+f*164,65,f*.21,.70);
     art(g,id,255,47,181,86,.06,false,2)
   }else if(k===14){
     for(const s of [1,-1])at(g,s>0?0:480,0,0,s,()=>{
       tube(g,'M27 77Q58 56 96 60Q139 56 156 45',18,'#9cdabe','#3c9e85','#fff4b1');
       bubble(g,70,41,13);bubble(g,126,27,8)
     },1);
     slice(g,112,61,29,-.4);art(g,id,231,46,211,86,-.036,false,2)
   }else if(k===15){
     panel(g,19,47,442,40,15,chrome);hazard(g,39,59,111,18);
     panel(g,166,53,183,28,7,navy);for(let j=0;j<4;j++)switchLight(g,193+28*j,66,'#68eef4',6);
     art(g,id,345,44,143,82,-.08,false,2)
   }else if(k===16){
     tube(g,'M23 76Q229-25 454 75',21,'#2b9979','#0e504c','#fff08d');
     surf(g,10,61,.56);at(g,480,0,0,-1,()=>surf(g,23,62,.58),1);
     art(g,id,217,44,188,81,-.07,false,2)
   }else if(k===17){
     panel(g,16,25,448,60,23,blush);panel(g,41,41,398,38,19,chrome);
     box(g,62,49,356,23,11,'#36162a');art(g,id,196,39,139,76,-.04,false,2);
     panel(g,64,65,354,23,9,chrome)
   }else if(k===18){
     tube(g,'M21 81Q195-49 458 77',20,'#2b725a','#163d2e','#f9c457');
     twig(g,65,48,.44,.18);twig(g,385,49,.46,-.12);art(g,id,277,43,166,76,.11,false,2)
   }else if(k===19){
     const p='M15 57Q131 1 241 62Q364 0 464 57L461 83Q362 55 240 92Q127 56 18 84Z';
     shape(g,p,gradient(g,0,45,0,89,milk),'#7d541c',3);art(g,id,241,43,214,76,0,false,2);
     for(const x of [54,419])gem(g,x,55,15)
   }else{
     panel(g,14,34,452,50,23,copper);panel(g,81,42,318,32,15,brass);
     for(const x of [47,428]){wheel(g,x,54,24,11,brass,.15,8);joint(g,x,54,12)}
     art(g,id,253,46,186,85,-.02,false,2)
   }
   token(g,k,237,348,.94);
   g.clearRect(0,96,480,216);removeDust(artwork);return artwork
 }
 return {crown,mini,lip,link,mount,dial,projectile}
})();
 return {crown,mini,lip,link,mount,dial,projectile}
})();
 return {has,pack,step,launch};
})({"501":{"key":1,"name":"彩蛋滑道","label":"滑道中的星星扭蛋","tip":"转动金阀，彩蛋经过滑道落入托盘。","pin":[629,713],"focus":51.5,"side":1,"colors":["#f6342a","#8d0c1b","#ffe5ab"],"id":"T01","publicId":"T01","sr":"T","group":"T","pts":{"pin":["滑道中的星星扭蛋",629,713]},"shift":0},"502":{"key":2,"name":"云上试飞","label":"机翼拉出的白色航迹","tip":"螺旋桨启动，飞行镜的双翼托起一片云光。","pin":[896,758],"focus":60,"side":1,"colors":["#c52026","#631322","#bceafa"],"id":"T02","publicId":"T02","sr":"T","group":"T","pts":{"pin":["机翼拉出的白色航迹",896,758]},"shift":0},"503":{"key":3,"name":"海底来客","label":"舷窗一侧冒出的气泡","tip":"转动水密轮，小章鱼吐着泡泡潜下。","pin":[199,770],"shift":76,"focus":71,"side":-1,"colors":["#149897","#084969","#8ffdfa"],"id":"T03","publicId":"T03","sr":"T","group":"T","pts":{"pin":["舷窗一侧冒出的气泡",199,770]}},"504":{"key":4,"name":"糖云转转","label":"糖丝卷起处","tip":"金钮卷起糖丝，糖云牵动上沿的绸结。","pin":[548,784],"shift":30,"focus":64,"side":1,"colors":["#f78ba7","#bd245b","#ffe2ed"],"id":"T04","publicId":"T04","sr":"T","group":"T","pts":{"pin":["糖丝卷起处",548,784]}},"505":{"key":5,"name":"星星弹珠","label":"红色握柄下方的弹簧","tip":"蓄力后弹射星星，两枚拨片轮流接球。","pin":[899,977],"focus":58,"side":1,"colors":["#8d49e8","#461149","#80f5ff"],"id":"T05","publicId":"T05","sr":"T","group":"T","pts":{"pin":["红色握柄下方的弹簧",899,977]},"shift":0},"506":{"key":6,"name":"星光放映","label":"放映机上卷轴边缘","tip":"胶片轮开始转动，镜头亮起，光束穿过银幕。","pin":[66,705],"focus":60,"side":-1,"colors":["#b8292e","#261c45","#ffe4a0"],"id":"T06","publicId":"T06","sr":"T","group":"T","pts":{"pin":["放映机上卷轴边缘",66,705]},"shift":0},"507":{"key":7,"name":"拔个头彩","label":"萝卜叶与土壤交界","tip":"金钮松土，萝卜带着泥土蹦起，嫩芽钻出来。","pin":[515,925],"focus":66,"side":1,"colors":["#73af44","#583710","#fff26c"],"id":"T07","publicId":"T07","sr":"T","group":"T","pts":{"pin":["萝卜叶与土壤交界",515,925]},"shift":0},"508":{"key":8,"name":"小龙巡游","label":"龙灯延伸处","tip":"金珠沿弧线飞舞，龙灯跟着龙珠摇头摆尾。","pin":[586,564],"focus":63,"side":1,"colors":["#d22321","#811324","#ffce62"],"id":"T08","publicId":"T08","sr":"T","group":"T","pts":{"pin":["龙灯延伸处",586,564]},"shift":0},"509":{"key":9,"name":"一抓就中","label":"左侧等待夹取的星星奖品","tip":"按下金钮，机械爪沿机柜滑下，夹起金星送入取物槽。","pin":[94,844],"shift":20,"focus":59.6,"side":-1,"colors":["#4bd4c4","#0b656c","#ffede1"],"id":"T09","publicId":"T09","sr":"T","group":"T","pts":{"pin":["左侧等待夹取的星星奖品",94,844]}},"510":{"key":10,"name":"瑞雪列车","label":"车头大灯","tip":"发车铃轻摆，信号灯亮起，车头灯照亮雪轨。","pin":[887,952],"focus":62.3,"side":1,"colors":["#d6442d","#6c131c","#dcfaff"],"id":"T10","publicId":"T10","sr":"T","group":"T","pts":{"pin":["车头大灯",887,952]},"shift":0},"511":{"key":11,"name":"咔嚓一下","label":"拍立得相纸的下沿","tip":"按下快门，闪光灯亮起，相纸从相机里滑出，显出你的合照。","pin":[549,1194],"shift":40,"focus":67.3,"side":1,"colors":["#ed9d48","#853b1f","#ffeec2"],"id":"T11","publicId":"T11","sr":"T","group":"T","pts":{"pin":["拍立得相纸的下沿",549,1194]}},"512":{"key":12,"name":"拆份惊喜","label":"盒口的烫金封边","tip":"金色蜡封弹起，蝴蝶结盒盖掀开，缎带和金纸片飞舞。","pin":[452,1007],"focus":61.4,"side":1,"colors":["#b92128","#710515","#ffdd97"],"id":"T12","publicId":"T12","sr":"T","group":"T","pts":{"pin":["盒口的烫金封边",452,1007]},"shift":0},"513":{"key":13,"name":"醒狮擂鼓","label":"红鼓上的落槌处","tip":"两支鼓槌轮流击鼓，醒狮循着鼓点跳出来。","pin":[551,964],"shift":24,"focus":59.8,"side":1,"colors":["#e8272e","#7b0818","#ffdd8d"],"id":"T13","publicId":"T13","sr":"T","group":"T","pts":{"pin":["红鼓上的落槌处",551,964]}},"514":{"key":14,"name":"大橘汽水","label":"橙子船旁的汽水泡","tip":"拧开汽水瓶，带叶瓶盖弹起，橘子船前掀起汽水浪。","pin":[369,747],"shift":42,"focus":56.6,"side":-1,"colors":["#f89523","#a13d13","#fff598"],"id":"T14","publicId":"T14","sr":"T","group":"T","pts":{"pin":["橙子船旁的汽水泡",369,747]}},"515":{"key":15,"name":"星云发射","label":"发射台的操作面板","tip":"按下按钮，支架退开，火箭喷出蓝焰冲向右上方。","pin":[556,988],"shift":0,"focus":50.5,"side":1,"colors":["#6094cd","#1c3157","#8eefff"],"id":"T15","publicId":"T15","sr":"T","group":"T","pts":{"pin":["发射台的操作面板",556,988]}},"516":{"key":16,"name":"锦鲤跃门","label":"莲叶旁的水纹","tip":"金钮激起涟漪，锦鲤跃过青玉月洞门，水珠落回池边。","pin":[293,1087],"shift":40,"focus":62.1,"side":1,"colors":["#239480","#093d47","#a3ece3"],"id":"T16","publicId":"T16","sr":"T","group":"T","pts":{"pin":["莲叶旁的水纹",293,1087]}},"517":{"key":17,"name":"面包蹦蹦","label":"吐司上的黄油与果酱","tip":"压杆向下一按，烤架升温，黄油吐司从镀铬槽口弹出。","pin":[565,976],"shift":0,"focus":59.2,"side":-1,"colors":["#f0897b","#aa2c3b","#fff1c2"],"id":"T17","publicId":"T17","sr":"T","group":"T","pts":{"pin":["吐司上的黄油与果酱",565,976]}},"518":{"key":18,"name":"蝶入花房","label":"主角手中的山茶花心","tip":"山茶花绽开，一只蝴蝶扇动翅膀飞来，轻轻落在花心。","pin":[521,802],"shift":38,"focus":59.4,"side":1,"colors":["#359072","#0f4e4a","#ffe8af"],"id":"T18","publicId":"T18","sr":"T","group":"T","pts":{"pin":["主角手中的山茶花心",521,802]}},"519":{"key":19,"name":"翻开童话","label":"绘本的书脊","tip":"解开书扣，绘本翻页，一座纸城堡从书脊立起来。","pin":[402,989],"shift":32,"focus":60.7,"side":-1,"colors":["#485390","#192757","#ffe7a0"],"id":"T19","publicId":"T19","sr":"T","group":"T","pts":{"pin":["绘本的书脊",402,989]}},"520":{"key":20,"name":"金库开门","label":"捧起的金元宝","tip":"旋转密码锁，门栓依次退回，三只元宝从金库里弹起。","pin":[508,845],"shift":24,"focus":61.5,"side":1,"colors":["#d49539","#69250d","#fff5b0"],"id":"T20","publicId":"T20","sr":"T","group":"T","pts":{"pin":["捧起的金元宝",508,845]}}});

for(const key of Object.keys(STORIES))if(!BUNDLE.some(it=>it.story===key))delete STORIES[key];
const duoImgs=new Map();
async function prepareDuo(id){
 if(!LIVE[id]||LIVE[id].arc)return;
 if(!duoImgs.has(id))duoImgs.set(id,readImage(LIVE[id].fig).then(im=>LIVE[id].actors=im));
 try{await duoImgs.get(id)}catch(e){duoImgs.delete(id);throw e}
}
const inkTone={K:'#243d64',L:'#07505b',M:'#821b45',N:'#a31a2d',P:'#2b4379',Q:'#454076',R:'#862919',S:'#6f2339',T:'#25226f',U:'#5d253c'};
const mColor={27:'#80c5d2',28:'#9aba7e',29:'#ffcf6b',30:'#f7a797',31:'#89bb9a',32:'#ffebe0',33:'#fff6da',34:'#5bdfc6',35:'#ffd676',36:'#a8bc63',37:'#ffd18c',38:'#28b995',39:'#ffa3bd',40:'#ffd686',41:'#70c8b4',42:'#ffe18d',43:'#faa348',44:'#fff6e1',45:'#ff8e6d',46:'#fbba52',47:'#95dfbb',48:'#ffe982',49:'#ffae46',50:'#ffcc67',51:'#ffbdcb',52:'#b5f9fc',53:'#ffe674',54:'#fff9e7',55:'#fdf5b7',56:'#f2f6ff',57:'#ffab83',58:'#d39441',59:'#fff3d8',60:'#f9b747',61:'#64dfc0',62:'#7cebde',63:'#fbd57d',64:'#ffcf62',65:'#ffc467',66:'#cff5ed',67:'#ffcb71',68:'#eeb451',69:'#86eaff',70:'#ffe679',71:'#effaff',72:'#fd89b9',73:'#b2ea67',74:'#ffcf76',75:'#ffe576',76:'#ffaf48',77:'#fab666',78:'#ffa0e5',79:'#ffd760',80:'#adb7ff',81:'#ffd668',82:'#ffbd8a',83:'#ffcd51',84:'#94e5ff',85:'#ffb686',86:'#f7e2ab'};
function mistPlate(g,id){
 const fam=SONG[id].group;
 let rgb=({51:'#822551',52:'#085594',53:'#0a645f',54:'#4c3382',55:'#084f57',56:'#2e4085',47:'#146b67',49:'#224992',46:'#a4112b',48:'#982446',64:'#095c65',65:'#084f47',66:'#562960',68:'#0a4979'})[id]||inkTone[fam];
 const pixels=g.getImageData(158,195,640,290).data;let lum=[],light=0;
 for(let i=0;i<pixels.length;i+=120){let l=pixels[i]*.2126+pixels[i+1]*.7152+pixels[i+2]*.0722;lum.push(l);light+=l}
 lum.sort((a,b)=>a-b);const value=lum[Math.round(.91*(lum.length-1))];
 if(value<98)return;
 const r=parseInt(rgb.slice(1,3),16),v=parseInt(rgb.slice(3,5),16),b=parseInt(rgb.slice(5),16);
 let alpha=clamp((value-95)/Math.max(1,value-.66*(.2126*r+.7152*v+.0722*b)),.04,.82);
 let gr=g.createLinearGradient(0,0,0,693);
 for(let [t,k]of [[0,.55],[.12,.74],[.29,.96],[.43,1],[.62,1],[.70,.92],[.8,.58],[.91,.17],[1,0]])gr.addColorStop(t,'rgba('+[Math.round(r*.76),Math.round(v*.69),Math.round(b*.78),alpha*k]+')');
 g.fillStyle=gr;g.fillRect(0,0,957,693)
}
function mark6(g,id,x,y,w,h,r=0,mir=1){
 const a=SONG[id],im=allDecos[a.group+'1'],box=a.mark,s=Math.min(w/box[2],h/box[3]),u=box[2]*s,v=box[3]*s;
 g.save();g.translate(x,y);g.rotate(r);g.scale(mir,1);g.drawImage(im,...box,-u/2,-v/2,u,v);g.restore()
}
const leftMarks=new Set([27,29,31,34,36,39,43,45,47,48,52,53,56,57,60,62,64,67,70,72,73,76,78,80,82,84,86]);
const offset6=id=>leftMarks.has(+id)?-1:1;
function oval6(g,x,y,rx,ry,rot,col,line='',lw=1){g.beginPath();g.ellipse(x,y,rx,ry,rot,0,Math.PI*2);if(col){g.fillStyle=col;g.fill()}if(line){g.strokeStyle=line;g.lineWidth=lw;g.stroke()}}
function foil6(g,x,y,l,rot,c='#ffdc91'){
 g.save();g.translate(x,y);g.rotate(rot);g.scale(l/12,l/12);const m=tonal(g,-7,-5,9,6,['#ab591e',c,'#ffffe2','#df9d3a','#ffe6a0']);
 S(g,'M-10 1L-5 -7L-2 -6 L4 -9 L6 -5 L11 0 L7 1 L5 7 L1 6 L-2 9 L-4 5 L-8 4Z',m);g.restore()
}
function splash6(g,x,y,s,co,ang){
 g.save();g.translate(x,y);g.rotate(ang);g.scale(s/14,s/14);S(g,'M0 -21 C-1 -16 -13 -5 -13 3 A13 13 0 1 0 13 3 Q13 -4 0 -21Z',tonal(g,-7,-10,8,12,['#ffffff',co,'#50a7ba']),'#fff4dc',1.4);oval6(g,-4,0,2.5,5,.5,'#fffff8');g.restore()
}
function fleck6(g,id,x,y,s,t){
 const i=+id,c=mColor[id];g.save();if(i>=75&&i<=80){hpSpark(g,x,y,Math.max(2,Math.round(s/3)),c);g.restore();return}
 if([27,34,37,41,52,69].includes(i))splash6(g,x,y,s,c,t*.75);
 else if([28,31,47,53,73].includes(i)){leaf4(g,x,y,s*1.73,t,'#65a679');leaf4(g,x,y,1.2*s,t+.36,c)}
 else if([30,39,40,44,57,61].includes(i)){oval6(g,x,y,s*.55,s*1.25,t,tonal(g,x,y-s,x+3,y+s,[c,'#ffe7cf','#f09a95']),'#ffe0bd',.9)}
 else if(i===32||i===56||i===71)snowStar(g,x,y,s*1.32);
 else if([33,54,62,68].includes(i)){g.translate(x,y);g.rotate(t);g.scale(s/18,s/18);S(g,'M-6 23Q-19 -12 11 -26Q18 -3 4 9L4 1L2 12Z',tonal(g,-5,-18,9,19,[c,'#fff5cf',i===68?'#25adbb':'#bcdccd']),'#e8ac56',1);curve(g,'M-10 26Q3 1 9 -22','#d9994f',1.3)}
 else if(i===42||i===70){for(let j=0;j<(i===42?4:6);j++){let r=t+j*Math.PI*2/(i===42?4:6);oval6(g,x+Math.cos(r)*s*.7,y+Math.sin(r)*s*.7,s*.66,s*.43,r,i===70?'#fffdf3':'#ffe793')}circle(g,x,y,s*.42,'#f5952c')}
 else if(i===43){oval6(g,x,y,1.24*s,s,t/6,tonal(g,x,y-s,x,y+s,['#ffd377','#f05318']));leaf4(g,x,y-s*.79,s*.76,-1.6,'#626935');leaf4(g,x,y-s*.79,s*.92,.85,'#448156')}
 else if(i===36){oval6(g,x,y,s,s*.78,-.15,t>0?'#fff8e2':'#364055','#f0bb75',1.5)}
 else if(i===65){g.translate(x,y);g.rotate(t);g.scale(s/12,s/12);S(g,'M0 7Q-3 -3 -14 -6Q-11 -16 -1 -12L0 -5L3 -13Q12 -15 16 -6Q4 1 0 7Z',tonal(g,-11,-12,16,9,['#cc882c','#fff4ad','#eeaf48']));curve(g,'M0 7Q-3 13 0 19','#f3c461',2)}
 else if(i===67)oval6(g,x,y,s*.52,s*1.15,t,tonal(g,x-s,y-s,x+s,y+s,['#fff4c2','#fdc356','#ca7a22']),'#fff0b5',.8);
 else if([45,46,48,49,50,58,60,63,64,66].includes(i))foil6(g,x,y,s,t,c);
 else if(i===72)nib(g,x,y,s/6,'#ffd651');
 else sparkle(g,x,y,s*1.4,c);
 g.restore()
}
function end6(g,id,x,y,w,side=1){
 let i=+id,col=mColor[id],gold='#ffd77f',light='#ffedb7';
 g.save();g.translate(x,y);g.scale(side*w/155,w/155);
 if(i>=81&&i<=86){
   g.scale(side,1);
   if(i===81){for(let j=-1;j<=1;j++){g.save();g.translate(j*45,5);S(g,'M-25 14L0 -17L25 14M-13 14L0 -2L13 14',null,light,3.5);bead(g,0,-20,5);g.restore()}}
   if(i===82){for(let j=0;j<7;j++)drawLine(g,-69+23*j,12,-62+23*j,-15,light,6);for(let j of [9,-10])drawLine(g,-79,j,80,j,gold,4);star(g,-40,-24,12,0,gold)}
   if(i===83){for(let j=0;j<6;j++)bead(g,-66+j*26,9-14*Math.sin(.62*j),7+j%2);sparkle(g,0,-23,14,light)}
   if(i===84){for(let x of [-47,0,47]){g.save();g.translate(x,0);S(g,'M-26 11Q-12 13 0 -5Q11 -24 22 -8Q6 -14 10 2Q13 12 26 10Z',col,light,2.8);g.restore()}}
   if(i===85){for(let j=0;j<5;j++){const x=-60+j*30,y=10*Math.sin(j*2.21);circle(g,x,y,13,['#ffaa36','#e74a3c','#33d9c6','#f6808e','#8c72bb'][j]);oval6(g,x-3,y-5,5,2.5,-.2,light)}}
   if(i===86){roundbox(g,-70,-17,140,37,4,'#482531');for(let j=-2;j<=2;j++)roundbox(g,j*26-11,-11,22,23,3,j%2?'#d17948':'#f0be75');sparkle(g,-41,-22,12,light)}
   g.restore();return
 }
 if(i>=75&&i<=80){
  g.scale(side,1);
  for(let j=0;j<6;j++){let cx=j*28-70,lit=j===i-75;g.save();g.translate(cx,lit?-5:0);g.scale(lit?1.2:.86,lit?1.2:.86);g.fillStyle='#422454';g.fillRect(-7,-13,14,26);g.fillRect(-11,-7,22,14);g.fillStyle=lit?'#ffea79':j<i-75?'#fa6265':'#a07eaf';g.fillRect(-7,-8,14,16);g.fillRect(-9,-4,18,8);g.fillStyle=lit?'#ffffda':'#ffd5a8';g.fillRect(-4,-5,4,8);g.fillRect(-5,-13,10,3);g.fillRect(-2,10,4,6);g.restore()}g.restore();return
 }
 if([27,29,30,34,37,38,62,69].includes(i)){
  for(let j=0;j<3;j++)curve(g,'M'+[-72+j*14,2+j*9]+'q32 -9 61 -3t'+[82-j*13,-6],[col,light,col][j],3.8-j*.6);
  if(i===29||i===30){circle(g,-11,-7,10,'#fff4bc');oval6(g,-11,3,27,4,0,'#ffdd97')}
  else for(let j=0;j<3;j++)fleck6(g,id,-24+j*21,-13-Math.cos(j*3)*7,7+(j%2)*3,j-1)
 }else if([63,59,35,60].includes(i)){
  for(let j=0;j<3;j++)curve(g,'M-77 '+(15+j*5)+'q24 -3 49 -24t49 0q13 -12 22 -8l37 17',j===0?'#fff1ba':'#ffce6d',3.2-j*.6);
  foil6(g,-48,-8,5,.7);star(g,30,-22,11,.08,gold)
 }else if(i===64){for(let j=0;j<2;j++){g.save();g.translate(-15+j*39,j*4);g.rotate(.3-j*.6);circle(g,0,0,22,'#b46c23');circle(g,0,-2,20,tonal(g,-19,-21,18,10,['#ffe4a2','#ffbc51','#fff0ae']));g.fillStyle='#ba681e';g.fillRect(-6,-8,12,12);g.restore()}foil6(g,-57,5,9,.6)}
 else if([45,32].includes(i)){
  curve(g,'M-74 11Q-35 21 12 -6l53 -13','#733634',6);curve(g,'M-5 2L9 -14L38 -21','#633334',3);
  flower(g,14,-9,17,.3,'#d92836');flower(g,52,-16,11,-.6,'#ff8792');flower(g,-33,9,13,.82,'#fff1cd')
 }else if([46,47,48,49,57,58,66].includes(i)){
  curve(g,'M-75 5C-9 -54 -10 37 72 -9',i===57||i===58?'#278985':'#a82127',11);curve(g,'M-75 1C-9 -58 -10 33 72 -13',gold,2.7);curve(g,'M-57 9 Q-31 -10 -10 14 T53 4',light,1.9);
  if(i===66||i===49)for(let j=0;j<3;j++)bead(g,34+j*13,-16-j*6,7-j,0);
  else for(let j=0;j<3;j++)foil6(g,25+j*17,-11-Math.sin(j)*11,6,j*.7)
 }else if(i===67){
   curve(g,'M-65 24Q-8 11 57 -13',light,3);for(let j=0;j<6;j++)for(let k of [-1,1])fleck6(g,id,-24+j*13,7-j*4+k*8,8,k*.83)
 }else if(i===51||i===54){
   g.rotate(.09);roundbox(g,-36,-21,72,45,4,'#fff6de');curve(g,'M-35 -20L0 4L35 -20','#cf945d',1.6);circle(g,0,2,8,'#ca342d');star(g,0,2,5,0,light);
   for(let j of [-1,1])sparkle(g,54*j,j*7,8,light)
 }else if(i===56){
  for(let j=0;j<8;j++)drawLine(g,-63+18*j,-11,-59+18*j,15,'#994633',7);
  drawLine(g,-78,-6,76,-6,'#fde8c9',3);drawLine(g,-78,10,76,10,'#fde8c9',3);snowStar(g,45,-10,16)
 }else if(i===72){soundchip(g,-54,9,1.25,-.15);nib(g,65,-5,2.5,'#ffec41')}
 else if(i===73){for(let j=0;j<3;j++)fleck6(g,id,-37+j*28,6-Math.sin(j)*12,14,j*2-1);circle(g,38,3,17,'#b71c25');circle(g,39,0,16,'#f94520');circle(g,43,-7,4,'#ffce88')}
 else if(i===74){for(let j=-2;j<=2;j++)oval6(g,j*24,8+7*Math.abs(j),27,21,0,tonal(g,0,-11,0,37,['#fff9ef','#ffcb92']));sparkle(g,19,-12,12,gold)}
 else{
  for(let j=0;j<5;j++)fleck6(g,id,-53+j*27,Math.sin(j*2)*13,[8,15,11,8,13][j],Math.cos(j*3)*.94);
  if(i===55)mark6(g,id,-4,0,72,54)
 }
 g.restore()
}

function tip6(g,id,t=0){
 /*QST_OPEN_R2*/ if(+id===83&&window.WXCorrections?.S03?.head)return window.WXCorrections.S03.head(g,t);
 if([60,64,77,78,79].includes(+id)){return opRibbon9(g,id,'head',t);}

 let s=offset6(id),c=mColor[id],i=+id,u=478.5+354*s,v=26,ang=0,size=224;
 if(i===69){u+=45*Math.sin(t*Math.PI*2);v+=86*Math.sin(t*Math.PI);ang=-t*.75}
 if(i===70){u+=134*t;v+=22*Math.sin(t*2*Math.PI)+6*t;ang=t*.6}
 if(i===71){u+=54*Math.sin(Math.PI*t);v+=104*t;ang=-t*1.3}
 if(i===72)ang=t*5.7;
 if(i===73){ang=t*6;v+=42*Math.sin(t*Math.PI);u+=78*t}
 if(i===81){ang=-.6*t+.28*Math.sin(t*9);u-=t*50;v+=t*40}
 if(i===82){u+=165*t;v-=16*Math.sin(t*4);ang=-.14*t}
 if(i===83){ang=.30*Math.sin(11*t);v+=56*t;size*=1+.2*t}
 if(i===84){u+=230*t;v+=38*Math.sin(8*t);ang=.22*Math.sin(7*t)}
 if(i===85){v+=101*t;ang=t*Math.PI*2;u-=t*65}
 if(i===86){ang=-.21*t;size*=1+.16*t;v+=18*t}
 if(i===74){u+=95*t;v-=195*t;size*=1-.3*t}
 g.save();if(i>=69&&i<=74){for(let [dx,dy,sz] of [[123,42,12],[149,12,6],[96,103,6]]){sparkle(g,u-dx*s,v+dy,sz,'#ffe6a1')}}else for(let j=0;j<6;j++){let z=7+6*Math.sin(j*2),x=478.5+s*(235+112*Math.cos(j*1.8)),y=18+j*32; if(j%2)fleck6(g,id,x,y,z,.78*Math.sin(j*9));else sparkle(g,x,y,z,c)}
 let h=(i===29||i===58||i===60)?261:230;
 if(i===28||i===33||i===57)size=250;
 if(i>=69&&i<=74){h=212;size=216}
 mark6(g,id,u,v,size,h,ang);g.restore()
}
function border6(g,id,t=0,noTop=false){
 if([60,64,77,78,79].includes(+id)){return opRibbon9(g,id,'border',t,noTop);}

 if(SONG[id]?.group==='S')return wrap8(g,id,t,noTop);
 const i=Number(id),s=offset6(id),c=mColor[id];
 g.save();g.translate(48,114);
 const a=478.5+s*445;
 for(let j=0;j<5;j++){
  let x=a-s*13*Math.sin(j*3.54+i*.5),y=139+j*103+26*Math.sin(j*11+i);
  if(j%3===1)sparkle(g,x,y,7+(j*7+i)%7,'#ffe7ab');else fleck6(g,id,x,y,7+(j*17+i)%10,j*.55)
 }
 if(i===29||i===58||i===60||i===66||i===49){
  let xx=478.5+s*377;
  curve(g,'M'+[xx,120]+'Q'+[a,170,a,241]+'T'+[a-8*s,340],'#f4c96c',2);
  for(let j=0;j<4;j++)bead(g,a-s*(9-j),340+j*14,7-j*.9,j===1?1:0)
 }
 if(i===27||i===41||i===52||i===69){
  for(let j=0;j<4;j++)splash6(g,a+s*8*Math.cos(i+j*2.8),210+94*j,6+j%3*4.2,c,.3*Math.sin(i+j*4))
 }
 if(i>=63&&i<=68){
  for(let j=0;j<180;j++){let q=(Math.sin(j*2.858+i)*.5+.5),p=(j*.618+q*.021)%1;const range=p<.22?136:41;
   const x=478.5+(j%4===0?-s:s)*(432+Math.sin(i+j*.728)*range*(q*.68+.25)),y=6+805*p;
   if(p<.22||Math.abs(x-478.5)>406){if(j%9===0)foil6(g,x,y,q*7+3,j*.82);else circle(g,x,y,q*2+.35,'#ffe187b8')}
  }
 }
 for(let j=0;j<6;j++){let y=1273+j*55+Math.sin(i+j)*14,x=(j%3?-s:s)*454+478.5+Math.cos(j*2.3+i)*17;fleck6(g,id,x,y,8+(j*2+i)%10,Math.sin(i+j*5))}
 let xend=478.5-s*350;
 end6(g,id,xend,1575,169,-s);
 if(i===65||i===63||i===67||i===68||i===40||i===42||i===39||(i>=69&&i<=74)){
   end6(g,id,478.5+s*385,1576,i===72?111:98,s)
 }else{for(let j=0;j<3;j++)fleck6(g,id,478.5+s*(431-j*33),1576-18*Math.cos(i+j*2.3),[15,9,6][j],j*.93)}
 if(!noTop)tip6(g,id,t);
 g.restore()
}

const echo10={"31":[52,60,380,348],"34":[],"36":[452,71,405,325],"40":[945,34,331,356],"50":[23,465,372,350],"56":[489,449,342,375],"68":[896,461,386,357]};
function motif10(g,id,x,y,w,h,r=0,m=1) {
 if(+id===34)return mark6(g,id,x,y,w,h,r,m);
 const crop=echo10[id],s=Math.min(w/crop[2],h/crop[3]);
 g.save();g.translate(x,y);g.rotate(r);g.scale(m*s,s);g.drawImage(allDecos.ECHO,...crop,-crop[2]/2,-crop[3]/2,crop[2],crop[3]);g.restore()
}
function go10(g,x,y,s,k) {
 g.save();g.translate(x,y);g.rotate(-.17);
 oval6(g,0,s*.27,s,s*.72,0,k?'#19363c':'#cc9c65');
 oval6(g,0,0,s,s*.76,0,tonal(g,-s,-s*.45,s,s*.6,k?['#649592','#174e4e','#102e3a']:['#fffef7','#fff5db','#dec9a3']),k?'#c0d3b0':'#ffeccd',.85);
 oval6(g,-s*.28,-s*.28,s*.31,s*.125,-.28,'#fffde1a6');g.restore()
}
function wash10(g,x,y,rx,ry,c,a=1){
 g.save();g.translate(x,y);g.scale(rx,ry);g.globalAlpha*=a;let v=g.createRadialGradient(0,0,0,0,0,1);v.addColorStop(0,c);v.addColorStop(.5,c+'77');v.addColorStop(1,c+'00');circle(g,0,0,1,v);g.restore()
}
function purl10(g,path,count,col,thick,offset=5){
 for(let n=0;n<count;n++){const t=(n+.14)/(count+.14),[x,y]=B3(path,t),d=Math.sin(n*13.8123)*offset;
 circle(g,x+d,y+Math.cos(4.39*n)*offset*.45,Math.max(.6,(.53+.44*Math.cos(n*7.5))*thick),col)}
}
function bamboo10(g,x,y,s,r=0){
 g.save();g.translate(x,y);g.rotate(r);g.scale(s,s);
 curve(g,'M-67 17Q-21 -11 63 -12','#b7c69b',2.4);
 for(const [u,v,a,b] of [[-34,2,-.31,36],[-12,-4,.1,43],[8,-7,-.67,44],[31,-10,.49,34],[43,-11,-.29,35]]){
   g.save();g.translate(u,v);g.rotate(a);g.scale(b/38,b/38);
   S(g,'M0 0 Q-26 -8 -41 11 Q-18 6 0 0Z',tonal(g,-36,0,-2,5,['#cadebd','#538177','#284d44']),'#e0ddb4',.78);g.restore()
 }g.restore()
}
function end10(g,id,x,y,s){
 let i=+id;g.save();g.translate(x,y);g.scale(s,s);
 if(i===31){bamboo10(g,0,-4,1.06,.02);splash6(g,-63,20,7,'#c7f4e5',.14)}
 if(i===34)end6(g,id,0,-1,145,1);
 if(i===36){for(let j=0;j<3;j++)drawLine(g,-74,-11+j*13,74,-11+j*13,'#ffe1a3',1.75);for(let j=-2;j<=2;j++)drawLine(g,j*29-8,20,j*29+6,-19,'#fce8ab',1.6);go10(g,-28,-1,17,true);go10(g,29,-10,15,false)}
 if(i===40){curve(g,'M-77 10Q-6 31 71 -23','#fed788',1.6);for(let [u,v,z,r] of [[-54,3,9,-.55],[-24,-8,14,-1],[24,9,11,.9],[51,-9,8,-1.1]])fleck6(g,id,u,v,z,r);sparkle(g,2,-14,8,'#ffe7a0')}
 if(i===50){for(let j=0;j<3;j++)curve(g,'M-79 '+(14-j*7)+'Q-12 '+(-23+j*29)+' 69 '+(-20+j*6),'#ffd77f',1.8-j*.3);for(let j=0;j<14;j++){let x=-78+j*11;foil6(g,x,Math.sin(j*7)*13,4+j%6,j)}sparkle(g,28,-10,12,'#fffcd4')}
 if(i===56){end6(g,id,-5,1,137,1);motif10(g,id,65,-4,47,47,.2)}
 if(i===68){motif10(g,id,-6,-2,140,105,.58);for(let j=0;j<8;j++)foil6(g,-54+j*17,7+13*Math.sin(j*8),3+j%4,j*.88)}
 g.restore()
}
function paintInk10(g,h,id,a){
 mistPlate(g,id);const i=+id,bright='#ffefbe',gold='#ffcf6b',hot='#fffde6';
 g.save();h.save();h.translate(48,114);h.lineCap=g.lineCap='round';
 if(i===31){
   wash10(g,856,44,163,149,'#b9cfae',.22);
   motif10(h,id,847,37,263,247,-.025);
   curve(h,'M969 -66 C941 35 970 410 880 484','#7eaa9499',2.8);
   for(let [x,y,w,s] of [[944,155,.92,-.46],[920,337,.72,-.9],[906,417,1.1,-.55]])bamboo10(h,x,y,w,s);
   for(let [x,y,r] of [[758,181,7],[760,209,4],[935,233,12],[926,258,4],[907,402,7],[868,478,5]])splash6(y<209||x>882?h:g,x,y,r,'#bdd3ca',.03);
   for(let j=0;j<25;j++){let u=782+Math.sin(j*81)*160,v=122+(j*93)%419;drawLine(g,u,v,u-6,v+22+j%6*4,'#c3e1e332',1.4)}
   curve(g,'M514 1017 C558 975 483 975 510 931Q519 920 531 918','#fffae7a4',3.2);
   curve(g,'M539 1014 C571 975 518 972 542 948','#fffae772',1.85);
 }
 if(i===34){
   wash10(g,822,45,190,185,'#75dccc',.12);
   motif10(h,id,822,30,241,225,-.12,-1);
   curve(h,'M905 696 C979 560 873 378 943 238 Q964 189 883 132','#b6e6d386',2.1);
   for(let j=0;j<3;j++){let a=[853+j*12,626,953,490+j*20,965,257,795-j*12,127];purl10(g,a,42,'#e7f7dd9a',3.9-j*.53,j*5+7)}
   for(let [x,y,r,d] of [[771,150,9,-.67],[802,182,6,-.43],[914,236,12,-.5],[952,301,6,.12],[930,411,14,.28],[896,487,8,.14],[889,574,12,.33],[841,647,6,.6]])splash6(x>880||y<206?h:g,x,y,r,'#75dac5',d);
   curve(g,'M844 649Q900 591 886 450 M865 658 Q932 577 916 506','#d3f8df88',2);
   wash10(g,847,638,88,49,'#f6f9df',.35)
 }
 if(i===36){
   wash10(g,128,39,160,141,'#fff0a1',.12);
   motif10(h,id,112,26,267,220,-.04);
   curve(h,'M176 88 C-44 164 96 386 11 611','#f2c46fca',2.25);
   curve(h,'M191 104 C-24 172 115 278 23 515','#e7ce8595',1.3);
   for(let [x,y,r,q] of [[107,128,16,true],[70,176,12,false],[34,264,15,true],[44,411,11,false],[25,556,7,true]])go10(h,x,y,r,q);
   for(let j=0;j<19;j++){let y=165+j*22,x=24+Math.sin(j*2.66)*14;drawLine(h,x,y,x+8+(j%3)*7,y-18,'#a2b884c9',2.6)}
   purl10(g,[36,491,70,726,178,471,242,612],37,'#ffdf8e92',3.6,5)
 }
 if(i===40){
   wash10(g,810,38,141,154,'#ffb748',.17);motif10(h,id,844,24,213,222,.095);
   const a=[559,826,616,694,922,728,924,512],b=[924,512,993,279,777,262,820,69];
   purl10(g,a,61,'#ffe292da',4.25,6);purl10(g,b,65,'#ffd994c7',4.4,7);
   curve(g,'M563 827C628 681 920 731 924 512C928 450 915 405 891 363','#ffdf7d69',1.9);
   for(let [x,y,z,r] of [[627,759,7,-.55],[737,703,12,1],[845,657,16,-.6],[885,602,8,.55],[929,472,10,1.2],[920,411,15,-.9],[885,363,10,.8],[841,227,8,-.6],[809,164,12,1.3],[860,147,7,.4]])fleck6(x>899||y<205?h:g,id,x,y,z,r);
   for(let [x,y,r] of [[574,805,6],[763,691,9],[926,547,9],[809,185,8]])sparkle(g,x,y,r,bright)
 }
 if(i===50){
   wash10(g,849,70,213,219,'#ffd977',.27);motif10(h,id,823,47,309,289,.05);
   for(let j=0;j<6;j++){
    const a=[938-j*13,542+j*14,989+6*j,393,891-j*8,228,829+j*15,26+j*7];
    const m=j<2?h:g;
    if(j<4)curve(m,'M'+a.slice(0,2)+'C'+a.slice(2),j%2?'#ffec8bbf':'#ffbc4b99',1.6+j*.36);
    purl10(m,a,29,'#fff5a6cb',4+j*.25,5+j*2);
   }
   for(let j=0;j<35;j++){let x=904+Math.sin(j*6.837)*65,y=153+j*14;let t=x>890?h:g;if(j%6===1)sparkle(t,x,y,9+j%6,hot);else foil6(t,x,y,3+j%7,.74*j)}
   purl10(g,[877,555,742,640,643,753,519,906],53,'#ffe5a2cf',4.6,13);
 }
 if(i===56){
   wash10(g,832,45,129,145,'#daccff',.43);motif10(h,id,835,28,214,215,-.085);
   const a=[560,837,672,712,992,589,901,383],b=[901,383,837,231,1022,227,852,61];
   purl10(g,a,41,'#fbf6ffda',3,10);purl10(g,b,34,'#ede7ffbd',3.4,13);
   for(let [x,y,r] of [[578,819,9],[646,763,17],[732,693,10],[826,606,24],[915,529,13],[909,417,37],[888,340,18],[904,259,12],[925,189,27],[742,97,12]]){
     wash10(g,x,y,r*1.6,r*1.6,'#f9eeff',.47);let t=x>887+r*.7||y<201?h:g;
     if(r>=16)motif10(t,id,x,y,r*2.18,r*2.18,.31*r);else snowStar(t,x,y,r)
   }
   for(let j=0;j<26;j++){let x=728+Math.cos(j*37)*199,y=58+j*25;circle(g,x,y,1.6+j%4*.63,'#f8f9ff88')}
 }
 if(i===68){
   wash10(g,887,32,131,146,'#dea235',.16);motif10(h,id,836,27,251,228,-.05);
   for(let [d,c,w] of [['M921 457 C1017 276 779 303 829 65','#ffd47e',3.1],['M944 465 C960 264 846 344 810 109','#efaa43',1.7],['M921 459 C1012 291 897 265 890 174','#ffe6a3',1.3]])curve(g,d,c,w);
   for(let j=0;j<136;j++){const t=j/136,[x,y]=B3([928,463,1025,237,770,303,831,67],t),u=x+45*Math.sin(j*2.345)*(1-.47*t),v=y-9*Math.sin(j*7.3);let m=u>894||v<195?h:g;
    if(j%4===0)foil6(m,u,v,3+j%6,1.77*j);else circle(m,u,v,.9+j%3,'#fdd885c4')}
   for(let [x,y,s,a] of [[954,429,13,.66],[936,349,18,.24],[911,307,9,.62],[797,164,10,.2]])fleck6(h,id,x,y,s,a);
 }
 if(i===36){end10(h,id,824,1574,1.13);go10(h,22,1389,13,true);go10(h,49,1448,9,false);go10(h,97,1567,16,false)}
 else{
   end10(h,id,120,1576,i===68?.93:1.1);
   for(let [x,y,s,t] of [[28,1472,8,.42],[46,1518,6,-.56],[875,1571,13,.79],[917,1549,8,.58],[937,1442,7,-.6]]){
    if(i===50)foil6(h,x,y,s,t);else fleck6(h,id,x,y,s,t)}
 }
 h.restore();g.restore()
}
function smallInk10(g,id){
 const i=+id,x=i===36?565:605;
 motif10(g,id,x,48,i===36?137:124,89,0,i===34?-1:1);
 for(let [dx,y,r] of [[-76,64,11],[-105,49,7],[-127,81,5]]){
  const u=x+dx;
  if(i===36)go10(g,u,y,r,dx===-76);else if(i===50)foil6(g,u,y,r,y);else if(i===31)splash6(g,u,y,r,'#bce6d5',-.08);else fleck6(g,id,u,y,r,.24*y)
 }
 end10(g,id,469,347,i===68?.56:.98);
 if(i===36){go10(g,568,333,9,false);go10(g,590,349,11,true)}
 else if(i===50||i===68){for(let j=0;j<7;j++)foil6(g,546+j*12,331+Math.sin(j*8)*10,5+j%4,j*2.85)}
 else for(let j=0;j<3;j++)fleck6(g,id,555+j*29,341+16*Math.sin(j*7.83),11-j*2,.6+j*1.2)
}

function gilded12(g,h,id,a){
 const n=+id,A='#ffcf67',B='#ffedb2',C='#ffd78e',br='#ad6820',red='#a62121';
 mistPlate(g,id);g.save();h.save();h.translate(48,114);
 function twirl(z,k=0,x=0,y=0){z.save();z.translate(x,y);z.rotate(k)}
 function flecks(z,p,m,r=1){
  for(let j=0;j<m;j++){let t=(j+.8)/m,[x,y]=B3(p,t);let d=(4+13*(1-t)+5*Math.sin(j*3))*r;
    let u=x+d*Math.sin(j*39.77),v=y+.45*d*Math.cos(j*21.7);
    if(j%17===0)sparkle(z,u,v,7+(j%8),B);
    else if(j%5===0)foil6(z,u,v,r*(4+2*Math.sin(j*3)),j*8,C);
    else circle(z,u,v,1.7+1.1*Math.cos(j*1.79),j%3?B+'cc':A+'bd')
  }
 }
 function ridge(z,x,y,w,h){z.save();z.translate(x,y);z.scale(w/135,h/68);
  S(z,'M-63 23L-37 2L-24 6L-5 -26L7 -11L20 -13L49 19L73 22Q31 32 1 23Q-25 33 -63 23Z',tonal(z,-22,-19,1,26,['#ffed9b','#f7b34699','#df672911']),'#ffd38a',1.9);
  S(z,'M-5 -25L-16 9L-2 1L-8 21L18 24L4 2L22 11L8 -10Z','#ffdf76a0');
  curve(z,'M-53 18Q-29 8 -12 18 Q14 24 44 15 M-17 27 Q7 22 62 26',B,1.4);z.restore()
 }
 function leaves(z,x,y,l,rot){
  twirl(z,rot,x,y);z.scale(l/50,l/50);
  S(z,'M1 11 Q-17 -2 -25 -15 C-22 -26 -5 -23 1 -19 L3 -10 L7 -22Q24 -24 26 -13Q19 0 1 11Z',tonal(z,-25,-18,21,6,['#c6842d','#fff1a3','#fdb943','#ffefad']),'#f9d272',1.3);
  for(let u=-19;u<25;u+=6)curve(z,'M1 10 Q'+[u*.48,2,u,-17+Math.abs(u)*.15],'#99742495',.85);
  curve(z,'M1 8 Q0 20 -9 25',A,1.4);z.restore()
 }
 function jade(z,x,y,r){circle(z,x,y,r+1.6,br);circle(z,x,y,r+.7,C);let l=z.createRadialGradient(x-.34*r,y-.42*r,.05*r,x,y,r);
 l.addColorStop(0,'#fffcf3');l.addColorStop(.56,'#fbebcd');l.addColorStop(1,'#79bdab');circle(z,x,y,r,l)}
 function rice(z,x,y,w,r){
  twirl(z,r,x,y);z.scale(w/13,w/13);
  S(z,'M-1 -12C-11 -7 -4 9 0 12 C9 8 8 -7 -1 -12Z',tonal(z,-5,0,6,0,['#f99b28','#fffabc','#cf7e1c']),'#ffdf85',.86);
  curve(z,'M-2 -9 Q4 2 -1 9','#b55a2899',.8);z.restore()
 }
 function wheat(z,x,y,s,ang){twirl(z,ang,x,y);z.scale(s,s);curve(z,'M-73 17Q-8 -29 74 -9','#ffce60',2.4);
  for(let j=0;j<8;j++){let x=-53+j*15,y=7-Math.sin(.28*j)*22;rice(z,x,y-7,8+j%3,.19+.08*j);rice(z,x+3,y+8,8+j%3,1.01+.09*j)}
  z.restore()
 }
 if(n===63){
  wash10(g,863,46,178,168,'#efad46',.17);
  for(let [x,y,w,h] of [[761,135,161,47],[892,126,185,69],[920,443,78,33]])ridge(g,x,y,w,h);
  for(let j=0;j<3;j++)curve(g,'M'+[475+j*6,817+6*j]+'C'+[595,671-j*11,872,857+j*22,928,707+20*j],
   ['#fbde7e9c','#f5bd5484','#ffea9596'][j],2.1-j*.45);
  for(let [x,y,w]of [[702,760,72],[849,750,149],[910,675,62]])ridge(g,x,y,w,w*.45);
  flecks(g,[488,790,643,684,862,869,922,692],75,1.14);
  curve(h,'M923 707C986 423 882 371 925 119','#ffcf72a8',2.5);curve(h,'M924 700C972 424 868 364 922 119','#fff3ae84',1.15);flecks(h,[923,707,985,423,872,371,925,119],73,1.21);
  mark6(h,id,825,28,245,228,-.04);ridge(h,142,1575,206,71);ridge(h,860,1577,132,44)
 }
 if(n===65){
  let strokes=['M913 472Q968 404 923 313C896 250 863 211 827 88','M923 331Q947 219 922 149','M891 230Q846 154 762 142'];
  for(let [j,d] of strokes.entries()){curve(g,d,'#834923',6-j*1.12);curve(g,d,'#f9c970',3.2-j*.7)}
  for(let [x,y,w,r]of [[806,160,42,-.86],[924,177,71,.47],[894,265,44,-.91],[946,339,50,.55],[884,374,33,-1.1],[778,537,55,-.45],[682,590,31,.56],[622,697,26,-.82],[555,783,23,.51]])leaves(g,x,y,w,r);
  flecks(g,[772,483,684,638,587,659,521,848],68,.68);flecks(h,[909,165,955,235,910,372,931,444],47,.66);
  mark6(h,id,810,29,244,217,.055);
  curve(h,'M26 1559Q81 1604 211 1565',A,3);for(let j=0;j<5;j++)leaves(h,61+j*33,1571+Math.sin(j*1.2)*9,34+j%2*14,(j-2)*.64);
  leaves(h,911,1556,43,.6);leaves(h,856,1576,27,-.48)
 }
 if(n===66){
  wash10(g,108,44,172,155,'#ffdcb5',.23);
  let p=[151,55,-20,231,115,568,25,888],b=[24,889,3,979,121,1021,301,938];
  for(let [arr,z]of [[p,h],[b,g]]){
   curve(z,'M'+arr.slice(0,2)+'C'+arr.slice(2),'#983336',6.2);curve(z,'M'+arr.slice(0,2)+'C'+arr.slice(2),C,1.2);
   for(let j=1;j<(z===h?29:14);j++){let t=j/(z===h?29:14),[x,y]=B3(arr,t);
    if(y>196&&y<610&&x>66)continue;
    if(j%7===0){jade(z,x,y,12.4);sparkle(z,x-6,y-6,7,'#fffada')}
    else if(j%3===0)bead(z,x,y,6.5,j%2);else circle(z,x,y,2.6,B)
   }
  }
  mark6(h,id,119,28,266,228,-.11,-1);
  for(let r of [0,12])curve(h,'M'+[718,1588-r]+'q28 7 62 -4t72 -5q30 0 66 5',r?B:A,r?2:3.5);
  for(let [x,y,r]of [[867,1564,9],[825,1570,6],[750,1580,4],[125,1571,15],[74,1579,8]])jade(h,x,y,r);
  end6(h,id,160,1576,102)
 }
 if(n===67){
  wash10(g,156,42,142,118,'#f5a92f',.15);
  for(let j=0;j<4;j++){
   let a=[115+j*6,64,13+j*10,275,-2+j*3,466,59+13*j,624];
   curve(g,'M'+a.slice(0,2)+'C'+a.slice(2),'#ffd866a2',2.4-.28*j);flecks(g,a,28,.84)
  }
  for(let j=0;j<6;j++)wheat(h,36+9*Math.sin(j*7),154+76*j,.43+j%2*.1,-1.52+j%2*.34);
  for(let [x,y,s,t] of [[100,631,11,-.34],[149,682,15,-.7],[197,734,8,.4],[415,701,11,1.2],[475,714,12,.7],[516,756,9,-.46],[507,807,8,.83]])rice(g,x,y,s,t);
  flecks(g,[53,508,96,652,397,533,541,803],63,.72);
  mark6(h,id,131,27,246,222,-.03);wheat(h,818,1578,1.23,.15);wheat(h,884,1583,.69,-.06);for(let j=0;j<6;j++)rice(h,58+j*21,1571+8*Math.sin(j*2),10+j%4,j*.61)
 }
 for(let [x,y,r] of [[-4,1259,4],[943,1514,5],[918,1476,8],[6,1483,5],[48,1510,7],[917,1345,3]])foil6(h,x+4,y,r,y);
 h.restore();g.restore()
}
function goldMini12(g,id){
 const i=+id,c=i===66?594:602;
 mark6(g,id,c,48,145,89,0,i===66?-1:1);
 for(let j=0;j<4;j++){const x=c-72-20*j,y=45+20*Math.sin(j*3.87);
  if(i===66)bead(g,x,y,5+(j%2)*3,j%2);else if(i===65)fleck6(g,id,x,y,12-j*1.5,j*.6);else if(i===67)oval6(g,x,y,5,11,j*.64,'#ffe89c','#df922d',1);else foil6(g,x,y,10-j,j*.67)}
 end6(g,id,478,347,169,1);for(let j=0;j<4;j++)foil6(g,580+22*j,341+16*Math.sin(j*3.83),4+j,j*1.38);
}

function fitScene12(g,id){
 const m=SONG[id],dy=m.shift||0,w=957,h=1278;
 if(dy!==0){
  let o=cv(w,h),b=ctx(o);b.drawImage(g.canvas,0,0);
  if(dy>0){
   g.save();g.translate(0,dy);g.scale(1,-1);g.drawImage(o,0,0,w,Math.min(dy,64),0,0,w,dy);g.restore();
   g.drawImage(o,0,dy)
  }else{g.drawImage(o,0,dy);g.drawImage(o,0,h+dy-48,w,48,0,h+dy-48,w,48-dy)}
  o.width=0
 }
 const col=({B:'#5a0913',C:'#640d1a',D:'#481227',E:'#08213a',F:'#8e1d20',G:'#460511',H:'#112248',I:'#361237',J:'#173248',K:'#00322d',L:'#671f46',M:'#821b2c',N:'#443572',O:'#411633',P:'#380f26',Q:'#461021',R:'#1b114b'})[m.sr]||'#641d28';
 let v=g.getImageData(135,200,675,295).data,lum=[];for(let i=0;i<v.length;i+=144)lum.push(v[i]*.2126+v[i+1]*.7152+v[i+2]*.0722);
 lum.sort((a,b)=>a-b);let top=lum[Math.floor(lum.length*.93)];
 if(top>107){
  g.save();const grad=g.createLinearGradient(0,0,0,630);grad.addColorStop(0,col+'39');grad.addColorStop(.4,col+'d4');grad.addColorStop(.69,col+'fa');grad.addColorStop(.8,col+'e7');grad.addColorStop(.92,col+'44');grad.addColorStop(1,col+'00');
  g.globalAlpha=Math.min(.73,(top-102)/Math.max(50,top-37));g.fillStyle=grad;g.fillRect(0,0,w,630);g.restore()
 }
}
const gold12=['#ffdc88','#ffedb4','#bd5e25'],green12=['#c9da96','#fff7c6','#44785e'];
function colors12(m){
 return {B:['#fab553','#fff4cc','#b92e17'],C:['#ffb940','#fff0b7','#b52314'],D:['#ec9761','#ffeed6','#bc4333'],E:['#fcd574','#fff9c5','#35acbb'],F:['#f3b27d','#ffe8b0','#b3361c'],G:['#f0ad5b','#ffe0a1','#ab551e'],H:['#83d7f2','#fff8ea','#7086cc'],I:['#fcc975','#fff9c0','#fc785b'],J:['#d2e4df','#fff7d3','#639c9d'],K:green12,L:['#ffaf98','#ffe4c0','#eb6570'],M:['#ffbe22','#fff9bb','#1cb09e'],N:['#ffccb3','#fff7cc','#92b7ed'],O:['#fcba62','#ffe7a8','#57b7ac'],P:gold12,Q:gold12,R:gold12}[m.sr]||gold12
}
function art12(g,id,x,y,w,h,r=0,mir=1){
 const m=SONG[id];g.save();g.translate(x,y);g.rotate(r);
 if(m.publicId==='Q08'){
  let s=Math.min(w/140,h/218);g.scale(s*mir,s);
  let tone=tonal(g,-51,-71,71,71,['#773a20','#ffce5d','#fff0b6','#c1772d','#fff0a1']);
  S(g,'M-16 -94L-12 14L12 14L16 -94Z','#6d2419','#de9d41',4);drawLine(g,0,-98,0,16,'#ffe7b4',4);
  for(let [z,r,col]of [[-87,15,tone],[34,64,'#732c1b'],[34,60,tone],[34,51,'#ae5a20'],[34,47,tone],[34,39,'#551f1a']])circle(g,0,z,r,col);
  for(let j=0;j<12;j++){let a=j*Math.PI/6;circle(g,Math.sin(a)*32,34+Math.cos(a)*32,1.5+(j%3?0:1.7),'#ffeaa4')}
  drawLine(g,0,34,0,9,'#ffe598',4);drawLine(g,0,34,15,43,'#ffcc64',4);bead(g,0,34,5);
 }else{
  const box=m.mark||m.crop;const im=allDecos[m.sheet];if(!box||!im){g.restore();throw Error('图层未就绪 '+m.publicId)}
  let s=Math.min(w/box[2],h/box[3]);g.scale(mir*s,s);g.drawImage(im,...box,-box[2]/2,-box[3]/2,box[2],box[3])
 }
 g.restore()
}
function ribbon12(g,x,y,l,c,r=0){
 g.save();g.translate(x,y);g.rotate(r);
 g.scale(l/21,l/21);
 S(g,'M-11 -14Q-22 7 0 4Q17 1 9 15Q21 2 1 -3Q-14 -5 -11 -14Z',c,'#fff0be',1.1);
 g.restore()
}
function seed12(g,m,x,y,r,a=0,j=0){
 const k=m.kind,[a1,a2,a3]=colors12(m);g.save();g.translate(x,y);g.rotate(a);g.scale(r/13,r/13);
 if(['star','sky','rays','glow','orbit','light','rosette','pinwheel'].includes(k)){
   if(k==='star'||k==='rosette'||k==='pinwheel'){g.save();if(k==='rosette')g.rotate(Math.PI/4);
    for(let i=0;i<(k==='rosette'?8:k==='pinwheel'?4:5);i++){g.rotate(2*Math.PI/(k==='rosette'?8:k==='pinwheel'?4:5));S(g,'M0 2 Q-10 -9 0 -17 L6 -5Z',i%2?a1:a3,a2,1.15)}
    g.restore();circle(g,0,0,3.4,a2)}
   else{if(k==='glow')wash10(g,0,0,32,32,'#fff377',.7);sparkle(g,0,0,14,a2)}
 }else if(k==='heart'){S(g,'M0 11Q-20 -1 -12 -10 Q-6 -16 0 -8 Q7 -16 12 -10Q19 -1 0 11Z',j%2?'#ff9792':a2,'#fdeeb9',1)}
 else if(k==='pop'||k==='cloud'||k==='steam'){
   for(let [u,v,l]of [[6,1,7],[-6,1,8],[0,-6,8],[0,6,6]])circle(g,u,v,l,k==='pop'?a1:'#f5ecce83');
   if(k==='pop')for(let [u,v,l]of [[6,-1,6],[-6,0,6],[-2,-4,8]])circle(g,u,v,l,'#fff6cb')
 }else if(k==='drop'||k==='splash'||k==='wave')splash6(g,0,0,11,k==='splash'?'#ff9e75':'#a4dff6',.07);
 else if(['ribbon','theatre','cloth','flags','cut','horse','seal'].includes(k)){
  if(k==='ribbon')ribbon12(g,0,0,22,j%2?a3:a1);
  else if(k==='flags'||k==='cloth')S(g,'M-11 -12L11 -12L11 14L1 8L-11 14Z',j%2?a1:a3,a2,1.3);
  else {S(g,'M-13 0L0 -13L13 0L0 13Z',j%2?a1:a3,a2,1.15);S(g,'M0 -7L2 -2L7 0L2 2L0 7L-2 2L-7 0L-2 -2Z',a2)}
 }else if(k==='notes'){drawLine(g,0,-12,0,7,a2,2.6);oval6(g,-5,7,7,4.6,-.22,a1,a2,1.4);curve(g,'M0 -13 Q13 -11 8 0',a1,3)}
 else if(k==='paw'){for(let u of [-5,5])oval6(g,u,0,3.5,8,-u*.065,'#ad6441bd','#fff5e8a0',1.3)}
 else if(k==='bloom'||k==='osmanthus'){for(let i=0;i<(k==='osmanthus'?4:5);i++){g.rotate(Math.PI*2/(k==='osmanthus'?4:5));oval6(g,0,-7,5.7,7,0,k==='osmanthus'?a1:j%2?'#ff867e':a3,a2,.8)}circle(g,0,0,3.8,a2)}
 else if(k==='plume'||k==='vine'||k==='wing'||k==='ball'&&m.sr==='F'){
  S(g,'M-2 17Q-15 0 4 -16Q11 2 -2 17Z',tonal(g,-8,-12,4,12,[m.sr==='F'?'#598974':a3,a2,a1]),m.sr==='F'?'#ffcf8c':a1,.7);curve(g,'M-2 19Q-3 4 4 -15',a1,1.25)
 }else if(k==='snow')snowStar(g,0,0,15);
 else if(k==='bubble'||k==='jelly'){
  circle(g,0,0,12,'#f4e8e324');g.lineWidth=1.6;g.strokeStyle=tonal(g,-11,-12,10,14,[a2,'#fafff9','#88bbee',a1]);g.stroke();oval6(g,-4,-6,4,1.85,-.61,'#fff8df')
 }else if(k==='wheel'||k==='clock'){for(let n=0;n<10;n++){g.rotate(.628318);g.fillStyle=a1;g.fillRect(-2.5,-15,5,6)}circle(g,0,0,10,a3);g.lineWidth=3;g.strokeStyle=a1;g.stroke();circle(g,0,0,4,a2)}
 else if(k==='ruby'||k==='berry'){S(g,'M-10 -6L-5 -11L6 -10L12 0L4 11L-9 6Z',tonal(g,-6,-5,7,6,['#ffe7b3',k==='berry'?'#5c74c1':'#e63525',k==='berry'?'#2b2357':'#8c1517']),a2,1.4);oval6(g,-3,-5,4,2,.22,a2)}
 else if(k==='steps'||k==='city'||k==='grid'||k==='grain')foil6(g,0,0,9,.16,a1);
 else if(k==='stitch'||k==='yarn'){g.fillStyle=j%2?'#fff4d7':'#f49079';g.beginPath();g.roundRect(-10,-3,20,6,3);g.fill()}
 else if(k==='candy'){circle(g,0,0,12,a2);for(let i=0;i<5;i++){g.rotate(Math.PI*.4);S(g,'M0 0Q-1 -8 5 -11 L9 -8Q2 -7 0 0Z','#d84440')}}
 else bead(g,0,0,9,j%2);
 g.restore()
}
function motive12(g,id,minor=false){
 let m=SONG[id],left=m.sign<0,d=m.sign,[a,b,c]=colors12(m),k=m.kind,u=minor?599:left?121:836,v=minor?47:31;
 if(!minor&&k==='star')u=887;
 if(!minor&&m.publicId==='B05'){u=861;v=20}
 const w=minor?135:k==='cloth'||k==='horse'?268:k==='rosette'?226:241,ht=minor?88:227;
 g.save();g.imageSmoothingQuality='high';
 if(!minor&&['E','P','G','Q'].includes(m.sr))wash10(g,u,v+21,161,119,'#ffd588',.11);
 let angle=['city','steps','cloth','theatre','seal','grid','stitch','rosette','clock','star'].includes(k)?0:.04*d;
 let flip=1;if(m.publicId==='M07')angle=.41;if(m.publicId==='E06')angle=-.19;
 art12(g,id,u,v,w,ht,angle,flip);
 if(minor){for(let j=0;j<3;j++){let x=515-j*27,y=65-24*Math.sin(j*1.53);seed12(g,m,x,y,9-j*1.9,.76+j*.37,j)}}
 g.restore()
}
function edge12(g,h,id,a){
 const m=SONG[id],i=m.publicId,d=m.sign,[c,b,z]=colors12(m),k=m.kind,off=m.shift||0,pt=a?.pin||m.pts.pin.slice(1),x=pt[0],y=pt[1],r=d>0,ex=r?926:31,head=r?839:118;
 const tipX=head+d*18,tipY=83,midY=Math.max(280,Math.min(666,y-104)),vside=r?918:39;
 const a1=[tipX,tipY,head+d*100,156,ex-23*d,midY*.63,ex,midY],
       a2=[ex,midY,ex+d*23,Math.max(midY+14,y-92),x+d*Math.min(165,Math.abs(x-ex)*.56+12),Math.max(100,y-67),x,y];
 let hard=['yarn','rope','phone','star','flags','cut','stitch','theatre','bead','cloth','horse','bell','clock','vine'].includes(k);
 let wire=['steps','city','grid','rays','orbit','wheel','rosette','light','seal'].includes(k);
 const sel=m.sr,water=['F','J','K','L','N','M'].includes(sel);
 function stroke(g,P,ink,width){curve(g,'M'+P.slice(0,2)+'C'+P.slice(2),ink,width)}
 function where(x,y,r){return y<199-r||x-r>884||x+r<73?h:g}
 function at(P,t){return B3(P,t)}
 if(i==='B05')return;
 if(i==='D01'){
   const path='M113 76C17 118 44 351 29 605C25 704 -19 780 -13 919C-12 967 -8 985 0 986';
   h.save();h.lineCap='round';curve(h,path,'#8d1938',9);curve(h,path,'#ee5649',6.7);h.setLineDash([4.5,6.2]);curve(h,path,'#ffb782',2.8);h.restore();return
 }
 if(i==='D07'){
   let p='M843 86C918 140 903 338 923 475C950 655 790 532 644 600C606 617 589 661 548 681';
   g.save();g.lineCap='round';curve(g,p,'#5f1525b5',5.2);curve(g,p,'#ff8b77',3.7);g.setLineDash([8,8]);curve(g,p,'#ffefcf',2.6);g.restore();return
 }
 if(i==='G01'){
   h.save();g.save();
   let d='M896 85L933 105V275L913 289V387L939 403L939 656';
   curve(h,d,'#f8bd5691',1.8);curve(h,'M881 125L921 148V264L905 275V400L928 415V648','#ffe6a6',1);
   for(let [u,v] of [[921,149],[933,275],[913,386],[939,516],[929,645]]){circle(h,u,v,3.3,'#fff3b4');sparkle(h,u,v,8,'#ffc24b')}
   wash10(g,927,649,42,42,'#ffed94',.62);g.restore();h.restore();return
 }
 const faint=water?.55:.82;
 for(let j=0;j<2;j++){
  const p=j?a2:a1,len=Math.hypot(p[0]-p[6],p[1]-p[7]);if(len<35)continue;
  let short=j&&Math.abs(x-ex)>322;
  if(y<369&&j)continue;
  const maxT=short?.34:1;
  let route=p;if(short){
   let a=at(p,.24),b=at(p,.44);route=[p[0],p[1],p[2],p[3],...a,...b];
  }
  const str=hard||wire||['ribbon','wave','notes','cloud','candy','plume'].includes(k);
  if(str){
   let ctx=j?g:h;ctx.save();ctx.globalAlpha=j?(short?.42:.74):.92;
   if(k==='yarn'||k==='rope'||k==='stitch'||k==='phone'||k==='star'||k==='bell'||k==='theatre'){
     let ink=k==='yarn'?'#d93a3c':k==='phone'?'#bd242e':k==='stitch'?'#f48676':c;
     if(k==='phone'){
       for(let n=1;n<=Math.ceil(len/23);n++){
       const t=n/Math.ceil(len/23),pt=at(route,t),end=at(route,Math.min(1,t+.01));
       oval6(ctx,pt[0],pt[1],13,7.3,Math.atan2(end[1]-pt[1],end[0]-pt[0])-1.42,'','#781f33',5.6);oval6(ctx,pt[0]-.6,pt[1]-1.2,13,7.3,Math.atan2(end[1]-pt[1],end[0]-pt[0])-1.42,'','#ff7065',1.95)
       }
     }else if(k==='stitch'){ctx.setLineDash([8,8]);stroke(ctx,route,'#98312f',5);stroke(ctx,route,b,2.9);ctx.setLineDash([])}
     else{stroke(ctx,route,'#66311a88',6.6);stroke(ctx,route,ink,k==='yarn'?6.1:4.1);ctx.setLineDash([5,6]);stroke(ctx,route,b,1.7)}
   }else if(k==='ribbon'||k==='plume'||k==='wave'||k==='cloud'||k==='notes'){
    ctx.globalAlpha=j?.58:.89;for(let a=0;a<3;a++){let u=route.slice();u[2]+=d*(a-1)*26;u[4]-=d*(a-1)*36;
    stroke(ctx,u,[z,b,c][a],a===0&&k==='ribbon'?12:a===2?1.6:2.3)}
   }else if(k==='steps'||k==='grid'||k==='city'){
    for(let n=0;n<3;n++){let tx=route[0]+d*9*n,ty=route[1],xx=route[6]+d*5*n,yy=route[7];
      if(n===2&&j)continue;curve(ctx,'M'+[tx,ty]+'L'+[xx,ty+Math.abs(xx-tx)*.54]+'L'+[xx,yy],n===1?b:c,n===1?2:1)}
   }else if(k==='vine'){
    stroke(ctx,route,'#623927',5);stroke(ctx,route,sel==='J'?'#93a986':c,1.8)
   }else {stroke(ctx,route,wire?b+'a3':c,1.8);if(k==='orbit'){let u=route.slice();u[2]-=d*66;u[4]+=d*29;stroke(ctx,u,c,1.25)}}
   ctx.restore()
  }
  const n=Math.max(2,Math.floor(len/(k==='bead'?29:k==='wheel'?83:70)));
  for(let a=1;a<=n;a++){
   const f=(a-.2)/(n+.34),[sx,sy]=at(route,f),r=(hard?7.7:5.4)+(1+Math.sin(a*5.7+y))*3.2,dx=(hard?0:14)*Math.cos(a*5.19+x),cx=sx+dx;let ctx=where(cx,sy,r+4);
   if(j&&short&&a>2)continue;if(!j&&sy<124)continue;
   if(k==='phone'||k==='star'&&a%2||k==='yarn'||k==='rope'||k==='stitch')continue;
   if(k==='wing'&&a%2||k==='cloth'&&a%2||k==='plume'&&a%2){circle(ctx,cx,sy,1.65,b);continue}
   let size=k==='wheel'?r*1.55:k==='pop'?r*1.47:k==='vine'?r*1.15:r;
   ctx.save();ctx.globalAlpha=j?faint:.92;seed12(ctx,m,cx,sy,size,k==='paw'?.18:k==='flags'||k==='horse'?0:Math.sin(a*5.7)*.95,a);ctx.restore()
  }
  if(!hard||['bead','star','horse'].includes(k)){
    let count=Math.max(6,Math.round(len/13));
    for(let n=0;n<count;n++){
     const t=(n+.28)/count,[x,y]=at(route,t),dx=8+10*(.5+Math.sin(n*12.23)*.5);
     let cx=x+Math.sin(n*7.1)*dx,cy=y+Math.cos(n*2.15)*dx*.42,ctx=where(cx,cy,5);
     if(!j&&cy<109)continue;
     ctx.save();ctx.globalAlpha=(j?.61:.87)*(.42+.5*Math.cos(n*1.68)**2);
     if(n%13===1&&!water)sparkle(ctx,cx,cy,7,b);
     else if(sel==='P'&&n%3===0)foil6(ctx,cx,cy,4+n%5,n*.7);
     else circle(ctx,cx,cy,(water?.8:1.2)+n%3*.99,n%4?b:c);
     ctx.restore()
    }
  }
 }
 if(k==='steam'||k==='cloud'){
  for(let l=0;l<3;l++){
   let v=a2.slice();v[0]+=l*17;v[2]-=d*l*25;v[4]+=d*l*19;
   stroke(g,v,'#fffaf372',1.2+l);let t=a1.slice();t[2]-=d*l*35;t[4]+=d*l*21;stroke(g,t,'#fff8de55',1.8+l*.7)
  }
 }
 if(k==='rays'||k==='light'){g.save();g.globalAlpha=.24;let a=g.createLinearGradient(head,85,x,y);a.addColorStop(0,'#ffdea2aa');a.addColorStop(1,'#ffe19f00');S(g,'M'+[head,70]+'L'+[ex,y]+'L'+[ex-d*209,y]+'Z',a);g.restore()}
 if(['yarn','rope','stitch','candy','ribbon','sky','ball','splash','paw'].includes(k)&&Math.abs(x-ex)<280){
    g.save();g.globalAlpha=.67;for(let n=0;n<4;n++)circle(g,x+Math.sin(n*5.57)*17,y-9*n,2.2+n%2,b);g.restore()
 }
 if(m.sr==='Q')cue12(g,m,0);
}
function finial12(g,id,mini){
 let m=SONG[id],d=m.sign,[c,b,z]=colors12(m),k=m.kind;
 g.save();g.translate(mini?470:478.5-350*d,mini?347:1575);g.scale(mini?.79:1,mini?.79:1);
 let curved=['rope','yarn','phone','stitch','ribbon','cloud','wave','notes','flags','vine','plume','star','candy','cloth','theatre','wing','bell'].includes(k);
 if(curved){
  g.save();if(k==='stitch'||k==='yarn')g.setLineDash([8,7]);
  curve(g,'M-91 6Q-44 24 -11 3T85 -10',k==='yarn'||k==='phone'?'#bd2131':c,3);
  curve(g,'M-86 13Q-40 25 -9 9T80 -3',b,1.5);g.restore()
 }
 if(['grid','city','steps','wheel','orbit','clock','light'].includes(k)){
  for(let j=0;j<3;j++)drawLine(g,-69,-9+8*j,69,-9+8*j,j===1?b:c,j===1?1.85:.86);
  for(let x of [-72,72]){g.save();g.translate(x,0);g.rotate(.78);g.fillStyle=c;g.fillRect(-5,-5,10,10);g.restore()}
 }
 for(let j=0;j<5;j++){let x=(j-2)*35,y=8*Math.sin(j*1.7+Number(id));seed12(g,m,x,y,[6,11,16,11,7][j],(j-2)*.38,j+1)}
 g.restore();
 if(!mini){for(let [x,y,s,r]of [[d*422,1571,11,.24],[d*451,1548,7,-.9],[-d*445,1514,8,.33],[-d*451,1461,5,-.8]])seed12(g,m,478.5+x,y,s,r,1)}
 else for(let j=0;j<3;j++)seed12(g,m,562+j*27,335+13*Math.sin(j*1.85),8-j*.9,.37*j,j)
}
function cover12(g,h,id,a){
 fitScene12(g,id);h.save();h.translate(48,114);g.save();h.lineCap=g.lineCap='round';
 edge12(g,h,id,a);motive12(h,id);finial12(h,id,false);g.restore();h.restore()
}
function mini12(g,id){motive12(g,id,true);finial12(g,id,true)}
function cue12(g,m,t){
 const glow=Math.sin(t*Math.PI),cx=478.5,cy=1257,stage=false,angle=Math.sin(t*2*Math.PI)*glow*.41;
 g.save();
 if(stage){
  for(const [s,y]of [[-1,1017],[1,1041]]){
    const x=cx+s*135;
    let cl=g.createLinearGradient(x,y,cx,1239);
    cl.addColorStop(0,'#ffefb0aa');cl.addColorStop(1,'#ffd94b00');
    S(g,'M'+[x,y]+'L'+[cx+s*72-134,1261]+'L'+[cx+s*72+134,1261]+'Z',cl)
  }
  for(let n=0;n<14;n++){
   let a=Math.PI*(1.09+n*.82/13),u=cx+172*Math.cos(a),v=cy+172*Math.sin(a);
   if(v>1235)continue;wash10(g,u,v,17,17,'#ffdb58',n%2?.61:1);circle(g,u,v,4.9,'#ffedb2')
  }
 }else{
  let sx=478.5+220*Math.sin(angle);drawLine(g,505,851,sx,1178,'#68391d',9);drawLine(g,505,851,sx,1178,'#f5d37b',4);
  for(let n=0;n<19;n++){
    let a=Math.PI*(1.06+n*.88/18),r=179,x=cx+r*Math.cos(a),y=cy+r*Math.sin(a),l=n%3?9:18;
    if(y>1239)continue;drawLine(g,x,y,cx+(r+l)*Math.cos(a),cy+(r+l)*Math.sin(a),'#ffe3a6',n%3?2.7:5)
  }
 }
 g.restore()
}
function activeQ12(layer,id,person,wish,pend){
 const m=SONG[id],still=openCanvas(layer,person,wish,pend,false),isLamp=false;
 return (g,t)=>{
  const d=Math.sin(t*Math.PI),a=d*Math.sin(2*t*Math.PI);g.save();g.drawImage(still,0,0);g.translate(48,114);
  g.save();g.beginPath();g.roundRect(0,0,957,1584,24);g.clip();g.globalAlpha=d;
  if(isLamp){
    let x=478.5+196*a;wash10(g,x,1162,335,279,'#ffcc59',.57);
    for(let j of [-1,1]){let q=tonal(g,379,750,440,1330,['#ffe29600','#ffdb8e85','#ffdb8e00']);S(g,'M'+[478.5+j*386,496]+'L'+[x-139,1332]+'L'+[x+139,1332]+'Z',q)}
  }else{
    let dx=92*a;wash10(g,495,950,89,86,'#ffd86c',.36);wash10(g,478.5+dx,1173,137,30,'#ffcf67',.48);
    for(let j=0;j<16;j++){const ang=Math.PI*(1.15+.7*j/15)+a*.26;let x=478.5+258*Math.cos(ang),y=1257+245*Math.sin(ang);sparkle(g,x,y,j%4?5:12,'#ffde86')}
  }
  curve(g,'M0 1150C5 1174 58 1198 96 1213C187 1243 300 1278 478.5 1278C657 1278 770 1243 861 1213C899 1198 952 1174 957 1150','#ffd58f',5.5);
  g.restore();coin(g);g.restore()
 }
}

function opRibbon9(g,id,part,t=0,skip=false){
 const n=Number(id),gold='#ffdf85',cream='#fff4bd';
 const px=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
 const pulse=(x,y,s=4,c='#ffca5d')=>{
  px(x-s/2,y-s*2.5,s,s*5,c);px(x-2.5*s,y-s/2,s*5,s,c);px(x-s*.6,y-s*.6,s*1.2,s*1.2,'#fff8d3')
 };
 const pixels=(points,d,c)=>{
  for(let j=1;j<points.length;j++){
   let [x,y]=points[j-1],[u,v]=points[j],z=Math.ceil(Math.max(Math.abs(u-x),Math.abs(v-y))/d);
   for(let i=0;i<=z;i++)px(d*Math.round((x+(u-x)*i/z)/d),d*Math.round((y+(v-y)*i/z)/d),d,d,c)
  }
 };
 const sprite=(x,y,s,rows,palette)=>{
   rows.forEach((row,j)=>[...row].forEach((f,i)=>{if(palette[f])px(x+(i-row.length/2)*s,y+(j-rows.length/2)*s,s,s,palette[f])}))
 };
 const lantern=(x,y,s)=>sprite(x,y,s,['...22222...','..1444441..','.123353321.','12353535321','12353535321','12353535321','.123353321.','..1444441..','...22222...','.....4.....','....252....','....232....'],{'1':'#74204b','2':'#fc393b','3':'#ff9644','4':'#ffdc76','5':'#fff3b8'});
 const arrow=(x,y,s)=>sprite(x,y,s,['.............224','...........12224','..........13324.','.........12324..','.........1324422','........13244221','........142221..','.......44111....','......45........','.....45.........','....45..........','...45...........','.2444...........','.344............','44..............'],{'1':'#872342','2':'#f54748','3':'#ff9973','4':'#ffcd72','5':'#fff5bb'});
 const silk=p=>{curve(g,p,'#78362b',13);curve(g,p,'#ffcd74',10);curve(g,p,'#c33c2e',6);g.save();g.setLineDash([3,13]);curve(g,p,'#ffe697',5);g.restore()};
 const coin=(x,y,r,theta)=>{
   local(g,x,y,1,theta,()=>{
    g.scale(.76,1);circle(g,2,3,r,'#9d5418');circle(g,0,0,r,tonal(g,-r,-r,r,r,['#fff6bf','#ee9827','#ffd578','#fff6af']));ring4(g,0,0,r*.80,'#b9701f',Math.max(1,r/10));g.fillStyle='#9f511b';g.fillRect(-r*.25,-r*.25,r*.5,r*.5);curve(g,'M'+[-r*.26,r*.26]+'h'+r*.54+'v'+(-r*.52),cream,Math.max(1,r/10))
   })
 };
 const water=(x,y,r,c)=>{
   for(let j=0;j<2;j++)pixels([[x-r,y],[x-r*.65,y-5],[x-r*.33,y-5],[x,y],[x+r*.54,y],[x+r*.68,y-4],[x+r,y-4]].map(([u,v])=>[u,v+j*12]),4,j?'#976cda':c)
 };
 const flower=(x,y,w,h)=>{g.save();g.imageSmoothingEnabled=false;mark6(g,'78',x,y,w,h);g.restore()};
 const stars=pts=>pts.forEach(([x,y,s])=>pulse(x,y,s));
 g.save();
 if(part==='head'){
   if(n===60)mark6(g,id,836,26,234,258,.09*Math.sin(t*7));
   if(n===64)mark6(g,id,830,18,250,211,-.1+.21*t);
   if(n===77){arrow(858,14-20*t,11);stars([[730,60,5],[921,-84,4],[765,-39,7],[945,53,4]])}
   if(n===78){flower(843,9-12*t,231,165);water(845,92,103,'#ffaf80');stars([[742,-30,4],[939,-47,5]])}
   if(n===79){g.imageSmoothingEnabled=false;mark6(g,id,845,15,218,232,.10*Math.sin(t*5));stars([[748,69,5],[930,48,4],[923,-66,4]])}
 }else if(part==='mini'){
   if(n===60){
     silk('M635 55 Q650 98 688 84');mark6(g,id,605,45,115,89);
     silk('M428 327 Q516 378 568 329 T686 335');littleBell(g,564,352,.98,.14);bead(g,621,323,7,1)
   }else if(n===64){
     mark6(g,id,605,45,129,92);coin(520,58,20,.3);coin(474,82,11,-.55);
     for(let j=0;j<4;j++)coin(475+j*48,344+12*Math.sin(2*j),16+j*2,j-.3)
   }else if(n===77){
     arrow(626,45,6);stars([[529,78,4],[560,63,3],[485,86,2],[689,36,2]]);
     for(let j=0;j<3;j++)arrow(495+j*56,346,4);stars([[439,346,3],[660,335,3]])
   }else if(n===78){
     flower(611,44,140,93);water(511,68,54,'#ffcb85');stars([[521,42,3],[689,48,3]]);
     water(546,345,115,'#ffc47b');flower(570,339,87,54);water(558,363,49,'#ffe0b1')
   }else{
     pixels([[445,13],[519,37],[570,37],[654,8]],4,'#fe8850');lantern(514,60,5);lantern(460,45,4);mark6(g,id,610,45,115,91);
     pixels([[390,369],[458,369],[458,351],[535,351],[535,330],[632,330]],5,'#ffda81');lantern(616,346,5);stars([[423,342,4],[661,357,4]])
   }
 }else{
   g.translate(48,114);
   if(n===60){
     silk('M750 934 C796 980 889 917 920 820 S914 640 928 551 Q958 400 918 289 Q884 183 844 86');
     for(const [x,y,r] of [[810,949,9],[905,858,13],[927,738,8],[928,554,12],[941,424,7],[915,282,12],[864,139,10]]){bead(g,x,y,r+2);bead(g,x,y,r*.8,1)}
     littleBell(g,930,631,1.16,-.23);littleBell(g,910,273,.79,.25);
     silk('M967 1132 Q882 1218 931 1324 T919 1524 Q866 1609 762 1540');
     littleBell(g,845,1581,1.23,.34);mark6(g,id,764,1574,103,111,.18);sparkle(g,915,1514,10,gold)
   }else if(n===64){
     const trail='M522 793 C475 684 537 620 642 620 C741 620 766 630 837 616 Q927 600 942 477 Q990 304 914 170 Q885 127 843 70';
     curve(g,trail,'#ffd57670',2.6);g.save();g.setLineDash([2,14]);curve(g,trail,cream,4);g.restore();
     for(let [x,y,r,a] of [[518,752,10,.36],[533,668,15,-.75],[623,621,20,.29],[830,617,22,.94],[922,516,29,.25],[951,385,25,-.47],[950,255,34,.92],[889,127,30,-.25]])coin(x,y,r,a);
     for(let [x,y] of [[532,702],[576,635],[748,620],[918,469],[943,309],[925,209],[819,112]])sparkle(g,x,y,9,gold);
     curve(g,'M956 964Q881 1125 946 1259T905 1526Q871 1579 784 1590','#ffe8a4b3',3);
     for(let [x,y,r] of [[922,1068,15],[946,1259,22],[948,1419,19],[894,1542,22],[841,1578,31],[786,1580,37]])coin(x,y,r,x*.03)
   }else if(n===77){
     // 与上移 27 像素的投壶原稿对齐。箭尾和金色像素簇越出右边缘。
     const pts=[[784,824],[808,767],[856,731],[906,659],[936,556],[956,437],[941,275],[915,181],[823,48]];
     for(let k=1;k<pts.length;k++){
       const [x,y]=pts[k-1],[u,v]=pts[k];
       for(let j=0;j<6;j++)px(x+(u-x)*j/6,y+(v-y)*j/6,7,7,j%2?'#fa765f':'#ffcb69');
     }
     stars([[783,821,5],[815,769,4],[886,711,6],[919,602,4],[956,468,5],[946,311,4],[935,216,6],[869,130,4]]);
     arrow(921,1572,6);arrow(865,1574,5);arrow(803,1578,4);stars([[745,1584,4],[941,1517,4],[927,1398,3]])
   }else if(n===78){
     water(703,1050,95,'#f8b9a6');water(826,1026,81,'#ffe59d');water(918,998,62,'#ffa483');
     flower(924,975,129,85);water(936,1023,64,'#ffdaa8');
     for(let j=0;j<11;j++){let x=929+21*Math.sin(.76*j),y=903-j*74;px(x,y,5,8,'#f89293');if(j%2===0)pulse(x+12,y-25,j%4?4:3,'#ffbf8e')}
     flower(952,614,69,54);flower(907,201,88,65);
     water(825,1580,116,'#ffd789');flower(863,1573,128,89);water(856,1610,71,'#ffc599');stars([[941,1505,4],[945,1352,3]])
   }else{
     const cable=[[826,751],[880,727],[920,655],[939,527],[945,334],[937,209],[895,141],[841,86]];
     pixels(cable,7,'#a9223b');pixels(cable.map(([x,y])=>[x+4,y]),3,'#ffe088');
     for(let [x,y,z]of [[902,695,5],[941,549,6],[946,356,7],[932,207,6]])lantern(x,y,z);
     stars([[869,746,3],[965,640,4],[913,449,4],[965,249,4],[853,125,4]]);
     pixels([[733,1613],[792,1613],[792,1595],[850,1595],[850,1573],[911,1573],[911,1548],[962,1548]],7,'#862e43');
     pixels([[733,1609],[792,1609],[792,1591],[850,1591],[850,1569],[911,1569],[911,1544],[962,1544]],4,'#ffdf87');
     lantern(906,1540,6);lantern(780,1586,5);stars([[958,1424,4],[943,1216,3],[878,1604,4]])
   }
   if(!skip)tip6(g,id,t);
 }
 g.restore()
}
function lanternTrailR12(g,id,pin,mini=false){
 const n=+id,[ax,ay]=pin||[0,0];
 const wine='#58163a',rust='#a02b31',red='#f2462d',peach='#ff9c76',
       gold='#ffc75a',sugar='#fff294',light='#fffce1',honey='#ff921f';
 const rect=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.ceil(w),Math.ceil(h))};
 const dot=(x,y,d,c)=>rect(x-d/2,y-d/2,d,d,c);
 // 所有笔画在方格中逐格着色，避免细线经过缩放后发虚。
 function line(points,d,c,cell=d){
   for(let i=1;i<points.length;i++){
     const [x,y]=points[i-1],[a,b]=points[i],l=Math.ceil(Math.max(1,Math.abs(a-x),Math.abs(b-y))/cell*1.6);
     for(let j=0;j<=l;j++)dot(Math.round((x+(a-x)*j/l)/cell)*cell,Math.round((y+(b-y)*j/l)/cell)*cell,d,c)
   }
 }
 function flare(x,y,u,c=gold){
   const p=(a,b,w,h,color)=>rect(x+(a-w/2)*u,y+(b-h/2)*u,w*u,h*u,color);
   p(0,0,3,3,c+'43');p(0,0,1,7,c);p(0,0,5,1,c);p(0,0,1,3,light);p(0,0,3,1,sugar);dot(x,y,u,light)
 }
 function specks(set){for(const a of set)flare(...a)}
 function trail(pts,d,color,step=16){
   let jump=0,k=0;
   for(let i=1;i<pts.length;i++){
     const [x,y]=pts[i-1],[a,b]=pts[i],length=Math.hypot(a-x,b-y);
     for(;jump<length;jump+=step,k++){
       const v=jump/length,xx=x+(a-x)*v,yy=y+(b-y)*v;
       if(k%7===3)flare(xx,yy,d,color);
       else {dot(xx,yy,d*(k%3===0?1.7:1.1),k%3?color:light);
         if(k%2===1)dot(xx+Math.round(Math.sin(k*1.75)*4)*d,yy+Math.round(Math.cos(k)*3)*d,d,color+'b8')}
     }
     jump-=length
   }
 }
 function glyph(x,y,scale,paint){
   const f=(a,b,w,h,c)=>{const l=Math.round(x+a*scale),t=Math.round(y+b*scale);rect(l,t,Math.round(x+(a+w)*scale)-l,Math.round(y+(b+h)*scale)-t,c)};
   const ell=(a,b,w,h,c)=>{for(let j=-h;j<=h;j++){let z=Math.round(w*Math.sqrt(1-(j/h)**2));f(a-z,b+j,z*2+1,1,c)}};
   const path=(pts,w,c)=>{for(let j=1;j<pts.length;j++){
     let [x1,y1]=pts[j-1],[x2,y2]=pts[j],len=Math.max(Math.abs(x2-x1),Math.abs(y2-y1),1);
     for(let k=0;k<=len;k++)f(Math.round(x1+(x2-x1)*k/len)-Math.floor(w/2),Math.round(y1+(y2-y1)*k/len)-Math.floor(w/2),w,w,c)
   }};
   paint(f,ell,path)
 }
 function blossom(x,y,s){
   glyph(x,y,s,(f,e)=>{
     for(const [a,b] of [[0,-3],[-3,-1],[3,-1],[-2,3],[2,3]]){e(a,b,2,2,'#ff8eac');f(a-1,b-1,2,2,'#ffe1be')}
     f(-1,-1,3,3,honey);f(-1,-1,2,2,light)
   })
 }
 function lamp(x,y,s){
   glyph(x,y,s,(f,e,p)=>{
     f(-1,-12,3,23,wine);f(0,-12,1,5,gold);e(0,0,8,8,wine);e(0,0,7,7,'#d22f31');e(0,1,6,6,'#ff5e2d');e(0,2,5,4,'#ffac3e');e(0,3,3,2,sugar);
     for(let a of [-1,1]){p([[a*3,-6],[a*5,-2],[a*5,3],[a*3,6]],1,'#d63929');f(a*2,-5,1,10,'#ffedad61')}
     f(-4,-8,9,2,wine);f(-3,-8,7,1,gold);f(-3,7,7,2,wine);f(-2,7,5,1,gold);
     f(-1,9,3,5,'#bc2430');f(0,9,1,4,'#ff7233');f(-1,9,3,1,sugar)
   })
 }
 function sheepLamp(x,y,s){
   glyph(x,y,s,(f,e,p)=>{
     p([[-3,-14],[-3,-20],[0,-23],[3,-20],[3,-14]],3,wine);
     p([[-3,-14],[-3,-20],[0,-23],[3,-20],[3,-14]],1,gold);
     e(0,1,14,14,wine);e(0,1,13,13,'#df4923');e(0,2,12,11,'#ff9229');e(0,4,10,8,'#ffcf53');e(0,5,8,6,'#fff097');
     for(let j of [1,6,10])f(-10+(j===10?3:0),j,j===10?15:21,1,'#dc681e88');
     for(const a of [-1,1]){e(a*12,-5,6,6,wine);e(a*12,-5,5,5,honey);e(a*12,-5,4,4,gold);e(a*12,-5,3,3,rust);e(a*12,-5,2,2,'#ff8033');f(12*a-1,-6,2,1,sugar)}
     for(const [a,b] of [[-7,-10],[7,-10],[0,-13]]){e(a,b,5,4,rust);e(a,b,4,3,'#ffed9d');f(a-2,b-2,4,1,light)}
     for(let a of [-1,1]){p([[a*7,-1],[a*5,-3],[a*3,-1]],1,wine);f(a*8-1,1,3,2,'#ff7960')}
     f(-1,0,3,1,rust);p([[-2,2],[0,3],[2,2]],1,wine);
     f(-5,13,11,3,wine);f(-4,13,9,1,gold);e(0,17,2,2,honey);f(-2,19,5,5,rust);f(-1,19,2,5,'#fa4b29');f(0,19,1,4,peach)
   })
 }
 function scoop(x,y,s){
   glyph(x,y,s,(f,e,p)=>{
     const h=[[-30,-20],[-19,-16],[-10,-10],[1,-3]];
     p(h,6,wine);p(h,4,'#bc4523');p([[-30,-21],[-19,-17],[-6,-8]],2,'#ff9755');p([[-29,-22],[-21,-19]],1,sugar);
     for(const [i,j] of [[-28,-20],[-15,-13],[-13,-12]])p([[i-1,j+1],[i+1,j-2]],2,gold);
     p([[-10,-10],[2,-3]],4,'#ab4f23');p([[-10,-11],[2,-4]],2,gold);
     e(7,0,13,10,wine);e(7,0,12,9,'#ae3a20');e(8,0,10,8,'#e86322');e(8,0,8,8,'#ff9532');
     f(2,0,3,6,'#ffbe67');f(3,1,1,4,sugar);f(13,1,2,5,'#cc4e1c');f(10,6,4,1,'#db4420');
     e(7,-4,14,6,'#90273a');e(7,-4,13,5,'#fff1a3');e(7,-4,12,4,'#b24719');e(8,-3,11,3,'#ff8e0d');e(10,-3,8,2,'#ffcf20');
     f(3,-5,6,1,light);f(1,-4,2,1,sugar);f(15,-4,2,1,light);
     p([[13,-2],[17,-2],[20,0],[21,4],[21,9]],4,'#b34513');
     p([[13,-2],[17,-2],[20,0],[21,4],[21,9]],3,'#ffac09');
     p([[14,-3],[18,-2],[20,1],[20,6]],1,'#fff59e');
     e(21,10,2,3,honey);f(20,9,1,2,light)
   })
 }
 function pot(x,y,s){
   glyph(x,y,s,(f,e,p)=>{
     p([[7,0],[22,-6]],4,wine);p([[7,-1],[22,-7]],2,gold);
     e(0,4,13,4,wine);f(-13,-4,27,9,wine);f(-12,-3,25,9,'#cd4922');f(-10,0,21,6,'#f18225');f(-6,0,6,6,'#ffb852');f(-4,0,2,5,'#ffe990');f(7,0,3,6,'#b34226');f(-9,6,19,1,'#b8321e');
     e(0,-4,13,4,gold);e(0,-4,12,3,'#ae421b');e(0,-3,10,2,honey);f(-5,-4,8,1,sugar);f(4,-2,3,1,light);
     e(-6,-11,1,1,sugar);e(4,-11,1,2,honey);f(4,-12,1,1,light)
   })
 }
 function sky(x,y,s){
   glyph(x,y,s,(f,e,p)=>{
     for(let j=-18;j<=17;j++){
       let u=Math.min(14,Math.round(11+(j+18)*.52),Math.round(9+(17-j)*.22)),i=Math.round((j+14)*-.105);
       const c=['#aa2642','#d93738','#f95432','#ff732c','#ff8f29','#ffab38','#ffcb45','#ffea7a','#fff9bb'][Math.max(0,Math.min(8,Math.floor((j+18)/4)))];
       f(i-u-1,j,2*u+3,1,'#8d233d');f(i-u,j,2*u+1,1,c);f(i-u+1,j,2,1,'#ff7961a8');
       f(i+u-2,j,2,1,'#c8272f70');f(i-4,j,1,1,'#8c182d84');f(i-3,j,1,1,'#ffeb897b');f(i+6,j,1,1,'#e43f3249');
     }
     p([[-11,-17],[0,-20],[11,-17]],2,'#fa7646');p([[-11,-16],[-3,-14],[10,-16]],1,'#ffab59');
     e(-3,17,10,3,'#f0531d');e(-3,17,9,2,'#ffbb30');e(-3,16,3,3,sugar);e(-2,17,1,2,light);
     for(let [a,b] of [[-9,-4],[7,2],[4,-4]]){e(a,b,2,1,'#ffd9aa');e(a,b,1,2,'#ffcab0');f(a,b,1,1,'#ff683c')}
     f(-5,21,1,2,gold);f(-1,23,1,1,light);f(-7,24,1,1,gold)
   })
 }
 function candy(x,y,s){
   glyph(x,y,s,(f,e)=>{
     e(0,0,9,9,'#781634');e(0,-1,8,8,'#ce2028');e(-1,-1,7,7,'#f53a20');e(-2,-2,6,5,'#ff6430');
     e(3,3,5,4,'#ab1527');e(4,1,4,3,'#d21e25');e(-3,-4,3,2,'#ffdda2');e(-4,-4,2,1,light);f(-2,-6,2,1,light);
     f(-6,3,1,2,'#ffb054');f(-5,5,3,1,'#ffcd6c');f(4,-4,2,1,sugar);f(6,-2,1,3,honey);f(2,5,1,1,'#fff9b2');f(-1,1,2,1,gold)
   })
 }
 function stick(x,y,s){
   const u=(a,b)=>[x+a*s,y+b*s];
   line([u(-13,29),u(12,-30)],s*3,'#6c2534',s);
   line([u(-13,29),u(12,-30)],s*1.7,gold,s);
   line([u(-14,29),u(-9,17)],s*.75,light,s);
   for(const [a,b] of [[-5,11],[1,-4],[7,-19]])candy(x+a*s,y+b*s,s);
   flare(x+2*s,y-23*s,s*1.15,light);flare(x+10*s,y-9*s,s*.72,gold)
 }
 function bloom(x,y,r,pal,num=15){
   let s=Math.max(2,Math.round(r/18)),rim=pal===rose?'#be205a':pal===amber?'#b83d2d':'#523798';
   for(let j=0;j<num;j++){
     const a=2*Math.PI*j/num-.14,rr=r*(j%2?.78:1);
     for(let i=3;i<=19;i++){
       let t=i/19,xx=x+Math.cos(a)*rr*t,yy=y+Math.sin(a)*rr*t+rr*.37*t*t;
       if(i>14&&i%2===1)continue;
       let c=pal[Math.max(0,Math.min(pal.length-1,Math.floor((i-3)*pal.length/17)))];
       let u=Math.round(xx/s)*s,v=Math.round(yy/s)*s;
       if(i<14)dot(u,v,s*2.6,rim+'56');
       if(i<14||i===18)dot(u,v+s*.38,s*1.45,rim+'db');
       if(i===16)dot(u,v,s*1.25,rim+'db');
       dot(u,v,i===18?1.4*s:s,c)
     }
     if(j%3===0){let a1=x+rr*Math.cos(a),b1=y+rr*(Math.sin(a)+.37);dot(a1,b1,s*2.2,rim+'ba');flare(a1,b1,s*.76,pal[2])}
   }
   flare(x,y,Math.max(s*1.4,3),pal[1]);
 }
 const rose=[light,'#ffe59d','#ff9990','#ff60aa','#e268b6'],amber=[light,sugar,'#ffd040','#ff7e30','#ff5770'],ice=[light,'#bcfbff','#7edbfd','#9693ff','#d589fc'];
 g.save();g.imageSmoothingEnabled=false;
 if(mini){
   if(n===75){
     line([[393,14],[472,39],[545,44],[621,14]],3,gold);
     lamp(457,55,2.8);lamp(515,65,2.2);sheepLamp(614,48,1.9);specks([[666,26,3],[555,23,3]]);
     line([[401,327],[502,339],[580,326],[671,317]],3,gold);[450,515,570,628].forEach((x,j)=>lamp(x,352-j*3,2.1))
   }else if(n===76){
     scoop(587,54,2.3);specks([[491,43,3],[675,25,4],[549,78,3]]);trail([[404,78],[441,63],[490,68],[522,60]],2.3,gold,11);
     pot(610,354,2.9);trail([[590,336],[542,357],[487,340],[428,361]],3,gold,12);specks([[666,328,3],[469,337,3]])
   }else if(n===80){
     bloom(569,38,58,rose);bloom(657,41,39,amber,11);bloom(477,60,41,ice,11);
     bloom(597,338,33,ice,12);bloom(519,336,39,amber,11);bloom(666,349,26,rose,10);
     trail([[385,363],[430,341],[461,352]],2,gold,9)
   }else if(n===207){
     sky(608,43,2.15);sky(495,53,1.3);trail([[451,88],[535,80],[575,60]],2.5,gold,10);blossom(662,61,3);
     sky(621,343,1.6);blossom(525,350,3.7);trail([[402,365],[472,351],[520,366],[601,349]],2.4,gold,12)
   }else{
     stick(607,46,1.52);specks([[663,32,4],[509,50,3],[566,40,3]]);trail([[389,78],[467,71],[544,88],[575,71]],2.4,gold,11);
     line([[430,369],[650,332]],4,'#c03f22');line([[430,367],[650,330]],2,sugar);
     [534,572,610].forEach((x,j)=>candy(x,351-j*6,1.9));
     specks([[520,338,3],[654,345,4],[403,356,3]])
   }
 }else{
   g.translate(48,114);
   if(n===75){
     // 门框上沿的铜环接灯绳，主体手中灯笼旁只点亮光。
     const hinge=[ax+395,ay-421];
     const cord=[[821,-86],[889,-67],[942,3],[963,98],[957,189],[925,295],[913,413],hinge];
     line(cord,10,wine,5);line(cord,5,'#fa7754',4);line([[817,-76],[817,-54]],5,gold);
     sheepLamp(816,24,5);
     for(const [x,y,z] of [[951,185,4.5],[917,320,3.7],[907,432,3.1]])lamp(x,y,z);
     specks([[725,62,4],[900,115,5],[966,275,3],[891,378,3],[ax-110,ay+64,3.5],[ax+76,ay-73,4],[ax-40,ay+125,3]]);
     line([[721,1538],[802,1555],[882,1541],[950,1505],[957,1440]],5,gold,3);
     lamp(771,1575,3.4);lamp(840,1573,3.6);lamp(912,1548,3);specks([[704,1581,4],[947,1580,4],[930,1390,3]])
   }else if(n===76){
     const cup=[ax+253,ay+254];
     const syrup=[[919,65],[932,107],[934,186],[949,270],[942,353],[918,459],[926,585],[947,676],[955,795],[939,899],[921,982],[892,1040],cup];
     line(syrup,12,'#a93817',4);line(syrup,8,'#ffab1e',4);line(syrup.map(([x,y])=>[x-2,y]),3,'#fff590',3);
     scoop(814,17,5);
     for(let i=1;i<11;i++){
       let [x,y]=syrup[i];
       if(i%2)glyph(x+15,y+24,2.5,(f,e)=>{e(0,0,3,5,'#f98721');e(0,1,2,3,gold);f(-1,-2,1,2,light)});
       else flare(x-12,y+5,4.5,sugar)
     }
     const flashes=[[253,251],[293,206],[302,151],[299,69],[287,8],[263,-58],[211,-106],[148,-126],[84,-111],[34,-69],[0,0]].map(([dx,dy])=>[ax+dx,ay+dy]);
     trail(flashes,3.3,gold,15);specks([[ax-26,ay-53,4],[ax+10,ay-21,4],[cup[0]-19,cup[1]-18,5],[cup[0]+31,cup[1]-22,4],[725,27,5],[960,20,4]]);
     pot(841,1586,4.4);trail([[925,1224],[946,1317],[940,1431],[905,1516],[850,1544]],3.7,gold,19);
     specks([[755,1563,4],[936,1554,4],[831,1521,3],[946,1339,4]])
   }else if(n===80){
     bloom(103,3,115,rose,19);bloom(245,55,57,amber,13);bloom(20,119,51,ice,11);
     trail([[101,114],[47,191],[27,301],[15,421],[57,505]],4,'#ffac9c',14);
     trail([[ax+40,ay+10],[ax+93,ay-55],[938,845],[952,701],[909,620],[886,568],[930,503],[954,417]],3.4,gold,15);
     specks([[ax-48,ay-24,3.5],[ax-59,ay+36,3],[952,791,4],[924,547,4],[45,369,4],[180,143,3.5]]);
     bloom(894,1537,77,amber,15);bloom(771,1566,52,rose,13);bloom(950,1446,38,ice,11);
     trail([[979,1581],[938,1541],[902,1528]],3.5,peach,12)
   }else if(n===207){
     const path=[[ax+4,Math.max(ay+12,610)],[ax+40,Math.max(ay+32,625)],[ax+105,Math.max(ay+33,636)],[890,Math.max(616,ay+12)],[948,517],[956,398],[918,288],[926,166],[887,104],[832,57]];
     trail(path,4.4,'#ffbd51',14);
     sky(829,0,5.1);sky(945,292,2.7);sky(934,512,1.8);
     blossom(958,168,4);blossom(716,41,4);specks([[929,63,5],[829,136,4],[889,411,4],[ax-6,ay+27,3]]);
     blossom(935,1495,4.8);blossom(748,1588,4.5);sky(842,1567,2.6);
     for(let j=0;j<5;j++){let x=793+(j%2)*17;rect(x,1598+j*6,77-(j%3)*12,3,j%2?peach:sugar)}
     trail([[859,1581],[936,1517],[949,1427]],3.2,gold,15)
   }else{
     const path=[[ax-7,ay-22],[ax-56,ay-24],[ax-123,ay-10],[ax-209,Math.max(635,ay-37)],[60,Math.max(611,ay-110)],[15,521],[48,428],[27,304],[42,192],[105,100]];
     trail(path,4,gold,14);
     stick(120,16,4.18);specks([[74,-36,5],[171,72,4],[35,125,5],[204,-9,4],[36,350,4],[30,535,5],[ax-18,ay-18,4],[ax+14,ay-17,3]]);
     for(const [x,y,s] of [[36,193,2.5],[35,417,1.7],[35,565,1.35]])candy(x,y,s);
     line([[7,1593],[241,1559]],8,rust,4);line([[7,1589],[241,1555]],4,sugar,3);
     for(let j=0;j<3;j++)candy(124+j*49,1570-j*8,2.65);
     specks([[32,1544,4],[153,1551,4],[252,1575,4],[61,1468,4]]);trail([[24,1320],[44,1405],[27,1483],[83,1552]],3,gold,16)
   }
 }
 g.restore()
}
function inkScene6(g,h,id,a){
 if([75,76,80,207,208].includes(+id)){if(+id===207||+id===208){if(typeof fitScene12==='function')fitScene12(g,id);}else{mistPlate(g,id);}return lanternTrailR12(h,id,a.pin||SONG[id].pts.pin.slice(1));}

 if([60,64,77,78,79].includes(+id)){const dy=+id===79?35:(+id>=77?27:0);if(dy){g.drawImage(g.canvas,0,dy,957,1278-dy,0,0,957,1278-dy);g.drawImage(g.canvas,0,1250-dy,957,28,0,1250-dy,957,28+dy)}mistPlate(g,id);border6(h,id);return;}

 if(SONG[id].publicId)return cover12(g,h,id,a);
 if(echo10[id])return paintInk10(g,h,id,a);
 if([63,65,66,67].includes(+id))return gilded12(g,h,id,a);
 let mm=SONG[id],k=mm.group,i=+id,pt=a.pin||mm.pts.pin.slice(1),s=offset6(id),co=mColor[id];
 if(i===77||i===78||i===79){const dy=i===79?35:27;g.drawImage(g.canvas,0,dy,957,1278-dy,0,0,957,1278-dy);g.drawImage(g.canvas,0,1250-dy,957,28,0,1250-dy,957,28+dy);pt=[pt[0],pt[1]-dy]}
 mistPlate(g,id);border6(h,id);
 if(k==='U'){playU7(g,id,0);return}if(k==='S'){storyLayer6(g,id,0);return;}
 const x=s>0?939:18,base=478.5+s*354;
 const [tx,ty]=pt;let far=Math.abs(tx-x),cross=far>540;
 if(cross){s*=-1}
 const org=478.5+s*445;
 const arc=[org,312,org-8*s,528,tx+128*s,Math.max(571,ty-128),tx,ty];
 for(let j=1;j<13;j++){
  let t=j/14,[u,v]=B3(arc,t);
  let seed=Math.sin((j+i)*5.43),r=2+Math.abs(seed)*3;
  if(v<561&&Math.abs(u-479)<402)continue;
  if(Math.abs(u-479)<346&&v>550)continue;
  if(j%4===0)fleck6(g,id,u,v,7+seed*2,seed);else circle(g,u+9*seed,v,r,co+'ba')
 }
 g.save();g.globalAlpha=.58;for(let [dx,dy,r] of [[-15,-9,3],[17,13,2],[5,-21,1.8]]){if(ty>600&&ty<1106)circle(g,tx+dx,ty+dy,r,'#fff0bb')}
 g.restore();
}
function inkMini6(g,id){
 if([75,76,80,207,208].includes(+id))return lanternTrailR12(g,id,null,true);

 if([60,64,77,78,79].includes(+id)){return opRibbon9(g,id,'mini');}

 if(SONG[id].publicId)return mini12(g,id);if(echo10[id])return smallInk10(g,id);if([63,65,66,67].includes(+id))return goldMini12(g,id);
 if(SONG[id].group==='S'){
   mark6(g,id,611,47,121,87);sparkle(g,549,45,9,'#ffe6a4');sparkle(g,531,70,5,'#fff6db');
   corner8(g,id,540,347,194,67);return
 }
 let i=+id,c=mColor[id];
 let cx=i%4===0?565:610;
 mark6(g,id,cx,47,132,88);
 for(let j=0;j<4;j++){let x=cx-75-30*j,y=62-21*Math.sin(j*2.37+i);if(j%2)fleck6(g,id,x,y,7+(i+j)%6,j*1.2);else sparkle(g,x,y,10,c)}
 end6(g,id,462,346,151,1);
 for(let j=0;j<2;j++)fleck6(g,id,569+43*j,335+21*j,10-j*2,(i+.7)*j+.4);
}

function corner8(g,id,x,y,w,h,mir=1){
 const b=SONG[id].endcap,s=Math.min(w/b[2],h/b[3]);g.save();g.translate(x,y);g.scale(mir*s,s);g.drawImage(allDecos.S2,...b,-b[2]/2,-b[3]/2,b[2],b[3]);g.restore()
}
function wrap8(g,id,t,skip){
 let i=+id,s=offset6(id),b=s>0?-1:1;
 g.save();g.translate(48,114);
 if(!skip)tip6(g,id,t);
 corner8(g,id,478.5+b*359,1578,272,83,b); 
 for(let dir of [-1,1]){
   g.save();g.translate(dir>0?957:0,1584);if(dir>0)g.scale(-1,1);
   if(dir===s){
    const gold=tonal(g,0,-124,112,5,['#ffdc7300','#ffe3a7','#ffe29a','#cd752c','#ffcb7f00']);
    curve(g,'M10 -150L10 -50Q9 -10 49 -10H171',gold,4);
    curve(g,'M21 -104L21 -56Q21 -22 58 -22H122',gold,2);
    S(g,'M14 -36L29 -29L36 -14L21 -21Z','#ffdc8a','#fff3d4',1.8);circle(g,13,-56,3.5,'#ffefbc')
   }else{
    curve(g,'M12 -225V-115Q12 -73 41 -61',tonal(g,13,-220,30,-63,['#f7bd8000','#f6d275','#ffebc5']),3.5);
    circle(g,12,-145,4,'#fff1bd')
   }
   g.restore()
 }
 g.restore()
}
function edge8(g,i,q){
 const m={
 69:['#12505d','#438c91','#125362'],70:['#39582c','#92a24e','#344e2e'],71:['#164371','#b3cfe4','#1d4873'],72:['#4d163b','#9a3151','#3c1034'],73:['#74281b','#c17a39','#6f2e18'],74:['#762435','#ca4e31','#711f2f']}[i];
 g.save();let gold=tonal(g,0,1150,940,1238,['#ae5e20','#ffe6ac','#ce852f','#fbd78b','#d48422','#fff3c7','#b56b2c']);
 arcLip6(g,-4,'#762e2366',26);arcLip6(g,-7,gold,18);arcLip6(g,-6,tonal(g,0,0,930,0,m),9);arcLip6(g,-12,'#ffedbe',2.5);
 for(let side of [-1,1]){let p=side>0?.88:.12;let [x,y,r]=curveAt7(p);g.save();g.translate(x,y-8);g.rotate(r);for(let k=-1;k<=1;k++){let size=k===0?5:2.3;circle(g,k*16,0,size,'#ffeeb8')}g.restore()}
 g.restore()
}

const castPositions={
 '69':[[235,1117,540],[739,1130,402]],
 '70':[[238,1110,527],[729,1096,444]],
 '71':[[230,1192,482],[744,1189,433]],
 '72':[[219,1103,521],[741,1076,415]],
 '73':[[210,1050,480],[742,1048,420]],
 '74':[[221,1102,521],[744,1063,422]]
};
function couple6(g,id,ix,phase,travel,shadow=false){
 const set=LIVE[id],box=set.frame[ix],[x0,y0,h]=castPositions[id][ix],s=ix?1:-1,w=box[2]*h/box[3];
 let x=x0,y=y0,r=0,q=phase;
 if(id==='69'){y-=q*(ix?67:22);x+=q*(ix?-31:-15);r=(ix?-.10:-.115)*q}
 if(id==='70'){r=ix?-.12*q:.1+.13*q;y-=ix?86*q:0;x-=ix?15*q:0}
 if(id==='71'){x-=s*61*travel;y+=22*travel-116*q;r=-s*.066*q}
 if(id==='72'){y-=Math.abs(Math.sin(2.5*Math.PI*travel))*q*(ix?98:64);r=(ix?-.16:.1)*Math.sin(5*Math.PI*travel)*q}
 if(id==='73'){r=ix?-.12*q:-.12*q;y-=(ix?40:17)*q;x+=ix?24*q:10*q}
 if(id==='74'){y-=q*(ix?135:55);r=s*q*.17;x+=s*36*q}
 g.save();g.translate(x,y);g.rotate(r);
 if(shadow){g.save();g.scale(1,.17);let sh=g.createRadialGradient(0,0,10,0,0,w*.48);sh.addColorStop(0,'#24182066');sh.addColorStop(1,'#38284800');circle(g,0,0,w*.48,sh);g.restore()}
 else g.drawImage(set.actors,...box,-w/2,-h,w,h);
 g.restore();
 return(u,v)=>{let xx=(u-.5)*w,yy=(v-1)*h;return [x+xx*Math.cos(r)-yy*Math.sin(r),y+xx*Math.sin(r)+yy*Math.cos(r)]}
}
function arcLip6(g,dy,ink,width){
 g.save();g.translate(0,dy);g.beginPath();g.moveTo(0,1150);g.bezierCurveTo(5,1174,58,1198,96,1213);g.bezierCurveTo(187,1243,300,1278,478.5,1278);g.bezierCurveTo(657,1278,770,1243,861,1213);g.bezierCurveTo(899,1198,952,1174,957,1150);g.strokeStyle=ink;g.lineWidth=width;g.stroke();g.restore()
}
function playShape6(g,id,t){
 const i=+id,q=Math.sin(t*Math.PI),e=1-Math.pow(1-q,2),lap=1-Math.cos(t*2*Math.PI);
 const move={69:[-28*q,-202*e,-q*.1],70:[0,-25*q,.08*q],71:[0,-104*q,Math.PI*2*(t*t*(3-2*t))],72:[0,0,t*Math.PI*2],73:[31*e,-187*e,t*2*Math.PI],74:[0,-209*e,0]}[id];
 const x=478.5+move[0],y=1257+move[1],z=move[2];
 const play=soft(clamp(1.9*t,0,1))*soft(clamp(2*(1-t),0,1));
 const settings={69:['#62b7de','#caffff'],70:['#67bf6e','#def288'],71:['#a8dfed','#fffdff'],72:['#452445','#ffc0db'],73:['#514441','#ffc882'],74:['#b94d32','#ffcd84']};
 const [dark,hue]=settings[id];
 g.save();
 if(i===69){
 for(let dir of [-1,1]){
   g.save();g.translate(478.5+dir*249,1105+(dir>0?11:0));g.scale(dir,1);
   for(let k of [-82,108]){roundbox(g,k-9,7,22,60,4,tonal(g,k-10,0,k+15,0,['#653343','#a96655','#6c393a']));oval6(g,k,68,29,5,0,null,'#79faeea9',3)}
   S(g,'M-141 23L-85 -24H305V23Z',tonal(g,0,-24,0,23,['#fbdaa4','#ac6441','#efb369']),'#693743',4);
   for(let j=1;j<6;j++){let x=j*68-142;drawLine(g,x,21,x+28,-22,'#835049',4);circle(g,x-10,13,3,'#884444')}
   roundbox(g,-141,22,440,21,4,tonal(g,-12,22,0,43,['#f6a65f','#a45f39','#592b33']));
   g.restore()
 }
 }
 if(i!==71){couple6(g,id,0,q,play,true);couple6(g,id,1,q,play,true)}
 if(i===71){
  arcLip6(g,-28,'#a2bedb',103);arcLip6(g,-49,tonal(g,0,1140,940,1223,['#c9daf1','#fefae7','#b5cff1','#fffff3','#ccddf2']),61);
  arcLip6(g,-34,'#77a5bf',3);arcLip6(g,-28,'#fff7e6',5);
  for(let s of [-1,1]){let u=478.5+s*436;drawLine(g,u,1015,u,1178,'#cb3326',7);circle(g,u,1010,7,'#fee09b');S(g,'M'+u+' 1016l'+[-s*80,26]+'l'+[s*80,23]+'Z',s===1?'#ef392c':'#0878c0','#f9f8ed',3)}
 }else if(i===69){
  for(let k=0;k<4;k++){ripple(g,117+k*242,1164+10*Math.sin(2*k),80,true)}
  arcLip6(g,-6,'#80e8f8',16);arcLip6(g,-12,'#fbf3ce',4)
 }else if(i===70){
  for(let k=0;k<12;k++){let tx=k*88-12;let ty=1235-(Math.abs(tx-478)/480)**2*78;leaf4(g,tx,ty,35+(k%3)*5,k%2?-1.3:-.43,k%2?'#439651':'#8ec942');if(k%3===1)fleck6(g,id,tx,ty-35,14,1)}
 }else if(i===72){
  arcLip6(g,-14,'#371a44',39);arcLip6(g,-21,'#f0ad8f',7);
  for(let j=0;j<24;j++){
   let u=45+j*37.8,ht=24+18*Math.sin((j+.4)*1.36)+46*q*(1+Math.cos(t*19+j*.56)),v=1187+39*Math.sin((u-35)/905*3.14159);
   roundbox(g,u,v-ht,22,Math.max(11,ht),5,tonal(g,u,v,u,v-ht,['#a24469','#ef7965','#ffcf87']))
  }
 }else if(i===73){
   arcLip6(g,-9,'#322731',28);arcLip6(g,-20,'#ffe3bd',6)
 }else if(i===74){
   arcLip6(g,-19,'#f54325',46);arcLip6(g,-34,'#ffcb73',5);arcLip6(g,-5,'#b82826',10);
   for(let j=0;j<12;j++){let u=50+j*78,v=1256-84*Math.pow((u-478)/445,2);circle(g,u,v,9,'#7e2730');circle(g,u,v,6,q>.7?'#fdf4fc':'#ffc26d')}
 }
 if(i===69){
   oval6(g,478,1232,251,54,0,null,'#ffffffb8',6);oval6(g,478,1241,295,58,0,null,'#b1ffff',2)
 }
 if(i===72){
  g.save();g.translate(x,y);g.rotate(z);
  circle(g,0,0,251,tonal(g,-70,-240,190,120,['#df9860','#fffed6','#c68c54','#eecc95']));
  circle(g,0,0,244,'#18172a');
  for(let j=159;j<242;j+=4)oval6(g,0,0,j,j,0,null,j%3?'#a38fb45b':'#c0acfa80',1.35);
  for(let j=0;j<2;j++){g.rotate(Math.PI);let gl=g.createConicGradient(0,0,0);gl.addColorStop(0,'#fff3e500');gl.addColorStop(.07,'#ffcde785');gl.addColorStop(.15,'#d7f6ff00');gl.addColorStop(1,'#efffff00');circle(g,0,0,242,gl)}
  circle(g,0,0,166,'#ec8660');circle(g,0,0,155,'#f9dc97');g.restore();
 }
 if(i===70){
  g.save();g.translate(x,y);g.rotate(.35*q);
  for(let j=0;j<12;j++){
   g.rotate(Math.PI/6);let len=(j%2?211:236)+q*(j%2?48:65);
   oval6(g,0,-len*.72,52+9*q,len*.35,0,tonal(g,0,-len,0,-130,[j%2?'#fff6de':'#fffff4','#ffdaa0',j%2?'#f78947':'#edae54']),'#fff0ba',2)
  }
  circle(g,0,0,160,'#d5892d');rim7(g,157,9,0);g.restore()
 }
 if(i===71){
  for(let dir of [-1,1]){
   let dx=dir*122,dy=dir*57;
   S(g,'M478 1180 L'+[485+dx,1056]+'l'+[dir*49,29]+'L517 1225Z',dir>0?'#1982c3':'#e63321','#ffe6aa',4)
  }
  circle(g,x,y,170,'#974524');g.save();g.translate(x,y);rim7(g,161,16,q);g.restore();
 }
 if(i===73){
   oval6(g,478,1240,374,198,-.01,tonal(g,80,1056,873,1320,['#f8edd2','#bc6938','#ffa765','#fffced']));
   oval6(g,478,1240,367,188,-.015,tonal(g,162,1074,697,1271,['#2b2a40','#514861','#22192f']));
   g.save();g.translate(x,y);g.rotate(z);
   S(g,'M-288 22Q-337 -40 -262 -96 C-220 -119 -168 -90 -137 -155 C-110 -221 -48 -202 9 -199C83 -192 112 -233 182 -151 Q224 -113 264 -87C308 -66 333 -16 296 28Q261 84 192 87Q150 186 50 181C10 200 -69 213 -111 191Q-188 196 -208 117Q-278 105 -288 22Z',tonal(g,0,-210,0,161,['#fff2d9','#fffdf6','#ffeaa2']),'#c98946',6);
   for(let n of [-1,1])for(let j=0;j<7;j++)oval6(g,n*(175+Math.sin(j*2)*33),-100+j*26,3+j%3,2.8,j*.7,'#ad7344');
   g.restore()
 }
 if(i===74){
  if(q>.04){let p=g.createRadialGradient(478,1270,4,478,1270,221);p.addColorStop(0,'#fff7c5');p.addColorStop(.52,'#ff9b50');p.addColorStop(1,'#f95b2000');circle(g,478,1270,218,p)}
  g.save();g.translate(x,y);
  for(let z of [-1,1]){
   g.save();g.scale(z,1);S(g,'M119 -110Q220 -106 242 52L153 42Z',tonal(g,110,-96,243,39,['#fd9638','#fa4923','#9c1323']),'#ffcc8d',4);g.restore()
  }
  S(g,'M-173 132Q-198 -163 0 -311Q198 -163 173 132Z',tonal(g,-190,0,189,0,['#8c96ad','#e8f2fa','#fffffa','#abbbda']),'#fde3ae',3);
  S(g,'M-85 -228Q-51 -277 0 -311Q51 -277 85 -228Q0 -208 -85 -228Z',tonal(g,-91,0,90,0,['#ce2416','#ff8962','#e6351c']));
  circle(g,0,0,175,'#333d55');rim7(g,165,15,.4);circle(g,0,0,156,'#283451');for(let j=0;j<20;j++){g.rotate(Math.PI/10);circle(g,0,-165,3,'#6e3d22')}g.restore();
 }
 const anchor=couple6(g,id,0,q,play),animal=couple6(g,id,1,q,play);
 if(i===69){
  let from=anchor(.972,.105);
  curve(g,'M'+from+'Q'+[485-42*q,827-78*q,x,y-167],'#65354a',3);
  curve(g,'M'+from+'Q'+[483-42*q,828-78*q,x-2,y-167],'#fff7b7',2);
  trinket(g,x,y-163,10,'gold');oval6(g,x,y-149,18,18,0,null,'#99361c',5);oval6(g,x,y-149,15,15,0,null,'#ffe78f',4)
 }
 if(i===70){
  let a=anchor(.966,.535),b=[...a,a[0]+80,a[1]+3,x-67,917,x,y-199];
  for(let j=0;j<11;j++){let k=((j+t*5)/11)%1,pt=B3(b,k);
   splash6(g,pt[0]+Math.sin(5*j)*q*6,pt[1],4+k*5+q*2,'#86eefb',.2-.88*(1-k))}
 }
 if(i===72){
  const pt=anchor(.947,.647),u=pt[0],v=pt[1]+3;
  const ndx=391+23*q,ndy=1053+20*q;
  const path='M126 1150L226 1150L'+[u-38,v+27]+'Q'+[u+12,v-9,ndx+14,ndy-15]+'L'+[ndx,ndy];
  curve(g,path,'#54233b',20);curve(g,path,brass7(g,240,1050,249,58),14);curve(g,path,'#ffdfa2',3);
  circle(g,126,1150,36,'#432339');circle(g,126,1150,30,brass7(g,126,1150,54,23));circle(g,126,1150,15,'#651c39');circle(g,126,1150,8,'#f4b14d');
  g.save();g.translate(ndx,ndy);g.rotate(-.45);roundbox(g,-18,-14,45,31,7,'#63263c');roundbox(g,-14,-10,39,24,6,brass7(g,0,0,30,18));circle(g,1,1,6,'#bd3943');drawLine(g,-6,15,-6,26,'#ffdda4',3);g.restore();
  if(q>.28){for(let j=0;j<3;j++){g.save();g.translate(466+j*52,920-q*95+(j%2)*48);g.scale(.82,.82);g.rotate(.15);oval6(g,-8,13,12,8,-.4,'#ffdb8c');drawLine(g,2,11,2,-21,'#ffe9a6',5);curve(g,'M1 -21 Q14 -19 16 -7','#fac973',6);g.restore()}}
 }
 if(i===73)for(let j=0;j<5;j++)leaf4(g,315+64*j,1072+Math.sin(j*9)*17-q*(37+j*8),11,j+.9,j%2?'#74aa3f':'#cf7050')
 if(i===69&&q>.08)for(let j=0;j<8;j++){let s=j%2?-1:1,u=478+s*(181+(j*53)%214),v=1205-(j*13)%67-Math.pow((u-478)/420,2)*59;fleck6(g,id,u,v,4+j%5+2*q,j/6)}
 if(t>.005&&t<.995){
  for(let j=0;j<27;j++){
   let a=(j*2.3999)%(Math.PI*2),h=185+q*(60+j%7*29),cx=478+Math.cos(a)*h,cy=1155-Math.abs(Math.sin(a))*h*q*1.38+(j%5)*12;
   g.globalAlpha=clamp(q*1.6,0,1);if(j%3)fleck6(g,id,cx,cy,5+(j*13)%9,j+4*t);else sparkle(g,cx,cy,13,hue)
  }g.globalAlpha=1;
 }
 edge8(g,i,q);g.restore();return move
}

function brass7(g,x,y,w,h,dark=false){
 let a=dark?['#472431','#8a3f1c','#c57632','#682920','#ce8547','#793221']:['#8b421c','#dfa052','#ffe6a7','#fff9d5','#ce8133','#f8c870','#95401d'];
 return tonal(g,x-w/2,y-h/2,x+w/2,y+h/2,a)
}
function curveAt7(p){
 let seg=[[0,1150,5,1174,58,1198,96,1213],[96,1213,187,1243,300,1278,478.5,1278]],r=p>.5,z=2*(r?1-p:p),j=z<.246?0:1;
 let t=j?(z-.246)/.754:z/.246;const a=seg[j],[x,y]=B3(a,t),[u,v]=B3(a,t+.0001);return [r?957-x:x,y,(r?-1:1)*Math.atan2(v-y,u-x)]
}
function arcBits7(g,n,d,offset,f){
 for(let j=0;j<n;j++){let t=((j+.5)/n+offset+1)%1,[x,y,rad]=curveAt7(t);
 g.save();g.translate(x,y-d);g.rotate(rad);f(g,j,t,x,y-d);g.restore()}
}
function ray7(g,x,y,r,col='#ffce65',alpha=1){
 g.save();g.globalAlpha*=alpha;let grad=g.createRadialGradient(x,y,0,x,y,r);grad.addColorStop(0,'#fffdda');grad.addColorStop(.27,col+'d5');grad.addColorStop(1,col+'00');circle(g,x,y,r,grad);g.restore()
}
function rim7(g,r,width=12,phase=0){
 let c=g.createConicGradient(-2.2+phase,0,0);['#ffedbe','#e3a961','#aa531a','#fff1ac','#fcbd54','#713719','#e59429','#fff9d7','#db7a32','#f6b251','#ffedbe'].forEach((v,j)=>c.addColorStop(j/10,v));
 oval6(g,0,0,r,r,0,null,'#602312',width+5);oval6(g,0,0,r,r,0,null,c,width);oval6(g,0,0,r+width*.4,r+width*.4,0,null,'#fff1a6cc',2)
}
function arcDesign7(g,i,t,q){
 let red=brass7(g,465,1208,903,60),lit='#fff1b2',br='#733021';
 g.save();
 if(i===81){
  arcLip6(g,-25,'#422330',70);arcLip6(g,-27,red,60);arcLip6(g,-26,'#16453c',45);arcLip6(g,-25,'#082824',29);
  arcBits7(g,30,27,0,(g,j,p)=>{
    const l=q>0&&Math.abs(Math.abs(p-.5)-q*.43)<.082;
    S(g,'M-13 14L-8 0L0 -12L8 0L13 14M-14 14L0 -1L14 14M0 -10V12',null,l?'#fff9bc':'#d49650',2.8);
    if(l)ray7(g,0,-6,23,'#ffce55',.8)
  });
 }
 if(i===82){
  arcLip6(g,-34,'#3a2528',64);arcLip6(g,-34,'#8e4726',55);
  arcBits7(g,46,34,0,(g,j)=>{roundbox(g,-5,-28,10,56,3,brass7(g,0,0,12,4))});
  for(const d of [14,55]){arcLip6(g,-d,br,13);arcLip6(g,-d,red,8);arcLip6(g,-d-2,lit,2)}
  if(t>.004&&t<.996){let p=.04+.92*soft(t),[x,y,r]=curveAt7(p);
    g.save();g.translate(x,y-61);g.rotate(r);g.globalAlpha=clamp(q*4,0,1);mark6(g,'82',0,-30,155,128,-.03,-1);
    for(let j=1;j<=4;j++){oval6(g,-15-j*22,-105-j*9,5+3*j,5+2*j,j*.2,'#fffbe6b8')}g.restore()}
 }
 if(i===83){
   arcLip6(g,-38,'#9d2317',84);arcLip6(g,-49,red,45);arcLip6(g,-45,'#dc2a1b',34);arcLip6(g,-13,'#74262b',24);arcLip6(g,-17,red,9);
   arcBits7(g,31,43,0,(g,j,p)=>{let on=Math.abs(Math.cos(p*9-t*12));bead(g,0,0,8+on*q*3,0);if(q>.21&&on>.82)ray7(g,1,0,26,'#ffd557',q)});
 }
 if(i===84){
   arcLip6(g,-37,'#592b20',76);arcLip6(g,-40,red,62);arcLip6(g,-40,'#17475c',46);arcLip6(g,-43,'#178093',29);
   arcBits7(g,21,42,.19*t,(g,j,p)=>{S(g,'M-31 11 Q-10 8 0 -6Q13 -25 21 -6Q7 -12 8 0 Q12 12 31 11',tonal(g,0,-12,0,13,['#fff9cc','#bffbff','#43d7e5']),'#fffce5',1.8);circle(g,-5,-10,3,'#edffff')});
   arcLip6(g,-9,red,13);
 }
 if(i===85){
  arcLip6(g,-38,'#8d2534',85);arcLip6(g,-39,red,72);arcLip6(g,-39,'#5b3331',57);arcLip6(g,-38,'#a63c31',48);
  arcBits7(g,22,39,.27*q,(g,j,p)=>{let c=['#ff4b58','#ffb82c','#31c8ba','#f482c6','#91aafa'][j%5];circle(g,0,0,18,tonal(g,-9,-17,10,16,['#ffffe8',c,c,'#a23348']));oval6(g,-5,-8,6,3,-.45,'#fffde7d2');oval6(g,0,0,18,18,0,null,'#ffdfaa',2.4)})
 }
 if(i===86){
   arcLip6(g,-37,'#37282a',77);arcLip6(g,-39,red,73);arcLip6(g,-39,'#242531',65);
   arcBits7(g,59,39,.12*soft(t),(g,j)=>{for(let h of [-23,22])roundbox(g,-4,h-3,9,6,1.5,'#ffd992')});
   arcBits7(g,17,39,.12*soft(t),(g,j)=>{
    let c=['#994738','#4c8377','#c78e53','#bd593b'][j%4];roundbox(g,-26,-15,52,30,2,tonal(g,0,-15,0,16,['#ffdc9a',c]));S(g,'M-25 9L-11 -2L-3 2L8 -8L25 3L25 14H-25Z','#47293c98');circle(g,-13,-6,3.8,'#fff0b8')
   })
 }
 g.restore()
}
function playU7(g,id,t){
 let i=+id,q=Math.sin(Math.PI*t),pulse=q*q,f=soft(t),c=478.5;
 let a=0,b=0,r=0;
 if(i===81)b=19*Math.sin(2*Math.PI*t)*q;
 if(i===82)b=-7*q*Math.cos(10*Math.PI*t);
 if(i===83){b=-108*q;a=75*Math.sin(2*Math.PI*t)*q;r=.47*Math.sin(2*Math.PI*t)}
 if(i===84)r=.96*Math.sin(2*Math.PI*t);
 if(i===85)r=Math.PI*2*f;
 if(i===86)r=.14*Math.sin(4*Math.PI*t);
 const x=c+a,y=1257+b;
 g.save();arcDesign7(g,i,t,q);
 if(i===82){ray7(g,x,y-25,330+160*q,'#ffbf28',.08+.64*q);for(let side of [-1,1]){
   g.save();g.translate(x,y);g.scale(side,1);S(g,'M116 -116 L324 -162 Q304 -115 194 -110 L168 -78 L105 -59Z',brass7(g,222,-120,100,15),'#893216',3);
   S(g,'M154 -82L278 -106 Q263 -68 169 -48Z',brass7(g,190,-80,90,10),'#993115',3);g.restore()
 }}
 g.save();g.translate(x,y);
 if(i===81){
  let z=21*Math.sin(t*3.8*Math.PI)*q;
  g.save();g.rotate(.065*q*Math.sin(t*Math.PI*7));
  S(g,'M-242 19Q-218 9 -208 -49C-196 -114 -120 -148 0 -151 C120 -148 196 -114 208 -49Q218 9 242 19Z',brass7(g,-12,-134,433,65),'#572417',5);S(g,'M-151 -77Q-104 -129 -72 -132',null,'#fff8d6',10);oval6(g,0,-136,56,17,0,brass7(g,0,-162,109,12),'#ffe1ab',3);rim7(g,154,6,t*4);g.restore();
  if(q>.04)for(let s of [-1,1])for(let j=0;j<3;j++){g.save();g.scale(s,1);g.globalAlpha=q;let u=154+j*25+28*q;curve(g,'M'+[u,-187]+'q24 17 34 49','#fff0ac',8-j);g.restore()}
 }
 if(i===82){
  circle(g,0,0,199,'#561d16');rim7(g,191,19,0);circle(g,0,0,180,'#772f21');rim7(g,166,11,t*6);
  for(let j=0;j<24;j++){g.rotate(Math.PI/12);circle(g,0,-180,5,'#ffdc8a');if(q>.1)ray7(g,0,-180,24,'#ffda4e',q)}
  if(q>.1){g.save();g.globalAlpha=pulse*.7;let grad=tonal(g,0,-102,0,-490,['#fffede','#ffe7817d','#fff2c400']);S(g,'M-139 -80L-356 -460H356L139 -80Z',grad);g.restore()}
 }
 if(i===83){
  g.rotate(r);
  for(let s of [-1,1]){
   g.save();g.scale(s,1);
   S(g,'M104 -35C254 -207 281 -21 406 -183Q386 -113 426 -105C274 7 276 -116 136 54Z',tonal(g,110,-121,418,0,['#f5aa37','#ce1819','#ff6d34','#941521','#fce390']),'#ffe4a0',5);
   curve(g,'M153 -35Q250 -133 315 -94Q355 -91 393 -135','#ffea98',6);g.restore()
  }
  for(let k=0;k<14;k++){g.rotate(Math.PI/7);oval6(g,0,-162,42,60,.25,tonal(g,-42,-179,42,-149,['#a41817','#ff6233','#d54523','#8e1718']),'#ffcf75',5);curve(g,'M-23 -172Q0 -219 22 -172','#ffe583',4)}
  rim7(g,164,16,t*4)
 }
 if(i===84){
  g.rotate(r);
  for(let j=0;j<10;j++){
   g.rotate(Math.PI/5);roundbox(g,-15,-266,30,158,11,brass7(g,0,-208,36,5,true));roundbox(g,-18,-270,36,33,16,brass7(g,0,-244,30,2));roundbox(g,-21,-231,42,11,4,brass7(g,0,-224,44,2))
  }
  circle(g,0,0,212,'#713719');rim7(g,206,16);rim7(g,161,13);for(let j=0;j<10;j++){g.rotate(Math.PI/5);bead(g,0,-184,10,0)}
 }
 if(i===85){
  g.rotate(r);circle(g,0,0,217,'#971628');rim7(g,209,16);circle(g,0,0,194,'#f76551');rim7(g,167,15);
  for(let j=0;j<12;j++){g.rotate(Math.PI/6);roundbox(g,-5,-200,10,22,5,'#ffebbb')}
  S(g,'M-27 -183L0 -222L27 -183Z','#fff8c9','#8e341b',4);
  for(let s of [-1,1]){roundbox(g,s*197-36,-38,72,76,22,brass7(g,s*197,0,65,29));circle(g,s*199,0,19,'#bb2631')}
 }
 if(i===86){
  g.rotate(r);circle(g,0,0,225,'#152232');rim7(g,220,13);rim7(g,188,5);rim7(g,158,9,.2);circle(g,0,0,181,tonal(g,-150,-90,128,125,['#437a80','#082541','#241935','#2a4665']));
  for(let j=0;j<84;j++){g.rotate(Math.PI/42);drawLine(g,0,-210,0,j%7?-201:-192,j%7?'#eabf85':'#fff3c1',j%7?2.2:5)}
  for(let j=0;j<10;j++){g.rotate(Math.PI/5);S(g,'M0 -180Q67 -180 97 -154L'+[-11+47*pulse,-115+82*pulse]+'Z',j%2?'#28566e':'#4e4d65','#ab9671',2)}
  if(q>.24){ray7(g,-128,-123,112,'#fffecc',q);sparkle(g,-130,-131,41*q,'#fff8da')}
 }
 g.restore();g.restore();return[a,b,r]
}

function storyLayer6(g,id,t,active=true){
 if(!LIVE[id]?.actors||!active)return;
 return playShape6(g,id,t)
}
function launch6(layer,id,person,wish,pend){
 if(TBox27.has(id))return TBox27.launch(layer,id,person,wish,pend);
if(LIVE[id]?.stage)return activeQ12(layer,id,person,wish,pend);
 const raw=layer.sky; const tinted=mainLayer(raw,layer.skyV||{mode:'fill',z:100,x:0,y:0,bg:'#a62719'});
 mistPlate(ctx(tinted),id);
 const stem=cv(1053,1746),stemg=ctx(stem);
 if(pend)border6(stemg,id,0,true);
 for(let f of [[126,322,801,396],[144,1326,765,324],[359,1206,335,331]])stemg.clearRect(...f);
 const gui=cv(957,650);openUI(ctx(gui),person,wish);
 
 const lips=cv(957,1584);waist(ctx(lips));
 return (g,t)=>{
  const q=Math.sin(t*Math.PI);
  g.save();g.translate(48,114);g.save();g.beginPath();g.roundRect(0,0,957,1584,24);g.clip();
  g.drawImage(tinted,0,0);
  if(LIVE[id]?.arc)playU7(g,id,t);else playShape6(g,id,t);
  g.drawImage(lips,0,0);g.restore();
  if(pend){
   g.drawImage(stem,-48,-114);
   tip6(g,id,id==='74'?Math.pow(q,2.1):q);
   if(id==="86"&&q>.08){let fl=Math.exp(-Math.pow((t-.43)*12,2));ray7(g,794,861,432,'#fff9df',fl);sparkle(g,794,862,109*fl,'#fff9df');ray7(g,140,14,240,'#fffae7',fl)}
   if(id==="84"&&q>.12)for(let j=0;j<14;j++){let s=j%2?-1:1,u=479+s*(249+145*Math.sin(j*3.2+t*2.6));splash6(g,u,1155-q*(50+j*9),14*q,'#79f6ff',s*.72)}
   if(id==="85"&&q>.12){let f=Math.sin(t*Math.PI);mark6(g,id,478.5+Math.sin(t*5)*215,1107-f*129,133*f,133*f,t*6.28)}
   if(id==="83"&&q>.12)for(let j=0;j<21;j++){let s=j%2?-1:1,u=479+s*(155+210*Math.abs(Math.sin(j*3.22+t*4)));foil6(g,u,1181-q*(50+j*13),7*q+j%6,t*11+j)}
   if(id==="81"&&q>.05){for(let j=1;j<=3;j++){let x=454+245*Math.cos(t*5+j*2);sparkle(g,x,1128-Math.abs(339*q*Math.sin(j*2+t)),q*20,'#fff4b4')}}
   if(id==='69'&&t>.04&&t<.96){mark6(g,id,907-692*t,1168-345*q,154*q,184*q,(t-.55)*2.4,-1)}
   if(id==='70'){let xx=103+746*t,yy=537-61*Math.sin(t*9);if(t>.01&&t<.99)mark6(g,id,xx,yy,114*q,105*q,.22*Math.sin(t*25))}
   if(id==='74'&&t>.06&&t<.94)mark6(g,id,206+613*t,1064-992*t,124*q,173*q,-.3);
   if(!['72','73'].includes(id))for(let j=0;j<10;j++){let u=j/9,s=(j%2?-1:1),x=478.5+s*(433+Math.sin(t*6+j)*18),y=850+641*u-383*q*(1-u);
    g.save();g.globalAlpha=q*.94;fleck6(g,id,x,y,7+(j%5)*2.2,t*3+.41*j);g.restore()}
  }
  g.drawImage(gui,0,0);coin(g);g.restore();
 }
}

function removeDust(canvas){
 let g=ctx(canvas),p=g.getImageData(0,0,canvas.width,canvas.height),d=p.data;
 for(let j=3;j<d.length;j+=4)if(d[j]<4)d[j]=d[j-1]=d[j-2]=d[j-3]=0;g.putImageData(p,0,0)
}
function poster(c,im,id,anchor){
 const h=cv(1053,1746),hg=ctx(h),bg=ctx(c);
 bodyUnit(bg,hg,im,id,anchor);removeDust(h);
 const zones=[[126,322,801,396],[144,1326,765,324],[359,1206,335,331]];
 for(let [x,y,w,hh] of zones){
  
  hg.clearRect(x,y,w,hh)
 }
 return h
}
const miniPos={'01':[536,3,108],'02':[516,4,179],'04':[628,2,46],'06':[567,3,91],'07':[567,4,123],'08':[484,4,184]};
function miniLink(c,img,id,v){
 const paint=cv(720,384),g=ctx(paint),h=cv(480,384),hg=ctx(h),b=chatLayer(c,v);
 if(img?.special)return panoramaMini(g,h,hg,b,img,id);
 const [topX,topY,topW]=miniPos[id];
 if(img?.k==='G'||img?.k==='F')classicMini(g,img,id);else
 if(id==='01'){
  curve(g,'M559 70Q603 79 655 94','#f8c05a',3);flower(g,644,82,13,.17,'#e73920');
  leaf(g,658,72,11,-.45,1);stemPetal(g,494,56,8,-.14);star(g,527,73,7,.2);
  petals(g,[[455,311,11,-.67,0],[497,345,9,.5,2],[531,359,7,-.35,1],[568,350,6,.63,0],[598,331,8,.2,2]]);
  flower(g,472,333,16,.1,'#e73422');leaf(g,505,327,12,.21,1);star(g,561,334,4)
 }else if(id==='02'){
  if(img.under)img.under(g);else g.drawImage(allDecos.basket,156,8,1852,710,338,312,175,67);
  tinyPack(g,297,344,.84,-.42);tinyPack(g,569,355,.77,.51);
  goldenWisp(g,'M518 35 Q562 53 601 64 M692 35 Q653 59 620 65 M556 34 L607 63 M661 35 L612 64',1.9);
  tinyPack(g,614,73,.85,.18);
  tinyPack(g,475,51,.78,-.27);tinyPack(g,368,69,.87,.38);tinyPack(g,272,44,.65,-.36);
  air(g,414,69,.28,0);
  for(let [x,y,r]of [[320,361,6],[324,323,5],[555,339,7],[602,332,4],[515,64,9],[324,62,6],[425,44,8],[696,74,9]])star(g,x,y,r,.25)
 }else if(id==='04'){
  cord(g,'M565 62Q604 28 646 38Q692 38 699 90',5.9,true);
  flower(g,567,62,14,.1,'#de331c');leaf(g,542,58,10,.64,1);bead(g,579,51,6,0);bead(g,595,42,5,2);
  cord(g,'M656 313 C596 354 554 317 516 315 C474 310 467 360 434 345',5,true);
  bead(g,566,325,6,2);bead(g,556,322,4,1);littleBell(g,429,347,.81,-.23);
  flower(g,629,330,8,.4);star(g,476,362,6,.5);
 }else if(id==='06'){
  silk(g,'M603 78 Q565 34 526 57 Q477 83 450 65 Q472 102 525 72 Q560 46 603 78Z',0);
  silk(g,'M603 78 Q586 63 568 70 Q539 88 524 84 Q552 97 579 76 Q590 71 603 78Z',1);
  silk(g,'M694 312 C675 382 448 316 405 375 C505 338 654 400 704 312Z',0);
  silk(g,'M687 312 Q658 352 557 364 Q522 370 486 364 Q535 389 645 351 Q686 337 697 312Z',1);
  leaf(g,384,337,14,-.23);leaf(g,418,354,9,.5)
 }else if(id==='07'){
  mosaic(g,[602,61,537,28,456,89,399,66],14,4.9);
  for(let [x,y,s] of [[461,49,7],[686,40,6],[413,51,7],[531,79,6],[563,29,9]])star(g,x,y,s,.15);
  mosaic(g,[620,312,539,396,435,335,295,369],19,5.4);
  if(img.under)img.under(g);else g.drawImage(allDecos.vessel,101,112,1970,530,310,312,220,59);
  star(g,301,344,8,.3);star(g,394,326,6);star(g,530,331,5);star(g,547,361,7)
 }else if(id==='08'){
  citrus(g,682,74,.68,-.2);leaf(g,413,57,13,.52,2);bead(g,439,69,5,1);bead(g,468,72,6,1);
  citrus(g,537,342,.86,-.38);citrus(g,471,355,.69,.43);leaf(g,422,345,13,-.1,2);bead(g,391,361,6,1);bead(g,513,366,5,1);
  for(let [x,y,s] of [[698,185,6],[505,346,7],[568,348,6],[449,328,8],[420,43,5],[465,27,9]])star(g,x,y,s,.16)
 }
 spot(g,img,id,topX,topY,topW);

 hg.drawImage(paint,228,0,480,96,0,0,480,96);
 hg.drawImage(paint,228,312,480,72,0,312,480,72);
 removeDust(h);hg.clearRect(0,96,480,216);return [b,h]
}
function reverseArt(c){
 let r=cv(c.width,c.height),g=ctx(r);g.translate(c.width,0);g.scale(-1,1);g.drawImage(c,0,0);return r
}
const wxRef27={"15":"H01","16":"H02","18":"H03","19":"H04","20":"H05","21":"I01","23":"I03","24":"I04","25":"I05","28":"J02","29":"J03","30":"J04","32":"J06","34":"K02","35":"K03","37":"K05","39":"L01","40":"L02","42":"L04","43":"L05","44":"L06","45":"M01","46":"M02","47":"M03","48":"M04","49":"M05","50":"M06","51":"N01","52":"N02","53":"N03","54":"N04","55":"N05","56":"N06","57":"O01","59":"O02","60":"O03","61":"O04","62":"O05","63":"P01","64":"P02","65":"P03","66":"P04","67":"P05","68":"P06","69":"Q01","70":"Q02","71":"Q03","72":"Q04","75":"R01","76":"R02","78":"R04","80":"R06","81":"S01","82":"S02","83":"S03","84":"S04","85":"S05","86":"S06","198":"Q08","207":"R07","208":"R08","301":"B01","302":"B02","304":"B04","305":"B05","306":"B06","307":"B07","308":"B08","311":"C01","312":"C02","313":"C03","314":"C04","315":"C05","316":"C06","317":"C07","321":"D01","322":"D02","323":"D03","324":"D04","325":"D05","327":"D07","332":"E02","336":"E06","337":"E07","338":"E08","341":"F01","342":"F02","344":"F04","346":"F06","347":"F07","351":"G01","354":"G04","355":"G05","357":"G07","358":"G08","366":"H06","367":"H07","376":"I06","378":"I08","388":"J08","397":"K07","398":"K08","408":"L08","417":"M07","418":"M08","436":"O06","437":"O07","438":"O08","447":"P07","448":"P08","501":"T01","502":"T02","503":"T03","504":"T04","505":"T05","506":"T06","507":"T07","508":"T08","509":"T09","510":"T10","511":"T11","512":"T12","513":"T13","514":"T14","515":"T15","516":"T16","517":"T17","518":"T18","519":"T19","520":"T20","01":"A01","02":"A02","04":"A03","06":"A04","07":"A05","08":"A06"};
window.WXCorrections={};
/* 红包小帮手 · 装饰接续校订。外层画布 1053 × 1746，主图坐标加 (48,114)。 */
(function(){
'use strict';
const R=window.WXCorrections,T=Math.PI*2,C=Math.cos,S=Math.sin;
const fixed='B02 B07 B08 D01 D03 D04 D05 E06 E07 F02 F04 F07 G04 G05 G07 G08 H04 H06 I06'.split(' '),lefts=new Set(['B02','D01','D03','E07','F02','F07','G05']);
const gold=['#885021','#f6bd68','#fff7bf','#daa24e','#a45b21','#fce49a','#995122'],frost=['#7191c4','#d5f2ff','#ffffff','#9bb8e0','#e8f8ff'],berry=['#791021','#ce2437','#ff7463','#e32d34','#991129'],bead=['#fffbe3','#ffdc86','#ec8b35','#873d1f'];
function local(g,x,y,r,s,fn,Y=s){g.save();g.translate(x,y);g.rotate(r);g.scale(s,Y);fn();g.restore()}
function linear(g,x,y,X,Y,a=gold){let m=g.createLinearGradient(x,y,X,Y);a.forEach((u,i)=>m.addColorStop(i/(a.length-1),u));return m}
function rad(g,x,y,r,a=bead){let m=g.createRadialGradient(x-r*.27,y-r*.32,r*.015,x,y,r);a.forEach((u,i)=>m.addColorStop(i/(a.length-1),u));return m}
function ink(g,f,s,w=1.5){if(f){g.fillStyle=f;g.fill()}if(s){g.strokeStyle=s;g.lineWidth=w;g.lineJoin=g.lineCap='round';g.stroke()}}
function path(g,v,f,s,w){g.beginPath();for(const e of v){if(e==='z')g.closePath();else if(e[0]==='m')g.moveTo(e[1],e[2]);else if(e.length===2)g.lineTo(...e);else if(e.length===4)g.quadraticCurveTo(...e);else g.bezierCurveTo(...e)}ink(g,f,s,w)}
function line(g,c,w,...xy){const v=[['m',xy[0],xy[1]]];for(let j=2;j<xy.length;j+=2)v.push([xy[j],xy[j+1]]);path(g,v,null,c,w)}
function arc(g,c,w,x,y,...u){path(g,[['m',x,y],...u],null,c,w)}
function oval(g,x,y,w,h,a,f,s,sw){g.beginPath();g.ellipse(x,y,w,h,a,0,T);ink(g,f,s,sw)}
function dot(g,x,y,r,f,s,w){oval(g,x,y,r,r,0,f,s,w)}
function beadAt(g,x,y,r,p=bead){dot(g,x,y,r,rad(g,x,y,r,p),'#8d481ba6',.85);dot(g,x-r*.28,y-r*.38,r*.15,'#fffdeaeb')}
function gleam(g,x,y,r,c='#fff1af',a=.13){local(g,x,y,a,r,()=>{for(let i=0;i<4;i++){path(g,[['m',-.16,.02],[0,-1.2],[.16,.02]],c);g.rotate(T/4)}dot(g,0,0,.28,'#fffffa')})}
function fleck(g,x,y,r,a,c){local(g,x,y,a,r,()=>{path(g,[['m',-1,-.65],[.8,-.6],[1,.5],[-.9,.68]],c);line(g,'#ffffe9c0',.18,-.8,-.45,.7,-.4)})}
function leaf(g,x,y,a,k,p=gold){local(g,x,y,a,k,()=>{path(g,[['m',0,0],[14,-32,47,-27,80,-5],[50,11,28,29,0,0]],linear(g,10,-21,67,27,p),'#ffe397',1.7);arc(g,'#fff0bd',1.9,0,0,[42,-8,72,-5]);for(let n=0;n<3;n++)line(g,'#fff0b9ab',1.2,13+n*15,-3,26+n*14,-14+n*2)})}
function blossom(g,x,y,s,a=0,p=berry,edge='#ffdb93'){local(g,x,y,a,s,()=>{for(let j=0;j<5;j++){g.rotate(T/5);path(g,[['m',0,8],[-36,-8,-32,-47,-11,-49],[-3,-50,0,-45],[17,-61,42,-25,0,8]],linear(g,-6,-51,15,-1,p),edge,1.8);arc(g,'#ffefd39b',1.5,-12,-42,[-24,-33,-16,-14,-5,-9]);for(let u=-2;u<=2;u++)line(g,'#ffceb978',1.35,-4,-3,u*5,-24+4*Math.abs(u))}for(let j=0;j<13;j++){g.rotate(T/13);let h=15+(j*7)%11;line(g,'#ffe594',1.45,0,0,0,-h);beadAt(g,0,-h,2.7)}beadAt(g,0,0,6)})}
function crystal(g,x,y,s,c,a=.02){local(g,x,y,a,s,()=>{for(let q=0;q<6;q++){g.rotate(T/6);line(g,c,2.5,0,0,0,-21);line(g,c,2.5,-6,-15,0,-10,6,-15)}})}
function chip(g,x,y,s,col){local(g,x,y,0,s,()=>{path(g,[['m',0,-11],[7,-3],[0,11],[-7,-3],'z'],col,'#fff6cb',1.2);line(g,'#fff3b8',1,0,-10,0,9)})}
function stitch(g,w,h,r,clr){for(let j=0;j<h;j++){let y=j*r*1.27;for(let i=0;i<w;i++){let x=i*r;for(let z of [-1,1]){let a=z===1?-.53:.53;oval(g,x+z*r*.23,y,r*.26,r*.72,a,'#782739b9');oval(g,x+z*r*.23,y-r*.12,r*.23,r*.69,a,clr);oval(g,x+z*r*.23-r*.055,y-r*.24,r*.08,r*.45,a,'#fff3cb80')}}}}
function stars(g,n,r1,r2,c1,c2,turn=.2){const v=[];for(let u=0;u<n*2;u++){let a=T*u/(2*n)+turn-Math.PI/2,q=u%2?r2:r1;v.push(u?[C(a)*q,S(a)*q]:['m',C(a)*q,S(a)*q])}path(g,[...v,'z'],c1,c2,2)}
function goldCoin(g,x,y,s,r){local(g,x,y,r,s,()=>{let a=linear(g,-72,5,74,-8);dot(g,0,7,83,a,'#9b431e',3);dot(g,0,-2,81,linear(g,0,-72,61,62,['#fff1a6','#e28125','#f7bd55','#ffef8c']),'#fff9bb',4);dot(g,0,-2,68,rad(g,5,0,77,['#ffda66','#ffa238','#c45b24']),'#b46229',4);dot(g,0,-2,64,null,'#ffea99',2);for(let i=0;i<48;i++){const a=T*i/48;dot(g,C(a)*74,S(a)*74-2,1.48,'#fff7b4')}stars(g,5,56,29,'#c46824','#a34014',0);local(g,0,-6,0,1,()=>stars(g,5,55,30,linear(g,-30,-39,36,42,['#fffaf3','#fffbc5','#ffd861','#fff4b0']),'#fff8c8',0));gleam(g,-49,-63,16)},.94*s)}
function popcorn(g,x,y,s,r){local(g,x,y,r,s,()=>{for(let [u,v,z] of [[-13,8,18],[13,5,17],[-5,-11,21],[16,-10,12],[-19,-7,12],[-4,14,10]])dot(g,u,v,z,rad(g,u,v,z,['#fffdf2','#ffedbe','#ffc557','#df8334']),'#ffd193',1);for(let [u,v,z] of [[-9,2,4],[-3,6,4],[1,2,5],[-2,0,4]])dot(g,u,v,z,'#d88124');dot(g,8,-5,8,'#fff3cc')})}
const art={
B02(g){
 const rose=linear(g,-50,-55,70,33,berry),br=linear(g,-89,87,54,-89),blue=linear(g,-52,-96,65,24,['#332b59','#5889b6','#bdecfe','#597dab','#25364f']);
 // 三条纸带分别画出向光面与背面，末端独立翻卷。
 path(g,[['m',-99,2],[-101,-69,-24,-58,-36,-27],[-43,-5,-83,-20,-71,-38],[-51,-48,-53,-31,-48,-29],[-37,-51,-89,-42,-83,-2]],blue,'#ffd290',2.6);
 path(g,[['m',-85,-32],[-91,8,-3,54,-28,99],[-8,71,-12,49,-48,9],[-80,-21,-71,-29,-61,-36]],br,'#fdde91',2);
 path(g,[['m',-28,86],[-55,48,-7,30,27,18],[69,2,72,-28,44,-29],[37,-29,30,-23,28,-18],[96,-21,20,4,-13,18],[-68,47,-44,76,-28,86]],rose,'#ffe3a5',2.5);
 path(g,[['m',28,-18],[-5,-28,-15,-82,38,-104],[16,-107,9,-106],[0,-88,-21,-86],[-44,-54,1,-8,28,-18]],br,'#fee4a1',2.2);
 path(g,[['m',22,100],[0,55,132,54,99,-17],[102,9,83,21],[52,37,10,43,4,74]],blue,'#ffdf9f',2.4);
 path(g,[['m',98,-17],[84,-32,68,-21,72,-7],[77,-1,87,-4],[88,-10,80,-7,80,-11],[92,-15,90,3,82,7]],br,'#e9a954',2);
 for(let [x,y,r,a] of [[-92,39,11,.6],[34,17,8,-.6],[45,-61,13,.4],[-54,-79,9,-.61],[71,69,12,.2],[98,-51,6,-.4]])fleck(g,x,y,r,a,br);
 gleam(g,-10,-66,17);gleam(g,51,44,14);gleam(g,-76,15,8)
},
B07(g){
 const wrapper=linear(g,0,-49,0,47,['#d0452c','#ffad7e','#fff7dd','#ea5545','#8c1220']);
 for(let u of [-1,1])local(g,0,0,0,u,()=>{path(g,[['m',37,0],[91,-38],[100,-17],[93,4],[100,34],[46,24],'z'],wrapper,'#fdd99b',3);line(g,'#fff4d0',4,50,5,92,-17);line(g,'#ae231c',4,51,11,92,25);oval(g,50,7,7,18,-.08,linear(g,43,2,59,9))},1);
 dot(g,0,0,59,rad(g,0,0,58,['#fffdeb','#fff5d6','#ffd6a9','#b8664c']),'#f9ad77',3);
 for(let n=0;n<7;n++){local(g,0,0,n*T/7,1,()=>{path(g,[['m',0,0],[38,-19,46,8,57,0],[55,18,51,26],[34,-3,23,-10,0,0]],linear(g,9,0,47,27,berry))})}
 oval(g,-18,-31,23,9,-.45,'#ffffffe0');gleam(g,-28,-48,10)
},
B08(g){
 local(g,0,-4,-.13,1,()=>{let trim=linear(g,-69,-95,72,76);for(let i=0;i<5;i++){g.rotate(T/5);path(g,[['m',0,17],[-49,-16,-66,-59,-33,-88],[-17,-100,-2,-91],[35,-110,78,-58,0,17]],linear(g,-18,-89,14,-6,['#fa7e51','#c62123','#940e1d','#f24927']),trim,6);arc(g,'#fdd391',2,-38,-58,[-36,-74,-23,-82,-10,-80]);for(let j=-1;j<=1;j++)line(g,'#ef7753',1.6,-3,1,12*j,-61+Math.abs(j)*7)}for(let i=0;i<13;i++){g.rotate(T/13);let h=30+(i*7)%13;line(g,'#fdd483',2.8,0,0,0,-h);beadAt(g,0,-h,4.8)}beadAt(g,0,0,10)});
 gleam(g,66,-54,13);chip(g,-82,-68,.81,'#eeb452');chip(g,87,57,.6,'#e89344')
},
D01(g){
 const amber=linear(g,-126,6,113,10);
 for(let [x,y,r] of [[-15,-2,-.62],[5,-3,.72]])local(g,x,y,r,1,()=>{path(g,[['m',-5,-115],[5,-115],[5,80],[0,105],[-5,80],'z'],linear(g,-5,0,5,0),'#8a4520',1.6);beadAt(g,0,-114,12)});
 local(g,0,12,-.08,1,()=>{path(g,[['m',-69,-48],[70,-48],[75,48],[27,74,-50,73,-72,56],'z'],'#af2133','#6d1727',4);local(g,-63,-42,0,1,()=>stitch(g,11,7,12.6,'#f05245'));local(g,-63,6,0,1,()=>stitch(g,11,1,12.6,'#ffdfbc'));local(g,-63,39,0,1,()=>stitch(g,11,1,12.6,'#d64235'));
 arc(g,'#7d2931',12,-84,-51,[10,-57,85,-51]);arc(g,amber,8,-84,-52,[10,-58,85,-52]);for(let j=-5;j<=5;j++)oval(g,j*12.65,-50,4.5,10,-.33,'#d73736','#ffad79',1.6);
 for(let n=0;n<10;n++)line(g,'#ef785b',4,-60+13*n,60,-64+13*n,73+n%4*2)})
},
D03(g){
 local(g,0,0,-.37,1,()=>{const hand=[['m',-55,69],[-67,13,-74,-59,-56,-83],[-45,-105,12,-115,34,-83],[47,-70,43,-32,45,-17],[60,-51,85,-45,90,-27],[99,-6,76,12,60,30],[43,50,45,64],[0,85,-55,69],'z'];path(g,hand,linear(g,-55,-50,67,7,['#a92e19','#eb4336','#fc6750','#be2923','#91202b']),'#7f2931',4);g.save();g.clip();for(let j=-7;j<8;j++)for(let t of [-1,1]){line(g,'#78182b66',3.2,t*-170,j*33-170,t*170,j*33+170);line(g,'#ffb987a9',1.45,t*-170,j*33-168,t*170,j*33+172)}g.restore();
 g.save();g.setLineDash([5,4]);path(g,hand,null,'#ffddae',2.1);g.restore();blossom(g,-7,-25,.48,-.21,['#ffedd7','#fff8dd','#e8b38a']);oval(g,-57,87,12,20,.37,null,'#e19760',5);
 path(g,[['m',-59,50],[-1,60,49,50],[56,58,53,83],[5,94,-58,82],[-66,68,-59,50]],'#e9c499','#90492e',2);local(g,-55,57,0,1,()=>stitch(g,9,2,12.5,'#fff3d5'))})
},
D04(g){
 for(let i=0;i<6;i++)local(g,0,0,i*T/6,1,()=>{for(let [w,c] of [[24,'#6285b5'],[20,'#c7dff1'],[14,'#f7faf4']]){line(g,c,w,0,0,0,-93);line(g,c,w,-25,-75,0,-53,25,-75)}for(let j=0;j<9;j++){oval(g,-2,-11-j*9,2.5,6,-.54,'#b9cfe4');oval(g,2,-11-j*9,2.5,6,.54,'#d1e7f4')}for(let t of [-1,1])for(let j=0;j<4;j++)oval(g,t*(6+j*5.5),-58-j*5,2.4,4,.75*t,'#aac7e4');beadAt(g,0,-94,6.7,['#fff','#f8ffff','#9ec1df']);beadAt(g,0,-35,4.7)});
 dot(g,0,0,29,rad(g,0,0,28,['#ffffff','#b0c3e0','#89a6ca']),'#fff8df',3);blossom(g,0,0,.46,.1);gleam(g,45,-66,11)
},
E06(g){
 const azure=['#132858','#1867a6','#4cd7d6','#145b8b','#1a345a'],trim=linear(g,-44,-67,43,89);
 for(let i=0;i<8;i++)local(g,0,0,i*T/8,i%2?.76:1,()=>{path(g,[['m',0,-109],[9,-53,27,-24],[0,0],[-26,-24],[-9,-53,0,-109]],linear(g,-20,-49,24,-54,azure),trim,4);path(g,[['m',0,-91],[1,-44,13,-32],[0,-16]],trim);arc(g,'#acebeb',2,-13,-36,[-6,-46,-6,-67]);beadAt(g,0,-108,4.7)});
 dot(g,0,0,36,trim,'#fff8c3',2);beadAt(g,0,0,28,['#f7f9e9','#68e5d7','#1399b3','#123358']);
 for(let j=0;j<16;j++)beadAt(g,32*C(j*T/16),32*S(j*T/16),2.7);gleam(g,-11,-15,10)
},
E07(g){
 const purple=['#181856','#4d46a3','#9d6aca','#ddbbff','#7046ac','#38316e'],br=linear(g,-69,-80,60,94);
 path(g,[['m',-109,3],[-128,-35,-90,-61,-55,-41],[-36,-112,51,-106,61,-42],[110,-56,125,-1,101,21],[85,46,57,35,39,43],[13,53,38,82,66,55],[63,84,4,94,-14,56],[-23,39,-32,26,-58,31],[-92,39,-103,22,-109,3]],linear(g,-59,-88,12,76,purple),br,5);
 for(let [x,y,s] of [[4,-28,1.1],[-70,-3,.65],[68,1,.7]])local(g,x,y,0,s,()=>{arc(g,br,4,-45,19,[-64,-6,-33,-51,-8,-43],[36,-49,55,17,9,25],[-30,33,-33,-14,-5,-15],[19,-19,26,12,2,10]);beadAt(g,0,9,7.3,['#fff','#f9dffe','#b997f6','#6a3ec5'])});
 leaf(g,-89,18,1,.63,['#595194','#c68aff','#5594af']);gleam(g,-26,-61,12);chip(g,83,66,.62,'#a0d0fb')
},
F02(g){
 arc(g,'#733d2c',8,-108,30,[-18,23,34,-59,103,-70]);arc(g,'#c89362',2,-107,27,[-18,20,34,-62,101,-72]);
 for(let [x,y,r] of [[-17,3,2.43],[-17,3,2.91],[-57,19,3.85],[-57,19,3.44],[9,-21,3.97],[9,-21,3.59],[53,-51,.21],[53,-51,.64]])local(g,x,y,r,1,()=>{for(let j=0;j<9;j++){let Y=(j-4)*4.2;arc(g,j%2?'#3a6253':'#73927d',2.8,0,0,[37,2,53+j*1.95,Y])}});
 local(g,10,27,-.51,1,()=>{oval(g,0,0,35,55,0,'#774025');for(let j=5;j>=0;j--){const n=[3,4,5,4,3,2][j];for(let i=0;i<n;i++)local(g,(i-(n-1)/2)*15,-43+j*17,((i-n/2)*.18),1,()=>{path(g,[['m',-10,-3],[0,-12,11,-3],[8,10,1,16],[-10,8,-10,-3]],linear(g,-4,-6,2,13,['#6d3525','#d38b56','#ffdfa4']),'#974d2f',1.6);line(g,'#ffebbf',2,-6,6,1,13,7,6)})}oval(g,-2,-48,24,8,-.25,'#fff9eb')});
 arc(g,'#713629',4,64,-57,[68,-11,100,13]);for(let [x,y,w] of [[64,-18,16],[88,-25,14],[81,7,16],[101,29,10],[66,29,13],[-49,36,11],[-65,47,13]]){beadAt(g,x,y,w,['#ffd4be','#fb5639','#ac1419','#79172a']);oval(g,x-2,y-w*.85,w*.67,4,.17,'#fffaf1')};crystal(g,44,-77,.58,'#d2e8f5')
},
F04(g){
 const dough=['#c88c52','#fbdcae','#fff7dd','#f4c999','#ab632f'];
 local(g,0,21,-.18,1,()=>{path(g,[['m',-112,28],[-82,1,-74,-72,-1,-74],[67,-74,71,-18,110,13],[88,51,52,63,-26,55],[-70,53,-94,40,-112,28]],linear(g,-4,-72,4,66,['#bc7144','#f5c08f','#fffbe1','#fccf9f','#b57347']),'#b97249',2.7);
 for(let i=-4;i<5;i++){let x=i*18,y=-63+i*i*2.38;local(g,x,y,.21*i,1,()=>{path(g,[['m',-14,-6],[-9,-19,6,-19,14,-6],[6,1,2,26],[-15,7,-14,-6]],linear(g,-13,0,12,2,dough),'#ffe8b6',1.3);arc(g,'#fffde9',2,-11,-10,[0,-18,10,-10])})}
 arc(g,'#ffffffd9',3,-68,23,[-40,36,7,46,59,33]);for(let k=0;k<15;k++)dot(g,-54+7*k,7+12*S(1.5*k),1.3,'#f4cb9b')});
 blossom(g,78,-39,.53,.4);for(let k of [-1,1])arc(g,'#f4bd89bc',3.3,k*39,-45,[k*14,-78,k*52,-87,k*31,-109])
},
F07(g){
 arc(g,'#532e34',7,-109,57,[-43,32,29,-37,115,-62]);arc(g,'#b27364',2,-109,54,[-43,29,29,-40,113,-65]);
 arc(g,'#7f4740',4,-50,23,[-81,-24,-66,-73]);arc(g,'#92513d',3.6,12,-16,[45,22,102,46]);
 const p=['#fff3df','#ffd5cb','#eb848e','#e55872','#a62739'],k=['#577659','#b7c87f','#7e9657'];
 for(let [x,y,a,s] of [[-61,15,-2.74,.67],[-51,8,-1.38,1],[4,-19,-1.86,.74],[45,-39,-1.13,.63],[53,21,.9,.83],[76,24,-.4,.56]])leaf(g,x,y,a,s,k);
 for(let [x,y,s,r] of [[-64,-22,.64,.36],[69,-52,.72,-.33],[-34,45,.82,.12],[8,-9,.94,.43],[56,29,.58,-.72]])blossom(g,x,y,s,r,p,'#f08c85');
 for(let [x,y,r] of [[-73,-70,-.4],[106,-66,.83],[96,50,2.18],[-97,42,1.96]])oval(g,x,y,9,15,r,rad(g,x,y,13,['#fff8e6','#ed9093','#bd3954']))
},
G04(g){
 const br=linear(g,-62,-80,74,89);
 // 左右对称的黄铜门楣，扇形饰面与锁孔四周的雕花同源。
 for(let u of [-1,1])local(g,0,0,0,u,()=>{path(g,[['m',0,-64],[27,-64,45,-40,69,-29],[95,-18,113,-39,115,-2],[118,34,65,37,77,4],[81,-9,100,-9,97,5],[88,3,88,17,98,12],[111,-15,78,-11,67,-2],[43,21,48,48,0,45]],linear(g,-9,-35,97,22),'#7a3e17',2.6);arc(g,'#ffe69f',3,9,-52,[49,-55,61,-9,96,-24]);arc(g,'#773d23',2,12,33,[44,38,46,-26,79,-16]);leaf(g,36,31,.21,.92);leaf(g,34,-39,-.39,.78);
 for(let j=1;j<6;j++)line(g,'#914d24',1.8,14,27,25+j*6,-53+j*8);for(let j=0;j<6;j++)beadAt(g,48+j*11,26+j*2,3.7)},1);
 path(g,[['m',0,-105],[26,-80,40,-65,20,-35],[0,-15,6,13,0,19],[-3,6,-5,-14,-21,-35],[-39,-64,-26,-81,0,-105]],br,'#85461d',2.4);
 line(g,'#fff2c6',3,0,-93,0,-6);beadAt(g,0,12,31);dot(g,0,12,22,rad(g,0,12,23,['#ffc195','#e5432c','#730e15']),'#ffebae',3);chip(g,0,64,1.6,br);beadAt(g,0,85,6.4);gleam(g,-14,-3,14)
},
G05(g){
 const br=linear(g,-51,-58,62,72);
 for(let [x,y,r,s] of [[-89,54,-1.91,.92],[-74,28,-1.04,1],[-29,43,.45,.77],[33,26,.6,.93],[20,-13,-1.24,1],[29,-3,-.44,1],[-33,-49,-2.46,.71]])leaf(g,x,y,r,s);
 arc(g,'#86521f',10,-81,74,[-55,-65,93,84,91,-37],[89,-96,8,-79,35,-38],[50,-20,76,-46,55,-48]);arc(g,br,7,-81,74,[-55,-65,93,84,91,-37],[89,-96,8,-79,35,-38],[50,-20,76,-46,55,-48]);
 arc(g,br,6,-68,36,[-58,-17,-59,-66,3,-94]);beadAt(g,0,-94,7);
 for(let n=0;n<41;n++){let a=n*.71,r=(n*29)%48;dot(g,-13+C(a)*r,14+S(a)*r,1.4+n%3,'#ffda88')};gleam(g,-24,9,26,'#ffe798');gleam(g,69,-42,13);gleam(g,48,58,9)
},
G07(g){
 local(g,6,-3,-.16,1,()=>{const seg=[['m',-98,80],[-98,-95],[106,80],'z',['m',-60,45],[14,45],[-60,-18],'z'];
 local(g,0,6,0,1,()=>path(g,seg,'#89461f','#6d3819',3));path(g,seg,linear(g,-79,-34,29,95),'#fff0b5',2.8);for(let i=1;i<19;i++)line(g,'#612919',1.8,-98+i*10,79,-98+i*10,79-(i%5===0?17:9));for(let j=1;j<16;j++)line(g,'#6c311c',1.9,-98,74-j*10,-98+(j%5===0?15:8),74-j*10);
 path(g,[['m',-64,48],[22,48],[-64,-26],'z'],null,'#9f4d1b',2);line(g,'#fff5cb',2.4,-87,-79,75,61);gleam(g,-91,-71,12)});
 local(g,53,-16,.64,1,()=>{line(g,'#5c3018',14,0,-103,0,51);line(g,'#df8740',11,0,-103,0,50);line(g,'#fff0b8',3,-3,-101,-3,50);path(g,[['m',-7,50],[0,74],[7,50]],'#ffedbe','#7c3e19',1.4);line(g,'#633524',4,0,67,0,75);line(g,'#f1dbb0',13,0,-93,0,-80)})
},
G08(g){
 arc(g,'#834b20',9,14,-25,[-7,-58,1,-76,37,-89]);arc(g,'#efd48e',4,14,-27,[-7,-58,1,-78,37,-90]);
 leaf(g,0,-45,-2.83,1.37);leaf(g,1,-48,-2.18,1);leaf(g,5,-47,-.13,1.22);
 arc(g,'#ffcd6a',4,14,-51,[25,-103,92,-92,80,-60],[74,-44,48,-53,59,-63]);
 for(let [x,y,s] of [[0,80,21],[-20,48,23],[24,49,24],[-47,17,24],[0,11,28],[54,13,24],[-63,-22,21],[-23,-26,24],[23,-29,23],[68,-22,21],[3,-3,23],[-27,20,23],[22,25,24],[0,50,20]]){beadAt(g,x,y,s,['#fff5c1','#ffd05e','#da8838','#87371e','#c78841']);arc(g,'#fff7d199',1.8,x-s*.6,y+s*.56,[x,y+s,x+s*.65,y+s*.48])}gleam(g,-47,-39,16);gleam(g,31,17,11)
},
H04(g){goldCoin(g,-1,0,1.15,-.18);gleam(g,84,42,16,'#feacc8');gleam(g,-80,-63,15,'#fff4ba');dot(g,70,-81,5,'#ffc6e2')},
H06(g){
 const snow=linear(g,0,-89,52,80,frost);
 oval(g,1,64,114,21,0,snow,'#ceecff',3);
 for(let [x,y,r] of [[-78,47,.74],[-55,44,.95],[78,56,.88],[97,62,.62]])local(g,x,y,0,r,()=>{for(let q=0;q<3;q++){let h=-114+q*27,w=22+8*q;path(g,[['m',0,h],[w,h+56],[-w,h+56]],'#30507d','#91abd5',1);path(g,[['m',0,h],[w*.89,h+47],[0,h+37],[-w*.9,h+47]],'#eff7ff')}})
 path(g,[['m',-46,59],[-46,-22],[0,-76],[56,-23],[56,60],'z'],linear(g,-48,0,60,0,['#5c3958','#c96535','#f39248','#63394f']),'#ffc58c',3);
 for(let j=0;j<10;j++)line(g,'#70323b8f',2,-44,-14+j*8,54,-14+j*8);
 path(g,[['m',25,-53],[25,-86],[41,-86],[41,-38]],'#ac5f53','#ffe4b9',3);oval(g,34,-86,15,6,0,'#ffffff');
 path(g,[['m',-65,-20],[1,-92],[74,-20],[63,-9],[1,-69],[-55,-9],'z'],snow,'#ffffff',4);
 for(let [x,y,w,h] of [[1,-32,10,10],[-26,14,9,17],[28,14,10,17],[1,35,9,20]]){g.fillStyle=linear(g,x,y-h,x,y+h,['#fffadb','#ffca61','#ff974a']);g.fillRect(x-w,y-h,2*w,2*h);g.strokeStyle='#803f29';g.lineWidth=2;g.strokeRect(x-w,y-h,2*w,2*h);line(g,'#894721',1.8,x-w,y,x+w,y);line(g,'#894721',1.8,x,y-h,x,y+h)}
 for(let [x,y,r] of [[-39,59,23],[38,60,24],[1,73,31]])oval(g,x,y,r,7,0,'#fffefa');crystal(g,-72,-61,.73,'#d5e9ff');gleam(g,67,-46,12)
},
I06(g){
 local(g,-4,16,-.18,1,()=>{const brass=linear(g,-98,3,103,6,['#6c2835','#c3633e','#ffd481','#97471b','#51192b','#ae4a34']);
 path(g,[['m',-104,-54],[-46,-96,38,-11,105,-58],[108,40],[46,86,-44,4,-103,66],'z'],brass,'#ffca7f',3);
 for(let i=0;i<15;i++){let x=-98+i*13.5,y=-46-9*C(i*.37);g.fillStyle='#fff5ca';g.fillRect(x,y,6,6);g.fillRect(x,y+77,6,6)}
 for(let i=0;i<4;i++){let x=-99+i*52,y=-34-8*C(i*1.31);g.fillStyle=linear(g,x,y,x+45,y+59,['#331c31','#ab4c40','#361930']);g.fillRect(x,y,45,56);g.strokeStyle='#ffc483';g.strokeRect(x,y,45,56)}
 });
 popcorn(g,-55,26,.85,.14);popcorn(g,5,-22,1.63,-.16);popcorn(g,63,-46,.8,.64);popcorn(g,-61,-77,.5,.76);gleam(g,41,-61,12)
}
};

// 连接层和动态共用一套坐标。主角与羊身上不走线。
function cubic(v,t){let b=1-t;return [0,1].map(k=>v[k]*b*b*b+3*v[k+2]*b*b*t+3*v[k+4]*t*t*b+v[k+6]*t*t*t)}
function stroke(g,v,c,w){arc(g,c,w,v[0],v[1],v.slice(2))}
const snow=['#ffffff','#ffffff','#b6d9f9','#89b1cf'];
function cord(g,v){stroke(g,v,'#8c143e',10);stroke(g,v,'#ea5342',7);g.save();g.setLineDash([5,7]);stroke(g,v,'#ffbb86',2.7);g.restore()}
function spirals(g,x,y,r,ang){local(g,x,y,ang,r,()=>{arc(g,'#be5438',6,0,27,[17,8,1,-2,-7,3],[-31,12,-25,-20,0,-23]);arc(g,'#ffd081',3.4,-1,27,[16,8,0,-2,-8,3],[-32,12,-26,-20,-1,-23])})}
function bridge(g,id,pos){
 const d=lefts.has(id)?-1:1,X=d<0?79:974,px=d<0?161:889;
 let [a,b]=pos.pin||pos.claw||[957,530],x=a+48,y=b+114;
 if(id==='D01'){let v=[88,278,83,414,86,559,77,719],u=[77,719,67,826,6,y-52,x,y];cord(g,v);cord(g,u);return}
 if(id==='G07'){
  for(let i=0;i<3;i++){let j=i*9;line(g,linear(g,0,276,0,475,['#ffd19000','#ffe4b088',i===1?'#ffd190aa':'#ffda884d']),i===1?2:1.5,848+j,288,976+j,355,976+j,710)}
  for(let i=0;i<10;i++)line(g,'#fdc64a99',1.4,976,382+i*35,996-i%2*8,374+i*35);
  return
 }
 if(id==='H04'){
  let path=[955,282,1010,397,1024,487,x,y],old=[955,282];
  for(let i=1;i<=193;i++){let how=i/193,pt=cubic(path,how),here=[pt[0]+S(i*T/13)*11,pt[1]+C(i*T/13)*6];line(g,'#8e3555',6,...old,...here);line(g,'#ffc2ec',3.4,...old,...here);old=here}
  goldCoin(g,981,486,.183,.1);goldCoin(g,959,619,.124,-.3);return
 }
 if(id==='G04'){const gl=linear(g,976,278,976,940,['#fbe6a700','#fff7b4','#ffd493','#ffcd7451']);line(g,gl,3.4,944,280,976,314,976,y);line(g,gl,1.5,958,280,989,312,989,y-33);for(let q=0;q<6;q++)chip(g,976,327+q*79,.46+q%2*.23,gl);return}
 if(id==='G05'){for(let n=0;n<55;n++){let f=n/55,v=C(n*8.27)*21,xx=76+18*C(6*f)+v,yy=276+488*f+10*S(n);dot(g,xx,yy,1.4+(n*7)%4,n%2?'#fee3a988':'#f4b038cb');if(n%12===6)gleam(g,xx,yy,8)}return}
 if(id==='B07'){let v=[969,286,1008,422,948,544,986,727],v2=[986,727,1017,815,1007,1048,990,1073];
 for(let u of [v,v2]){stroke(g,u,linear(g,0,279,0,1073,['#f7be6700','#ffd987','#fff9c2','#ffd28b','#ffbb4c00']),3.1)}
 for(let i=0;i<7;i++){let [u,w]=cubic(i<4?v:v2,((i%4)+.35)/4);if(i%2)beadAt(g,u,w,6.2);else spirals(g,u,w,.47,.4*i)}
 return}
 if(id==='B08'){const v=[953,282,1003,439,945,733,996,1158];for(let j=0;j<15;j++){let [u,w]=cubic(v,.03+.067*j);if(j%3===0)blossom(g,u,w,j%2?.25:.33,j*.28);else chip(g,u+S(j)*11,w,j%2?.52:.76,'#ef9545')}return}
 if(id==='E07'||id==='D03'||id==='F04'){
  const len=id==='E07'?Math.max(750,y):id==='D03'?712:734;
  for(let j=0;j<4;j++){
   let xx=X+(j-1.5)*7,k=d*(26-11*j),L=len-288;
   let v=[xx,287,xx+k*1.9,288+L*.17,xx-k*1.8,288+L*.35,xx,288+L*.52],v2=[xx,288+L*.52,xx+k*1.5,288+L*.65,id==='E07'?x-k:xx-k*1.6,len-94,id==='E07'?x:xx,len];
   for(let z of [v,v2]){let fog=linear(g,0,284,0,len,id==='E07'?['#fafaff00','#d4adff77','#ead5fe8c','#efe5ff39','#fff8ed00']:['#ffe7d000','#fff7cf5f','#fff6dc35','#fff8f891','#feebda00']);stroke(g,z,fog,j===2?4.8:1.75)}
  }
  for(let j=0;j<13;j++){let x0=X+S(j*1.7)*18,y0=317+j*(len-338)/13;if(id==='E07'&&j%3===1)beadAt(g,x0,y0,5.5,['#fff','#dfcdff','#bc8beb','#7762a8']);else dot(g,x0,y0,1.8+(j*7)%3,'#fff8d598')}return
 }
 const bot=({B02:600,D04:902,E06:429,F02:639,F07:533,G08:721,H06:703,I06:876})[id]||672;
 const v=[X-7*d,298,X+49*d,375,X-46*d,bot-86,X+11*d,bot],n=Math.floor((bot-270)/43)+2;
 for(let j=0;j<n;j++){let [u,w]=cubic(v,(.24+j)/n),s=.57+.22*C(j*2);u+=S(7.1*j)*13;
 if(id==='B02'){if(j%3===0)spirals(g,u,w,s,-.36);else fleck(g,u-5,w,10*s,.83*j,j%2?'#ffca61':'#6899d4')}
 else if(id==='F02'){oval(g,u-4,w,2.8,6,.3,'#fae3bc9c');oval(g,u+4,w+1,2.8,6,-.11,'#fae3bca8')}
 else if(id==='F07'){oval(g,u,w,6,12,j*.85,rad(g,u,w,10,['#fff3de','#fea999','#bb4558']))}
 else if(id==='E06'){gleam(g,u,w,15*s,'#ffda77');beadAt(g,u-13,w+9,2.9)}
 else if(id==='G08'){dot(g,u,w,11*s,'#ffd4992a','#ffdda4ba',1.4);dot(g,u-2,w-3,1.9,'#fff7d8')}
 else if(id==='I06'){if(j%3===0)popcorn(g,u,w,s*.67,j*1.8);else dot(g,u,w,2.2+j%4,'#ffe6a9')}
 else if(j%3===0)crystal(g,u,w,s,'#d2eaff');else beadAt(g,u,w,6*s,snow)
 }
}
function paintStatic(pack,id){
 const {body,b,h,p,orig,o,pos={}}=pack,v=o&&o.v,small=!v||!v[2]||v[2].style==='match',big=!v||!v[3]||v[3].style==='match';
 const hctx=h.getContext('2d'),g=p.getContext('2d');
 if(id==='D05'){
   if(small){let px=hctx.getImageData(0,0,480,96);hctx.clearRect(0,0,480,96);hctx.putImageData(px,-117,0)}return
 }
 const x=lefts.has(id)?162:888,r={B02:-.09,B07:-.26,B08:.07,D01:-.1,D04:.1,E06:.14,E07:-.08,F02:.08,F07:.04,G05:.13,G08:.1,H04:.05,H06:.01}[id]||0;
 if(big){
  if(!['D01','H04','G07'].includes(id)&&orig&&v&&typeof fitScene12==='function'&&typeof chatLayer==='function'){
   const fg=body.getContext('2d');fg.save();fg.drawImage(orig,0,0,957,1278);fitScene12(fg,v[0].story);fg.restore();const bubble=chatLayer(body,v[1]);b.getContext('2d').drawImage(bubble,0,0);bubble.width=0
  }
  g.save();g.clearRect(0,0,1053,id==='H04'?788:1490);
  bridge(g,id,pos);
  local(g,x,139,r,1,()=>art[id](g));
  if(id==='D01')cord(g,[99,193,68,197,94,245,88,278]);
  if(id==='B07'){for(let j=0;j<4;j++)beadAt(g,935+j*9,201+j*22,4.8-j*.4)}
  if(id==='G04'){for(let j=0;j<3;j++)beadAt(g,964-7*j,218+j*25,6-j)}
  if(id==='G05'){for(let j=0;j<7;j++)dot(g,78+18*S(j*2),219+8*j,1+j%3,'#ffda8c')}
  if(id==='E07'){for(let j=0;j<3;j++)beadAt(g,117-16*j,212+25*j,6-j,['#fff','#f2ebff','#b188ef','#6b5699'])}
  if(id==='E06'||id==='D04'||id==='H06'){for(let j=0;j<3;j++)gleam(g,950+j*9,219+j*22,7.7-j,id==='E06'?'#ffe699':'#a9c7f6')}
  if(id==='I06')popcorn(g,972,257,.29,.86);
  if(id==='H04')arc(g,'#ffa5ce',6,927,211,[951,218,975,239,955,282]);
  for(const z of [[126,322,801,396],[144,1326,765,324],[359,1206,335,331]])g.clearRect(...z);
  g.restore()
 }
 if(small){
  hctx.save();hctx.clearRect(0,0,480,96);const miniX=id==='B08'?285:id==='H04'?258:id==='B07'?320:361,sz=({D01:.335,D03:.36,F04:.35,F07:.371,G07:.34,B02:.365,B07:.41})[id]||.369;
  local(hctx,miniX,48,r,sz,()=>art[id](hctx));
  if(id==='H06'||id==='D04')crystal(hctx,miniX-59,62,.44,'#9ebde3');
  if(id==='G08'||id==='G05'||id==='G04')beadAt(hctx,miniX-55,72,4.6);
  if(id==='B02')fleck(hctx,miniX-51,54,5,.46,'#ffb75b');
  if(id==='I06')popcorn(hctx,miniX-62,66,.23,.27);
  hctx.clearRect(0,96,480,216);hctx.restore()
 }
}
for(let id of fixed)R[id]={apply(pack){paintStatic(pack,id)}};
})();

;
/* 小景补画。固定主稿和取景，保留手工导入的自选图。 */
(function(){
'use strict';
const R=window.WXCorrections||(window.WXCorrections={}),tau=Math.PI*2;
const gold='#efbd63',cream='#fff2c8',pale='#ffedba',umber='#854323',jade='#3d9889';
const rnd=i=>{const x=Math.sin(i*155.771+38.1)*4381;return x-Math.floor(x)};
function at(g,x,y,angle,s,f,sy=s){
 g.save();g.translate(x,y);if(angle)g.rotate(angle);g.scale(s,sy);f();g.restore()
}
function gradient(g,x,y,w,h,...c){
 const d=g.createLinearGradient(x,y,w,h);
 c.forEach((a,i)=>d.addColorStop(i/(c.length-1),a));return d
}
function point(g,x,y,r,color,ry=r,a=0){
 g.fillStyle=color;g.beginPath();g.ellipse(x,y,r,ry,a,0,tau);g.fill()
}
function art(g,d,fill,ink,w=1){
 const a=d.match(/[MLQCZ]|-?(?:\d+(?:\.\d*)?|\.\d+)/g);let i=0;const n=()=>+a[i++];
 g.beginPath();
 while(i<a.length)switch(a[i++]){
  case'M':g.moveTo(n(),n());break;
  case'L':g.lineTo(n(),n());break;
  case'Q':g.quadraticCurveTo(n(),n(),n(),n());break;
  case'C':g.bezierCurveTo(n(),n(),n(),n(),n(),n());break;
  case'Z':g.closePath();break;
  default:throw Error('JR 画笔路径有误 '+d)
 }
 if(fill){g.fillStyle=fill;g.fill()}if(ink){g.strokeStyle=ink;g.lineWidth=w;g.stroke()}
}
const line=(g,d,c,w=1)=>art(g,d,null,c,w);
function glint(g,x,y,r,c=cream){
 at(g,x,y,.23,r/12,()=>art(g,'M0 -12 Q1 -2 8 0 Q1 2 0 12 Q-1 2 -8 0 Q-1 -2 0 -12Z',c));
 if(r>13)point(g,x,y,r*.9,'#ffffd82e')
}
function fleck(g,x,y,w,h,n,col){
 for(let i=0;i<n;i++){
  const a=rnd(i+12)*tau,r=Math.sqrt(rnd(i)*1.14),s=1+rnd(i+70)*2.4;
  point(g,x+w*Math.cos(a)*r,y+h*Math.sin(a)*r,s,col[i%col.length],s*(.45+rnd(i+56)*.75),a)
 }
}
function gem(g,x,y,r,c1,c2,c3){
 let d=g.createRadialGradient(x-r*.34,y-r*.5,.5,x,y,r);d.addColorStop(0,cream);d.addColorStop(.32,c1);d.addColorStop(.8,c2);d.addColorStop(1,c3);
 point(g,x,y,r,d);point(g,x-r*.35,y-r*.42,.15*r,'#fffdf4')
}
function curve(g,d,col,w,edge=umber){
 line(g,d,edge,w+2);line(g,d,col,w)
}
function leaf(g,x,y,a,z,l='green'){
 at(g,x,y,a,z,()=>{
 const c=l==='gold'?['#845122','#fad67a','#fff3b5','#a25d32']:l==='blue'?['#254743','#3d9b83','#8ab99a','#49745d']:['#577343','#91ad5b','#cbd381','#697931'];
 art(g,'M-3 0 Q24 -24 96 -3 Q42 26 -3 0Z',gradient(g,0,-12,4,14,...c),'#515c3578',1.1);
 line(g,'M-4 0 Q38 -4 86 -3',l==='gold'?cream:'#ecdfaa',1.85);
 for(let i=1;i<7;i++){const t=i*10;line(g,'M'+t+' -1 L'+(t+10)+' -9',l==='gold'?'#ffecaf8a':'#dbd6a866',1)}
 })
}
function petal(g,x,y,a,z,c1='#e76c68',c2='#fff6d7',stroke='#c9715d'){
 at(g,x,y,a,z,()=>{
 art(g,'M0 0 C-19 -20 -22 -44 -6 -48 Q0 -46 4 -50 C24 -49 23 -18 0 0Z',gradient(g,-5,2,5,-49,c1,c2),stroke,1.1);
 line(g,'M-1 -2 Q-6 -20 -4 -34 M2 -9 Q10 -22 10 -36','#fffae88a',1.6)
 })
}
function bloom(g,x,y,z,cols=['#bd5840','#ffcc88','#f4a25d','#ffebc0']){
 at(g,x,y,.21,z,()=>{
 for(let i=0;i<8;i++)petal(g,0,0,i*tau/8,1.05,cols[0],cols[1],'#a96028');
 for(let i=0;i<8;i++)petal(g,0,0,(i+.5)*tau/8,.72,cols[2],cols[3],'#c57739');
 for(let i=0;i<12;i++)point(g,15*Math.sin(i*tau/12),15*Math.cos(i*tau/12),3,'#e3aa3e');
 gem(g,0,0,11,'#f7cb58','#bf7629','#853721')
 })
}
function rain(g,x,y,z,c='#9dd6d2'){
 at(g,x,y,0,z,()=>{
 art(g,'M0 -19 C4 -10 14 -3 11 6 C8 17 -10 16 -11 5 Q-12 -2 0 -19Z',gradient(g,-5,-14,7,14,'#ffffffc9',c,'#368eac',cream),'#e1fffa',1.5);
 point(g,-4,0,2.4,'#fff',4,.42)
 })
}
function feather(g,x,y,a,z,palette){
 const [base,mid,tip,vein]=palette;
 at(g,x,y,a,z,()=>{
  const grad=gradient(g,-23,-15,28,-165,base,mid,tip);
  const plume='M0 -5 C-28 -24 -35 -45 -31 -65 L-18 -53 L-30 -74 Q-30 -123 48 -178 Q47 -151 42 -137 L29 -123 L41 -129 Q42 -105 27 -80 L12 -69 L24 -72 C18 -50 17 -26 0 -5Z';
  art(g,plume,grad,vein,1.3);
  g.save();g.clip();
  for(let i=0;i<26;i++){
   const u=i/27,y=-15-u*147,x=-28*u+68*u*u;
   for(let d of [-1,1]){
    g.globalAlpha=.18+.34*rnd(i+d+13);line(g,'M'+x+' '+y+' Q'+(x+d*(21-8*u))+' '+(y-14)+' '+(x+d*54)+' '+(y-55),i%3===0?vein:cream,1.08+rnd(i))
   }
  }g.restore();
  line(g,'M1 19 C-6 -43 -14 -90 45 -171',base,3);
  line(g,'M1 17 C-4 -43 -12 -91 45 -171',vein,1.4)
 })
}
const top={},foot={},minor={},raw={};
function overlay(g,draw,px=false){
 g.save();g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';
 g.lineCap='round';g.lineJoin='round';g.imageSmoothingEnabled=!px;draw(g);g.restore()
}
function upperMini(g,id,x=352,y=53,scale=.38,a=0){
 g.clearRect(0,0,480,96);
 at(g,x,y,a,scale,()=>top[id](g,true))
}


// 新柳垂雨、白墙飞檐
top.J02=(g,small)=>{
 const twig='M117 -82 Q45 -27 -16 -49 Q-62 -76 -131 -9 M45 -36 C-3 -16 11 36 -84 69 M75 -52 Q61 -3 74 52 M-15 -49 Q-65 -42 -65 17';
 line(g,twig,'#455747',4.3);line(g,twig,'#d2b57f',1.4);
 for(const [x,y,a,s] of [[76,-51,.16,.61],[79,-54,-1.4,.41],[74,-49,1.14,.68],[51,-37,-1.42,.62],[42,-37,1.7,.8],[35,-31,2.4,.76],[13,-45,-2.24,.64],[5,-47,2.53,.62],[-32,-52,-2.31,.6],[-55,-51,2.44,.78],[-86,-39,2.12,.82],[-105,-24,2.47,.67],[-60,-10,2.14,.66],[-69,7,1.32,.85],[67,7,1.15,.92],[69,32,1.91,.76],[-18,25,2.42,.91],[-41,46,1.92,.69],[-77,67,2.05,.53]]) leaf(g,x,y,a,s,y>0?'green':'blue');
 rain(g,76,72,.82);rain(g,-110,70,.57);if(!small)rain(g,-101,109,.42);
 fleck(g,-61,8,65,70,12,['#edf7eded','#ecccae88','#f6e6b19a'])
};
minor.J02=g=>upperMini(g,'J02',325,51,.412,-.08);
top.J04=(g,small)=>{
 // 建筑的飞檐从右侧收进画中，檐角挂风铃。
 art(g,'M-134 -76 Q-87 -30 16 -59 L112 -94 L141 -52 L143 -3 Q18 34 -83 -20 Z',gradient(g,0,-84,5,8,'#697b98','#263445','#454e60'),'#283b4b',2.4);
 art(g,'M-85 -25 Q-23 5 138 -37 L134 -6 Q32 41 -62 -5 Z',gradient(g,-3,-17,4,19,'#754035','#bc7953','#4e2922'),'#5f3b2c',2);
 for(let i=0;i<12;i++){
  const x=-88+19*i,Y=-49+16*Math.sin((i+1)*.32)-i*.48;
  at(g,x,Y,-.16,.96,()=>{
   line(g,'M-12 -4 Q3 7 2 23','#abc1c9',2);point(g,1,20,9,'#34465a',5);point(g,2,20,6,'#94a7ab',2.4)
  })
 }
 line(g,'M-132 -75 Q-84 -10 119 -81','#d6e5de',3.7);
 line(g,'M-58 -9 Q-6 20 135 -20','#ffd296',2.4);
 line(g,'M-55 -10 L-55 25','#b85b38',4);
 gem(g,-55,4,6,'#ec9451','#b23520','#72291f');
 at(g,-54,41,.1,.88,()=>{
  art(g,'M-17 -17 Q0 -43 17 -17 Q17 12 29 15 Q0 25 -29 15 Q-18 11 -17 -17Z',gradient(g,-28,5,29,0,'#754636','#dba967','#ffda8a','#97522d','#f0c582'),'#6e3024',2);
  point(g,0,16,28,'#562e22',5);gem(g,0,18,6,'#dfaa54','#7c4522','#e8b169');
  line(g,'M-20 5 Q0 12 20 5 M-15 -11 Q0 -5 15 -11',cream,2);
  line(g,'M0 19 Q1 43 -24 53','#a23524',4);
  art(g,'M-21 47 Q-38 59 -62 57 Q-45 71 -36 67 L-22 52Z','#c6462a','#a63a27',1)
 });
 rain(g,96,34,.59);rain(g,63,56,.58);if(!small)rain(g,81,106,.53)
};
minor.J04=g=>upperMini(g,'J04',374,47,.404,-.08);
// 桥头保留木桩与原绳，脚下补青崖及桥面。小图取同一桥段。
raw.K07=(g,s)=>{
 art(g,'M754 208 L783 197 L817 185 L900 196 L947 183 L983 187 L1002 211 L1040 215 L1015 231 L987 255 L971 248 L950 269 L920 246 L895 258 L862 235 L854 246 L823 234 L785 243Z',gradient(g,795,176,821,260,'#467369','#31897a','#214352','#648476'),'#e3bd7f',2);
 for(let i=0;i<17;i++){
  const x=778+i*13;
  at(g,x,216+4*Math.sin(i),0,.45+rnd(i)*.48,()=>{
   line(g,'M-11 -10 L12 1 L-5 19 L-2 26 M8 8 L14 29',i%2?'#aec5acaa':'#dda963ab',1.65)
  })
 }
 line(g,'M732 236 Q778 223 852 241 Q804 252 760 249 Q831 244 886 261 M951 248 Q981 225 1037 237 M971 249 Q1000 239 1031 245','#f3dab7',2);
 art(g,'M766 218 L773 195 L984 194 L1005 220 Q927 239 766 218Z','#785036','#502827',2);
 line(g,'M766 216 Q897 242 1003 219 M769 210 L1001 212','#efc075',2.5);
 for(let x=777;x<992;x+=14)line(g,'M'+x+' 196 L'+(x+6)+' 212','#dca566',1.8);
 // 重新露出桩端和绳索，以免被岩壁挡住。
 g.drawImage(s,748,0,286,199,748,0,286,199);
 line(g,'M918 200 Q927 219 946 282','#a77432',4.7);
 line(g,'M918 200 Q927 219 946 282','#ffe4a0',1.9);
 for(let j=0;j<6;j++){point(g,791+j*3,219+j*1.8,6,j%2?'#b3c394':'#759366',2.6,.22);point(g,977+j*5,214-rnd(j)*4,4,'#a49565',2.6)}
};
minor.K07=(g,p)=>{g.clearRect(0,0,480,96);g.drawImage(p,729,31,315,249,285,4,111,88);leaf(g,279,70,2.88,.28,'gold');leaf(g,420,33,.2,.21,'gold')};
// 原挂件花串保留，蜂翼重新用透明软描绘制，清除旧纸色。
function bee(g,x,y,z){
 at(g,x,y,.49,z,()=>{
  let c=gradient(g,-11,0,19,-32,'#b9cce6af','#f2f8f8d8','#ffffffed');
  art(g,'M-3 -3 C4 -39 31 -36 23 -22 Q18 -11 -3 -3Z M-3 -4 C-25 -32 -5 -40 2 -25 Q3 -20 -3 -4Z',c,'#fff9ea',1.15);
  line(g,'M0 -6 L20 -25 M-3 -7 L-6 -27','#a0a5c981',.9);
  point(g,4,2,14,'#74432c',9);point(g,6,2,12,'#eda536',7);
  line(g,'M2 -6 Q-1 2 2 10 M10 -6 Q6 2 10 9','#562f26',3.5);point(g,-11,-1,7,'#493125',6);point(g,-13,-4,1.6,'#fff');
  line(g,'M-14 -5 Q-19 -15 -24 -9 M-16 -5 L-26 -6 M-3 8 L-7 11 M4 8 L2 13','#502f24',1.2)
 })
}
raw.L08=g=>{
 const a=g.getImageData(60,28,224,236),d=a.data;
 for(let y=0;y<236;y++)for(let x=0;x<224;x++){
  const i=(y*224+x)*4,X=x+60,Y=y+28;
  if(X>=197&&Y>=94&&Y<177){d[i+3]=0;continue}
  const alpha=d[i+3];if(alpha<152)d[i+3]=alpha*Math.pow(alpha/152,2)
 }
 g.putImageData(a,60,28);bee(g,233,136,1.11)
};
minor.L08=g=>{
 // 花串中独立的小蜜蜂弱化杂色，保留原来的花穗。
 const a=g.getImageData(0,0,480,96),d=a.data;
 for(let i=3;i<d.length;i+=4)if(d[i]<130)d[i]*=d[i]/130;
 g.putImageData(a,0,0)
};

// 泼彩只留绸、声波、翎毛。实物完整地放在主图。
top.M02=g=>{
 const d=gradient(g,-105,-79,121,57,'#76172b','#ef3a23','#ff8154','#af111d','#ff6542','#aa1920');
 for(let i=0;i<3;i++)at(g,66,9,-.04,1-.2*i,()=>line(g,'M-44 -55 C86 -35 108 70 20 92',i%2?'#fff1a2':'#eda649',4.8-i*.9));
 art(g,'M-76 46 C-97 -12 -79 -74 -19 -65 C14 -60 43 -39 74 -48 L125 -89 L114 -44 L150 -38 Q94 11 57 14 L-5 -7 C-44 -10 -58 19 -35 38Z',d,'#9f2a1f',1.8);
 line(g,'M-65 6 Q-55 -59 -18 -51 C26 -44 65 -4 116 -67 M55 4 Q91 0 129 -32','#ffd26b',3.4);
 art(g,'M-77 46 C-120 -25 -56 -96 8 -49 Q-69 -71 -33 26 Q-12 55 31 50 C51 48 72 16 84 8 L59 63 L85 67 Q-35 120 -77 46Z',gradient(g,-100,2,27,55,'#8c1024','#e22124','#ff8254','#ff3f27','#aa0e21'),'#a32123',2);
 line(g,'M5 -48 C-55 -59 -114 -12 -66 45 Q-23 105 61 65 M-58 31 C-41 54 -20 64 9 63','#f8c76a',3.3);
 for(let i=0;i<9;i++){const x=-62+i*12,y=52+22*Math.sin(i*.35);gem(g,x,y,3.3,'#fcdb67','#cf7b27','#882321')}
 fleck(g,-98,-8,51,66,42,['#ffc240','#fff4ae','#ff8b48','#f9df79']);
 for(let i=0;i<4;i++)line(g,'M-51 -47 Q-103 -27 -134 30',i%2?'#ffc351ac':'#ffe89a58',1.3+i*.41)
};
// 小气泡没拍进鼓面，保留原来的局部小鼓。
const tealPen=['#154467','#297d98','#99e7df','#c9ffff'],redPen=['#91132a','#e72b27','#ff8652','#ffd8a2'],ochrePen=['#b05517','#f9ae30','#ffdd79','#fff3cc'];
top.M07=g=>{
 feather(g,27,76,-.7,.96,redPen);
 feather(g,54,74,.53,.92,tealPen);
 feather(g,-46,50,-1.46,.47,ochrePen);
 line(g,'M-118 92 Q-62 116 13 107 M20 105 Q100 80 127 6',cream,1.9);
 fleck(g,-50,59,76,47,22,[cream,gold,'#ff925f'])
};
minor.M07=g=>upperMini(g,'M07',361,44,.397,-.12);
function mailInk(g){
 at(g,5,-3,-.29,1,()=>{
 art(g,'M-100 -59 L84 -60 L91 59 L-96 64Z',gradient(g,-94,-65,58,71,'#ffecbf','#eed6ad','#fff3dc','#dca67b'),'#b55c51',2.8);
 art(g,'M-96 63 L-11 -12 Q0 -22 12 -13 L91 59Z',gradient(g,15,-17,14,68,'#cea58a','#f7d4b0','#fff3d9'),'#ce8a65',2);
 art(g,'M-99 -59 L84 -60 L4 11 Q-6 16 -11 11Z',gradient(g,0,-59,4,14,'#fff8e5','#fff1c9','#eab38c'),'#c57a63',2.4);
 line(g,'M-93 -56 L-11 6 Q-6 11 0 7 L80 -57','#fffdf4',3.1);
 for(let i=0;i<8;i++){const x=-89+22*i;line(g,'M'+x+' 55 L'+(x+10)+' 49',i%2?'#8194b8':'#c24845',3.9)}
 const wax=gradient(g,-18,-16,16,19,'#ff826a','#ee3e39','#99203a');
 art(g,'M-22 -2 Q-24 -19 -6 -20 Q6 -26 14 -12 Q23 -5 14 9 Q7 22 -12 18 Q-27 16 -22 -2Z',wax,'#9b2931',2);
 point(g,-4,-2,14,'#a52936');art(g,'M-4 7 Q-18 -3 -12 -9 Q-7 -14 -4 -8 Q1 -14 5 -9 Q10 -3 -4 7Z','#ffbe8d');
 fleck(g,-48,19,36,15,10,['#bb765752','#cf7e576f'])
 })
}
top.N01=(g,small)=>{
 line(g,'M-164 -57 C-222 1 -134 80 -58 72 M34 73 Q88 75 106 25','#f7bea5',2.1);
 g.setLineDash([9,9]);line(g,'M-155 -64 C-212 -3 -126 77 -55 65 M47 70 Q93 63 115 -7','#fff6d9',3.4);g.setLineDash([]);
 mailInk(g);glint(g,90,-72,13);glint(g,-116,30,11)
};
minor.N01=g=>{upperMini(g,'N01',268,48,.42,-.08);g.clearRect(0,312,480,72);g.setLineDash([6,6]);line(g,'M176 352 Q211 376 229 342 C236 319 254 324 266 340 C280 304 318 334 263 360 Q310 365 357 342','#be675f',2.1);g.setLineDash([]);glint(g,364,338,9,'#e09672')};
foot.N01=g=>{
 g.setLineDash([8,10]);line(g,'M39 1616 Q92 1707 190 1668 C233 1649 256 1683 202 1708 Q153 1657 202 1659 C245 1659 283 1747 356 1686','#d4776c',3.6);g.setLineDash([]);
 for(let i=0;i<5;i++)glint(g,738+51*i,1713-2.3*i*i,6+i,'#fff0c1')
};
top.N02=g=>{
 for(let j=0;j<3;j++)at(g,85,103,-.11-j*.34,1-j*.11,()=>{
  art(g,'M0 6 Q-49 -160 -211 -161 Q-239 -162 -228 -184 Q-184 -227 -105 -172 Q-20 -119 -4 -53Z',gradient(g,-212,-192,12,-17,'#c6fbffed','#68c9f0d7','#f6feffb0','#74c5eca8'),'#6aaecd',1.8);
  line(g,'M-4 -3 Q-39 -166 -203 -185 M-108 -153 Q-182 -202 -213 -176','#fbfcfa',3)
 });
 for(const [x,y,z]of[[-156,-35,.9],[-133,83,.83],[-97,-83,1.4],[-107,3,1.1],[43,-63,.91],[83,22,.74],[10,-6,.7],[72,-23,.42]])rain(g,x,y,z);
 fleck(g,-33,-2,140,98,33,['#d3f4ff','#fff', '#99dff6d0'])
};
top.N04=g=>{
 feather(g,-54,82,.61,1.24,['#bf9a94','#f4eee6','#fffdfa','#c39278']);
 line(g,'M-62 97 C-76 55 -143 70 -129 32 Q-122 12 -100 12','#edc590',2.4);
 fleck(g,27,36,72,47,17,['#ffdf9b','#fff2ca','#fffefa']);glint(g,81,9,9)
};
minor.N04=g=>upperMini(g,'N04',270,47,.47,-.21);
top.O01=g=>{
 const silk='M-108 66 C-181 3 -63 -104 11 -32 C56 12 88 -5 132 -42 Q84 40 17 5 C-56 -24 -146 -13 -108 66Z';
 art(g,silk,gradient(g,-137,-32,123,27,'#183f53','#489d95','#99cbbb','#308274','#b4763a'),'#e5b266',3);
 line(g,'M-107 54 Q-82 133 3 63 Q74 17 129 67 Q77 34 15 89 Q-70 140 -107 54','#ba572e',9);
 line(g,'M-107 54 Q-82 133 3 63 Q74 17 129 67 Q77 34 15 89 Q-70 140 -107 54','#efba74',2);
 bloom(g,-31,-4,1.36);bloom(g,74,56,.48,['#386f68','#84c8bc','#fcbf78','#ee9764']);
 petal(g,65,-38,1,.61);petal(g,111,22,.46,.45);glint(g,-108,-57,11)
};
top.O02=g=>{
 const knot=gradient(g,-72,92,66,-95,'#a23a29','#e99b43','#fff09b','#cd8b44');
 const d='M-58 113 Q-112 54 -74 -45 Q-56 -69 -76 -94 M-84 32 Q-58 -31 -4 -60 Q12 -69 14 -91 M-80 8 Q-119 -28 -111 -59 M-76 77 Q-15 58 -1 6 M-65 104 Q39 73 67 -35 M-9 81 Q79 50 127 77 M33 36 Q73 -3 104 18 M44 18 Q33 -19 50 -63';
 curve(g,d,knot,10,'#894626');line(g,d,'#ffeba9',2.7);
 for(const [x,y,a,s]of[[-103,-23,-2.3,.49],[-70,-19,-1.22,.39],[-8,-47,-.07,.43],[111,72,.06,.47],[71,7,-.48,.52],[1,11,-1.9,.54]])leaf(g,x,y,a,s,'blue');
 bloom(g,48,-49,.89);bloom(g,-73,-76,.46,['#286463','#56a598','#d47a42','#ffca89']);
 ['#bf4c41','#55948a','#fcad56','#4f91af','#a5bd71','#feceb0','#a65b48','#549d8d','#f8c35f'].forEach((c,i)=>gem(g,33+11*i,110-Math.sin(i*.37)*18,4.7+1.85*Math.sin(i*.4),c,c,'#bc8140'));
 glint(g,93,-56,11)
};
minor.O02=g=>upperMini(g,'O02',248,44,.353,.16);


top.P04=g=>{
 let tm=gradient(g,-66,0,56,77,'#b62037','#f45125','#9e183a','#f69349');
 const d='M-8 53 C-99 97 -119 -7 -46 28 C-7 50 -48 86 -77 87 M2 46 C91 72 72 9 39 27 Q6 48 11 72 Q11 97 61 100';
 curve(g,d,tm,12,'#8a3228');line(g,d,cream,1.15);
 const cloud='M-18 38 Q-102 12 -85 -22 Q-76 -51 -53 -39 Q-34 -102 11 -86 Q39 -89 52 -44 Q91 -61 96 -25 Q104 6 21 36 L-18 38Z';
 art(g,cloud,gradient(g,-63,-65,64,27,'#c4e0ce','#fffced','#d2e5d9','#ffffff','#d2c7aa'),'#9c5c26',5);
 line(g,cloud,cream,2.3);
 curve(g,'M-56 -13 C-50 -42 -23 -18 -37 -5 C-52 7 -21 22 -6 6 Q7 -6 1 -25 Q-9 -69 -24 -43 M43 -20 Q71 -37 74 -16 C75 1 47 10 43 -7 C36 -25 15 -26 9 -3',gold,3.2,'#b2762d');
 bloom(g,4,-46,.34,['#bb7732','#ffdb85','#ffe899','#fff0ba']);
 gem(g,-3,34,14,'#fbae76','#bc2734','#76243b');
 for(let j=0;j<4;j++)gem(g,-9-5*j,53+j*15,8.7,j%2?'#f4c467':'#eef6de',j%2?'#c78636':'#cfdccb','#bf9151');
 line(g,'M-9 51 Q-22 81 -20 120','#ab3940',4)
};
minor.P04=g=>upperMini(g,'P04',353,41,.43,.25);
top.P08=g=>{
 const colors=['#76baca','#9d82bb','#a8ddcd','#ffe1b3','#aec5ed','#ca98a6','#83b6bc','#ffe3b1'];
 // 双瓣贝母扇尾，窄根通向屏风右上方的金线。
 for(let j=0;j<2;j++){
  at(g,59,107,j?.38:-.5,j?.95:1.21,()=>{
   const shape='M0 0 C-10 -71 -43 -92 -91 -118 Q-1 -138 18 -172 Q42 -74 0 0Z';
   art(g,shape,gradient(g,-50,-120,41,-32,'#82bbd1','#f2d6ba','#fff4d9','#84c9d0','#c1bfd5'),'#b78a4c',3);
   g.save();g.clip();
   for(let i=0;i<178;i++)at(g,-97+143*rnd(i+1),-165+162*rnd(i+35),rnd(i)*2,.45+rnd(i+140),()=>{
    art(g,'M-10 -4 L-1 -8 L10 1 L-2 8 L-10 5Z',colors[i%colors.length],'#fff8da',.65)
   });
   for(let k=0;k<7;k++)line(g,'M0 -1 Q'+(6+k*7)+' -91 '+(-95+22*k)+' -161',k%2?cream:'#bd8635',1.6);
   g.restore();line(g,shape,cream,1.56)
  })
 }
 curve(g,'M60 109 Q31 58 -44 37 C-137 11 -144 -36 -88 -32 C-64 -28 -74 -2 -92 -7',gold,2.9);
 gem(g,-91,-15,8,'#caf5f4','#83b5bb','#94683a');
 fleck(g,-65,29,78,53,21,['#fff2c9','#ba9751','#8fcab9'])
};
// 像素灯市沿用原像素网格，整格描边。
function bit(g,x,y,n,c,w=1,h=1){g.fillStyle=c;g.fillRect(Math.round(x/n)*n,Math.round(y/n)*n,n*w,n*h)}
function gridline(g,points,n,c,k=1){
 for(let j=2;j<points.length;j+=2){
  const ax=points[j-2],ay=points[j-1],dx=points[j]-ax,dy=points[j+1]-ay,m=Math.ceil(Math.max(Math.abs(dx),Math.abs(dy))/n);
  for(let q=0;q<=m;q++)bit(g,ax+q*dx/m,ay+q*dy/m,n,c,k,k)
 }
}
function pixelFlower(g,x,y,s=5,colors=['#782257','#e35881','#ffa9b3','#ffe2a8','#ff844c']){
 const map=['   aa aa   ','  abcbccba ','  abcdccba ','aabbbccbaaa','abcbbebbcba','acbedddbcba','abbbdedbcba',' aabcbbbaa ','  abcabca  ','  aba aba  ','   a   a   '];
 map.forEach((l,j)=>[...l].forEach((c,i)=>{if(c!==' ')bit(g,x+s*(i-5),y+s*(j-5),s,colors[c.charCodeAt(0)-97])}))
}
function pstar(g,x,y,s,col){bit(g,x-s,y,s,col,3,1);bit(g,x,y-s,s,col,1,3);bit(g,x,y,s,'#fff7da')}
function sakura(g,x,y,s=5){
 const q=[x+114*s/5,y-77*s/5,x+62*s/5,y-53*s/5,x+36*s/5,y-18*s/5,x-12*s/5,y-12*s/5,x-83*s/5,y+6*s/5,x-131*s/5,y+44*s/5];
 gridline(g,q,s,'#4c255b',3);gridline(g,q,s,'#d2776a',1);
 gridline(g,[x,y-13*s/5,x-29*s/5,y-47*s/5,x-58*s/5,y-60*s/5],s,'#7b395b',2);
 gridline(g,[x+39*s/5,y-22*s/5,x+56*s/5,y+34*s/5,x+83*s/5,y+42*s/5],s,'#ad4e63',2);
 for(const [X,Y,a] of [[80,-62,.79],[-12,0,1.11],[60,16,.85],[-60,-58,.66],[21,-27,.82],[79,43,.84],[-71,-3,1],[-102,30,.57],[42,-59,.56],[-41,-21,.61],[-115,51,.73]])pixelFlower(g,x+X*s/5,y+Y*s/5,Math.max(2,Math.round(a*s)));
 pstar(g,x-84*s/5,y+72*s/5,s,'#ffb37c');pstar(g,x+119*s/5,y+25*s/5,s,'#ffd672')
}
function reflection(g,x,y,c){
 for(let i=0;i<13;i++){
  const q=x+(i%2?-1:1)*(18+i*7);bit(g,q,y+(i%4)*9,4,c[i%3],2+Math.round(rnd(i)*9))
 }
}
raw.R02=g=>{
 g.clearRect(0,1545,1053,202);
 const q=[1000,1540,985,1600,949,1644,897,1679,784,1699];
 gridline(g,q,4,'#ed7e22',2);gridline(g,q,4,'#ffdd7c');
 for(let i=0;i<7;i++)pstar(g,771+35*i,1707-5*i*i+11*Math.sin(i*1.3),4,'#ffbc38');
 for(const [x,y,s]of[[877,1686,6],[950,1630,5],[818,1710,4]]){
  bit(g,x-s,y-s,s,'#ab421f',3,4);bit(g,x-2*s,y,s,'#d35211',5,2);bit(g,x-s,y,s,'#ffb82c',3,2);bit(g,x-s,y,s,'#ffef9d')
 }
};
raw.R04=g=>{
 g.clearRect(0,0,1053,1032);g.clearRect(0,1194,1053,552);
 sakura(g,875,123,6);
 for(let i=0;i<16;i++){
  const x=984+23*Math.sin(1.53*i),y=246+i*45;bit(g,x,y,5,i%2?'#ffc0ad':'#fe6b86',2,1);bit(g,x-4,y+6,5,'#ef7d98')
 }
 reflection(g,861,1682,['#ffd271','#fb6280','#ffc1a7']);pixelFlower(g,973,1669,4);pixelFlower(g,765,1714,3);
};
minor.R04=g=>{
 g.clearRect(0,0,480,384);sakura(g,363,43,2);reflection(g,298,331,['#c84e75','#f49565','#8361a6']);pixelFlower(g,410,336,3);pixelFlower(g,196,352,2)
};
raw.R07=(g,s)=>{
 g.clearRect(0,0,1053,704);g.clearRect(0,1395,1053,351);
 g.drawImage(s,945,341,88,126,841,41,108,154);
 for(let i=0;i<33;i++){
  let u=i/32,x=898+58*u+64*Math.sin(Math.PI*u),y=196+526*u;
  if(i%6===1)pstar(g,x,y,4,'#fabb34');else bit(g,x+(rnd(i)-.5)*24,y,4,i%2?'#ffb449':'#ffdf8b',1,1+(i%3===2))
 }
 pixelFlower(g,828,104,4);pixelFlower(g,966,268,3);
 reflection(g,868,1677,['#fff0ac','#fc8655','#ffbe42']);pixelFlower(g,948,1655,4);pixelFlower(g,970,1695,3);
};
minor.R07=(g,p)=>{
 g.clearRect(0,0,480,384);g.drawImage(p,793,29,186,192,322,3,91,92);
 reflection(g,317,329,['#bd4c69','#ff8246','#eb9929']);pixelFlower(g,408,330,3);pixelFlower(g,226,363,2)
};


const placements={
 J02:[858,123,300],J04:[856,131,300],M02:[852,131,300],M07:[850,127,740],N01:[831,136,314],N02:[883,145,718],N04:[859,129,307],
 O01:[214,129,306],O02:[834,130,326],P04:[159,138,258],P08:[891,151,273]
};
function copy(c){
 const z=typeof OffscreenCanvas==='function'?new OffscreenCanvas(c.width,c.height):typeof document!=='undefined'?document.createElement('canvas'):new c.constructor(c.width,c.height);
 z.width=c.width;z.height=c.height;z.getContext('2d').drawImage(c,0,0);return z
}
function extra(g,id){
 if(id==='M07'){
  for(let j=0;j<3;j++)line(g,'M974 618 C1021 '+(557-j*7)+' '+(994-j*12)+' 318 '+(904-j*17)+' 213',[gold,'#f79768','#55bfbb'][j],3.1-j*.4);
  fleck(g,975,450,23,120,20,[cream,gold,'#78efd7'])
 }
 if(id==='N02'){
  for(let i=0;i<13;i++){let x=979+24*Math.sin(i*.8),y=275+i*33;
   if(i%3===1)rain(g,x,y,.45+.73*rnd(i));else{
    point(g,x,y,3+rnd(i)*5,'#bbf5ffb7');point(g,x-1,y-1,1.8,'#fff')
   }
  }
 }
 if(id==='O02'){
  leaf(g,956,251,-1.01,.65,'gold');
  gem(g,974,299,10,'#fff1b1','#de743b','#963e2c')
 }
 if(id==='P08')curve(g,'M950 252 Q954 260 956 283',cream,2.1,'#925533');
}
function apply({body,b,p,h,o,id}){
 const big=!o?.v?.[3]?.style||o.v[3].style==='match',small=!o?.v?.[2]?.style||o.v[2].style==='match';
 const pt=placements[id],px=id[0]==='R';
 let artboard=p;
 if(!big&&small&&['K07','R07'].includes(id))return;
 if(big)overlay(p.getContext('2d'),g=>{
  if(pt){
   const [x,y,cut]=pt;
   g.clearRect(0,0,1053,cut);
   at(g,x,y,0,1,()=>top[id](g,false));extra(g,id);
   if(foot[id]){g.clearRect(0,1326,1053,420);foot[id](g)}
  }else{const src=(id==='K07'||id==='R07')?copy(p):null;raw[id](g,src)}
  for(const r of [[126,322,801,396],[144,1326,765,324],[359,1206,335,331]])g.clearRect(...r)
 },px);
 if(small&&minor[id])overlay(h.getContext('2d'),g=>{minor[id](g,artboard);g.clearRect(0,96,480,216)},px)
}
for(const id of [...Object.keys(placements),...Object.keys(raw)])R[id]={apply:v=>apply({...v,id})};
})();


;
(function(){
'use strict';
const R=window.WXCorrections||(window.WXCorrections={});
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


function whistle(g){
  // 铜汽笛露出切口和红漆底座，蒸汽向空白的一侧扩散。
  const enamel=['#530c12','#d22717','#ff7756','#c41913','#671113'];
  near(g,303,48,-.13,1,()=>{
    for(const [x,y,r] of [[-21,-19,8],[-32,-23,11],[-44,-19,12],[-57,-25,16],[-73,-23,11],[-84,-17,6],[-96,-8,3]]){
      const c=rad(g,x-r*.18,y-r*.32,r*1.44,['#fffefa','#fffdedee','#ffe4c0bb','#ffb59722']);
      ball(g,x,y,r,c)
    }
    near(g,3,1,.16,1,()=>{
      path(g,'M-11 13L-39 8Q-46 11 -47 23L-5 27Z',grad(g,0,8,0,27,enamel),'#992e0e',1.35);
      path(g,'M-45 9L-51 9L-52 23L-46 23Z',grad(g,0,9,0,23,gold),'#81331e',1);
      path(g,'M-16 20H19L26 32H-24Z',grad(g,-24,0,25,0,enamel),'#852810',1.3);
      path(g,'M-17 -18Q-3 -38 19 -19V4L11 10V26H-11V10L-17 4Z',grad(g,-19,0,21,0,gold),'#9a401b',1.3);
      path(g,'M-16 -6Q2 -1 18 -6L15 3Q3 8 -13 3Z','#582411','#e7b951',1.6);
      path(g,'M-9 -4Q-4 -2 5 -3V5L-9 3Z','#205351');
      path(g,'M16 3Q35 2 35 -16',null,'#8f4517',5);path(g,'M16 2Q34 1 34 -16',null,'#ffdc7a',2.4);
      for(const [y,w]of [[-19,17],[-7,20],[6,18],[21,17],[28,24],[34,27]]){
        path(g,'M'+[-w,y-2]+'Q0 '+(y+1)+' '+[w,y-2]+'L'+[w,y+2]+'Q0 '+(y+6)+' '+[-w,y+2]+'Z',grad(g,-w,y,w,y,gold),'#9a4512',.83)
      }
      sheen(g,0,-27,5);sheen(g,34,-19,7,red);sheen(g,0,14,5,['#fffeaa','#5ddfb1','#085447']);
      path(g,'M-10 -16V-10M-9 10V17M15 12Q17 16 27 19',null,'#fff6aa',1.4)
    });
    glimmer(g,11,-12,7);glimmer(g,-68,3,5);glimmer(g,53,-4,4);
  });
}
function brocadeBall(g){
  // 一组绕轴折叠的缎瓣夹金线，鎏金花钉压住绣球中央。
  const r=81,cords=[
    'M-51 10C-105 50 -139 -45 -207 2Q-189 -28 -180 -30L-196 -36C-111 -90 -98 20 -45 -32Z',
    'M42 -28C83 -3 115 -66 157 -56L141 -44L157 -33C127 -40 116 1 90 9Q38 26 42 -28Z',
    'M-44 32C-93 23 -103 76 -157 62L-135 81L-140 94C-98 97 -87 78 -52 61Z',
    'M46 31Q95 16 117 56Q139 81 158 61Q152 93 113 85L122 99Q82 96 69 71Z'];
  for(const [j,p] of cords.entries()){
    const a=j%2?1:-1;
    path(g,p,grad(g,80*a,-74,172*a,86,['#7c1211','#f5361d','#ff9452','#ab1120','#ff4224','#b41611']),'#ffcf71',2.6)
  }
  path(g,'M-68 7Q-137 -61 -195 -18M75 38Q108 29 126 70M68 -6Q104 2 136 -42M-67 55L-124 82',null,'#ffde94',2);
  ball(g,0,0,85,rad(g,-27,-30,120,['#ffd873','#c12611','#70061a']),'#ffe191',3);
  for(let i=0;i<8;i++)near(g,0,0,i*Math.PI/4,1,()=>{
    const c=i%2?['#ffcc75','#ff4d29','#c40b18','#68131e']:['#fff4b7','#ffc840','#c05d10','#79230c'];
    path(g,'M-6 -12Q-47 -35 -23 -79Q19 -76 34 -54Q5 -48 9 -13Z',grad(g,-19,-66,29,-31,c),'#ffdf7d',2.4);
    path(g,'M-8 -24Q-29 -49 -19 -68Q2 -69 20 -55Q-11 -55 -3 -32',null,'#ffefac',1.7);
    if(i%2)near(g,-13,-59,-.39,1,()=>{ball(g,0,0,8,rad(g,-2,-2,10,['#daffe7','#0c9b83','#04403c']),'#ffdda8',2)});
    else path(g,'M-16 -61Q-21 -43 -10 -35Q-19 -52 1 -55Z','#ec431d');
    for(let j=0;j<4;j++)ball(g,-19+j*6,-74+j*j*.67,1.7,'#fff1b1')
  });
  ball(g,0,0,38,grad(g,-24,-26,21,33,gold),'#821e10',2);
  for(let i=0;i<8;i++)near(g,0,0,i*turn/8,1,()=>ball(g,0,-22,9,grad(g,-8,-30,7,-12,red),'#ffcf69',1.6,13));
  sheen(g,0,0,15);glimmer(g,-42,-54,17);glimmer(g,67,34,8)
}
function lionTip(g,u=0){near(g,754-61*u,15+30*u,-.12+.39*u,1,()=>{brocadeBall(g);glimmer(g,-222,-11,11);glimmer(g,92,-59,11);glimmer(g,-111,41,7)})}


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


function match(o,i){return !o?.v?.[i]?.style||o.v[i].style==='match'}
function refresh(body,b,o){
 if(!b)return;
 let v=o?.v?.[1]||{cy:62,x:0,z:100};
 const W=957*100/(v.z||100),H=W*264/720,X=Math.max(0,Math.min(957-W,(957-W)*.5-(v.x||0))),Y=Math.max(0,Math.min(1278-H,v.cy*12.78-H/2));
 b.getContext('2d').drawImage(body,X,Y,W,H,0,0,720,264)
}
R.S02={apply({h,o}){if(!h||!match(o,2))return;let g=h.getContext('2d');g.save();g.clearRect(0,0,480,96);whistle(g);g.clearRect(0,96,480,216);g.restore()}};
R.S03={head:lionTip,apply({h,p,o}){
 if(h&&match(o,2)){
   const g=h.getContext('2d');g.save();g.clearRect(0,0,480,96);near(g,319,44,-.07,.435,()=>brocadeBall(g));glimmer(g,212,43,6);glimmer(g,406,58,8);g.clearRect(0,96,480,216);g.restore()
 }
 if(p&&match(o,3)){
   const g=p.getContext('2d');g.clearRect(0,0,1053,317);g.save();g.translate(48,114);lionTip(g);g.restore();clearRules(g)
 }
}};
R.T04={apply({body,b,pos,o}){
 if(!body||!match(o,3))return;
 const g=body.getContext('2d'),[x,y]=pos?.pin||[548,784],r=o?.v?.[0]?.z/100||1;
 g.save();g.translate(x,y);g.scale(r,r);g.translate(-548,-784);
 const wind='M394 819C380 806 414 780 451 788Q413 806 427 827Q409 815 394 819Z';
 path(g,wind,grad(g,389,790,436,813,['#fff8fd58','#ffa3b79a','#ffe8f5b5','#ffc2d800']));
 for(let j=0;j<23;j++){
  const y=791+j*1.04,x=405-0.49*(y-791);
  g.beginPath();g.moveTo(430+j*.98,789+sin(j*.354)*6);g.bezierCurveTo(x+4,y-2,x-8,y+8,x-2,y+11);
  g.bezierCurveTo(x+7,y+21,434+j*.43,y-9,459+sin(j*.19)*18,816+j*.9);
  g.strokeStyle=j%4===0?'#ff99b383':'#fff0f46a';g.lineWidth=.69+(j%4)*.12;g.stroke()
 }
 g.restore();refresh(body,b,o)
}};
R.T06={beam,apply(){}};
R.T08={apply({p,o}){
 if(!p||!match(o,3))return;
 const g=p.getContext('2d');g.save();g.clearRect(0,0,1053,1630);pearlHead(g);clearRules(g);g.restore()
},open(g,t,p){
 g.save();g.translate(-48,-114);pearlHead(g,t);g.drawImage(p,0,1650,1053,96,0,1650,1053,96);g.restore();
 const h=up(t),w=sin(t);glint(g,319,981,56,65,h,'#ffd25a');glimmer(g,318,980,21,h);
 const u=Math.min(1,Math.max(0,(t-.02)/.87)),v=1-u;
 const x=319*v*v*v+3*58*v*v*u+3*15*v*u*u+318*u*u*u,y=981*v*v*v+3*800*v*v*u+3*119*v*u*u+46*u*u*u;
 if(h>.018){glint(g,x,y,44*h,44*h,h,'#ffae35');glimmer(g,x,y,18*h,h)}
}};
function leather(g){
 const edge='M-1 1150C5 1174 58 1198 96 1213C187 1243 300 1278 478.5 1278C657 1278 770 1243 861 1213C899 1198 952 1174 958 1150';
 g.save();g.translate(0,-3);
 path(g,edge,null,'#442035',24);path(g,edge,null,grad(g,0,1104,957,1233,gold),20);path(g,edge,null,'#18264f',13);path(g,edge,null,'#ffdf8c',2.2);
 g.restore();
 near(g,478.5,1257,0,1,()=>{
   for(let [r,w,c] of [[159,17,'#512f37'],[159,14,grad(g,-172,1,174,1,gold)],[159,8,'#293263'],[153,3,'#ffe6a6']]){
     g.lineWidth=w;g.strokeStyle=c;g.beginPath();g.arc(0,0,r,Math.PI,turn);g.stroke()
   }
   const tab='M-29 -183Q0 -204 29 -183L35 -147Q0 -134 -35 -147Z';
   path(g,tab,grad(g,-31,-180,32,-149,gold),'#59273a',2.4);sheen(g,0,-168,15,['#ffdfd2','#bc304d','#5e1843','#220d36']);
 })
}
R.T19={apply({body,b,p,o,orig}){
 if(!match(o,3))return;
 if(body&&orig&&orig!==body){
   const g=body.getContext('2d');
   g.save();g.drawImage(orig,0,924,957,322,0,956,957,322);leather(g);g.restore();
   refresh(body,b,o)
 }
 if(p){
    const g=p.getContext('2d');g.clearRect(0,1648,1053,98);g.save();bookmark(g);g.restore();clearRules(g)
 }
},bookmark(g,t){g.save();g.translate(-48,-114);bookmark(g,t);g.restore()}};

})();


;
(function(){
'use strict';
const R=window.WXCorrections;
function ornament(canvas,image,x,y,width,angle,shade){
 const g=canvas.getContext('2d'),h=width*image.height/image.width;
 g.save();g.translate(x,y);g.rotate(angle);g.imageSmoothingQuality='high';
 g.shadowColor='rgba(86,24,4,.26)';g.shadowBlur=shade;g.shadowOffsetX=shade*.4;g.shadowOffsetY=shade*.7;
 g.drawImage(image,-width/2,-h/2,width,h);g.restore()
}
function pin(c,x,y,r,a,color){
 let g=c.getContext('2d');g.save();g.translate(x,y);g.rotate(a);g.beginPath();
 let p=g.createRadialGradient(-r*.3,-r*.35,0,0,0,r);p.addColorStop(0,'#fff9c6');p.addColorStop(.43,'#ffdc7a');p.addColorStop(1,color||'#db6c25');
 for(let i=0;i<5;i++){let u=Math.PI*2*i/5,v=u+Math.PI/5;g.lineTo(Math.sin(u)*r,-Math.cos(u)*r);g.lineTo(Math.sin(v)*r*.54,-Math.cos(v)*r*.54)}
 g.closePath();g.lineJoin='round';g.strokeStyle='#ffb23e';g.lineWidth=r*.15;g.shadowColor='#88200180';g.shadowBlur=r*.28;g.shadowOffsetY=r*.13;g.stroke();g.fillStyle=p;g.fill();g.restore()
}
function fresh(a,body,orig,b,v){
 a.save();a.globalCompositeOperation='copy';a.drawImage(orig,0,0);a.restore();
 let clean=chatLayer(body,v);b.getContext('2d').drawImage(clean,0,0);
}
function clean(c){c.getContext('2d').clearRect(0,0,c.width,c.height)}
R.D02={apply({body,b,h,p,orig,o}){
 fresh(body.getContext('2d'),body,orig,b,o.v[1]);clean(p);clean(h);
 const moon=allDecos.WXMoon;
 ornament(p,moon,203,135,191,-.125,8);
 pin(p,317,149,16,.18);pin(p,341,109,8,-.18);pin(p,133,246,8,-.15);
 ornament(h,moon,174,47,77,-.105,3);
 pin(h,220,60,7,.19);pin(h,231,43,3,-.33);pin(h,133,56,4,-.26)
}};
R.Q08={apply({body,b,h,p,orig,o}){
 const stage=cv(957,1278),sg=ctx(stage);sg.imageSmoothingQuality='high';
 sg.drawImage(orig,0,0,957,184,0,0,957,321);sg.drawImage(orig,0,184,957,1094,0,321,957,1094);
 fresh(body.getContext('2d'),body,stage,b,o.v[1]);clean(p);clean(h);
 const key=allDecos.WXKey;
 ornament(p,key,899,134,182,.29,7);
 pin(p,776,140,9,.1);pin(p,798,100,5,.49);pin(p,951,243,8,-.11);
 ornament(h,key,169,47,83,-.28,3.5);pin(h,123,56,5,.12);pin(h,213,48,4,-.13)
}};
})();

;
function continuity(o){
 const L=originalContinuity(o),v=o.v,id=wxRef27[v[0].story]||o.seed?.id,[body,b,h,p]=L;
 const handler=window.WXCorrections[id],match=(k)=>v[k].style==='match';
 if(handler&&(match(2)||match(3))){
   const orig=mainLayer(o.im,v[0]);
   const pos=bindAnchor(v[0].anchor||initialStory(v[0].story),o.im,v[0]);
   handler.apply({id,body,b,orig,h:match(2)?h:cv(480,384),p:match(3)?p:cv(1053,1746),o,pos});
 }
 if(match(2)&&id?.startsWith('T')&&allDecos['NewMini'+id]){
   const g=ctx(h);g.save();g.clearRect(0,0,480,384);g.drawImage(allDecos['NewMini'+id],0,0);g.restore()
 }
 return L
}
function originalContinuity(o){
 if(TBox27.has(o.v[0].story))return TBox27.pack(o);

 const v=o.v,am=v[0].story,object=materialFor(o,am),reflect=am==='06'&&o.seed.runsLeft;
 let body=mainLayer(o.im,reflect?{...v[0],x:-v[0].x}:v[0]);
 let pos=bindAnchor(v[0].anchor||initialStory(am),o.im,v[0]);
 if(reflect)pos=Object.fromEntries(Object.entries(pos).map(([k,a])=>[k,[957-a[0],a[1]]]));
 let p=v[3].style==='match'?poster(body,object,am,pos):pendantLayer(3,v[3]);
 if(reflect){body=reverseArt(body);if(v[3].style==='match')p=reverseArt(p)}
 const [b,h]=v[2].style==='match'?miniLink(body,object,am,v[1]):[chatLayer(body,v[1]),pendantLayer(2,v[2])];
 return [body,b,h,p]
}


for(const [key,meta] of Object.entries(STORIES).sort(([a],[b])=>a.localeCompare(b)))$('linkKind').append(new Option(Number(key)>14?(BUNDLE.find(z=>z.story===key)?.id||'')+' '+meta.name:meta.name,key));

;window.hbReady122.add("draw");
