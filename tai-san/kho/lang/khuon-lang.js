// Khuôn dựng cảnh Làng Chưởng
import {THREE,dung,mat,vl,rng,mix,M,RB,ong,chuVua,cv,tex} from './khung.js';
import {xep,K,phong,vat,co,doi,cayVang,cayX,laRoi,cumCo,cuaSoTroi,rem,denLongDay,co_day,cauVong,dua1,D,phaoHoa} from '../boi-canh.js';
import {nha,cay} from '../cay-nha.js';
import {TROI} from '../troi.js';
import {maiCong,cong} from './canh.js';
export {THREE,dung,mat,vl,rng,mix,M,RB,ong,chuVua,cv,tex,xep,K,phong,vat,co,doi,cayVang,cayX,laRoi,cumCo,cuaSoTroi,rem,denLongDay,co_day,cauVong,dua1,D,phaoHoa,nha,cay,maiCong,cong,TROI};
export const lap=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join(';'),f2=x=>(+x).toFixed(3);
export const nhom=()=>new THREE.Group();
export const NGOAI='ngoài trời ấm',NHA='trong nhà ban ngày',NHAD='trong nhà ban đêm',DEM='đêm đèn đường',HOI='lễ hội';
export const xuat=(g,o={})=>({g,troi:'nắng trưa',den:NGOAI,cam:[0,1.85,7.4,0,1.45,-1.2,46],...o});
export const trong=(g,o={})=>({g,troi:null,den:NHA,cam:[0,1.8,6.9,0,1.25,-.5,42],...o});
Object.assign(TROI,{
 'mưa làng':{g:[[0,'#5a6e80'],[.3,'#7f93a2'],[.5,'#b3c0c6'],[1,'#8fa0a8']],may:['#8d9ca8','#6f7f8c',20],mua:1.2,suong:'#a4b2ba',den:{sun:[.4,1.2,.6],sunI:1.7,sunMau:'#e4eef6',troi:'#b8c8d8',troiI:1.75}},
 'sương mắm':{g:[[0,'#b9b08a'],[.35,'#d9cfa6'],[.5,'#efe6c4'],[1,'#d8cda4']],suong:'#e2d8b2',den:{sun:[.5,1.1,.6],sunI:1.6,sunMau:'#fff0c8',troi:'#e8deb8',troiI:1.7,expo:1.02}},
 'tương lai':{g:[[0,'#1a1f5a'],[.26,'#3a4aa8'],[.42,'#7a7ae0'],[.5,'#f0a8e8'],[1,'#8a7ae0']],sao:160,may:['#a8b0f4','#6f78d0',8],suong:'#a99af0',den:{sun:[.7,1.1,.8],sunI:2.3,sunMau:'#ffe4fb',troi:'#a8b4ff',troiI:1.55,expo:1.06}},
});
// núi xếp lớp kiểu tranh thủy mặc
export const nui=(G,o={})=>{const L=o.L||[['#8fb8b0',-30,8],['#a9cbc4',-40,11],['#c3dad6',-50,15]];L.forEach(([m,z,h],j)=>{for(let i=0;i<7;i++){const r=rng(i*7+j*13+(o.sd||1)),H=h*(.6+r()*.75),e=new THREE.Mesh(new THREE.SphereGeometry(1,24,16),mat({color:m,roughness:1}));e.scale.set(3+r()*2.6+j,H,2.6);e.position.set((i-3)*(8+j*2.8)+(r()-.5)*4,-.5,z);G.add(e);}});};
// nhà tranh vách đất
export function nhaRom(o={}){const c={w:3.0,h:1.65,d:2.2,tuong:'#d9b98a',cua:'#6b4a28',seed:1,rom:'rom()',...o},g=nhom(),r=rng(c.seed);K(g,c.w,c.h,c.d,0,0,0,`vua(${c.tuong})`,2.2);D(g,`b ${c.w+.12},.16,${c.d+.12}@0,0,0:da`);
 const rh=c.w*.42,s=new THREE.Shape();s.moveTo(-c.d/2-.52,-.10);s.lineTo(-c.d/2-.50,.10);s.quadraticCurveTo(-c.d*.24,rh*.70,-.10,rh);s.lineTo(.10,rh);s.quadraticCurveTo(c.d*.24,rh*.70,c.d/2+.50,.10);s.lineTo(c.d/2+.52,-.10);s.closePath();const ge=new THREE.ExtrudeGeometry(s,{depth:c.w+.7,bevelEnabled:true,bevelSize:.05,bevelThickness:.06,bevelSegments:2});ge.translate(0,0,-(c.w+.7)/2);ge.rotateY(Math.PI/2);const u=ge.attributes.uv,p=ge.attributes.position;for(let i=0;i<u.count;i++)u.setXY(i,p.getX(i)*.6,(p.getY(i)+p.getZ(i))*.6);const m=new THREE.Mesh(ge,vl(c.rom));m.position.y=c.h;m.castShadow=m.receiveShadow=true;g.add(m);
 D(g,`c .075,${c.w+.8}@0,${c.h+rh-(c.w+.8)/2+.02},0/0,0,90:#a9803a%;${lap(5,i=>`c .035,.62@${f2(-c.w*.42+i*c.w*.21)},${f2(c.h+rh-.28)},0/52,0,0:tre();c .035,.62@${f2(-c.w*.42+i*c.w*.21)},${f2(c.h+rh-.28)},0/-52,0,0:tre()`)}`);
 const dx=c.dx??-.5;D(g,`b .86,1.34,.07@${dx},.04,${c.d/2}:tre();b .72,1.24,.09@${dx},.04,${c.d/2}:${c.cua}&;b .74,.62,.05@${dx<0?.72:-.72},.72,${c.d/2+.01}:tre();b .62,.50,.06@${dx<0?.72:-.72},.78,${c.d/2+.01}:#33241c;c .016,.50@${dx<0?.60:-.60},.78,${c.d/2+.05}:tre() n3,.12,0,0;c .05,${c.h+.1}@${c.w/2+.02},0,${c.d/2+.35}:tre() mx`);
 g.rotation.y=0;return g;}
