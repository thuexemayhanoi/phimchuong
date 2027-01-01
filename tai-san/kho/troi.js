// Bầu trời, thời tiết và kiểu chiếu sáng.
import {THREE,cv,tex,mix,rng} from './loi.js';
const G=(x,H,L)=>{const g=x.createLinearGradient(0,0,0,H);L.forEach(([t,c])=>g.addColorStop(t,c));return g;};
const mayVe=(x,X,Y,s,c,r)=>{const n=5+(r()*4|0);for(let i=0;i<n;i++){const u=i/(n-1)*2-1,R=s*(1-u*u*.7)*(.55+r()*.25);x.fillStyle=c;x.beginPath();x.roundRect(X+u*s*1.7-R,Y-R*(.8+r()*.4),R*2,R*1.5,R*.45);x.fill();}};
const T={
 'nắng trưa':{g:[[0,'#2f8fe0'],[.30,'#5cb6f2'],[.5,'#bfe8ff'],[1,'#d8f0ff']],may:['#ffffff','#e4f3ff',16],mt:['#fff7c9',780,70,34],suong:'#c8eaff',den:{sun:[.7,1.15,.95],sunI:3.1,sunMau:'#fff0d2',troi:'#cfe6ff',troiI:1.75}},
 'nắng chiều':{g:[[0,'#5a6fc0'],[.24,'#c08ab8'],[.40,'#ff9f6e'],[.5,'#ffd08a'],[1,'#ffcf9a']],may:['#ffd9b8','#ff9f86',14],mt:['#fff0b0',760,210,44],suong:'#ffc892',den:{sun:[1.3,.55,.7],sunI:3.4,sunMau:'#ffb56a',troi:'#e8b8c8',troiI:1.3}},
 'đêm trăng':{g:[[0,'#0c1640'],[.30,'#1e3272'],[.5,'#3f62a8'],[1,'#3a5a98']],may:['#5a78b4','#3f5a96',9],sao:160,trang:[760,96,50],suong:'#38558f',den:{sun:[.7,1.1,.6],sunI:1.35,sunMau:'#a9c4ff',troi:'#5a78c8',troiI:1.15,expo:1.12}},
 'bình minh':{g:[[0,'#6fa4e0'],[.24,'#b8c8ec'],[.40,'#ffd0c4'],[.5,'#ffe9b8'],[1,'#ffe6c4']],may:['#fff0ea','#ffc4c8',14],mt:['#fff6cf',770,236,40],suong:'#ffe2cc',den:{sun:[1.2,.6,.8],sunI:2.7,sunMau:'#ffd7a4',troi:'#dfd4f4',troiI:1.65}},
 'âm u':{g:[[0,'#8494a6'],[.35,'#a9b6c4'],[.5,'#cdd6de'],[1,'#c9d2da']],may:['#b4c0cc','#94a2b2',30],suong:'#c3cdd6',den:{sun:[.4,1.2,.7],sunI:1.1,sunMau:'#eef3f8',troi:'#d5dfe9',troiI:2.35}},
 'mưa':{g:[[0,'#56687e'],[.35,'#7c90a6'],[.5,'#a6b8c8'],[1,'#9fb1c0']],may:['#8798aa','#62748a',32],suong:'#9aacbc',mua:1,den:{sun:[.4,1.2,.7],sunI:.9,sunMau:'#d8e6f4',troi:'#b9cadb',troiI:2.05}},
 'đêm đầy sao':{g:[[0,'#070d2e'],[.28,'#16225c'],[.5,'#3a3f86'],[1,'#2c3578']],sao:620,nganHa:true,trang:null,suong:'#2b356f',den:{sun:[.6,1.1,.6],sunI:1.15,sunMau:'#b4c8ff',troi:'#6470d0',troiI:1.2,expo:1.12}},
 'bão':{g:[[0,'#242c3c'],[.35,'#475468'],[.5,'#6d7c8e'],[1,'#64727f']],may:['#3c4759','#28303f',40],suong:'#66747f',mua:2,set:true,den:{sun:[-.6,1.0,.6],sunI:1.0,sunMau:'#c4d8f0',troi:'#8496ac',troiI:1.5,expo:1.05}},
 'mùa thu':{g:[[0,'#4f9ad8'],[.30,'#93c6ea'],[.5,'#f3e4c4'],[1,'#f1dfb8']],may:['#fffaf0','#f3dcc0',12],mt:['#fff2c4',780,130,36],la:true,suong:'#f0e0c0',den:{sun:[1.0,.8,.9],sunI:3.1,sunMau:'#ffd899',troi:'#d6e2f2',troiI:1.6}},
 'bầu trời giấc mơ':{g:[[0,'#8a6fe0'],[.22,'#c08af0'],[.38,'#ff9fd8'],[.5,'#ffd6ea'],[1,'#c9f0ff']],may:['#fff0fb','#ffc4ec',20],sao:90,cauVong:true,suong:'#ffd2ec',den:{sun:[.7,1.1,.9],sunI:2.4,sunMau:'#ffe4f2',troi:'#d8c4ff',troiI:1.9}},
};
export const TROI=T;
const kho=new Map();
export function anhTroi(ten){if(kho.has(ten))return kho.get(ten);const o=T[ten];const c=cv(2048,1024,(x,W,H)=>{x.fillStyle=G(x,H,o.g);x.fillRect(0,0,W,H);const r=rng(ten.length*7+3);
  if(o.nganHa){for(let i=0;i<900;i++){const t=r(),X=t*W,Y=110+Math.sin(t*6.28+1)*70+(r()+r()+r()-1.5)*90;x.fillStyle=`rgba(${190+r()*60|0},${180+r()*50|0},255,${.05+r()*.16})`;x.beginPath();x.arc(X,Y,3+r()*11,0,7);x.fill();}}
  for(let i=0;i<(o.sao||0);i++){const X=r()*W,Y=r()**1.3*H*.47,s=.8+r()*2.1;x.fillStyle=['#ffffff','#ffe9b8','#cfe0ff'][r()*3|0];x.beginPath();x.arc(X,Y,s,0,7);x.fill();if(i%14===0){x.fillRect(X-s*3.4,Y-.7,s*6.8,1.4);x.fillRect(X-.7,Y-s*3.4,1.4,s*6.8);}}
  const dia=(X,Y,R,m)=>{const g=x.createRadialGradient(X,Y,R*.6,X,Y,R*4.2);g.addColorStop(0,m+'cc');g.addColorStop(.25,m+'55');g.addColorStop(1,m+'00');x.fillStyle=g;x.fillRect(X-R*5,Y-R*5,R*10,R*10);x.fillStyle=m;x.beginPath();x.arc(X,Y,R,0,7);x.fill();};
  if(o.mt)dia(o.mt[1]*W/1024/1.0,o.mt[2]*1.55,o.mt[3]*1.15,o.mt[0]);
  if(o.trang){const[X,Y,R]=[o.trang[0]*2,o.trang[1]*2.0,o.trang[2]*1.25];dia(X,Y,R,'#fff6d8');x.fillStyle='rgba(205,190,150,.55)';for(const[a,b,s]of[[-.3,-.2,.2],[.28,.12,.26],[-.1,.42,.15],[.36,-.4,.12]]){x.beginPath();x.arc(X+a*R,Y+b*R,s*R,0,7);x.fill();}}
  if(o.cauVong){const m=['#ff7a8a','#ffb46a','#fff09a','#9af0a8','#8ad0ff','#c8a0ff'];m.forEach((k,i)=>{x.globalAlpha=.62;x.strokeStyle=k;x.lineWidth=17;x.beginPath();x.arc(W*.70,H*.62,430-i*17,3.3,6.12);x.stroke();});x.globalAlpha=1;}
  if(o.may){const[a,b,n]=o.may;for(let i=0;i<n;i++){const X=(i+.5+r()*.7)/n*W,Y=H*(.20+r()*.25),s=26+r()*46*(n>20?1.7:1);mayVe(x,X,Y+s*.22,s,b,rng(i+5));mayVe(x,X,Y,s,a,rng(i+5));if(X>W-160)mayVe(x,X-W,Y,s,a,rng(i+5));}}
  if(o.set){x.strokeStyle='#f3f8ff';x.shadowColor='#bcd6ff';x.shadowBlur=30;for(const X0 of[W*.70,W*.83]){let X=X0,Y=H*.24;x.lineWidth=7;x.beginPath();x.moveTo(X,Y);while(Y<H*.48){X+=(r()-.5)*70;Y+=26+r()*18;x.lineTo(X,Y);}x.stroke();}x.shadowBlur=0;}
 });const t=tex(c);t.wrapS=THREE.RepeatWrapping;t.anisotropy=4;kho.set(ten,t);return t;}
