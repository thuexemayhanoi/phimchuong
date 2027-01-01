// Cổng Làng Chưởng và ảnh chung 12 nhân vật
import {THREE,cv,tex,mat,mix,rng,dung,vl,chuVua,RB,M,ong} from './khung.js';
import {VAI} from './vai.js';
import {xep,K,vat} from '../boi-canh.js';
import {nha,cay} from '../cay-nha.js';
import {bauTroi,DEN,TROI} from '../troi.js';
// mái ngói âm dương có đầu đao cong
export function maiCong(w,d,h,ngoi='#b8452c'){const g=new THREE.Group(),r=rng(3);const nx=Math.round(w/.17),ny=Math.max(3,Math.round(Math.hypot(d/2,h)/.19)),tg=new THREE.CylinderGeometry(.090,.098,.25,10,1,true,-Math.PI/2,Math.PI),im=new THREE.InstancedMesh(tg,mat({roughness:.75,side:THREE.DoubleSide}),nx*ny*2),m=new THREE.Matrix4(),q=new THREE.Quaternion();im.castShadow=im.receiveShadow=true;let n=0;
 for(const s of[1,-1])for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const t=(j+.5)/ny,u=(i+.5)/nx*2-1,y0=h*(t**1.25)+.30*Math.abs(u)**4*(1-t*.75);const dy=h*1.25*t**.25,an=Math.atan2(dy,d/2);q.setFromEuler(new THREE.Euler(-(Math.PI/2-an)*1,s>0?0:Math.PI,0,'YXZ'));m.compose(new THREE.Vector3((i+.5-nx/2)*.17,y0,s*(d/2)*(1-t)),q,new THREE.Vector3(1,1,1));im.setMatrixAt(n,m);im.setColorAt(n,new THREE.Color(mix(ngoi,r()<.5?'#6e2414':'#e8835a',r()*.35)));n++;}
 g.add(im);const bo=mat({color:'#7a2c1a',roughness:.8});g.add(M(RB(w*.96,.17,.17,.06,4),bo,0,h+.07,0));for(const s of[-1,1]){g.add(M(ong([[s*w*.47,h+.08,0],[s*w*.52,h+.20,0],[s*w*.55,h+.42,0],[s*w*.51,h+.56,0]],.09,t=>1-t*.75),bo));for(const z of[-1,1])g.add(M(ong([[s*w*.40,h*.62,z*d*.18],[s*w*.49,.28,z*d*.44],[s*w*.55,.44,z*d*.54],[s*w*.57,.66,z*d*.55]],.065,t=>1-t*.72),bo));}
 g.add(M(RB(w*.94,.10,d*.80,.03,2),vl('gd'),0,-.03,0));return g;}
export function cong(){const g=new THREE.Group();
 for(const s of[-1,1]){K(g,.72,.34,.72,s*2.15,0,0,'da(#a8a498)',1.2);K(g,.52,3.1,.52,s*2.15,.34,0,'son(#d9a23c)',1.6);g.add((()=>{const o=dung('b .66,.12,.66@0,3.42,0,.03:#8a1f22%;b .60,.10,.60@0,1.0,0,.03:#8a1f22%');o.position.x=s*2.15;return o;})());K(g,.30,2.3,.40,s*3.3,.0,0,'son(#d9a23c)',1.6);}
 const cau=(t)=>new THREE.MeshStandardMaterial({map:tex(cv(256,1024,(x,W,H)=>{x.fillStyle='#8a1f22';x.fillRect(0,0,W,H);x.strokeStyle='#ffd23e';x.lineWidth=12;x.strokeRect(14,14,W-28,H-28);t.split(' ').forEach((c,i,a)=>chuVua(x,c,W/2,H*(i+.5)/a.length*.92+H*.05,W*.78,H/a.length*.62,'#ffe9a8'));})),roughness:.6});
 for(const[s,t]of[[-1,'BƯỚC VÀO CÓ VÕ'],[1,'BƯỚC RA CÓ NỢ']]){const p=M(new THREE.PlaneGeometry(.40,1.85),cau(t),s*2.15,2.18,.275);g.add(p);}
 g.add(dung('b 4.9,.26,.40@0,3.40,0,.05:#8a1f22%;b 4.4,.16,.30@0,2.62,0,.04:#8a1f22%'));
 const b=new THREE.Group();b.add(dung('b 2.9,.70,.12@0,0,0,.05:vang;b 2.74,.56,.05@0,.07,.06,.02:#2a1418'));const t=M(new THREE.PlaneGeometry(2.66,.52),new THREE.MeshStandardMaterial({map:tex(cv(1330,260,(x,W,H)=>{x.fillStyle='#2a1418';x.fillRect(0,0,W,H);chuVua(x,'LÀNG CHƯỞNG',W/2,H*.55,W*.95,H*.92,'#ffd23e');})),emissive:'#ffffff',emissiveMap:null,emissiveIntensity:0,roughness:.5}),0,.35,.092);b.add(t);b.position.set(0,2.72,.22);b.rotation.x=.08;g.add(b);
 const m1=maiCong(5.7,1.9,.62);m1.position.y=3.72;g.add(m1);const th=dung('b 3.0,.52,.62@0,4.35,0,.04:#d9a23c%;b 3.1,.08,.70@0,4.82,0,.02:#8a1f22%');g.add(th);const m2=maiCong(3.9,1.35,.52);m2.position.y=4.92;g.add(m2);
 for(const s of[-1,1]){const l=vat('Đèn lồng').clone();l.position.set(s*1.45,1.62,.22);l.scale.setScalar(.95);g.add(l);}
 return g;}