export const R=(G,x,z,o={},ry=0,k=1)=>{const h=nhaRom({seed:(x*7+z)|0,...o});h.position.set(x,0,z);h.rotation.y=ry*Math.PI/180;h.scale.setScalar(k);G.add(h);return h;};
export const N=(G,x,z,o={},ry=0,k=1)=>{const h=nha({tuong:'#e6c78a',ngoi:'#a8432c',cua:'#6b3a24',seed:(x*7+z)|0,...o});h.position.set(x,0,z);h.rotation.y=ry*Math.PI/180;h.scale.setScalar(k);G.add(h);return h;};
// đình làng: cột son, mái đao cong
export function dinh(o={}){const c={w:6.4,d:3.0,chu:'ĐÌNH LÀNG CHƯỞNG',...o},g=nhom(),w=c.w;K(g,w+1.2,.22,c.d+1.4,0,0,0,'da(#b0aa9a)',1.6);K(g,w+.6,.20,c.d+.8,0,.22,0,'da(#c2bcac)',1.6);D(g,`b 1.8,.14,.40@0,.0,${c.d/2+.95}:da;b 1.8,.28,.36@0,.0,${c.d/2+.62}:da`);
 K(g,w-.4,2.1,.12,0,.42,-c.d/2+.25,'son(#e8c06a)',2);for(const s of[-1,1])K(g,.12,2.1,c.d-.6,s*(w/2-.25),.42,0,'son(#e8c06a)',2);
 const n=6;D(g,lap(n,i=>`c .12,2.15@${f2(-w/2+.2+i*(w-.4)/(n-1))},.42,${c.d/2-.15}:#a8262a&;c .18,.12@${f2(-w/2+.2+i*(w-.4)/(n-1))},.42,${c.d/2-.15}:da;c .15,.08@${f2(-w/2+.2+i*(w-.4)/(n-1))},2.42,${c.d/2-.15}:vang`));
 D(g,`b ${w},.24,.20@0,2.44,${c.d/2-.15}:#8a1f22&;b ${w-.3},.14,.14@0,2.16,${c.d/2-.15}:#8a1f22&;b 1.5,1.75,.08@0,.42,${-c.d/2+.36}:#6b1a1c&;b .70,1.65,.10@.37,.45,${-c.d/2+.38}:#8a1f22& mx;t .07,.018@.09,1.20,${-c.d/2+.46}:vang mx;b 2.2,.44,.08@0,2.36,${c.d/2+.02}:vang;b 2.08,.34,.09@0,2.41,${c.d/2+.02}:#2a1418;p 2.0,.30@0,2.43,${c.d/2+.072}:"${c.chu}|#ffd23e|#2a1418"`);
 const m1=maiCong(w+1.3,c.d+1.5,1.15,c.ngoi);m1.position.y=2.72;g.add(m1);if(c.hai!==0){D(g,`b ${w*.56},.46,${c.d*.42}@0,3.72,0:#d9a23c%`);const m2=maiCong(w*.72,c.d*.86,.80,c.ngoi);m2.position.y=4.18;g.add(m2);}
 for(const s of[-1,1]){const l=vat('Đèn lồng');l.position.set(s*(w*.31),1.45,c.d/2+.05);l.scale.setScalar(.85);g.add(l);}return g;}