export function bauTroi(ten,xoay=0){const o=T[ten];const m=new THREE.Mesh(new THREE.SphereGeometry(90,48,32),new THREE.MeshBasicMaterial({map:anhTroi(ten),side:THREE.BackSide,fog:false,depthWrite:false}));m.name='troi';m.rotation.y=xoay;m.renderOrder=-10;const g=new THREE.Group();g.add(m);const N=o.mua?o.mua*900:o.la?70:0;
 if(o.mua){const im=new THREE.InstancedMesh(new THREE.BoxGeometry(.011,.42,.011),new THREE.MeshBasicMaterial({color:'#e6f2ff',transparent:true,opacity:.5}),N);const r=rng(4),q=new THREE.Quaternion().setFromEuler(new THREE.Euler(0,0,o.mua>1?-.42:-.12)),M=new THREE.Matrix4();for(let i=0;i<N;i++){M.compose(new THREE.Vector3((r()-.5)*13,r()*7,(r()-.55)*13),q,new THREE.Vector3(1,.6+r(),1));im.setMatrixAt(i,M);}im.name='mua';g.add(im);}
 if(o.la){const im=new THREE.InstancedMesh(new THREE.BoxGeometry(.11,.012,.08),new THREE.MeshStandardMaterial({roughness:.8}),N);const r=rng(8),q=new THREE.Quaternion(),M=new THREE.Matrix4();for(let i=0;i<N;i++){q.setFromEuler(new THREE.Euler(r()*6,r()*6,r()*6));M.compose(new THREE.Vector3((r()-.5)*11,r()*4.5,(r()-.5)*8),q,new THREE.Vector3(1,1,1));im.setMatrixAt(i,M);im.setColorAt(i,new THREE.Color(['#f3a52a','#e8792a','#d9432f','#f4cf4a'][r()*4|0]));}im.name='la';g.add(im);}
 g.userData={suong:o.suong,den:o.den};return g;}