export const DS=[ // tên, x, y, z, xoay
 ['Trâu Đồng',-1.95,1.70,-.75,.10],['Minh chủ Tự Phong',.02,1.70,-.75,.0],['Thầy Đồ Mực Bay',1.72,1.70,-.75,-.06],
 ['Cô Bảy Loa Làng',-2.62,.86,.55,.10],['Sư phụ Râu Cong',-.88,.86,.55,.05],['Bà Bán Cá',.98,.86,.55,-.02],['Lão Bá Hộ Thu Mua',2.86,.86,.55,-.16],
 ['Cu Hỏi',-3.12,0,1.90,.14],['Thầy Lang Bắt Mạch Ngược',-1.72,0,1.86,.10],['Tèo Một Chiêu',.02,0,2.05,.10],['Gà Nội Công',1.78,0,1.90,-.06],['Kiếm Lười',3.06,0,1.86,-.16]];
export function canh(MC,o={}){const s=new THREE.Scene(),t=o.troi||'nắng trưa',troi=bauTroi(t,o.xt??.6);s.add(troi);s.fog=new THREE.Fog(TROI[t].suong,25,78);
 const G=new THREE.Group();s.add(G);K(G,90,.2,90,0,-.22,-12,'co()',3);K(G,9.4,.05,16,0,-.03,1.0,'latda()',2.4);
 K(G,8.0,.86,1.3,0,0,.55,'da(#b0aa9a)',1.4);K(G,8.0,1.70,1.5,0,0,-.80,'da(#b0aa9a)',1.4);for(const[z,y]of[[1.19,.86],[-.06,1.70]])K(G,8.1,.07,.12,0,y-.065,z,'da(#d8d2c2)',1.4);
 const c=cong();c.position.set(0,1.25,-2.9);c.scale.setScalar(1.36);G.add(c);K(G,12,1.7,2.8,0,-.0,-2.95,'da(#a8a498)',1.4);
 xep(G,'Khóm tre@-5.9,-2.0,0,1.5;Khóm tre@-5.6,-3.6,60,1.35;Khóm tre@6.0,-2.1,140,1.5;Khóm tre@5.9,-3.6,20,1.4;Khóm tre@-6.2,.6,200,1.1;Khóm tre@6.3,.7,90,1.1;Chum nước@-4.5,1.7,0,.9;Chum nước@4.6,1.5,0,1');
 for(const[x,z,r,k]of[[-7.5,-9,30,1.1],[6.6,-10,-24,1.15],[3.2,-14,-8,1.0]]){const n=nha({tuong:'#e6c78a',ngoi:'#a8432c',cua:'#6b3a24',seed:x|0});n.position.set(x,0,z);n.rotation.y=r/57.3;n.scale.setScalar(k);G.add(n);}
 for(const[x,z,k,d]of[[-8,-5,1.3,3],[8.2,-6,1.4,5],[-5.6,-12,1.5,8],[9.5,-14,1.7,9]]){const e=cay({h:1.9,R:1.15,n:300,seed:d});e.position.set(x,0,z);e.scale.setScalar(k);G.add(e);}
 // núi nhọn xếp lớp kiểu tranh thủy mặc
 [['#8fb8b0',-26,9],['#a9cbc4',-36,12],['#c3dad6',-46,16]].forEach(([m,z,h],j)=>{for(let i=0;i<6;i++){const r=rng(i*7+j*13+1),H=h*(.65+r()*.75),e=new THREE.Mesh(new THREE.SphereGeometry(1,26,18),mat({color:m,roughness:1}));e.scale.set(2.6+r()*2.2+j,H,2.4);e.position.set((i-2.5)*(7+j*2.6)+(r()-.5)*4,-.5,z);G.add(e);}});
 const bo=new Set(o.bo||[]);for(const[ten,x,y,z,ry]of DS){if(bo.has(ten))continue;const p=VAI[ten]();p.g.position.set(x,y,z);p.g.rotation.y=ry;p.g.traverse(m=>{if(m.material?.type==='ShaderMaterial'&&ten==='Gà Nội Công'&&m.geometry.parameters.radius>.5)m.visible=false;});s.add(p.g);}
 const cam=new THREE.PerspectiveCamera(o.fov||30,o.W/o.H,.1,200),v=o.cam||[0,4.0,20.4,0,3.62,0];cam.position.set(v[0],v[1],v[2]);cam.lookAt(v[3],v[4],v[5]);
 const e=MC.chup(s,cam,{N:o.N||8,...DEN['ngoài trời ấm'],...TROI[t].den,sun:[-.75,1.0,1.15],sunI:3.0,troiI:1.75,R:9.5,tam:[0,2.2,0],mo:.05,vien:.10,expo:1.02,bao:1.2,env:.26});return e.toDataURL('image/png');}