export const DINH=(G,x,z,o={},ry=0,k=1)=>{const h=dinh(o);h.position.set(x,0,z);h.rotation.y=ry*Math.PI/180;h.scale.setScalar(k);G.add(h);return h;};
// tường đất thấp lợp ngói
export const tuong=(G,x1,z1,x2,z2,h=.95,m='#e0bf86')=>{const L=Math.hypot(x2-x1,z2-z1),a=-Math.atan2(z2-z1,x2-x1)*180/Math.PI,x=(x1+x2)/2,z=(z1+z2)/2;const g=nhom();K(g,L,h,.26,0,0,0,`vua(${m})`,2);D(g,`x ${L},-.26,0,0,.17,.26,0@0,${h},0/0,90,0:ngoi();b ${L},.12,.32@0,0,0:da`);g.position.set(x,0,z);g.rotation.y=a*Math.PI/180;G.add(g);};
export const cayT=(G,L)=>L.forEach(([x,z,k,sd])=>cayX(G,x,z,k,sd));
// nền làng: cỏ, đường lát đá, núi, vài nhà xa
export const nenLang=(G,o={})=>{co(G,-.02,o.co||'co()');if(o.duong!==0)K(G,o.w||5.4,.05,40,o.dx||0,-.03,-10,o.nen||'latda()',2.4);nui(G,o);if(o.xa!==0){R(G,-9.5,-13,{},24,1.1);N(G,9.4,-14,{},-22,1.1);R(G,4.6,-17,{},-8,1.1);N(G,-4.6,-18,{},8,1.1);cayT(G,[[-12.5,-10,1.5,3],[12.6,-10.6,1.5,5],[-7,-20,1.6,8],[8,-21,1.7,9]]);}};
export const bienTo=(G,chu,x,y,z,w=1.6,h=.46,m1='#ffd23e',m='#33180a',ry=0)=>D(G,`b ${w},${h},.09@0,0,0,.03:vang;b ${w-.12},${h-.11},.10@0,.055,0,.02:${m};p ${w-.18},${h-.16}@0,.08,.052:"${chu}|${m1}|${m}"`,x,y,z,ry);
export const hatBay=(G,n,m,s,o={})=>{const im=new THREE.InstancedMesh(new THREE.SphereGeometry(s,6,5),new THREE.MeshBasicMaterial({color:m,transparent:true,opacity:o.op??1}),n),r=rng(o.sd||4),T=new THREE.Matrix4();for(let i=0;i<n;i++){T.makeTranslation((r()-.5)*(o.w||12),r()*(o.h||5),(r()-.6)*(o.d||10));im.setMatrixAt(i,T);}G.add(im);return im;};
export const mang=(G,x,y,z,R0,m='#ffffff',op=.35)=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({map:tex(cv(128,128,c=>{const g=c.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.5,'rgba(255,255,255,.45)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(0,0,128,128);})),color:m,transparent:true,opacity:op,depthWrite:false}));s.position.set(x,y,z);s.scale.set(R0*2,R0,1);G.add(s);return s;};