// kiểu chiếu sáng: thông số cho MayChup; cộng thêm đèn điểm của từng cảnh
export const DEN={
 'ngoài trời ấm':{sun:[.8,1.1,.95],sunI:3.1,sunMau:'#ffe6bd',troi:'#cfe6ff',troiI:1.7,tong:'#fff6ea',vien:.10},
 'trong nhà ban ngày':{sun:[.55,1.0,1.1],sunI:2.3,sunMau:'#fff2dc',troi:'#eaf2ff',troiI:2.1,vien:.10,expo:1.0},
 'trong nhà ban đêm':{sun:[-.3,1.2,.9],sunI:1.35,sunMau:'#ffc88a',troi:'#8a86c0',troiI:1.0,vien:.24,expo:1.06,tong:'#fff0dc'},
 'đêm đèn đường':{sun:[.5,1.2,.6],sunI:.95,sunMau:'#9fbcff',troi:'#4f66b4',troiI:.95,vien:.26,expo:1.15,diem:[[-1.5,2.7,.7,'#ffc46a',26,9]]},
 'kịch tính':{sun:[-1.5,.75,.55],sunI:4.2,sunMau:'#ffb27a',troi:'#4a5a9a',troiI:.62,vien:.36,expo:1.06,bao:1.2},
 'ma mị nhẹ':{sun:[.3,1.0,-.9],sunI:1.7,sunMau:'#8affd8',troi:'#5a4aa8',troiI:1.0,vien:.34,expo:1.10,tong:'#e2fff4',diem:[[.8,.5,1.2,'#7affc8',8,6]]},
 'lễ hội':{sun:[.4,1.1,1],sunI:1.35,sunMau:'#ffc49a',troi:'#7a5ac0',troiI:1.05,vien:.20,expo:1.12,bao:1.22,diem:[[-1.8,2.2,1.1,'#ff5a4a',22,8],[1.9,2.2,1.0,'#ffc23e',22,8],[0,2.6,-1.2,'#ff6ad0',16,8]]},
 'ánh sáng ký ức':{sun:[1.1,.8,.8],sunI:2.7,sunMau:'#ffdca0',troi:'#f0d8b8',troiI:1.7,vien:.34,expo:1.08,bao:.62,tong:'#ffe9c4'},
};
export function themDen(sc,ds=[]){const L=[];for(const[x,y,z,c,I,xa=8]of ds){const l=new THREE.PointLight(c,I,xa,1.7);l.position.set(x,y,z);sc.add(l);L.push(l);}return L;}
